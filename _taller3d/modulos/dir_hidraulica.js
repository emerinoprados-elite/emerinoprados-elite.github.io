/* Taller 3D de la dirección asistida hidráulica: bomba de paletas movida por el motor, depósito, tuberías de alta y de
   retorno, válvula rotativa en el piñón, cilindro de trabajo con su pistón en la cremallera, bieletas y ruedas. */
window.TALLER = {
clave:'taller3d-dir-hidraulica-v1',
textos:{
  sist:'la dirección hidráulica', montado:'¡Dirección hidráulica montada!', desmontado:'¡Dirección hidráulica desmontada!',
  intro:'Dirección asistida hidráulica: una bomba movida por el motor manda líquido a presión a una válvula en el piñón. Al girar el volante, la válvula manda la presión a un lado del pistón de la cremallera, que empuja a favor. Gira el volante y mira qué cámara se llena.',
  ayuda:'Para el <b>motor</b> y gira aparcando: sin bomba no hay asistencia y el volante pesa mucho. Pulsa <b>Despiece</b> para separar las piezas y <b>Rayos X</b> para ver el pistón dentro del cilindro.',
  retoMontar:'Solo quedan las manguetas con las ruedas.'
},
CAT:{
  hidr:{label:'Circuito hidráulico',color:'#ff8a1f',risk:'El líquido sale a mucha presión y caliente: trabaja con el motor parado y frío. Recoge el líquido y entrégalo como residuo. Al terminar, purga girando de tope a tope con el motor en marcha, sin mantener el volante en el tope.'},
  mec:{label:'Mecánica de la dirección',color:'#ffd04a',risk:'Para separar las rótulas usa extractor. Las tuercas autoblocantes son de un solo uso. Tras cambiar bieletas o rótulas, alineación.'},
  conductor:{label:'Volante y columna',color:'#c3ccd0',risk:'El volante lleva el airbag: desconecta la batería, espera unos minutos y guárdalo con la cara hacia arriba.'}
},
P:{
  ruedas:{name:'Manguetas y ruedas',cat:'mec',fn:'Las manguetas giran con la dirección y llevan las ruedas.',dato:'Aquí son la referencia. Tienen su propio taller 3D, suspensión y dirección.'},
  cremallera:{name:'Cremallera y cilindro',cat:'hidr',fn:'La barra dentada lleva un pistón dentro de un cilindro con dos cámaras. La presión en una cámara empuja la cremallera hacia el otro lado y ayuda al conductor.',dato:'Si los retenes del pistón pasan líquido, la asistencia baja; si fallan los de los extremos, los fuelles se llenan de líquido.'},
  valvula:{name:'Válvula rotativa',cat:'hidr',fn:'Va en el piñón, con una barra de torsión. Con el volante quieto deja que el líquido vuelva al depósito; al girar, la barra se retuerce un poco y la válvula manda la presión a la cámara que ayuda.',dato:'Desgastada, la dirección se nota más dura hacia un lado que hacia el otro.'},
  bieletas:{name:'Bieletas y rótulas',cat:'mec',fn:'Unen la cremallera con el brazo de cada mangueta.',dato:'Con holgura, el coche se va de un lado a otro en recta. Después de cambiarlas, alineación.'},
  columna:{name:'Columna con cardán',cat:'conductor',fn:'Lleva el giro del volante al piñón de la cremallera, a través de la válvula rotativa.',dato:'En un choque se acorta para proteger al conductor.'},
  volante:{name:'Volante',cat:'conductor',fn:'Sobre él actúa el conductor. La asistencia hace que aparcar sea suave.',dato:'Se monta centrado con las ruedas rectas y lleva el airbag.'},
  bomba:{name:'Bomba de paletas',cat:'hidr',fn:'La mueve el motor con la correa de accesorios. Da caudal siempre que el motor gira; una válvula limitadora corta la presión máxima.',dato:'Gasta energía aunque no gires el volante. Gastada, la dirección se endurece al ralentí y mejora al acelerar. Si zumba, revisa el nivel.'},
  deposito:{name:'Depósito con filtro',cat:'hidr',fn:'Guarda el líquido que vuelve de la válvula y lo filtra antes de que llegue a la bomba.',dato:'El nivel se mira con la varilla de su tapón. Líquido espumoso significa que entra aire; negro y con olor a quemado, que hay que cambiarlo.'},
  tuberias:{name:'Tuberías de alta y retorno',cat:'hidr',fn:'La de alta presión lleva el líquido de la bomba a la válvula y la de retorno lo devuelve al depósito. Dos tubos más unen la válvula con cada cámara del cilindro.',dato:'La de alta es un latiguillo reforzado con racores prensados: si suda, se cambia entero.'}
},
ORDER:['ruedas','cremallera','valvula','bieletas','columna','volante','bomba','deposito','tuberias'],
BASE:['ruedas'],
BUILD:{
  cremallera:{name:'Cremallera y cilindro',pre:[],why:''},
  valvula:{name:'Válvula rotativa',pre:['cremallera'],why:'La válvula va sobre el piñón de la cremallera.',whyOut:'La válvula va sobre el piñón.'},
  bieletas:{name:'Bieletas y rótulas',pre:['cremallera'],why:'Las bieletas van roscadas a los extremos de la cremallera.',whyOut:'Las bieletas están roscadas a la cremallera.'},
  columna:{name:'Columna con cardán',pre:['valvula'],why:'El cardán de la columna se acopla al eje de la válvula.',whyOut:'La columna está acoplada a la válvula.'},
  volante:{name:'Volante',pre:['columna'],why:'El volante va al final sobre la columna, centrado con las ruedas rectas.',whyOut:'El volante tapa el extremo de la columna.'},
  bomba:{name:'Bomba de paletas',pre:[],why:''},
  deposito:{name:'Depósito con filtro',pre:[],why:''},
  tuberias:{name:'Tuberías',pre:['valvula','bomba','deposito'],why:'Las tuberías unen la bomba, el depósito y la válvula: tienen que estar los tres.',whyOut:'Primero se sueltan las tuberías, con una bandeja para el líquido.',ok:'Rellena y purga: con el motor en marcha, gira de tope a tope varias veces sin quedarte en el tope.'}
},
CASES:[
  {s:'Volante duro al ralentí, sobre todo aparcando; al acelerar un poco se suaviza.',ok:['bomba'],hint:'La asistencia depende de las vueltas del motor.',ex:'Bomba gastada: al ralentí no da caudal suficiente. Revisa antes el nivel y la correa.'},
  {s:'La dirección es más dura girando a la izquierda que a la derecha.',ok:['valvula'],hint:'La presión no se reparte igual a cada lado.',ex:'Válvula rotativa desgastada.'},
  {s:'Mancha de líquido debajo del coche y el nivel baja; el latiguillo de alta está húmedo junto al racor.',ok:['tuberias'],hint:'Busca la fuga donde hay más presión.',ex:'Latiguillo de alta presión sudando. Se cambia entero, se rellena y se purga.'},
  {s:'Los fuelles de la cremallera están llenos de líquido.',ok:['cremallera'],hint:'El líquido sale del cilindro hacia fuera.',ex:'Retenes de los extremos del cilindro gastados: hay que reparar o cambiar la cremallera.'},
  {s:'Zumbido al girar, líquido negro con olor a quemado y la asistencia va a tirones.',ok:['deposito'],hint:'¿Dónde se filtra el líquido?',ex:'Filtro del depósito obstruido y líquido degradado: se cambia el depósito o el filtro y se renueva el líquido.'},
  {s:'Con el motor parado el volante pesa muchísimo.',ok:['bomba'],hint:'¿Qué necesita la asistencia para funcionar?',ex:'No es una avería: la bomba la mueve el motor. Sin motor no hay presión ni asistencia.'},
  {s:'Holgura en el volante y el coche se va de un lado a otro en recta.',ok:['bieletas'],hint:'Hay juego entre la cremallera y las ruedas.',ex:'Rótulas o bieletas con holgura. Se cambian y se alinea.'}
],
vista:{origen:[0,-.1,0], suelo:-.52, az:.55, pol:1.15, centro:[0,.3], tam:2.4, despiece:{centro:[0,.5], tam:4.0}},

construir(a){
  const {THREE,M,piece,add,AX,glass,edges}=a; a.R={}; const R=a.R, cil=TRN.cil;
  DIR.base(a,{exCrem:[0,-1.1,.2],exCol:[0,.7,-.7],sinCarcasa:true});
  const pos=(g,v)=>{const p=new THREE.Group(); p.position.set(...v); g.add(p); return p;};
  /* Cilindro de trabajo (cristal) con el pistón en la cremallera y las dos cámaras */
  const gC=R.cremCasa;
  const cg=new THREE.CylinderGeometry(.1,.1,1.2,20,1,true); cg.rotateZ(Math.PI/2);
  glass('cremallera',gC,cg,[0,0,0],null,0x8e989e); edges(gC,cg,[0,0,0],null,.3);
  [-.6,.6].forEach(x=>add('cremallera',gC,cil(.105,.04,20),M(0x8e989e,.7,.38),[x,0,0],AX));
  add('cremallera',R.crem,cil(.095,.06,20),M(0xd9a441,.6,.4),[-.15,0,0],AX);
  R.camI=M(0xff8a1f,.2,.5,{transparent:true,opacity:.0}); R.camD=M(0xff8a1f,.2,.5,{transparent:true,opacity:.0});
  R.camIm=add('cremallera',gC,cil(.092,1,16),R.camI,[0,0,0],AX); R.camDm=add('cremallera',gC,cil(.092,1,16),R.camD,[0,0,0],AX);
  /* Válvula rotativa en el piñón */
  const gV=piece('valvula',[.4,.4,.6]);
  add('valvula',gV,cil(.09,.24,18),M(0x8e989e,.7,.38),[.42,.15,0]);
  R.valM=M(0x5fd3e6,.4,.45); R.valM.emissive=new THREE.Color(0x5fd3e6);
  add('valvula',gV,cil(.095,.06,18),R.valM,[.42,.2,0]);
  /* Bomba de paletas con su polea */
  const gB=piece('bomba',[-.6,.5,.8]);
  R.bom=pos(gB,[-.3,.75,.7]);
  add('bomba',gB,cil(.14,.16,20),M(0x6e787e,.6,.45),[-.3,.75,.6],[Math.PI/2,0,0]);
  add('bomba',R.bom,cil(.16,.05,28),M(0x2b3238,.4,.5),[0,0,.14],[Math.PI/2,0,0]);
  add('bomba',R.bom,new THREE.BoxGeometry(.03,.14,.02),M(0xf2f2f2,.2,.5),[0,.08,.17]);
  /* Depósito */
  const gD=piece('deposito',[-.4,.9,-.2]);
  add('deposito',gD,cil(.11,.2,20),M(0xe8e0c8,.1,.6,{transparent:true,opacity:.85}),[-.65,.85,.6]);
  add('deposito',gD,cil(.06,.05,14),M(0x14181b,.2,.6),[-.65,.97,.6]);
  /* Tuberías: alta (bomba → válvula), retorno (válvula → depósito) y las dos de las cámaras */
  const gT=piece('tuberias',[0,.3,1.0]);
  const tubo=(pts,mat,r)=>add('tuberias',gT,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),30,r||.02,6),mat);
  R.altaM=M(0x1c1f22,.2,.6); R.altaM.emissive=new THREE.Color(0xff6a00);
  R.retM=M(0x1c1f22,.2,.6); R.retM.emissive=new THREE.Color(0x5fd3e6);
  R.lI=M(0xc9b27a,.7,.3); R.lI.emissive=new THREE.Color(0xff6a00); R.lD=M(0xc9b27a,.7,.3); R.lD.emissive=new THREE.Color(0xff6a00);
  tubo([[-.3,.75,.5],[-.3,.6,.4],[.2,.35,.25],[.42,.25,.08]],R.altaM,.028);
  tubo([[.48,.25,-.05],[.2,.45,-.1],[-.35,.7,.2],[-.65,.75,.6]],R.retM,.024);
  tubo([[.38,.22,.05],[.3,.18,.14],[.5,.1,.14],[.55,.08,.06]],R.lI,.016);
  tubo([[.44,.22,.05],[.3,.2,.16],[-.3,.12,.16],[-.55,.08,.06]],R.lD,.016);
  /* Correa hacia el motor (referencia) */
  a.dh={steer:0,steerT:0,v:0,motor:true,averia:false,s0:0,thB:0,pres:3};
},
mandos(a,dock){ DIR.mandos(a,dock,a.dh,[{id:'motor',label:'Motor en marcha',toast:v=>v?'Motor en marcha: la bomba da presión':'Motor parado: la bomba no gira y no hay asistencia'},{id:'averia',label:'Bomba gastada',toast:v=>v?'Bomba gastada: poca presión':'Bomba nueva'}]); },
animar(a,dt,now){
  const R=a.R, t=a.dh, est=a.estado;
  t.steer+=(t.steerT-t.steer)*Math.min(1,dt*3);
  const w=DIR.mover(a,t.steer), vel=(t.steer-t.s0)/Math.max(dt,1e-3); t.s0=t.steer;
  const ang=(Math.abs(w.ai)+Math.abs(w.ad))/2;
  const F=DIR.fuerza(ang,t.v), T0=F*.012;
  const asis=t.motor?(t.averia?.35:.82):0;
  const Tv=T0*(1-asis)+Math.abs(vel)*.6;
  const presT=t.motor?3+asis*F/20:0; t.pres+=(presT-t.pres)*Math.min(1,dt*6);
  // Cámaras: la presión va al lado que empuja la cremallera hacia donde giras
  const sh=R.crem.position.x, lado=Math.sign(t.steer), act=t.motor&&Math.abs(t.steer)>.03;
  const xp=-.15+sh, li=Math.max(.01,.6-xp), ld=Math.max(.01,xp+.6);
  R.camIm.scale.y=li; R.camIm.position.x=xp+li/2; R.camDm.scale.y=ld; R.camDm.position.x=xp-ld/2;
  R.camI.opacity=act&&lado<0?.45:0; R.camD.opacity=act&&lado>0?.45:0;
  R.lI.emissiveIntensity=act&&lado<0?.6:0; R.lD.emissiveIntensity=act&&lado>0?.6:0;
  R.altaM.emissiveIntensity=t.motor?Math.min(.8,.15+t.pres/90):0; R.retM.emissiveIntensity=t.motor?.25:0;
  R.valM.emissiveIntensity=Math.min(.7,Math.abs(vel)*2+(act?.2:0));
  if(t.motor) t.thB+=dt*est.omega*14; R.bom.rotation.z=t.thB;
  SND.tono('bomba',t.motor?95+t.pres*2.2:20,t.motor?.006+Math.min(.02,t.pres/90*.02):0,'triangle');
  return [['Volante',Math.round(Math.abs(t.steer)*540)+'°'+(Math.abs(t.steer)<.04?'':(t.steer<0?' izq.':' dcha.')),''],
    ['Velocidad',t.v+' km/h',''],
    ['Esfuerzo',Tv.toFixed(1).replace('.',',')+' N·m',Tv>12?'bad':Tv>6?'warn':'ok'],
    ['Presión',Math.round(t.pres)+' bar',t.pres>50?'warn':''],
    ['Cámara',act?(lado<0?'Izquierda':'Derecha'):'Sin presión',act?'cool':'']];
}
};
