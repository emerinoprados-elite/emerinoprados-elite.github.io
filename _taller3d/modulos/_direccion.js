/* Piezas y mandos comunes de los talleres de dirección asistida (eléctrica e hidráulica): manguetas con ruedas,
   cremallera, bieletas con rótulas, columna y volante. X transversal (+X izquierda), Z hacia delante. */
window.DIR=(function(){
'use strict';
const XP=1.3, ZA=.35, ZK=0, YK=0;
function base(a,o){
  const {THREE,M,piece,add,AX}=a, R=a.R, cil=TRN.cil, SG={i:1,d:-1};
  const pos=(g,v)=>{const p=new THREE.Group(); p.position.set(...v); g.add(p); return p;};
  R.piv={i:[],d:[]};
  const piv=(g,l)=>{const p=pos(g,[SG[l]*XP,0,ZA]); R.piv[l].push(p); return p;};
  /* Ruedas y manguetas (referencia) */
  const gW=piece('ruedas',[0,0,0]);
  ['i','d'].forEach(l=>{const sg=SG[l], s=a.lado('ruedas',gW,sg,1.0), p=piv(s,l);
    add('ruedas',p,new THREE.BoxGeometry(.1,.4,.3),M(0x6f7c84,.6,.45),[sg*.08,0,0]);
    add('ruedas',p,new THREE.BoxGeometry(.06,.06,.36),M(0x6f7c84,.6,.45),[-sg*.02,0,-.2]);
    TRN.rueda(a,'ruedas',pos(p,[sg*.36,0,0]),.5,.36,sg);});
  /* Cremallera: carcasa y barra dentada que se desplaza */
  const gC=piece('cremallera',o.exCrem||[0,-1.0,0]);
  R.cremCasa=gC;
  if(!o.sinCarcasa) add('cremallera',gC,cil(.07,1.2,18),M(0x8e989e,.7,.38),[0,YK,ZK],AX);
  R.crem=pos(gC,[0,YK,ZK]); add('cremallera',R.crem,cil(.028,1.75,10),M(0x9aa4aa,.8,.32),[0,0,0],AX);
  for(let k=0;k<14;k++) add('cremallera',R.crem,new THREE.BoxGeometry(.02,.03,.06),M(0xb8c0c4,.8,.3),[.25+k*.03,.03,0]);
  [-1,1].forEach(k=>TRN.fuelle(a,'cremallera',pos(gC,[0,YK,ZK]),k>0?.6:-.78,.18,k>0?.07:.045,k>0?.045:.07,M(0x1c1f22,.1,.85)));
  /* Bieletas y rótulas: se recalculan cada fotograma entre la cremallera y el brazo de la mangueta */
  const gB=piece('bieletas',[0,-.5,-.6]); R.bie={};
  ['i','d'].forEach(l=>{const s=a.lado('bieletas',gB,SG[l],.5), b=pos(s,[0,0,0]);
    const m=add('bieletas',b,cil(.022,1,8),M(0x9aa4aa,.8,.32),[.5,0,0],AX);
    const ro=add('bieletas',b,new THREE.SphereGeometry(.05,10,8),M(0x59636a,.7,.4),[1,0,0]);
    add('bieletas',b,new THREE.SphereGeometry(.04,10,8),M(0x59636a,.7,.4),[0,0,0]);
    R.bie[l]={b,m,ro};});
  /* Columna con cardán y volante */
  const gCo=piece('columna',o.exCol||[0,.8,-.6]);
  const p0=[.42,YK+.05,ZK], p1=[.5,.55,-.45], vc=[.58,1.15,-.95];
  R.colA=TRN.entre(gCo,p0,p1); add('columna',R.colA.spin,cil(.028,R.colA.len,10),M(0x9aa4aa,.8,.32),[R.colA.len/2,0,0],AX);
  R.colB=TRN.entre(gCo,p1,vc); add('columna',R.colB.spin,cil(.034,R.colB.len*.92,10),M(0x9aa4aa,.8,.32),[R.colB.len*.46,0,0],AX);
  add('columna',gCo,new THREE.SphereGeometry(.05,10,8),M(0x59636a,.7,.4),p1);
  R.colTubo=TRN.entre(gCo,[...p1.map((v,i)=>v+(vc[i]-p1[i])*.25)],[...p1.map((v,i)=>v+(vc[i]-p1[i])*.8)]);
  R.colLen=R.colB.len;
  const gV=piece('volante',[0,1.0,-.8]);
  R.vol=TRN.entre(gV,p1,vc); const vg=new THREE.Group(); R.vol.spin.add(vg); vg.position.x=R.vol.len;
  const vm=M(0x22282c,.2,.7); const tor=new THREE.TorusGeometry(.3,.035,10,40); tor.rotateY(Math.PI/2);
  add('volante',vg,tor,vm); add('volante',vg,cil(.09,.07,16),vm,[0,0,0],AX);
  [0,2.1,-2.1].forEach(t=>add('volante',vg,new THREE.BoxGeometry(.03,.3,.05),vm,[0,Math.cos(t)*.15,Math.sin(t)*.15],[t,0,0]));
  add('volante',vg,new THREE.BoxGeometry(.04,.06,.06),M(0xff8a1f,.3,.5),[0,.3,0]);
  R.p0=p0; R.p1=p1; R.vc=vc;
}
/* Posición de la dirección con el volante en s (−1 izquierda … 1 derecha) */
function mover(a,s){
  const R=a.R, w=TRN.cinem(0,s), sh=s*.17;
  R.piv.i.forEach(g=>g.rotation.y=w.ai); R.piv.d.forEach(g=>g.rotation.y=w.ad);
  R.crem.position.x=sh;
  const giro=-s*6; R.vol.spin.rotation.x=giro; R.colA.spin.rotation.x=giro; R.colB.spin.rotation.x=giro;
  ['i','d'].forEach(l=>{const sg=l==='i'?1:-1, ang=l==='i'?w.ai:w.ad;
    const p0=new THREE.Vector3(sg*.68+sh,YK,ZK);
    const ax=-sg*.02, az=-.35, ca=Math.cos(ang), sa=Math.sin(ang);
    const p1=new THREE.Vector3(sg*XP+ax*ca+az*sa,YK,ZA-ax*sa+az*ca);
    const dv=p1.clone().sub(p0), len=dv.length(), b=R.bie[l];
    b.b.position.copy(p0); b.b.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),dv.normalize());
    b.m.scale.y=len; b.m.position.x=len/2; b.ro.position.x=len;});
  return w;
}
/* Esfuerzo en la cremallera (N) según el ángulo de las ruedas y la velocidad: aparcando cuesta mucho más */
function fuerza(ang,v){ return Math.abs(ang)*3000/(1+v/15)+120; }
/* Mandos: volante, velocidad y botones de estado */
function mandos(a,dock,t,botones){
  dock.classList.add('dock-t');
  dock.innerHTML=`<label for="vol">Volante <b id="volVal">Recto</b></label>
    <input type="range" id="vol" min="-100" max="100" value="0" aria-label="Volante, de izquierda a derecha">
    <label for="vel">Velocidad <b id="velVal">0 km/h</b></label>
    <input type="range" id="vel" min="0" max="130" value="0" aria-label="Velocidad del coche">
    <div class="btns">${botones.map(b=>`<button type="button" data-b="${b.id}">${b.label}</button>`).join('')}</div>`;
  const q=s=>dock.querySelector(s);
  q('#vol').addEventListener('input',e=>{const v=+e.target.value; t.steerT=Math.abs(v)<4?0:v/100; q('#volVal').textContent=Math.abs(v)<4?'Recto':(v<0?'Izquierda ':'Derecha ')+Math.round(Math.abs(v)*5.4)+'°';});
  q('#vel').addEventListener('input',e=>{t.v=+e.target.value; q('#velVal').textContent=t.v+' km/h';});
  const marcar=()=>dock.querySelectorAll('[data-b]').forEach(b=>{const on=!!t[b.dataset.b]; b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on));});
  dock.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{const bt=botones.find(x=>x.id===b.dataset.b); t[bt.id]=!t[bt.id]; marcar(); if(bt.toast) a.toast(bt.toast(t[bt.id]));}));
  marcar();
}
return {base,mover,fuerza,mandos,XP,ZA};
})();
