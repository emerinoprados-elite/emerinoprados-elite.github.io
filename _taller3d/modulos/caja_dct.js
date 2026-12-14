/* Taller 3D de la caja pilotada de doble embrague de 8 marchas (DCT): dos primarios concéntricos (macizo para las
   impares, hueco para las pares y la R), un secundario con las ruedas locas y cuatro sincronizadores más el de la R,
   horquillas movidas por la mecatrónica, eje de reenvío de la R y diferencial. Eje de la caja a lo largo de X. */
window.TALLER = {
clave:'taller3d-caja-dct-v1',
textos:{
  sist:'la caja pilotada', montado:'¡Caja pilotada montada!', desmontado:'¡Caja pilotada desmontada!',
  intro:'Caja de cambios pilotada de doble embrague con 8 marchas. El primario macizo lleva las marchas impares y el hueco las pares y la R. Pon D y acelera: verás dos marchas metidas a la vez, la que empuja y la preseleccionada en el otro primario, y cómo el cambio pasa el par de un embrague al otro.',
  ayuda:'Con <b>Cámara lenta</b> ves los desplazables moverse antes del cambio. Con <b>+</b> y <b>−</b> cambias tú y con <b>R</b> metes la marcha atrás. Pulsa <b>Despiece</b> para separar los ejes y <b>Rayos X</b> para ver dentro de la carcasa.',
  retoMontar:'Solo quedan la carcasa y el doble embrague.'
},
CAT:{
  ejes:{label:'Ejes y ruedas',color:'#ff8a1f',risk:'Los ejes con sus ruedas pesan: sácalos con el útil del fabricante y apóyalos en madera, no en el suelo. Las ruedas y los rodamientos se calan en prensa, nunca a golpes.'},
  mando:{label:'Sincronizadores y mando',color:'#5fd3e6',risk:'Desconecta la batería antes de soltar la mecatrónica. Antes de desmontar las horquillas marca su posición: después hay que hacer el aprendizaje con la diagnosis.'},
  salida:{label:'Diferencial y carcasa',color:'#c3ccd0',risk:'Recoge el aceite de la caja como residuo peligroso y usa el que indica el fabricante: las cajas pilotadas son muy sensibles al tipo de aceite.'}
},
P:{
  carcasa:{name:'Carcasa',cat:'salida',
    fn:'Envuelve los ejes, sujeta sus rodamientos y guarda el aceite. En una caja transversal lleva dentro también el diferencial.',
    dato:'Aquí es la referencia. Las dos mitades se cierran con sellador y los tornillos se aprietan en el orden del fabricante.'},
  dobleEmbrague:{name:'Doble embrague',cat:'salida',
    fn:'K1 mueve el primario macizo y K2 el primario hueco. Tiene su propio taller 3D, con los dos paquetes de discos por dentro.',
    dato:'Aquí es la referencia. Pulsa la pestaña Doble embrague, en la familia de embragues, para verlo en detalle.'},
  primarioMacizo:{name:'Primario macizo (impares)',cat:'ejes',
    fn:'Eje interior, unido a K1. Lleva fijos los piñones de 1.ª, 3.ª, 5.ª y 7.ª, que están siempre engranados con sus ruedas del secundario.',
    dato:'Pasa por dentro del primario hueco, con rodamientos de agujas entre los dos.'},
  primarioHueco:{name:'Primario hueco (pares y R)',cat:'ejes',
    fn:'Eje exterior, unido a K2. Lleva los piñones de 2.ª, 4.ª, 6.ª, 8.ª y el de la marcha atrás.',
    dato:'Gira alrededor del macizo. Si sus rodamientos de agujas se gastan, se oye un zumbido en todas las marchas pares.'},
  secundario:{name:'Secundario y piñón de salida',cat:'ejes',
    fn:'Eje de salida. Las ruedas de cada marcha giran locas sobre él hasta que un sincronizador las une. En su extremo lleva el piñón que mueve la corona del diferencial.',
    dato:'En las cajas reales suele haber dos secundarios para que la caja sea más corta; aquí hay uno para verlo mejor.'},
  ruedasImpares:{name:'Ruedas locas impares',cat:'ejes',
    fn:'Ruedas de 1.ª, 3.ª, 5.ª y 7.ª en el secundario. Giran siempre, movidas por el primario macizo, aunque su marcha no esté metida.',
    dato:'Una rueda con dientes picados zumba solo en su marcha. Giran sobre rodamientos de agujas.'},
  ruedasPares:{name:'Ruedas locas pares y R',cat:'ejes',
    fn:'Ruedas de 2.ª, 4.ª, 6.ª, 8.ª y marcha atrás en el secundario, movidas por el primario hueco.',
    dato:'La de la R gira al revés porque recibe el giro a través del eje de reenvío.'},
  ejeReenvio:{name:'Eje de reenvío de la R',cat:'ejes',
    fn:'Rueda intermedia entre el piñón de R del primario hueco y su rueda del secundario. Invierte el sentido de giro.',
    dato:'Si sus dientes o su casquillo se gastan, solo hace ruido en marcha atrás.'},
  sincronizadores:{name:'Sincronizadores',cat:'mando',
    fn:'Cuatro dobles (1.ª-3.ª, 5.ª-7.ª, 2.ª-4.ª, 6.ª-8.ª) y uno para la R. El desplazable iguala la velocidad de la rueda con el eje y la une a él. Cada par es de marchas del mismo primario, así siempre puede haber una impar y una par metidas a la vez.',
    dato:'Como la marcha se preselecciona sin carga, se gastan poco. Si uno falla, la caja anula esas marchas.'},
  actuadores:{name:'Horquillas y actuadores',cat:'mando',
    fn:'Cada desplazable lo mueve una horquilla con un pistón hidráulico, mandado por la mecatrónica. No hay palanca unida a la caja: el selector solo envía una señal.',
    dato:'Un imán en cada horquilla le dice a la mecatrónica dónde está el desplazable. Tras repararlas se hace el aprendizaje de posiciones.'},
  mecatronica:{name:'Mecatrónica',cat:'mando',
    fn:'Centralita y bloque de electroválvulas. Elige la marcha, preselecciona la siguiente moviendo su horquilla y cruza la presión de K1 y K2 durante el cambio.',
    dato:'Se cambia completa y después se hacen los aprendizajes de horquillas y embragues con la diagnosis.'},
  diferencial:{name:'Corona y diferencial',cat:'salida',
    fn:'La corona recibe el giro del piñón del secundario y el diferencial lo reparte entre las dos ruedas.',
    dato:'Su zumbido sube con la velocidad del coche y no cambia al cambiar de marcha: así se distingue de las ruedas de la caja.'}
},
ORDER:['carcasa','dobleEmbrague','primarioMacizo','primarioHueco','secundario','ruedasImpares','ruedasPares','ejeReenvio','sincronizadores','actuadores','mecatronica','diferencial'],
BASE:['carcasa','dobleEmbrague'],
BUILD:{
  primarioMacizo:{name:'Primario macizo',pre:[],why:''},
  primarioHueco:{name:'Primario hueco',pre:['primarioMacizo'],why:'El primario hueco se monta sobre el macizo: primero el macizo.',
    whyOut:'El hueco rodea al macizo: primero sale el hueco.'},
  secundario:{name:'Secundario',pre:[],why:''},
  ruedasImpares:{name:'Ruedas locas impares',pre:['secundario'],why:'Las ruedas locas giran sobre el secundario: primero el eje.',
    whyOut:'Las ruedas impares van en el secundario.'},
  ruedasPares:{name:'Ruedas locas pares y R',pre:['secundario'],why:'Las ruedas locas giran sobre el secundario: primero el eje.',
    whyOut:'Las ruedas pares van en el secundario.'},
  sincronizadores:{name:'Sincronizadores',pre:['ruedasImpares','ruedasPares'],why:'Cada sincronizador va entre sus dos ruedas y las sujeta en el eje: tienen que estar las ruedas.',
    whyOut:'Los sincronizadores sujetan las ruedas locas en el eje.'},
  ejeReenvio:{name:'Eje de reenvío de la R',pre:['primarioHueco','ruedasPares'],why:'La rueda de reenvío engrana a la vez con el piñón de R del primario hueco y con su rueda del secundario: van antes los dos.',
    whyOut:'El reenvío engrana con el primario hueco y con la rueda de R.'},
  actuadores:{name:'Horquillas y actuadores',pre:['sincronizadores'],why:'Cada horquilla se encaja en la garganta de su desplazable: primero los sincronizadores.',
    whyOut:'Las horquillas están encajadas en los desplazables.'},
  mecatronica:{name:'Mecatrónica',pre:['actuadores'],why:'La mecatrónica manda el aceite a los actuadores de las horquillas: tienen que estar montados.',
    whyOut:'La mecatrónica está conectada a los actuadores.',
    ok:'Después se hace el aprendizaje de horquillas y embragues con el equipo de diagnosis.'},
  diferencial:{name:'Corona y diferencial',pre:['secundario'],why:'La corona engrana con el piñón del secundario: primero el secundario.',
    whyOut:'La corona engrana con el piñón del secundario.'}
},
CASES:[
  {s:'Testigo de la caja encendido: la diagnosis dice que el desplazable de 1.ª-3.ª no llega a su sitio. La caja arranca en 2.ª.',ok:['actuadores'],
   hint:'¿Qué mueve los desplazables?',
   ex:'Horquilla o actuador de 1.ª-3.ª agarrotado, o su imán de posición suelto. La mecatrónica anula esas marchas y sale en 2.ª.'},
  {s:'Zumbido que solo aparece en 5.ª y sube con la velocidad.',ok:['ruedasImpares'],
   hint:'Solo en una marcha concreta.',
   ex:'Rueda o piñón de 5.ª con los dientes picados, o su rodamiento de agujas. Se abre la caja y se cambia la pareja.'},
  {s:'Ruido de engranajes solo en marcha atrás.',ok:['ejeReenvio'],
   hint:'¿Qué pieza solo trabaja en R?',
   ex:'Rueda de reenvío o su casquillo gastados.'},
  {s:'Zumbido que sube con la velocidad del coche y suena igual en todas las marchas.',ok:['diferencial'],
   hint:'Si no cambia con la marcha, está después de la caja.',
   ex:'Corona y piñón de salida o rodamientos del diferencial. Al no cambiar con la marcha, no son las ruedas de la caja.'},
  {s:'Ruido de rodamiento en 2.ª, 4.ª, 6.ª y 8.ª; las impares suenan bien.',ok:['primarioHueco'],
   hint:'Todas las pares comparten un eje.',
   ex:'Rodamientos del primario hueco o los de agujas entre los dos primarios.'},
  {s:'La caja tarda en meter la 6.ª y a veces se oye un roce antes del cambio.',ok:['sincronizadores'],
   hint:'Algo tiene que igualar la velocidad de la rueda antes de unirla al eje.',
   ex:'Sincronizador de 6.ª-8.ª gastado: le cuesta igualar velocidades al preseleccionar la marcha.'},
  {s:'Tras cambiar la mecatrónica, los cambios son bruscos y tardan.',ok:['mecatronica'],
   hint:'La pieza es nueva, pero no conoce esta caja.',
   ex:'Falta el aprendizaje de horquillas y embragues con la diagnosis.'}
],

vista:{origen:[-1.2,.45,0], suelo:-1.35, az:.3, pol:1.15,
  centro:[0,-.1], tam:2.5,
  despiece:{centro:[0,-.2], tam:4.6}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={}; a.R=R; const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), cil=TRN.cil;
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const m=.02, YS=-.55, RY=Math.PI/2;
  const ZD={1:[10,45],2:[15,40],3:[19,36],4:[23,32],5:[26,29],6:[29,26],7:[32,23],8:[34,21]};
  const XG={8:.42,6:.62,4:.9,2:1.1,1:1.62,3:1.82,5:2.1,7:2.3,R:1.32};
  R.XG=XG; R.ZD=ZD;

  /* Carcasa */
  const gC=piece('carcasa',[0,0,-2.4]);
  const bx=new THREE.BoxGeometry(2.6,1.55,1.25); glass('carcasa',gC,bx,[1.25,-.45,0]); edges(gC,bx,[1.25,-.45,0],null,.3);
  const dz=new THREE.CylinderGeometry(.7,.7,.6,32); dz.rotateZ(Math.PI/2); glass('carcasa',gC,dz,[.3,-1.2,0]);

  /* Doble embrague (referencia) */
  const gE=piece('dobleEmbrague',[-1.3,0,0]);
  R.emb1=pos(gE,[0,0,0]); R.emb2=pos(gE,[0,0,0]);
  add('dobleEmbrague',R.emb2,cil(.55,.28,36),M(0x5fd3e6,.4,.45,{transparent:true,opacity:.55}),[-.2,0,0],AX);
  add('dobleEmbrague',R.emb1,cil(.34,.3,32),M(0xd9a441,.5,.4),[-.2,0,0],AX);
  add('dobleEmbrague',R.emb2,new THREE.BoxGeometry(.04,.08,.08),M(0xf2f2f2,.2,.5),[-.05,.55,0]);
  add('dobleEmbrague',R.emb1,new THREE.BoxGeometry(.04,.06,.06),M(0xf2f2f2,.2,.5),[-.04,.34,0]);

  /* Primarios */
  const gPM=piece('primarioMacizo',[.5,1.9,0]);
  R.pm=pos(gPM,[0,0,0]); R.pmM=G.mat('primarioMacizo',0xd9a441); R.inM={};
  add('primarioMacizo',R.pm,cil(.045,2.45,12),steel,[1.2,0,0],AX);
  [1,3,5,7].forEach(g=>{R.inM[g]=G.mat('primarioMacizo',0xd9a441); add('primarioMacizo',R.pm,ENG.gearGeo(ZD[g][0],m,.08,.05),R.inM[g],[XG[g],0,0],[0,RY,0]);});
  const gPH=piece('primarioHueco',[0,1.05,0]);
  R.ph=pos(gPH,[0,0,0]);
  add('primarioHueco',R.ph,cil(.09,1.28,16),M(0x8e989e,.75,.35),[.8,0,0],AX);
  [2,4,6,8].forEach(g=>{R.inM[g]=G.mat('primarioHueco',0x5fd3e6); add('primarioHueco',R.ph,ENG.gearGeo(ZD[g][0],m,.08,.1),R.inM[g],[XG[g],0,0],[0,RY,0]);});
  R.inM.R=G.mat('primarioHueco',0x5fd3e6); add('primarioHueco',R.ph,ENG.gearGeo(12,m,.08,.1),R.inM.R,[XG.R,0,0],[0,RY,0]);

  /* Secundario con el piñón de salida */
  const gS=piece('secundario',[0,-1.0,0]);
  R.sec=pos(gS,[0,YS,0]); R.secM=G.mat('secundario',0xb8c0c4);
  add('secundario',R.sec,cil(.05,2.45,12),steel,[1.25,0,0],AX);
  add('secundario',R.sec,ENG.gearGeo(10,m*1.5,.1,.05),R.secM,[.12,0,0],[0,RY,0]);
  add('secundario',R.sec,new THREE.BoxGeometry(.03,.06,.06),M(0xf2f2f2,.2,.5),[.3,.05,0]);

  /* Ruedas locas */
  R.loca={}; R.outM={};
  const gRI=piece('ruedasImpares',[.7,-1.9,0]), gRP=piece('ruedasPares',[-.5,-1.9,0]);
  [1,3,5,7,2,4,6,8].forEach(g=>{const id=g%2?'ruedasImpares':'ruedasPares', gp=g%2?gRI:gRP;
    const o=pos(gp,[XG[g],YS,0]); R.loca[g]=o; R.outM[g]=G.mat(id,g%2?0xe0b45a:0x8fd3e3);
    add(id,o,ENG.gearGeo(ZD[g][1],m,.08,.06),R.outM[g],[0,0,0],[0,RY,0]);
    add(id,o,new THREE.BoxGeometry(.03,.05,.05),M(0xf2f2f2,.2,.5),[0,m*ZD[g][1]/2-.05,0]);});
  R.loca.R=pos(gRP,[XG.R,YS,0]); R.outM.R=G.mat('ruedasPares',0x8fd3e3);
  add('ruedasPares',R.loca.R,ENG.gearGeo(30,m,.08,.06),R.outM.R,[0,0,0],[0,RY,0]);

  /* Eje de reenvío de la R */
  const gRe=piece('ejeReenvio',[-.3,-.2,1.3]);
  R.reY=-.154; R.reZ=.234;
  R.re=pos(gRe,[XG.R,R.reY,R.reZ]); R.reM=G.mat('ejeReenvio',0x9aa4aa);
  add('ejeReenvio',R.re,ENG.gearGeo(16,m,.08,.03),R.reM,[0,0,0],[0,RY,0]);
  add('ejeReenvio',gRe,cil(.025,.3,8),steel,[XG.R,R.reY,R.reZ],AX);

  /* Sincronizadores: buje en el secundario y desplazable que se mueve hacia su rueda */
  const gSy=piece('sincronizadores',[0,-1.0,1.4]);
  R.sinc=[];
  const SY=[{x:1.72,a:1,b:3},{x:2.2,a:5,b:7},{x:1.0,a:4,b:2},{x:.52,a:8,b:6},{x:1.42,a:'R',b:null}];
  SY.forEach(s=>{
    const hub=pos(gSy,[s.x,YS,0]); add('sincronizadores',hub,ring(.05,.1,.05,20),dark,[0,0,0],AX);
    const sl=pos(gSy,[s.x,YS,0]); const mt=G.mat('sincronizadores',0x5fd3e6,.6,.4);
    add('sincronizadores',sl,ring(.1,.14,.06,28),mt,[0,0,0],AX);
    add('sincronizadores',sl,ring(.12,.15,.02,28),dark,[0,0,0],AX);
    R.sinc.push({...s,hub,sl,mt,off:0});});

  /* Horquillas y actuadores, al lado del secundario */
  const gA=piece('actuadores',[0,-1.0,-1.3]);
  R.hor=SY.map(s=>{const g=pos(gA,[s.x,YS,0]);
    add('actuadores',g,new THREE.BoxGeometry(.03,.05,.24),M(0xb8c0c4,.8,.3),[0,0,-.27]);
    add('actuadores',g,new THREE.BoxGeometry(.03,.3,.04),M(0xb8c0c4,.8,.3),[0,-.0,-.15]);
    add('actuadores',gA,cil(.02,.34,8),steel,[s.x,YS,-.42],AX);
    add('actuadores',gA,cil(.045,.12,12),M(0xffd04a,.4,.5),[s.x+.2,YS,-.42],AX);
    return g;});

  /* Mecatrónica */
  const gMe=piece('mecatronica',[0,-.4,-2.1]);
  add('mecatronica',gMe,new THREE.BoxGeometry(1.9,.16,.4),M(0x2b3238,.4,.5),[1.35,YS-.05,-.78]);
  add('mecatronica',gMe,new THREE.BoxGeometry(.34,.1,.22),M(0x14181b,.2,.6),[2.1,YS+.08,-.78]);
  for(let k=0;k<8;k++) add('mecatronica',gMe,cil(.03,.12,10),M(0xb8c0c4,.8,.3),[.6+k*.2,YS+.09,-.7]);

  /* Corona y diferencial */
  const gD=piece('diferencial',[-1.0,-1.3,0]);
  const dP=pos(gD,[.12,YS-.75,0]);
  R.dif=TRN.diferencial(a,'diferencial',dP,.9);
  R.corM=G.mat('diferencial',0xb8c0c4);
  add('diferencial',R.dif.caja,ENG.gearGeo(40,m*1.5,.1,.3),R.corM,[0,0,0],[0,RY,0]);

  a.dc=Object.assign(DCT.estado(),{th:{m:0,e1:0,e2:0,o:0}});
},

mandos(a,dock){ DCT.mandos(a,dock,a.dc); },

animar(a,dt,now){
  const R=a.R, t=a.dc, est=a.estado, th=t.th, ZD=R.ZD;
  const d=DCT.paso(a,t,dt);
  const atras=t.g==='R';
  const out=TRN.rpmDe(t.v)*DCT.FINAL*(atras?-1:1);
  th.m+=TRN.rad(t.rpm)*d*.5; th.e1+=TRN.rad(t.e1)*d*.5; th.e2+=TRN.rad(t.e2)*d*.5; th.o+=TRN.rad(out)*d*.5;
  R.emb1.rotation.x=th.e1; R.emb2.rotation.x=th.e2;
  R.pm.rotation.x=th.e1; R.ph.rotation.x=th.e2;
  // Ruedas locas: siempre movidas por su primario, engranadas en fase
  [1,2,3,4,5,6,7,8].forEach(g=>{R.loca[g].rotation.x=ENG.fase(g%2?th.e1:th.e2,ZD[g][0],ZD[g][1],Math.PI);});
  const a1=Math.atan2(R.reZ,R.reY), a2=Math.atan2(-R.reZ,-.55-R.reY);
  R.re.rotation.x=ENG.fase(th.e2,12,16,a1);
  R.loca.R.rotation.x=ENG.fase(R.re.rotation.x,16,30,a2);
  R.sec.rotation.x=th.o; R.dif.caja.rotation.x=ENG.fase(th.o,10,40,Math.PI);
  R.dif.pl.i.rotation.x=R.dif.caja.rotation.x; R.dif.pl.d.rotation.x=R.dif.caja.rotation.x;
  // Desplazables: hacia la marcha metida (la que empuja y la preseleccionada)
  const metidas=new Set(); if(t.sel!=='N'){ if(t.g) metidas.add(t.g); if(t.pre) metidas.add(t.pre); if(t.sh){metidas.add(t.sh.de); metidas.add(t.sh.a);} }
  R.sinc.forEach((s,k)=>{
    const obj=metidas.has(s.a)?(R.XG[s.a]<s.x?-1:1):(s.b&&metidas.has(s.b)?(R.XG[s.b]<s.x?-1:1):0);
    s.off+=(obj*.045-s.off)*Math.min(1,d*8);
    s.sl.position.x=s.x+s.off; R.hor[k].position.x=s.x+s.off;
    s.sl.rotation.x=th.o; s.hub.rotation.x=th.o;
  });
  // Flujo del par: la pareja que empuja, su primario, el secundario y el diferencial
  const f=new Set();
  if(t.sel!=='N' && t.thr>.03 && t.g){
    const act=t.sh?[t.sh.de,t.sh.a]:[t.g];
    act.forEach(g=>{ f.add(R.inM[g]); f.add(R.outM[g]); if(g==='R') f.add(R.reM); f.add(DCT.imp(g)?R.pmM:R.inM[g]); });
    f.add(R.secM); f.add(R.corM);
    R.sinc.forEach(s=>{ if(act.includes(s.a)||act.includes(s.b)) f.add(s.mt); });
  }
  R.G.update(f,now);
  SND.motor(t.rpm,t.thr,est.omega>.3);
  SND.tono('eng',Math.max(t.e1,t.e2)/60*24,Math.min(.022,Math.max(t.e1,t.e2)/4000*.02)*est.omega,'triangle');
  SND.tono('dif',Math.abs(out)/60*40,Math.min(.015,t.v/100*.015)*est.omega,'sine');
  const rows=DCT.filas(t);
  rows.push(['Secundario',TRN.fmtRpm(out)+(atras?' (atrás)':''),'']);
  return rows;
}
};
