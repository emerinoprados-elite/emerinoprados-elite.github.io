/* Piezas comunes para cajas de cambios y transmisiones: engranajes por código,
   engrane con la fase correcta y mecanismo de cambio de marcha con palanca en H. */
window.ENG = (function(){
'use strict';

/* Engranaje recto: z dientes, módulo m, ancho w. Eje a lo largo de X, centrado.
   El diente k queda en el ángulo 2πk/z del plano YZ (medido de +Y hacia +Z). */
function gearGeo(z,m,w,hole){
  const r=m*z/2, ra=r+m, rf=Math.max(r-1.25*m,.02), p=2*Math.PI/z;
  const s=new THREE.Shape();
  for(let k=0;k<z;k++){
    const c=Math.PI/2+k*p;
    const pts=[[rf,c-p*.5],[rf,c-p*.27],[ra,c-p*.13],[ra,c+p*.13],[rf,c+p*.27]];
    pts.forEach(([rr,aa],i)=>{const x=rr*Math.cos(aa), y=rr*Math.sin(aa); (k===0&&i===0)?s.moveTo(x,y):s.lineTo(x,y);});
  }
  s.closePath();
  if(hole){const h=new THREE.Path(); h.absarc(0,0,hole,0,Math.PI*2,true); s.holes.push(h);}
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false,curveSegments:6});
  g.translate(0,0,-w/2); g.rotateY(Math.PI/2);
  return g;
}

/* Ángulo de B para que engrane con A. alpha = dirección de A hacia B en el plano YZ (atan2(dz,dy)). */
function fase(thA,zA,zB,alpha){ return (alpha+Math.PI-Math.PI/zB)-(zA/zB)*(thA-alpha); }
function dir(a,b){ return Math.atan2(b[1]-a[1],b[0]-a[0]); }   // puntos [y,z]

/* Cambio de marcha: saca la marcha, cruza la palanca y mete la nueva.
   cfg.marchas: {g:{sel,lado,rel,palanca:[px,pz]}}, cfg.selectores: [nombres] */
function Cambio(cfg){
  this.cfg=cfg; this.sel={}; cfg.selectores.forEach(n=>this.sel[n]=0);
  this.cur='N'; this.target='N'; this.fase='quieto'; this.t=0;
  this.lev=[0,0]; this.sync=false;
}
Cambio.prototype.pedir=function(g){ if(g===this.target && this.fase==='quieto') return; this.target=g; this.fase='sacar'; this.cur='N'; };
Cambio.prototype.update=function(dt,hooks){
  const c=this.cfg, mv=(v,t,sp)=>v+Math.max(-sp*dt,Math.min(sp*dt,t-v));
  const tg=c.marchas[this.target]||{palanca:[0,0]};
  this.sync=false;
  if(this.fase==='sacar'){
    let quiet=true;
    for(const n in this.sel){this.sel[n]=mv(this.sel[n],0,5); if(Math.abs(this.sel[n])>.001) quiet=false;}
    this.lev[0]=mv(this.lev[0],0,5);
    if(quiet && Math.abs(this.lev[0])<.001){ this.fase=this.target==='N'?'cruzar0':'cruzar'; }
  } else if(this.fase==='cruzar'||this.fase==='cruzar0'){
    this.lev[1]=mv(this.lev[1],this.fase==='cruzar0'?0:tg.palanca[1],4);
    if(Math.abs(this.lev[1]-(this.fase==='cruzar0'?0:tg.palanca[1]))<.001){
      if(this.fase==='cruzar0'){this.fase='quieto'; this.cur='N';}
      else {this.fase='meter'; this.t=0; if(hooks.antes && hooks.antes(this.target)===false){this.target='N'; this.fase='cruzar0';}}
    }
  } else if(this.fase==='meter'){
    const v=this.sel[tg.sel], goal=tg.lado;
    if(c.sincro && Math.abs(v)>=.45 && this.t<.3){ this.t+=dt; this.sync=true; if(hooks.sincro) hooks.sincro(this.target,dt); }
    else this.sel[tg.sel]=mv(v,goal,4);
    this.lev[0]=this.sel[tg.sel]/goal*tg.palanca[0];
    if(Math.abs(this.sel[tg.sel]-goal)<.001){ this.fase='quieto'; this.cur=this.target; if(hooks.metida) hooks.metida(this.cur); }
  }
  return this;
};

/* Mandos: botones en H y punto muerto */
function dock(a,dockEl,rejilla,onPick){
  dockEl.classList.add('dock-h');
  dockEl.innerHTML=`<label>Palanca de cambios <b id="marchaVal">N</b></label>
    <div class="hgrid">${rejilla.map(f=>f.map(g=>g?`<button type="button" data-g="${g}">${g}</button>`:'<span></span>').join('')).join('')}</div>
    <button type="button" data-g="N" class="neutro">N</button>`;
  dockEl.querySelector('.hgrid').style.gridTemplateColumns=`repeat(${rejilla[0].length},1fr)`;
  dockEl.querySelectorAll('button[data-g]').forEach(b=>b.addEventListener('click',()=>onPick(b.dataset.g)));
  return g=>{dockEl.querySelectorAll('button[data-g]').forEach(b=>b.classList.toggle('on',b.dataset.g===g)); dockEl.querySelector('#marchaVal').textContent=g==='N'?'N':(g==='R'?'R':g+'ª');};
}

/* Materiales de los engranajes: se iluminan en naranja los que transmiten el par */
function brillos(a){
  const lista=[];
  return {
    mat(piece,color,metal,rough){const m=a.M(color,metal==null?.75:metal,rough==null?.32:rough); m.userData.propio=true; a.pieces[piece].mats.add(m); lista.push({m,piece}); return m;},
    update(enFlujo,now){
      const sel=a.estado.selected, pulse=.3+.2*Math.sin(now*5.5);
      lista.forEach(o=>{
        if(o.piece===sel){o.m.emissive.setHex(0xff7a10); o.m.emissiveIntensity=pulse;}
        else if(enFlujo.has(o.m)){o.m.emissive.setHex(0xff6a00); o.m.emissiveIntensity=.55;}
        else o.m.emissiveIntensity=0;
      });
    }
  };
}


/* Sincronizador: buje estriado con tres chavetas, anillos de bronce y desplazable con su garganta.
   lados: [-1,1] (doble) o [-1] / [1] (simple). Devuelve el desplazable (se mueve en X). */
function sincro(a,piece,parent,x,lados,sleeveMat){
  const {M,add,ring,AX}=a;
  const hubM=M(0x6e787e,.75,.4), bronze=M(0xc08a4a,.7,.35), keyM=M(0x4d585e,.7,.4);
  add(piece,parent,ring(.08,.2,.12,32),hubM,[x,0,0],AX);
  lados.forEach(sd=>add(piece,parent,ring(.165,.215,.035,32),bronze,[x+sd*.09,0,0],AX));
  for(let k=0;k<3;k++){const ang=k/3*Math.PI*2; add(piece,parent,new THREE.BoxGeometry(.1,.03,.04),keyM,[x,Math.cos(ang)*.215,Math.sin(ang)*.215],[ang,0,0]);}
  const sl=new THREE.Group(); sl.position.x=x; parent.add(sl);
  add(piece,sl,ring(.22,.3,.04,36),sleeveMat,[-.045,0,0],AX);
  add(piece,sl,ring(.22,.26,.06,36),sleeveMat,[0,0,0],AX);
  add(piece,sl,ring(.22,.3,.04,36),sleeveMat,[.045,0,0],AX);
  add(piece,sl,gearGeo(40,.011,.13,.2),sleeveMat,[0,0,0]);
  return sl;
}
/* Piñón loco: dentado, cono de sincronización y corona de dientes de acoplamiento hacia el sincronizador (side ±1). */
function loco(a,piece,parent,x,z,m,w,side,mat){
  const {M,add,AX}=a;
  const o=new THREE.Group(); o.position.x=x; parent.add(o);
  add(piece,o,gearGeo(z,m,w,.08),mat);
  if(side){
    add(piece,o,gearGeo(40,.011,.035,.08),M(0xa9b2b7,.85,.25),[side*(w/2+.018),0,0]);
    const cone=new THREE.Mesh(new THREE.CylinderGeometry(.15,.175,.05,28,1,true),M(0x8e989e,.85,.25)); cone.rotation.set(0,0,side>0?-Math.PI/2:Math.PI/2); cone.position.x=side*(w/2+.06); cone.userData.piece=piece; o.add(cone);
  }
  return o;
}

const rpm=(w,W)=>(w<0?'−':'')+Math.round(Math.abs(w)/W*1500/10)*10+' rpm';
const coma=n=>n.toFixed(2).replace('.',',');

return {gearGeo,fase,dir,Cambio,dock,brillos,rpm,coma,sincro,loco};
})();
