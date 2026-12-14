/* Piezas y cinemática comunes de los talleres de transmisión (tracción delantera, propulsión trasera y 4x4).
   Ejes del coche: X transversal (+X = lado izquierdo), Y arriba, Z longitudinal (+Z = delante).
   Las ruedas y los palieres giran sobre X; los árboles de transmisión sobre Z. */
window.TRN = (function(){
'use strict';

/* Medidas reales del coche para la cinemática (no del dibujo) */
const COCHE={L:2.6, T:1.52, r:.31};
const DELTA=.55;            // giro máximo de la rueda interior (rad)
const LENTO=.06;            // la animación va más despacio que la realidad para que se vea girar
const rad=rpm=>rpm*2*Math.PI/60*LENTO;
const rpmDe=kmh=>kmh/3.6/COCHE.r*60/(2*Math.PI);

/* Velocidad de cada rueda (rpm) con el coche a v km/h, volante s (-1 izquierda … 1 derecha). */
function cinem(v,s){
  const w=rpmDe(v), {L,T}=COCHE;
  if(Math.abs(s)<.01) return {fi:w,fd:w,ti:w,td:w,ai:0,ad:0,Rc:Infinity};
  const dIn=Math.abs(s)*DELTA, Ri=L/Math.tan(dIn), Rc=Ri+T/2, Ro=Rc+T/2;
  const fIn=Math.hypot(Ri,L)/Rc, fOut=Math.hypot(Ro,L)/Rc, tIn=Ri/Rc, tOut=Ro/Rc;
  const aIn=dIn, aOut=Math.atan(L/Ro);
  // giro a la derecha (s>0): las ruedas derechas van por dentro
  if(s>0) return {fi:w*fOut,fd:w*fIn,ti:w*tOut,td:w*tIn,ai:-aOut,ad:-aIn,Rc};
  return {fi:w*fIn,fd:w*fOut,ti:w*tIn,td:w*tOut,ai:aIn,ad:aOut,Rc};
}

/* Grupo alineado entre dos puntos: su eje X local va de p1 a p2. Devuelve {g, spin, len}. */
function entre(parent,p1,p2){
  const a=new THREE.Vector3(...p1), b=new THREE.Vector3(...p2), d=b.clone().sub(a), len=d.length();
  const g=new THREE.Group(); g.position.copy(a);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),d.normalize()); parent.add(g);
  const spin=new THREE.Group(); g.add(spin);
  return {g,spin,len};
}
const cil=(r,l,seg)=>new THREE.CylinderGeometry(r,r,l,seg||16);

/* Fuelle de goma: pliegues a lo largo de X, de x0 a x0+len, de radio r0 a r1 */
function fuelle(a,piece,parent,x0,len,r0,r1,mat){
  const pts=[], n=7;
  for(let i=0;i<=n*2;i++){const t=i/(n*2), r=r0+(r1-r0)*t+(i%2?.025:0); pts.push(new THREE.Vector2(r,t*len));}
  const g=new THREE.LatheGeometry(pts,24); g.rotateZ(-Math.PI/2); g.translate(x0,0,0);
  return a.add(piece,parent,g,mat);
}

/* Rueda: neumático y llanta, eje X, centrada en el origen */
function rueda(a,piece,parent,R,W,lado){
  const {M,add,ring,AX}=a;
  const tyre=M(0x141719,.05,.85), rim=M(0xb8c0c4,.85,.25), dark=M(0x59636a,.7,.4);
  const tg=new THREE.TorusGeometry(R-W*.3,W*.36,14,40); tg.rotateY(Math.PI/2); tg.scale(1.15,1,1);
  add(piece,parent,tg,tyre);
  add(piece,parent,ring(R*.62,R*.7,W*.8,40),rim,[0,0,0],AX);
  add(piece,parent,cil(R*.2,.06,20),rim,[-lado*W*.18,0,0],AX);
  for(let k=0;k<5;k++){const t=k/5*Math.PI*2; add(piece,parent,new THREE.BoxGeometry(.04,R*.45,.07),rim,[-lado*W*.18,Math.cos(t)*R*.4,Math.sin(t)*R*.4],[t,0,0]);}
  for(let k=0;k<4;k++){const t=k/4*Math.PI*2+.4; add(piece,parent,cil(.022,.09,8),dark,[-lado*W*.22,Math.cos(t)*R*.13,Math.sin(t)*R*.13],AX);}
}

/* Cruceta: cruz con cuatro casquillos y las dos horquillas, eje del árbol en X local */
function cruceta(a,piece,parent,mat,yokeMat){
  const {M,add}=a, cap=M(0x6e787e,.75,.4);
  add(piece,parent,cil(.035,.26,10),mat,[0,0,0]);
  add(piece,parent,cil(.035,.26,10),mat,[0,0,0],[Math.PI/2,0,0]);
  [[0,.13,0],[0,-.13,0]].forEach(p=>add(piece,parent,cil(.05,.05,12),cap,p));
  [[0,0,.13],[0,0,-.13]].forEach(p=>add(piece,parent,cil(.05,.05,12),cap,p,[Math.PI/2,0,0]));
  // horquilla de cada lado (una en Y y otra en Z)
  [[-1,'y'],[1,'z']].forEach(([sd,ax])=>{
    [-1,1].forEach(k=>{const p=ax==='y'?[sd*.07,k*.15,0]:[sd*.07,0,k*.15]; add(piece,parent,new THREE.BoxGeometry(.16,ax==='y'?.04:.09,ax==='y'?.09:.04),yokeMat||mat,p);});
  });
}

/* Diferencial abierto: caja de satélites que gira sobre X, dos satélites (eje Y) y dos planetarios (eje X).
   Devuelve {caja, sats:[], pl:{i,d}} — pl.i en +X (izquierda), pl.d en −X. */
function diferencial(a,piece,parent,esc){
  const {M,add,ring,AX}=a, s=esc||1;
  const caseM=M(0x8e989e,.75,.38), satM=M(0xd9a441,.6,.35), plaM=M(0xe0b45a,.6,.35);
  const caja=new THREE.Group(); parent.add(caja);
  add(piece,caja,ring(.17*s,.21*s,.05*s,32),caseM,[.17*s,0,0],AX);
  add(piece,caja,ring(.17*s,.21*s,.05*s,32),caseM,[-.17*s,0,0],AX);
  [-1,1].forEach(k=>add(piece,caja,new THREE.BoxGeometry(.36*s,.05*s,.06*s),caseM,[0,0,k*.19*s]));
  add(piece,caja,cil(.025*s,.36*s,10),M(0x9aa4aa,.8,.32),[0,0,0]);
  const sats=[-1,1].map(k=>{const g=new THREE.Group(); g.position.y=k*.11*s; caja.add(g);
    add(piece,g,new THREE.CylinderGeometry(.05*s,.09*s,.07*s,14),satM,[0,0,0],[k>0?0:Math.PI,0,0]);
    for(let j=0;j<8;j++){const t=j/8*Math.PI*2; add(piece,g,new THREE.BoxGeometry(.02*s,.06*s,.035*s),satM,[Math.cos(t)*.075*s,0,Math.sin(t)*.075*s],[0,-t,0]);}
    return g;});
  const pl={};
  [['i',1],['d',-1]].forEach(([n,k])=>{const g=new THREE.Group(); g.position.x=k*.11*s; parent.add(g);
    add(piece,g,new THREE.CylinderGeometry(.06*s,.11*s,.07*s,16),plaM,[0,0,0],[0,0,k>0?Math.PI/2:-Math.PI/2]);
    add(piece,g,cil(.035*s,.12*s,10),M(0x9aa4aa,.8,.32),[k*.08*s,0,0],AX);
    pl[n]=g;});
  return {caja,sats,pl};
}

/* Corona cónica (grupo de propulsión): anillo sobre X con dientes en la cara −X·lado. */
function corona(a,piece,parent,rIn,rOut,z,mat,lado){
  const {add,ring,AX}=a;
  add(piece,parent,ring(rIn*.55,rOut,.06,48),mat,[0,0,0],AX);
  for(let k=0;k<z;k++){const t=k/z*Math.PI*2, r=(rIn+rOut)/2;
    add(piece,parent,new THREE.BoxGeometry(.06,rOut-rIn,.035),mat,[-lado*.05,Math.cos(t)*r,Math.sin(t)*r],[t,0,0]);}
}
/* Piñón de ataque cónico: eje a lo largo de X local (se coloca con entre()), r0 en x=0, r1 en x=len */
function pinon(a,piece,parent,r0,r1,len,z,mat){
  const {add}=a;
  const g=new THREE.CylinderGeometry(r1*.8,r0*.8,len,20); g.rotateZ(-Math.PI/2); g.translate(len/2,0,0);
  add(piece,parent,g,mat);
  for(let k=0;k<z;k++){const t=k/z*Math.PI*2, r=(r0+r1)/2;
    add(piece,parent,new THREE.BoxGeometry(len*.95,.04,.035),mat,[len/2,Math.cos(t)*r,Math.sin(t)*r],[t,0,0]);}
}

/* Mandos: acelerador, volante y botones de estado */
function mandos(a,dockEl,botones){
  dockEl.classList.add('dock-t');
  dockEl.innerHTML=`<label for="acel">Acelerador <b id="acelVal">30 %</b></label>
    <input type="range" id="acel" min="0" max="100" value="30" aria-label="Acelerador">
    <label for="vol">Volante <b id="volVal">Recto</b></label>
    <input type="range" id="vol" min="-100" max="100" value="0" aria-label="Volante, de izquierda a derecha">
    <div class="btns">${botones.map(b=>`<button type="button" data-b="${b.id}" aria-pressed="false">${b.label}</button>`).join('')}</div>`;
  const t=a.tr, q=s=>dockEl.querySelector(s);
  q('#acel').addEventListener('input',e=>{t.thr=e.target.value/100; q('#acelVal').textContent=e.target.value+' %';});
  q('#vol').addEventListener('input',e=>{const v=+e.target.value; t.steer=Math.abs(v)<6?0:v/100;
    q('#volVal').textContent=Math.abs(v)<6?'Recto':(v<0?'Izquierda ':'Derecha ')+Math.abs(v)+' %';});
  const marcar=()=>dockEl.querySelectorAll('[data-b]').forEach(b=>{const bt=botones.find(x=>x.id===b.dataset.b), on=bt.grupo?t[bt.grupo]===bt.id:!!t[bt.id]; b.setAttribute('aria-pressed',String(on)); b.classList.toggle('on',on);});
  marcar();
  dockEl.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.b, bt=botones.find(x=>x.id===id);
    if(bt.grupo){ if(t[bt.grupo]===id && !bt.repite) return; if(bt.antes && bt.antes(id)===false) return; t[bt.grupo]=id; marcar(); if(bt.toast) a.toast(bt.toast(true)); return; }
    if(bt.antes && bt.antes(!t[id])===false) return; t[id]=!t[id]; marcar();
    if(bt.toast) a.toast(bt.toast(t[id]));
  }));
}

/* El suelo pasa por debajo del coche y gira en las curvas (1 unidad del dibujo = 0,62 m). S guarda la posición. */
function suelo(a,S,w,d,s){
  const ds=rad((w.ti+w.td)/2)*d*.5; if(!(ds>0)||!a.grid) return;
  S.yaw=(S.yaw||0)+(isFinite(w.Rc)?ds/(w.Rc/.62)*Math.sign(s):0);
  const g=a.grid, cy=Math.cos(S.yaw), sy=Math.sin(S.yaw);
  S.lx=(S.lx||0)+ds*sy; S.lz=(S.lz||0)-ds*cy;
  S.lx=((S.lx%1)+1)%1; S.lz=((S.lz%1)+1)%1;
  g.rotation.y=S.yaw; g.position.x=S.lx*cy+S.lz*sy; g.position.z=-S.lx*sy+S.lz*cy;
}
const fmtRpm=r=>Math.round(Math.abs(r)/10)*10+' rpm';
const kmh=v=>Math.round(v)+' km/h';

return {COCHE,cinem,rad,rpmDe,entre,cil,fuelle,rueda,cruceta,diferencial,corona,pinon,mandos,suelo,fmtRpm,kmh};
})();
