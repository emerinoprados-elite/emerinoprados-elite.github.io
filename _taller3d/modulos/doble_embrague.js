/* Taller 3D del doble embrague (caja pilotada DCT): dos embragues multidisco en baño de aceite, uno dentro del otro.
   K1 mueve el eje macizo (marchas impares) y K2 el eje hueco (marchas pares). La mecatrónica preselecciona la
   siguiente marcha en el eje libre y cambia pasando el par de un embrague al otro sin cortar la tracción.
   Eje del embrague a lo largo de X: motor en −X, caja en +X. */
window.TALLER = {
clave:'taller3d-doble-embrague-v1',
textos:{
  sist:'el doble embrague', montado:'¡Doble embrague montado!', desmontado:'¡Doble embrague desmontado!',
  intro:'Doble embrague de una caja pilotada: dos embragues de discos en aceite, uno dentro del otro. K1 mueve el eje de las marchas impares y K2 el de las pares. Pon D y acelera: verás que el eje libre ya lleva metida la marcha siguiente y que el cambio es pasar el par de un embrague al otro.',
  ayuda:'Activa <b>Cámara lenta</b> para ver el cruce de los dos embragues en cada cambio. Con <b>+</b> y <b>−</b> cambias tú (modo manual). Pulsa <b>Despiece</b> para separar los paquetes de discos y <b>Rayos X</b> para ver dentro.',
  retoMontar:'Solo quedan la campana de la caja y el volante bimasa en el motor.'
},

CAT:{
  embragues:{label:'Embragues',color:'#ff8a1f',risk:'El módulo de embrague pesa y se monta con útiles del fabricante que fijan su posición axial: sin ellos queda mal ajustado. No separes los paquetes de discos a mano.'},
  ejes:{label:'Ejes de entrada',color:'#5fd3e6',risk:'Al sacar los ejes sale aceite de la caja: recógelo como residuo peligroso. Cambia los retenes cada vez que se desmontan.'},
  control:{label:'Mecatrónica y aceite',color:'#ffd04a',risk:'Desconecta la batería antes de soltar la mecatrónica y protégela de la electricidad estática. Usa solo el aceite que indica el fabricante y llena con el motor en marcha y a la temperatura indicada.'},
  motor:{label:'Lado del motor',color:'#c3ccd0',risk:'Caja apoyada en gato de transmisiones y motor sujeto antes de separarlos. Los tornillos del volante bimasa son de un solo uso.'}
},
P:{
  campana:{name:'Campana y carcasa de la caja',cat:'motor',
    fn:'Envuelve el doble embrague y une la caja al motor. En este tipo de embrague todo trabaja en baño de aceite, que refrigera los discos.',
    dato:'Aquí es la referencia. Una mancha de aceite entre el motor y la caja indica un retén de los ejes o de la tapa del embrague.'},
  volanteBimasa:{name:'Volante bimasa',cat:'motor',
    fn:'Va atornillado al cigüeñal. Sus dos masas, unidas por muelles en arco, absorben las vibraciones del motor antes de que lleguen a los embragues.',
    dato:'Gastado, traquetea al arrancar y al parar el motor. No se repara: se mide su juego con el procedimiento del fabricante y se cambia.'},
  arrastre:{name:'Carcasa de arrastre',cat:'embragues',
    fn:'Recibe el giro del volante y lo lleva a los discos de acero de los dos embragues. Gira siempre con el motor.',
    dato:'Se une al volante bimasa por un dentado. Con holgura en ese dentado se oye un clac al pasar de acelerar a soltar.'},
  k1:{name:'Embrague K1 (impares)',cat:'embragues',
    fn:'Paquete interior de discos: unos giran con el motor y otros con el eje macizo. Al apretarlo, mueve las marchas 1, 3, 5 y 7.',
    dato:'Es el que arranca el coche, porque la 1.ª es impar: por eso suele ser el que más se calienta y se gasta. La centralita adapta su punto de agarre.'},
  k2:{name:'Embrague K2 (pares)',cat:'embragues',
    fn:'Paquete exterior de discos que mueve el eje hueco: marchas 2, 4, 6, 8 y la marcha atrás.',
    dato:'Si un embrague falla, la caja entra en modo de emergencia usando solo las marchas del otro.'},
  pistones:{name:'Pistones de mando',cat:'embragues',
    fn:'Un pistón anular para cada embrague. El aceite a presión de la mecatrónica lo empuja y aprieta su paquete de discos; un muelle lo devuelve al soltar.',
    dato:'Con la presión justa, el embrague patina lo necesario para arrancar suave. Si una junta del pistón pierde, ese embrague patina.'},
  eje1:{name:'Eje primario macizo (impares)',cat:'ejes',
    fn:'Eje interior, unido a K1. Lleva los piñones de las marchas impares.',
    dato:'Pasa por dentro del eje hueco. Su sensor de régimen le dice a la mecatrónica a qué velocidad gira.'},
  eje2:{name:'Eje primario hueco (pares)',cat:'ejes',
    fn:'Eje exterior, unido a K2. Lleva los piñones de las marchas pares y de la marcha atrás. Gira alrededor del eje macizo.',
    dato:'Entre los dos ejes hay rodamientos de agujas y retenes: si fallan, pasa aceite de un lado al otro o se oye un zumbido.'},
  sensores:{name:'Sensores de régimen',cat:'control',
    fn:'Uno en cada eje de entrada. La mecatrónica compara su giro con el del motor para saber cuánto patina cada embrague.',
    dato:'Si una señal falla, la caja no sabe qué pasa en ese eje y se queda en las marchas del otro, con el testigo encendido.'},
  bomba:{name:'Bomba de aceite',cat:'control',
    fn:'La mueve el motor. Da el aceite a presión para los pistones de los embragues y para refrigerar los discos.',
    dato:'Con el aceite viejo o el filtro obstruido baja la presión: los cambios se vuelven lentos o bruscos.'},
  mecatronica:{name:'Mecatrónica',cat:'control',
    fn:'Centralita y bloque de electroválvulas en una sola pieza. Decide la marcha, preselecciona la siguiente en el eje libre y reparte la presión entre K1 y K2 durante el cambio.',
    dato:'Después de cambiarla, o de cambiar los embragues, hay que hacer el aprendizaje de los puntos de agarre con el equipo de diagnosis.'}
},
ORDER:['campana','volanteBimasa','arrastre','k1','k2','pistones','eje1','eje2','sensores','bomba','mecatronica'],
BASE:['campana','volanteBimasa'],
BUILD:{
  eje1:{name:'Eje primario macizo',pre:[],why:''},
  eje2:{name:'Eje primario hueco',pre:['eje1'],why:'El eje hueco se monta sobre el macizo: primero tiene que estar el eje macizo.',
    whyOut:'El eje hueco rodea al macizo: hasta que no sale el hueco, el macizo no sale.'},
  pistones:{name:'Pistones de mando',pre:['eje2'],why:'Los pistones y sus pasos de aceite van en el cubo central, sobre los ejes de entrada.',
    whyOut:'Los pistones van sobre los ejes de entrada.'},
  k1:{name:'Embrague K1',pre:['pistones'],why:'El paquete de K1 se apoya en su pistón y se estría en el eje macizo.',
    whyOut:'K1 está apoyado en su pistón.'},
  k2:{name:'Embrague K2',pre:['k1'],why:'K2 es el paquete exterior: rodea a K1, así que va después.',
    whyOut:'K2 rodea a K1: primero sale K2.'},
  arrastre:{name:'Carcasa de arrastre',pre:['k2'],why:'La carcasa cierra los dos paquetes de discos: tienen que estar los dos dentro. Luego se mide su posición con el útil antes de unir la caja al motor.',
    whyOut:'La carcasa de arrastre tapa los dos embragues.'},
  sensores:{name:'Sensores de régimen',pre:['eje1','eje2'],why:'Cada sensor lee el dentado de su eje: tienen que estar los dos ejes.',
    whyOut:'Los sensores leen el dentado de los ejes: se sacan antes para no dañarlos.'},
  bomba:{name:'Bomba de aceite',pre:[],why:''},
  mecatronica:{name:'Mecatrónica',pre:['pistones','bomba','sensores'],why:'La mecatrónica recibe el aceite de la bomba, lo manda a los pistones y se enchufa a los sensores: van antes.',
    whyOut:'La mecatrónica está conectada a la bomba, a los pistones y a los sensores.',
    ok:'Después hay que hacer el aprendizaje de los puntos de agarre con el equipo de diagnosis.'}
},
CASES:[
  {s:'Al arrancar desde parado el coche tiembla y el motor sube de vueltas, y en 3.ª también patina; en 2.ª y 4.ª va bien.',ok:['k1'],
   hint:'Falla solo en las marchas impares.',
   ex:'Embrague K1 gastado o patinando: mueve la 1.ª, la 3.ª, la 5.ª y la 7.ª. Antes de cambiarlo, prueba el aprendizaje de los puntos de agarre.'},
  {s:'Al pasar a 2.ª, 4.ª o 6.ª el motor se embala un momento; las impares entran perfectas.',ok:['k2'],
   hint:'Falla solo en las marchas pares.',
   ex:'Embrague K2 patinando: mueve las marchas pares y la marcha atrás.'},
  {s:'Testigo de la caja encendido: solo entran 1.ª y 3.ª, sin marcha atrás. La diagnosis marca la señal del eje de las marchas pares.',ok:['sensores'],
   hint:'La mecatrónica no sabe a qué velocidad gira un eje.',
   ex:'Sensor de régimen del eje hueco averiado: sin esa señal, la caja anula las marchas pares y funciona en modo de emergencia.'},
  {s:'Cambios lentos y bruscos, sobre todo en frío, y un zumbido que sube con las vueltas del motor.',ok:['bomba'],
   hint:'A los pistones no les llega bien el aceite a presión.',
   ex:'Presión de aceite baja: bomba gastada o filtro obstruido. Revisa también el nivel y el estado del aceite.'},
  {s:'Tras cambiar el kit de embragues, el coche da tirones al arrancar y engancha de golpe.',ok:['mecatronica'],
   hint:'Las piezas son nuevas, pero ¿quién decide cuánto apretar?',
   ex:'Falta el aprendizaje de los puntos de agarre: la mecatrónica sigue con los valores del embrague viejo. Se hace con el equipo de diagnosis.'},
  {s:'Traqueteo metálico al arrancar y al parar el motor, y vibración a pocas vueltas.',ok:['volanteBimasa'],
   hint:'Hay una pieza con dos masas y muelles.',
   ex:'Volante bimasa con juego excesivo. Se comprueba con el procedimiento del fabricante y se cambia.'},
  {s:'Clac metálico entre el motor y la caja cada vez que pasas de acelerar a soltar el acelerador.',ok:['arrastre','volanteBimasa'],
   hint:'Algo tiene holgura entre el motor y los embragues.',
   ex:'Dentado entre el volante bimasa y la carcasa de arrastre gastado: la holgura golpea al cambiar el sentido del par.'},
  {s:'K1 patina aunque es nuevo y la presión que manda la mecatrónica es correcta.',ok:['pistones'],
   hint:'La presión sale bien pero no llega a apretar los discos.',
   ex:'Junta del pistón de K1 dañada al montar: se escapa el aceite y el paquete no se aprieta del todo.'}
],

vista:{origen:[-.5,0,0], suelo:-1.0, az:.75, pol:1.18,
  centro:[0,.05], tam:2.3,
  despiece:{centro:[.3,.55], tam:3.7}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={}; a.R=R;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), cil=TRN.cil;
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const marca=(id,g,r,x,mat)=>add(id,g,new THREE.BoxGeometry(.03,.05,.05),mat||M(0xf2f2f2,.2,.5),[x,r,0]);

  /* Campana y carcasa (cristal) */
  const gC=piece('campana',[0,0,-1.8]);
  const cg=new THREE.CylinderGeometry(.8,.8,.95,40,1,true); cg.rotateZ(Math.PI/2);
  glass('campana',gC,cg,[.02,0,0]); edges(gC,new THREE.CylinderGeometry(.8,.8,.95,24,1,true).rotateZ(Math.PI/2),[.02,0,0],null,.25);
  const bx=new THREE.BoxGeometry(1.4,1.2,1.0); glass('campana',gC,bx,[1.18,-.05,0]); edges(gC,bx,[1.18,-.05,0],null,.3);

  /* Volante bimasa (gira con el motor) */
  const gV=piece('volanteBimasa',[-1.9,0,0]);
  R.vol=pos(gV,[-.55,0,0]);
  add('volanteBimasa',R.vol,ring(.12,.66,.06,48),M(0x8e989e,.75,.38),[0,0,0],AX);
  add('volanteBimasa',R.vol,ring(.2,.6,.05,48),M(0x6e787e,.75,.4),[.08,0,0],AX);
  [0,Math.PI].forEach(t0=>{const tg=new THREE.TorusGeometry(.48,.035,8,24,Math.PI*.8); tg.rotateY(Math.PI/2); const m=add('volanteBimasa',R.vol,tg,M(0xff8a1f,.4,.45),[.04,0,0]); m.rotation.x=t0+.3;});
  marca('volanteBimasa',R.vol,.62,-.04);

  /* Carcasa de arrastre: tambor exterior, tambor interior y tapa (giran con el motor) */
  const gA=piece('arrastre',[-1.25,0,0]);
  R.arr=pos(gA,[0,0,0]);
  const t1=new THREE.CylinderGeometry(.64,.64,.5,40,1,true); t1.rotateZ(Math.PI/2);
  add('arrastre',R.arr,t1,M(0x8fd3e3,.2,.3,{transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}),[-.05,0,0]);
  edges(R.arr,new THREE.CylinderGeometry(.64,.64,.5,20,1,true).rotateZ(Math.PI/2),[-.05,0,0],null,.35);
  add('arrastre',R.arr,ring(.08,.66,.04,48),M(0x8e989e,.7,.4),[-.32,0,0],AX);
  const t2=new THREE.CylinderGeometry(.385,.385,.4,32,1,true); t2.rotateZ(Math.PI/2);
  add('arrastre',R.arr,t2,M(0x8fd3e3,.2,.3,{transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}),[-.1,0,0]);
  marca('arrastre',R.arr,.66,-.05);

  /* Paquetes de discos: los de acero giran con el motor y los de fricción con su eje */
  const XS=[-.2,-.155,-.11,-.065,-.02,.025,.07];
  const pack=(id,rIn,rOut,col)=>{
    const ext=new THREE.Group(), int=new THREE.Group(), gp=piece(id,id==='k1'?[-.15,0,0]:[-.7,0,0]);
    gp.add(ext); gp.add(int);
    const fr=G.mat(id,col,.3,.7);
    XS.forEach((x,j)=>{ if(j%2===0){ add(id,ext,ring(rIn+.02,rOut,.022,40),M(0xc8d0d4,.85,.3),[x,0,0],AX); marca(id,ext,rOut-.01,x,M(0x22282c,.3,.6)); }
      else { add(id,int,ring(rIn,rOut-.02,.03,40),fr,[x,0,0],AX); marca(id,int,rIn+.03,x,M(0xf2f2f2,.2,.5)); } });
    // portadiscos interior, unido a su eje
    const c=new THREE.CylinderGeometry(rIn-.01,rIn-.01,.34,28,1,true); c.rotateZ(Math.PI/2);
    add(id,int,c,M(0x6e787e,.7,.4,{side:THREE.DoubleSide}),[-.06,0,0]);
    return {gp,ext,int,fr};
  };
  R.k1=pack('k1',.2,.36,0xc9b27a);
  R.k2=pack('k2',.4,.6,0x9fd4e0);
  add('k1',R.k1.int,ring(.05,.2,.03,28),M(0x6e787e,.7,.4),[.26,0,0],AX);
  add('k2',R.k2.int,ring(.09,.4,.03,36),M(0x6e787e,.7,.4),[.36,0,0],AX);

  /* Pistones anulares, detrás de cada paquete */
  const gP=piece('pistones',[.4,0,0]);
  R.p1M=M(0xd9a441,.6,.4); R.p2M=M(0x5fd3e6,.5,.4);
  R.p1=pos(gP,[.14,0,0]); add('pistones',R.p1,ring(.21,.36,.035,36),R.p1M,[0,0,0],AX);
  R.p2=pos(gP,[.14,0,0]); add('pistones',R.p2,ring(.41,.6,.035,40),R.p2M,[0,0,0],AX);
  add('pistones',gP,ring(.09,.2,.1,28),dark,[.2,0,0],AX);

  /* Ejes de entrada */
  const gE1=piece('eje1',[1.0,1.7,0]);
  R.e1=pos(gE1,[0,0,0]); R.e1M=G.mat('eje1',0xd9a441);
  add('eje1',R.e1,cil(.045,1.55,12),steel,[1.0,0,0],AX);
  add('eje1',R.e1,ENG.gearGeo(14,.03,.08,.04),R.e1M,[1.45,0,0],[0,Math.PI/2,0]);
  add('eje1',R.e1,ENG.gearGeo(20,.03,.08,.04),R.e1M,[1.66,0,0],[0,Math.PI/2,0]);
  marca('eje1',R.e1,.045,1.2);
  const gE2=piece('eje2',[.6,.95,0]);
  R.e2=pos(gE2,[0,0,0]); R.e2M=G.mat('eje2',0x5fd3e6);
  add('eje2',R.e2,cil(.09,.85,16),M(0x8e989e,.75,.35),[.76,0,0],AX);
  add('eje2',R.e2,ENG.gearGeo(18,.03,.08,.08),R.e2M,[.82,0,0],[0,Math.PI/2,0]);
  add('eje2',R.e2,ENG.gearGeo(26,.03,.08,.08),R.e2M,[1.06,0,0],[0,Math.PI/2,0]);
  marca('eje2',R.e2,.09,.6);

  /* Sensores de régimen: uno apunta a cada eje */
  const gS=piece('sensores',[1.5,.9,0]);
  const sm=M(0x22282c,.3,.6);
  [[1.45,.34],[1.06,.5]].forEach(([x,y])=>{add('sensores',gS,cil(.03,.22,10),sm,[x,y+.11,0]); add('sensores',gS,new THREE.BoxGeometry(.06,.06,.08),M(0xffd04a,.3,.5),[x,y+.24,0]);});

  /* Bomba de aceite, movida por el motor */
  const gB=piece('bomba',[.2,-.3,1.0]);
  add('bomba',gB,new THREE.BoxGeometry(.34,.26,.34),M(0x6e787e,.6,.45),[.45,-.85,.3]);
  R.bo=pos(gB,[.45,-.85,.48]); add('bomba',R.bo,ENG.gearGeo(10,.03,.04,.02),M(0xb8c0c4,.8,.3),[0,0,0]);

  /* Mecatrónica: centralita y electroválvulas, con los conductos a los pistones */
  const gM=piece('mecatronica',[1.3,-.2,.6]);
  add('mecatronica',gM,new THREE.BoxGeometry(.9,.18,.6),M(0x2b3238,.4,.5),[1.2,-.78,-.15]);
  add('mecatronica',gM,new THREE.BoxGeometry(.3,.1,.2),M(0x14181b,.2,.6),[1.5,-.91,-.15]);
  for(let k=0;k<5;k++) add('mecatronica',gM,cil(.035,.14,10),M(0xb8c0c4,.8,.3),[.9+k*.14,-.92,.05]);
  R.l1M=M(0xd9a441,.6,.4); R.l2M=M(0x5fd3e6,.5,.4);
  const tubo=(pts,mat)=>add('mecatronica',gM,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),24,.022,6),mat);
  tubo([[.9,-.7,-.2],[.5,-.55,-.1],[.25,-.3,0],[.18,-.25,0]],R.l1M);
  tubo([[1.0,-.7,-.35],[.55,-.75,-.25],[.2,-.68,-.05],[.16,-.55,0]],R.l2M);

  a.dc={thr:.35,v:0,sel:'N',g:0,pre:0,man:false,lenta:false,freno:false,sh:null,rpm:800,p1:0,p2:0,th:{m:0,e1:0,e2:0}};
},

mandos(a,dock){
  const t=a.dc;
  dock.classList.add('dock-t');
  dock.innerHTML=`<label for="acel">Acelerador <b id="acelVal">35 %</b></label>
    <input type="range" id="acel" min="0" max="100" value="35" aria-label="Acelerador">
    <div class="btns">
      <button type="button" data-b="N">N</button><button type="button" data-b="D">D</button>
      <button type="button" data-b="menos" aria-label="Bajar marcha">−</button><button type="button" data-b="mas" aria-label="Subir marcha">+</button>
      <button type="button" data-b="freno">Freno</button><button type="button" data-b="lenta">Cámara lenta</button>
    </div>`;
  const q=s=>dock.querySelector(s);
  q('#acel').addEventListener('input',e=>{t.thr=e.target.value/100; q('#acelVal').textContent=e.target.value+' %';});
  const marcar=()=>{[['N',t.sel==='N'],['D',t.sel==='D'],['freno',t.freno],['lenta',t.lenta],['mas',t.man],['menos',t.man]].forEach(([id,on])=>{const b=q(`[data-b="${id}"]`); b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on));});};
  const pedir=d=>{
    if(t.sel!=='D'){ a.toast('Pon primero la D.',true); return; }
    if(t.sh){ return; }
    const n=t.g+d; if(n<1||n>8) return;
    const rpmN=DC.rpmEje(t.v,n);
    if(d<0 && rpmN>6300){ a.toast('La mecatrónica no baja a '+n+'.ª: el motor pasaría de 6300 rpm.',true); return; }
    t.man=true; DC.cambiar(t,n); a.toast('Modo manual: '+n+'.ª');
  };
  dock.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.b;
    if(id==='N'){ t.sel='N'; t.man=false; t.sh=null; a.toast('Punto muerto: los dos embragues abiertos'); }
    else if(id==='D'){ if(t.sel!=='D'){ t.sel='D'; t.g=1; t.pre=2; t.man=false; a.toast('D: 1.ª metida en el eje impar y 2.ª preseleccionada en el par'); } else if(t.man){ t.man=false; a.toast('Vuelve al modo automático'); } }
    else if(id==='mas') pedir(1);
    else if(id==='menos') pedir(-1);
    else if(id==='freno'){ t.freno=!t.freno; }
    else if(id==='lenta'){ t.lenta=!t.lenta; a.toast(t.lenta?'Cámara lenta: el cambio dura 5 veces más':'Velocidad normal'); }
    marcar();
  }));
  marcar();
},

animar(a,dt,now){
  const R=a.R, t=a.dc, est=a.estado, th=t.th;
  const d=dt*est.omega*(t.lenta?.2:1);
  const imp=g=>g%2===1;
  // Cambio automático
  if(t.sel==='D' && !t.man && !t.sh && t.g){
    const sube=2300+t.thr*3600, baja=1100+t.thr*900;
    if(t.rpm>sube && t.g<8) DC.cambiar(t,t.g+1);
    else if(t.rpm<baja && t.g>1 && t.v>2) DC.cambiar(t,t.g-1);
  }
  // Aunque vaya en manual, la mecatrónica reduce sola para que el motor no se cale
  if(t.sel==='D' && t.man && !t.sh && t.g>1 && t.rpm<1000 && t.v>2) DC.cambiar(t,t.g-1);
  if(t.sel==='D' && !t.sh && t.g>1 && t.v<2){ t.g=1; t.pre=2; }
  // Preselección: la marcha siguiente (o la anterior si se va perdiendo velocidad) en el otro eje
  if(t.sel==='D' && !t.sh && t.g){
    const subir=t.thr>.08 && t.g<8, n=subir?t.g+1:Math.max(t.g-1,t.g===1?2:1);
    t.pre=t.g===1?2:(t.g===8?7:n);
  }
  // Presión de cada embrague (0 abierto … 1 cerrado)
  let p1=0,p2=0, motorLibre=t.sel!=='D';
  const wE=g=>DC.rpmEje(t.v,g);
  let acc=0;
  const DR=.9;
  if(t.sel==='D' && t.g){
    if(t.sh){
      t.sh.p+=d/.45; const p=Math.min(1,t.sh.p), s=p*p*(3-2*p);
      const pa=1-s, pb=s;
      if(imp(t.sh.de)){p1=pa;p2=pb;} else {p2=pa;p1=pb;}
      t.rpm=wE(t.sh.de)*(1-s)+wE(t.sh.a)*s;
      acc=t.thr*DC.tot(t.sh.a)*1.25*.9;
      if(t.sh.p>=1){ t.g=t.sh.a; t.sh=null; }
    } else {
      const rw=wE(t.g);
      const arranque=t.g===1 && rw<1100;
      if(t.freno && t.v<4){ motorLibre=true; }
      else if(arranque){
        // K1 patina para arrancar (o para avanzar despacio sin acelerar)
        const k=Math.max(.15,t.thr); if(imp(t.g)) p1=.35+.5*k; else p2=.35+.5*k;
        t.rpm+=(900+t.thr*1800-t.rpm)*Math.min(1,dt*4);
        acc=t.thr<.03?(t.v<6?1.5:0):t.thr*DC.tot(1)*1.25;
      } else {
        if(imp(t.g)) p1=1; else p2=1;
        t.rpm=rw;
        const par=rw>6300?0:(rw<1500?.8:1);
        acc=t.thr*DC.tot(t.g)*1.25*par-(t.thr<.04?DC.tot(t.g)*.03*rw/1000:0);
      }
    }
  }
  if(motorLibre) t.rpm+=(800+t.thr*5400-t.rpm)*Math.min(1,dt*4);
  t.p1+=(p1-t.p1)*Math.min(1,dt*12); t.p2+=(p2-t.p2)*Math.min(1,dt*12);
  const roz=t.v>0?.25+.00045*t.v*t.v:0;
  t.v=Math.max(0,t.v+(acc-roz-(t.freno&&t.v>0?30:0))*d);
  // Giro de cada eje: el de la marcha que empuja y el de la preseleccionada (si el coche se mueve)
  const gImp=t.g?(imp(t.g)?t.g:t.pre):0, gPar=t.g?(imp(t.g)?t.pre:t.g):0;
  const sh=t.sh;
  const rpmE1=sh?(imp(sh.de)?wE(sh.de):wE(sh.a)):(gImp?wE(gImp):0);
  const rpmE2=sh?(imp(sh.de)?wE(sh.a):wE(sh.de)):(gPar?wE(gPar):0);
  const e1=(t.sel==='D'&&t.g)?(t.g===1&&!sh&&wE(1)<1100&&t.p1>.05?Math.max(rpmE1,t.rpm*t.p1*.6):rpmE1):(t.p1>.5?t.rpm:0);
  const e2=(t.sel==='D'&&t.g)?rpmE2:0;
  th.m+=TRN.rad(t.rpm)*d*.5; th.e1+=TRN.rad(e1)*d*.5; th.e2+=TRN.rad(e2)*d*.5;
  R.vol.rotation.x=th.m; R.arr.rotation.x=th.m; R.k1.ext.rotation.x=th.m; R.k2.ext.rotation.x=th.m; R.bo.rotation.z=th.m*2;
  R.k1.int.rotation.x=th.e1; R.e1.rotation.x=th.e1; R.k2.int.rotation.x=th.e2; R.e2.rotation.x=th.e2;
  SND.motor(t.rpm,t.thr,est.omega>.3);
  SND.tono('eng',Math.max(e1,e2)/60*20,Math.min(.02,Math.max(e1,e2)/4000*.02)*est.omega,'triangle');
  SND.ruido('fric',900,(t.p1>.05&&t.p1<.95||t.p2>.05&&t.p2<.95)?.03:0,2);
  // Pistones: avanzan con la presión y se iluminan
  R.p1.position.x=.14-.035*t.p1; R.p2.position.x=.14-.035*t.p2;
  [[R.p1M,R.l1M,t.p1,0xff8a1f,'k1'],[R.p2M,R.l2M,t.p2,0x5fd3e6,'k2']].forEach(([pm,lm,p,c])=>{pm.emissive.setHex(c); pm.emissiveIntensity=p*.6; lm.emissive.setHex(c); lm.emissiveIntensity=p*.7;});
  if(est.selected==='pistones'){R.p1M.emissiveIntensity=R.p2M.emissiveIntensity=.5;}
  // Flujo del par
  const f=new Set();
  if(t.p1>.3 && t.thr>.03){ f.add(R.k1.fr); f.add(R.e1M); }
  if(t.p2>.3 && t.thr>.03){ f.add(R.k2.fr); f.add(R.e2M); }
  R.G.update(f,now);
  const pc=p=>Math.round(p*100)+' %';
  const est1=sh?'Cruzando':'', mar=t.sel!=='D'?'N':(sh?sh.de+'.ª → '+sh.a+'.ª':t.g+'.ª'+(t.man?' (M)':''));
  const rows=[['Velocidad',TRN.kmh(t.v),''],['Motor',TRN.fmtRpm(t.rpm),t.rpm>6000?'bad':t.rpm>5200?'warn':''],
    ['Marcha',mar,sh?'warn':''],['Preselec.',t.sel==='D'&&!sh&&t.pre?t.pre+'.ª':'—','cool'],
    ['K1 impares',pc(t.p1),t.p1>.05&&t.p1<.95?'warn':t.p1>=.95?'ok':''],['K2 pares',pc(t.p2),t.p2>.05&&t.p2<.95?'warn':t.p2>=.95?'ok':'']];
  return rows;
}
};

/* Relaciones de la caja de 8 marchas y ayudas comunes */
window.DC={
  REL:[0,4.7,2.84,1.84,1.37,1.08,.86,.71,.6], FINAL:3.3,
  tot(g){return this.REL[g]*this.FINAL;},
  rpmEje(v,g){return g?TRN.rpmDe(v)*this.tot(g):0;},
  cambiar(t,n){ if(n===t.g||t.sh) return; if((n%2)===(t.g%2)){ t.g=n; return; } t.pre=n; t.sh={de:t.g,a:n,p:0}; }
};
