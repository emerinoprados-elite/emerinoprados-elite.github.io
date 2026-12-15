/* Núcleo común de los talleres 3D (motor, embrague, caja, transmisión, frenos, suspensión, vehículo).
   Cada simulador define window.TALLER con su contenido, su modelo 3D y su animación;
   este núcleo pone la escena, la cámara, la interfaz, los modos de juego y el progreso. */
(function(){
'use strict';
const T = window.TALLER;
const {CAT, P, ORDER, BUILD, CASES} = T;
const BUILD_OF = T.BUILD_OF || {};
const BASE = new Set(T.BASE || []);           // piezas que no se montan (ya están en su sitio)
const bid = id => BUILD_OF[id] || id;
const BUILD_IDS = Object.keys(BUILD);
const LEVELS = T.LEVELS || [[0,'Aprendiz'],[100,'Ayudante'],[250,'Oficial de 3ª'],[450,'Oficial de 2ª'],[700,'Oficial de 1ª'],[1000,'Jefe de taller']];
const TXT = Object.assign({sist:'el sistema', Sist:'El sistema', montado:'¡Montado!', desmontado:'¡Desmontado!'}, T.textos||{});

/* ---------- Progreso guardado (solo en este navegador) ---------- */
let save={xp:0,seen:[],solved:[],best:null,bestUn:null};
try{const s=JSON.parse(localStorage.getItem(T.clave)||'null'); if(s) save=Object.assign(save,s);}catch(e){}
function persist(){try{localStorage.setItem(T.clave,JSON.stringify(save));}catch(e){}}

/* ---------- Escena 3D ---------- */
const stage=document.getElementById('stage');
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
renderer.setClearColor(0x000000,0);
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.outputEncoding=THREE.sRGBEncoding;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(38,1,0.1,200);
scene.add(new THREE.HemisphereLight(0xd6ecff,0x1b2b31,0.95));
const key=new THREE.DirectionalLight(0xffffff,1.05); key.position.set(6,9,7); scene.add(key);
const rim=new THREE.DirectionalLight(0xffa860,0.55); rim.position.set(-7,3,-5); scene.add(rim);
const fill=new THREE.DirectionalLight(0x86d8ff,0.35); fill.position.set(0,-4,6); scene.add(fill);
const V=T.vista;
const grid=new THREE.GridHelper(40,40,0x2b5262,0x1a3540); grid.position.y=V.suelo; scene.add(grid);
const root=new THREE.Group(); root.position.set(...V.origen); scene.add(root);

function M(color,metal,rough,extra){return new THREE.MeshStandardMaterial(Object.assign({color,metalness:metal==null?.55:metal,roughness:rough==null?.42:rough},extra||{}));}
const glassMat=()=>new THREE.MeshStandardMaterial({color:0x8fd3e3,metalness:.1,roughness:.15,transparent:true,opacity:.14,depthWrite:false,side:THREE.DoubleSide});
const GLASS=new Set();
const pieces={}; const pickables=[];
function piece(id,explode){
  const g=new THREE.Group(); root.add(g);
  pieces[id]={id,g,ex:new THREE.Vector3(...explode),e:0,eT:0,mats:new Set(),solid:null,glass:null,glassMeshes:[]};
  return g;
}
function add(id,parent,geo,mat,pos,rot){
  const m=new THREE.Mesh(geo,mat); if(pos) m.position.set(...pos); if(rot) m.rotation.set(...rot);
  m.userData.piece=id; parent.add(m); pickables.push(m); pieces[id].mats.add(mat); return m;
}
/* Carcasa que se vuelve de cristal con Rayos X */
function glass(id,parent,geo,pos,rot,solidColor){
  const pc=pieces[id]; GLASS.add(id);
  if(!pc.solid){pc.solid=M(solidColor||0x6d7a81,.45,.55); pc.glass=glassMat();}
  const m=add(id,parent,geo,pc.glass,pos,rot); pc.glassMeshes.push(m);
  return m;
}
function edges(parent,geo,pos,rot,opacity){
  const e=new THREE.LineSegments(new THREE.EdgesGeometry(geo,20),new THREE.LineBasicMaterial({color:0x5fd3e6,transparent:true,opacity:opacity||.55}));
  if(pos) e.position.set(...pos); if(rot) e.rotation.set(...rot); parent.add(e); return e;
}
/* Anillo con espesor (corona circular) alrededor del eje Y; con AX queda sobre el eje X */
function ring(rIn,rOut,thick,seg){
  const t=thick/2, pts=[[rIn,-t],[rOut,-t],[rOut,t],[rIn,t],[rIn,-t]].map(p=>new THREE.Vector2(p[0],p[1]));
  return new THREE.LatheGeometry(pts,seg||48);
}
const AX=[0,0,Math.PI/2];  // cilindros y anillos con el eje a lo largo de X

const api={THREE,root,scene,M,glassMat,piece,add,glass,edges,ring,AX,pieces,pickables,
  estado:{running:true,omega:0,assembled:true,mode:'explore',selected:null,xray:true},
  toast:(m,b)=>toast(m,b), grid};
api.enfocar=(centro,tam,az)=>{V.foco=centro?{centro,tam}:null; if(az!=null) view.az=az; frameTarget();};
api.fallo=(id,t,d)=>{mistake(id,t,d); renderChips(); renderPane();};
/* Despiece lateral: un subgrupo de la pieza que, además del despiece común, se aparta hacia su lado (k = ±1) */
const LADOS=[];
api.lado=(id,parent,k,dx)=>{const g=new THREE.Group(); parent.add(g); LADOS.push({pc:pieces[id],g,k,dx}); return g;};
T.construir(api);

/* ---------- Cámara ---------- */
const view={az:V.az,pol:V.pol,zoom:1,cx:V.centro[0],cy:V.centro[1],cz:V.centro[2]||0,size:V.tam};
const viewT={cx:view.cx,cy:view.cy,cz:view.cz,size:view.size};
let interacted=false;
function fitDist(size){
  const v=camera.fov*Math.PI/180; const h=2*Math.atan(Math.tan(v/2)*camera.aspect);
  return size/Math.sin(Math.min(v,h)/2);
}
function placeCamera(){
  const d=fitDist(view.size)*view.zoom;
  camera.position.set(view.cx+d*Math.sin(view.pol)*Math.sin(view.az),view.cy+d*Math.cos(view.pol),view.cz+d*Math.sin(view.pol)*Math.cos(view.az));
  camera.lookAt(view.cx,view.cy,view.cz);
}
const pointers=new Map(); let down=null, pinch=0;
canvas.addEventListener('pointerdown',e=>{
  try{canvas.setPointerCapture(e.pointerId);}catch(_){}
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1) down={x:e.clientX,y:e.clientY,t:performance.now(),moved:false}; else if(down) down.moved=true;
  if(pointers.size===2){const [a,b]=[...pointers.values()]; pinch=Math.hypot(a.x-b.x,a.y-b.y);}
  if(!interacted){interacted=true; hideHint();}
});
canvas.addEventListener('pointermove',e=>{
  const p=pointers.get(e.pointerId); if(!p) return;
  const dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY;
  if(down && Math.hypot(e.clientX-down.x,e.clientY-down.y)>7) down.moved=true;
  if(pointers.size===1){view.az-=dx*.009; view.pol=Math.min(2.85,Math.max(.25,view.pol-dy*.009));}
  else if(pointers.size===2){const [a,b]=[...pointers.values()]; const d=Math.hypot(a.x-b.x,a.y-b.y); if(pinch>0) view.zoom=Math.min(1.7,Math.max(.3,view.zoom*pinch/d)); pinch=d;}
});
function endPointer(e){
  if(pointers.size===1 && down && !down.moved && performance.now()-down.t<600) pick(e);
  pointers.delete(e.pointerId); if(pointers.size<2) pinch=0; if(!pointers.size) down=null;
}
canvas.addEventListener('pointerup',endPointer);
canvas.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId); down=null; pinch=0;});
canvas.addEventListener('wheel',e=>{e.preventDefault(); view.zoom=Math.min(1.7,Math.max(.3,view.zoom*(1+e.deltaY*.0012)));},{passive:false});

const ray=new THREE.Raycaster(); const ndc=new THREE.Vector2();
function pick(e){
  const r=canvas.getBoundingClientRect();
  ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);
  ray.setFromCamera(ndc,camera);
  const hits=ray.intersectObjects(pickables,false).filter(h=>{let o=h.object; while(o){if(!o.visible) return false; o=o.parent;} return true;});
  if(!hits.length) return;
  const hit=hits.find(h=>{const id=h.object.userData.piece; return !(xray && GLASS.has(id) && pieces[id].e<.5);})||hits[0];
  onPiece(hit.object.userData.piece);
}

/* ---------- Estado visual ---------- */
let xray=true, running=true, exploded=false, selected=null;
function applyXray(){
  GLASS.forEach(id=>{const pc=pieces[id]; pc.glassMeshes.forEach(m=>{m.material=xray?pc.glass:pc.solid;}); pc.mats.add(pc.solid); pc.mats.add(pc.glass);});
  api.estado.xray=xray; if(T.rayosX) T.rayosX(api,xray);
}
function setHighlight(){
  for(const id in pieces){
    const on=id===selected;
    pieces[id].mats.forEach(m=>{ if(m.emissive && !m.userData.propio){ m.emissive.setHex(on?0xff7a10:0x000000); m.emissiveIntensity=on?.45:0; } });
    if(GLASS.has(id)) pieces[id].glass.opacity=on?.3:.14;
  }
  api.estado.selected=selected;
}
function setExplodeAll(v){for(const id in pieces) pieces[id].eT=v;}
function frameTarget(){
  let any=0; for(const id in pieces) any=Math.max(any,pieces[id].eT);
  const f=V.foco?{centro:V.foco.centro,tam:V.foco.tam*(any>0?1.35:1)}:(any>0?V.despiece:{centro:V.centro,tam:V.tam});
  viewT.cx=f.centro[0]; viewT.cy=f.centro[1]; viewT.cz=f.centro[2]||0; viewT.size=f.tam;
}

/* ---------- Ayudas de interfaz ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let toastT=0;
function toast(msg,bad){const t=$('#toast'); t.textContent=msg; t.className='toast'+(bad?' bad':''); t.hidden=false; void t.offsetWidth; clearTimeout(toastT); toastT=setTimeout(()=>t.hidden=true,1800);}
function hideHint(){$('#hint').style.opacity=0;}
function levelOf(xp){let i=0; LEVELS.forEach((l,k)=>{if(xp>=l[0]) i=k;}); return i;}
function renderXP(){
  const i=levelOf(save.xp), cur=LEVELS[i][0], nxt=LEVELS[i+1]?LEVELS[i+1][0]:null;
  $('#lvlName').textContent=LEVELS[i][1];
  $('#xpNum').textContent=save.xp+' XP';
  $('#xpFill').style.width=(nxt?((save.xp-cur)/(nxt-cur))*100:100)+'%';
}
function gainXP(n,msg){
  const before=levelOf(save.xp); save.xp=Math.max(0,save.xp+n); persist(); renderXP();
  const after=levelOf(save.xp);
  if(after>before) setTimeout(()=>toast('¡Nuevo nivel: '+LEVELS[after][1]+'!'),900);
  if(msg) toast(msg);
}
const catStyle=c=>`style="--c:${CAT[c].color}"`;

/* ---------- Modos ---------- */
let mode='explore';
const build={on:false,placed:new Set(),errors:0,t0:0,done:false,msg:null,timer:0,time:0,un:false};
const diag={i:0,tries:0,state:null};
const nameOf=b=>BUILD[b].name.charAt(0).toLowerCase()+BUILD[b].name.slice(1);

function renderChips(){
  const box=$('#chips'); box.innerHTML='';
  ORDER.forEach(id=>{
    const p=P[id]; const b=document.createElement('button');
    b.className='chip'; b.dataset.id=id; b.style.setProperty('--c',CAT[p.cat].color);
    if(id===selected) b.classList.add('sel');
    let tail='';
    if(mode==='explore' && save.seen.includes(id)) tail='<span class="tick">✓</span>';
    if(build.on && mode==='build' && (BASE.has(id)||build.placed.has(bid(id)))) b.classList.add('done');
    if(build.on && mode==='unbuild' && !BASE.has(id) && !build.placed.has(bid(id))) b.classList.add('done');
    b.innerHTML='<span class="dot"></span>'+esc(p.name)+tail;
    b.addEventListener('click',()=>onPiece(id));
    box.appendChild(b);
  });
}

function setMode(m){
  if(T.cancelarPaso) T.cancelarPaso(api);
  mode=m; selected=null; api.estado.mode=m;
  document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',String(t.dataset.mode===m)));
  clearInterval(build.timer);
  build.on=false; build.done=false; exploded=false; $('#btnExplode').setAttribute('aria-pressed','false');
  $('#btnExplode').hidden=m!=='explore';
  setExplodeAll(0);
  if(m==='explore'||m==='diag') setRunning(true);
  if(m==='build'||m==='unbuild') setRunning(false);
  if(m==='diag'){ diag.tries=0; diag.state=null; }
  frameTarget(); setHighlight(); renderChips(); renderPane();
}

function renderPane(){
  const pane=$('#pane');
  const nP=ORDER.length, nB=BUILD_IDS.length;
  if(mode==='explore'){
    const n=save.seen.length;
    if(!selected){
      pane.innerHTML=`<p class="lead">${esc(T.textos.intro)}</p>
        <div class="stats"><div><b>${n}/${nP}</b>piezas descubiertas</div><div><b>+10</b>XP por pieza nueva</div></div>
        <div class="progress">${ORDER.map(id=>`<i class="${save.seen.includes(id)?'on':''}"></i>`).join('')}</div>
        <p class="sect muted">${T.textos.ayuda}</p>
        <div class="sig">La élite se construye día a día · Eduardo Merino Prados</div>`;
    } else {
      const p=P[selected];
      pane.innerHTML=`<span class="cat" ${catStyle(p.cat)}>${CAT[p.cat].label}</span>
        <h2>${esc(p.name)}</h2>
        <div class="sect"><h3>Qué hace</h3><p>${esc(p.fn)}</p></div>
        <div class="sect"><h3>En el taller</h3><p>${esc(p.dato)}</p></div>
        <div class="sect safety"><h3>Prevención de riesgos</h3><p>${esc(CAT[p.cat].risk)}</p></div>`;
    }
  }
  else if(mode==='build'||mode==='unbuild'){
    const un=mode==='unbuild';
    if(!build.on && !build.done){
      pane.innerHTML=un
       ? `<h2>Reto: desmonta ${esc(TXT.sist)}</h2>
          <p class="lead">${esc(TXT.sist.charAt(0).toUpperCase()+TXT.sist.slice(1))} está montad${TXT.sist.startsWith('la ')?'a':'o'}. Quita las piezas en un orden posible: si una pieza todavía está sujeta por otra, cuenta como error, resta 5 XP y te explica qué hay que quitar antes.</p>
          <div class="stats"><div><b>${nB}</b>pasos</div><div><b>+40</b>XP al terminar</div><div><b>+30</b>bonus sin errores</div>${save.bestUn?`<div><b>${fmt(save.bestUn)}</b>tu mejor tiempo</div>`:''}</div>
          <button class="btn" id="startBuild">Empezar desmontaje</button>`
       : `<h2>Reto: monta ${esc(TXT.sist)}</h2>
          <p class="lead">${esc(T.textos.retoMontar)} Toca las piezas en el orden correcto de montaje. Cada error resta 5 XP y te explica por qué.</p>
          <div class="stats"><div><b>${nB}</b>pasos</div><div><b>+60</b>XP al terminar</div><div><b>+40</b>bonus sin errores</div>${save.best?`<div><b>${fmt(save.best)}</b>tu mejor tiempo</div>`:''}</div>
          <button class="btn" id="startBuild">Empezar montaje</button>`;
      $('#startBuild').addEventListener('click',()=>startBuild(un));
    } else if(build.on){
      const nPl=un?nB-build.placed.size:build.placed.size;
      pane.innerHTML=`<div class="stats" style="margin-top:0"><div><b>${nPl}/${nB}</b>${un?'quitadas':'montadas'}</div><div><b id="clock">${fmt(build.time)}</b>tiempo</div><div><b>${build.errors}</b>errores</div></div>
        <div class="progress">${BUILD_IDS.map(b=>`<i class="${(un?!build.placed.has(b):build.placed.has(b))?'on':''}"></i>`).join('')}</div>
        ${build.msg?`<div class="fb ${build.msg.good?'good':'bad'}" id="fb"><strong>${esc(build.msg.t)}</strong> ${esc(build.msg.d||'')}</div>`:`<p class="sect muted">¿Qué pieza ${un?'sale':'va'} ahora? Tócala en el modelo o en la lista de arriba.</p>`}`;
    } else {
      const bonus=build.errors===0;
      pane.innerHTML=`<h2>${esc(un?TXT.desmontado:TXT.montado)}</h2>
        <p class="lead">${bonus?(un?'Desmontaje perfecto, sin forzar ni una pieza.':'Montaje perfecto, sin un solo error. Así se trabaja en un taller de élite.'):'Repite el reto para bajar el tiempo y conseguir el bonus sin errores.'}</p>
        <div class="stats"><div><b>${fmt(build.time)}</b>tiempo</div><div><b>${build.errors}</b>errores</div><div><b>+${build.gain}</b>XP</div></div>
        <button class="btn" id="again">Repetir reto</button>`;
      $('#again').addEventListener('click',()=>startBuild(un));
    }
  }
  else if(mode==='diag'){
    const c=CASES[diag.i];
    let fb='';
    if(diag.state==='good') fb=`<div class="fb good"><strong>¡Correcto!</strong> ${esc(c.ex)}</div><button class="btn" id="next">Siguiente avería</button>`;
    else if(diag.state==='bad') fb=`<div class="fb bad shake"><strong>No es esa pieza.</strong> Pista: ${esc(c.hint)}</div>`;
    pane.innerHTML=`<span class="cat">Avería ${diag.i+1} de ${CASES.length} · ${save.solved.length} resueltas</span>
      <h2>¿Qué pieza falla?</h2>
      <p class="symptom">${esc(c.s)}</p>
      ${diag.state?'':'<p class="sect muted">Toca en el modelo la pieza culpable, o elígela en la lista de arriba. +20 XP a la primera.</p>'}
      ${fb}`;
    const n=$('#next'); if(n) n.addEventListener('click',()=>{diag.i=(diag.i+1)%CASES.length; diag.tries=0; diag.state=null; selected=null; setHighlight(); renderChips(); renderPane();});
  }
}
const fmt=s=>{s=Math.round(s); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};

function onPiece(id){
  if(mode==='explore'){
    selected=id; setHighlight();
    if(!save.seen.includes(id)){save.seen.push(id); persist(); gainXP(10,'+10 XP · '+P[id].name);}
    renderChips(); renderPane();
    scrollChip(id);
  }
  else if(mode==='build'||mode==='unbuild'){
    if(!build.on || BASE.has(id)) return;
    const b=bid(id), un=mode==='unbuild';
    if(!un){
      if(build.placed.has(b)) return;
      const missing=BUILD[b].pre.filter(x=>!build.placed.has(x));
      if(missing.length){
        mistake(id,'Todavía no va '+nameOf(b)+'.',BUILD[b].why);
      } else {
        const colocar=()=>{
          build.placed.add(b);
          ORDER.filter(x=>bid(x)===b).forEach(x=>pieces[x].eT=0);
          build.msg={good:true,t:BUILD[b].name+': en su sitio.',d:BUILD[b].ok||''};
          if(build.placed.size===BUILD_IDS.length) finishBuild();
          frameTarget(); renderChips(); renderPane();
        };
        // Un paso puede tener su propio minijuego (p. ej. apretar tornillos en cruz): llama a colocar() al acabar
        if(T.paso && T.paso(api,b,colocar)===false) return;
        colocar(); return;
      }
    } else {
      if(!build.placed.has(b)) return;
      const blockers=BUILD_IDS.filter(c=>build.placed.has(c) && BUILD[c].pre.includes(b));
      if(blockers.length){
        const list=blockers.map(nameOf).join(' y ');
        mistake(id,'Todavía no sale '+nameOf(b)+'.','Antes hay que quitar '+list+'. '+(BUILD[blockers[0]].whyOut||BUILD[blockers[0]].why));
      } else {
        build.placed.delete(b);
        ORDER.filter(x=>bid(x)===b).forEach(x=>pieces[x].eT=1);
        build.msg={good:true,t:BUILD[b].name+': fuera.',d:BUILD[b].out||''};
        if(!build.placed.size) finishBuild();
      }
    }
    frameTarget(); renderChips(); renderPane();
  }
  else if(mode==='diag'){
    if(diag.state==='good') return;
    selected=id; setHighlight(); renderChips();
    const c=CASES[diag.i];
    if(c.ok.includes(id)){
      diag.state='good';
      const first=diag.tries===0, already=save.solved.includes(diag.i);
      if(!already){save.solved.push(diag.i); persist();}
      gainXP(already?0:(first?20:10), already?'¡Correcto!':(first?'+20 XP · ¡A la primera!':'+10 XP · ¡Correcto!'));
    } else { diag.tries++; diag.state='bad'; flashWrong(id); }
    renderPane();
  }
}
function mistake(id,t,d){
  build.errors++; save.xp=Math.max(0,save.xp-5); persist(); renderXP();
  build.msg={good:false,t,d}; toast('−5 XP',true); flashWrong(id);
}
function scrollChip(id){const c=document.querySelector(`.chip[data-id="${id}"]`); if(c&&c.scrollIntoView) c.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});}
let wrongT=0;
function flashWrong(id){
  pieces[id].mats.forEach(m=>{if(m.emissive && !m.userData.propio){m.emissive.setHex(0xff2020); m.emissiveIntensity=.7;}});
  clearTimeout(wrongT); wrongT=setTimeout(setHighlight,450);
}

function startBuild(un){
  if(T.cancelarPaso) T.cancelarPaso(api);
  build.on=true; build.done=false; build.un=un; build.errors=0; build.msg=null; build.time=0; build.t0=performance.now();
  build.placed=un?new Set(BUILD_IDS):new Set();
  setRunning(false); selected=null; setHighlight();
  for(const id in pieces) pieces[id].eT=(un||BASE.has(id))?0:1;
  frameTarget();
  clearInterval(build.timer);
  build.timer=setInterval(()=>{build.time=(performance.now()-build.t0)/1000; const c=$('#clock'); if(c) c.textContent=fmt(build.time);},250);
  renderChips(); renderPane();
}
function finishBuild(){
  clearInterval(build.timer); build.time=(performance.now()-build.t0)/1000;
  build.on=false; build.done=true;
  if(build.un){
    build.gain=Math.max(15,40-5*build.errors)+(build.errors===0?30:0);
    if(!save.bestUn||build.time<save.bestUn) save.bestUn=build.time;
    gainXP(build.gain,TXT.desmontado+' +'+build.gain+' XP');
  } else {
    build.gain=Math.max(20,60-5*build.errors)+(build.errors===0?40:0);
    if(!save.best||build.time<save.best) save.best=build.time;
    gainXP(build.gain,TXT.montado+' +'+build.gain+' XP');
    setTimeout(()=>setRunning(true),700);
  }
  frameTarget();
}

/* ---------- Botones de herramientas ---------- */
function setRunning(v){
  running=v; api.estado.running=v; const b=$('#btnRun'); b.setAttribute('aria-pressed',String(v));
  b.querySelector('span').textContent=v?'Parar':'Arrancar';
  b.querySelector('svg').innerHTML=v?'<rect x="4" y="3" width="3" height="10"/><rect x="9" y="3" width="3" height="10"/>':'<path d="M4 2.5v11l9-5.5z"/>';
}
$('#btnRun').addEventListener('click',()=>setRunning(!running));
$('#btnExplode').addEventListener('click',()=>{exploded=!exploded; $('#btnExplode').setAttribute('aria-pressed',String(exploded)); setExplodeAll(exploded?1:0); frameTarget();});
$('#btnXray').addEventListener('click',()=>{xray=!xray; $('#btnXray').setAttribute('aria-pressed',String(xray)); applyXray(); setHighlight();});
$('#btnCenter').addEventListener('click',()=>{view.az=V.az; view.pol=V.pol; view.zoom=1;});
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>setMode(t.dataset.mode)));

/* Mandos y marcador propios del sistema */
const readout=$('#readout'), dock=$('#dock');
if(T.mandos){dock.hidden=false; stage.classList.add('has-dock'); T.mandos(api,dock);}
/* En el móvil los mandos van debajo de la escena, para no tapar el modelo */
const movil=window.matchMedia('(max-width:899px)');
function colocarDock(){ if(dock.hidden) return; const fuera=movil.matches;
  if(fuera && dock.parentNode===stage){ stage.after(dock); dock.classList.add('fuera'); }
  else if(!fuera && dock.parentNode!==stage){ stage.appendChild(dock); dock.classList.remove('fuera'); } }
colocarDock(); if(movil.addEventListener) movil.addEventListener('change',colocarDock);

/* ---------- Bucle de animación ---------- */
function resize(){
  const w=stage.clientWidth, h=stage.clientHeight; if(!w||!h) return;
  renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage); resize();

let last=performance.now();
function loop(now){
  const dt=Math.min(.05,(now-last)/1000); last=now;
  const est=api.estado;
  est.omega+=((running?1:0)-est.omega)*Math.min(1,dt*2.5);
  if(!interacted) view.az+=dt*.12;
  const k=Math.min(1,dt*4);
  view.cx+=(viewT.cx-view.cx)*k; view.cy+=(viewT.cy-view.cy)*k; view.cz+=(viewT.cz-view.cz)*k; view.size+=(viewT.size-view.size)*k;
  let maxE=0;
  for(const id in pieces){const pc=pieces[id]; pc.e+=(pc.eT-pc.e)*Math.min(1,dt*5); pc.g.position.copy(pc.ex).multiplyScalar(pc.e); maxE=Math.max(maxE,pc.e);}
  LADOS.forEach(o=>o.g.position.x=o.k*o.dx*o.pc.e);
  est.assembled=maxE<.02;
  const rows=T.animar(api,dt,now/1000);
  if(rows && est.assembled){
    readout.hidden=false;
    readout.innerHTML=rows.map(r=>`<div data-k="${r[2]||''}"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('');
  } else readout.hidden=true;
  if(selected && mode!=='build' && mode!=='unbuild'){const pc=pieces[selected]; const pulse=.3+.2*Math.sin(now/180); pc.mats.forEach(m=>{if(m.emissive && !m.userData.propio) m.emissiveIntensity=pulse;});}
  placeCamera();
  renderer.render(scene,camera);
  requestAnimationFrame(loop);
}
applyXray(); renderXP(); setMode('explore'); requestAnimationFrame(loop);
window.__taller={api,setMode,onPiece,startBuild,save,pieces,view};
})();
