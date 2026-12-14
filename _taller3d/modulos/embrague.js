/* Taller 3D del embrague: embrague monodisco en seco, maza de diafragma y mando hidráulico
   con bombín exterior y horquilla. Eje del embrague a lo largo de X (mismo criterio que el motor). */
window.TALLER = {
clave:'taller3d-embrague-v1',
textos:{
  sist:'el embrague', montado:'¡Embrague montado!', desmontado:'¡Embrague desmontado!',
  intro:'Toca cualquier pieza del embrague, o su nombre arriba, para ver qué hace, cómo es y qué precauciones tomar en el taller. Mueve el pedal de abajo para ver cómo embraga y desembraga.',
  ayuda:'Pulsa <b>Despiece</b> para separar las piezas y <b>Rayos X</b> para ver dentro de la campana. Con el pedal a medio recorrido verás el <b>punto de fricción</b>: el disco patina y se calienta.',
  retoMontar:'El embrague está despiezado y solo queda el motor en su sitio.'
},

/* ---------- Contenido ---------- */
CAT:{
  friccion:{label:'Conjunto de fricción',color:'#ff8a1f',risk:'El polvo del disco es nocivo: no lo soples con aire comprimido, aspíralo o límpialo en húmedo y usa mascarilla y guantes. El diafragma guarda mucha fuerza: afloja los tornillos de la maza en cruz y poco a poco.'},
  caja:{label:'Caja y desembrague',color:'#5fd3e6',risk:'La caja de cambios pesa mucho: bájala y súbela con gato de transmisión, con el coche en elevador o sobre borriquetas, nunca solo sobre el gato. Cuidado con los atrapamientos de manos al acoplarla.'},
  hidraulico:{label:'Mando hidráulico',color:'#ffd04a',risk:'El líquido de frenos (el mismo del embrague) irrita la piel y los ojos y se come la pintura. Usa guantes de nitrilo y gafas, recoge el líquido y entrégalo como residuo peligroso.'},
  mando:{label:'Mando del conductor',color:'#c3ccd0',risk:'Trabajas tumbado bajo el salpicadero: cuida la postura y la cabeza. Desconecta la batería antes de tocar el interruptor del pedal y sus conectores.'}
},
P:{
  volante:{name:'Volante motor',cat:'friccion',
    fn:'Va atornillado al cigüeñal y gira con él. Su cara pulida es una de las dos superficies donde roza el disco, y en su borde lleva la corona del motor de arranque.',
    dato:'Revisa la cara de fricción: rayas, grietas o manchas azuladas de calor. Si es bimasa no se rectifica: se comprueba su juego según el fabricante y, si está mal, se cambia. Los tornillos suelen ser de un solo uso.'},
  disco:{name:'Disco de embrague',cat:'friccion',
    fn:'Va entre el volante y la maza. Lleva forros de fricción en las dos caras, muelles que amortiguan los tirones y un cubo estriado que pasa el giro al eje primario de la caja.',
    dato:'Se cambia si los forros están gastados, quemados o manchados de aceite. Tiene una cara marcada para el lado del volante o de la caja. Se monta centrado con un útil centrador para que luego entre el eje primario.'},
  maza:{name:'Plato de presión (maza)',cat:'friccion',
    fn:'Su carcasa va atornillada al volante y gira con él. Dentro lleva el plato de presión, que aprieta el disco contra el volante para que todo gire junto.',
    dato:'Se cambia en kit junto con el disco y el cojinete. Revisa la cara del plato (rayas, grietas, puntos de calor). Al montarla, aprieta los tornillos en cruz y poco a poco al par del fabricante.'},
  diafragma:{name:'Muelle de diafragma',cat:'friccion',
    fn:'Es un muelle de chapa en forma de plato con lengüetas hacia el centro. En reposo empuja el plato de presión contra el disco; al empujar el centro de las lengüetas, bascula y suelta el plato.',
    dato:'Las puntas de las lengüetas deben estar todas a la misma altura y sin desgaste. Frente a los antiguos muelles helicoidales, pide menos fuerza en el pedal y aprieta casi igual aunque el disco se gaste.'},
  cojinete:{name:'Cojinete de empuje',cat:'caja',
    fn:'También se llama collarín. Al pisar el pedal avanza y empuja el centro del diafragma. Su cara delantera gira con el diafragma mientras lo empuja.',
    dato:'Se cambia siempre con el kit de embrague. Debe deslizar libre por su guía. Si silba o raspa solo al pisar el pedal, es el cojinete.'},
  horquilla:{name:'Horquilla',cat:'caja',
    fn:'Es una palanca que bascula sobre una rótula de la campana. El bombín empuja su extremo exterior y el otro extremo, en forma de horquilla, mueve el cojinete.',
    dato:'Revisa el desgaste de sus apoyos y de la rótula, y pon un poco de la grasa que indique el fabricante en la rótula. En muchos coches actuales no hay horquilla: se usa un bombín concéntrico dentro de la campana.'},
  eje:{name:'Eje primario',cat:'caja',
    fn:'Es el eje de entrada de la caja de cambios. El cubo del disco desliza por sus estrías y su punta se apoya en un cojinete piloto en el cigüeñal.',
    dato:'Revisa las estrías (desgaste, óxido) y engrásalas con muy poca grasa especial: si sobra, salpica a los forros y el embrague tironea o patina.'},
  campana:{name:'Campana de la caja',cat:'caja',
    fn:'Es la parte delantera de la carcasa de la caja de cambios. Envuelve el embrague y une la caja al motor, centrada con casquillos guía.',
    dato:'Al desmontar o montar la caja no la dejes colgada del eje primario metido en el disco: se deforma el disco. Manchas de aceite en la campana indican fuga por el retén del cigüeñal o del primario; manchas de líquido, el bombín.'},
  pedal:{name:'Pedal de embrague',cat:'mando',
    fn:'El conductor lo pisa para desembragar. Su varilla empuja el pistón de la bomba de embrague.',
    dato:'Lleva un interruptor o sensor de posición: muchos coches solo arrancan con el embrague pisado y lo usan también el start-stop y el control de crucero. En el mando hidráulico el desgaste del disco se compensa solo: no hay que regular holgura.'},
  bomba:{name:'Bomba de embrague',cat:'hidraulico',
    fn:'Es el cilindro emisor: el pedal empuja su pistón y manda el líquido a presión hacia el bombín.',
    dato:'Suele compartir depósito con los frenos (líquido DOT 4 o el que indique el fabricante). Si sus retenes interiores fallan, el pedal se va al fondo sin fuga visible.'},
  tuberia:{name:'Tubería y latiguillo',cat:'hidraulico',
    fn:'Llevan el líquido de la bomba al bombín. El tramo flexible absorbe los movimientos del motor.',
    dato:'Cada vez que se abre el circuito hay que purgar el aire: por gravedad, bombeando con el pedal o con equipo de purga a presión. El líquido absorbe humedad: se cambia según el plan del fabricante, a menudo cada 2 años.'},
  bombin:{name:'Bombín',cat:'hidraulico',
    fn:'Es el cilindro receptor. La presión del líquido empuja su pistón y su vástago mueve la horquilla.',
    dato:'Si pierde por el retén, verás líquido en la campana y bajará el depósito. Lleva un tornillo de purga en la parte alta.'}
},
ORDER:['volante','disco','maza','diafragma','cojinete','horquilla','eje','campana','pedal','bomba','tuberia','bombin'],

/* Montaje: pasos y dependencias (el desmontaje es la misma tabla al revés) */
BUILD_OF:{maza:'mecanismo',diafragma:'mecanismo',eje:'caja',campana:'caja'},
BUILD:{
  volante:{name:'Volante motor',pre:[],why:''},
  disco:{name:'Disco de embrague',pre:['volante'],why:'El disco se apoya en la cara de fricción del volante: primero tiene que estar el volante atornillado al cigüeñal.'},
  mecanismo:{name:'Maza (plato y diafragma)',pre:['disco'],why:'La maza aprisiona el disco contra el volante. El disco tiene que estar dentro y centrado con el útil antes de apretarla en cruz.'},
  horquilla:{name:'Horquilla',pre:[],why:''},
  cojinete:{name:'Cojinete de empuje',pre:['horquilla'],why:'El cojinete se engancha en los extremos de la horquilla y desliza por su guía: primero va la horquilla en su rótula.'},
  caja:{name:'Caja (campana y eje primario)',pre:['mecanismo','cojinete'],why:'Al acoplar la caja, el eje primario entra por el cubo del disco hasta el cojinete piloto: la maza tiene que estar apretada con el disco centrado. Y la horquilla y el cojinete van montados antes, porque con la caja puesta no se llega a ellos.',
        whyOut:'La caja tapa el embrague y el cojinete: hasta que no se baja la caja no se llega a ellos.'},
  bombin:{name:'Bombín',pre:['caja'],why:'El bombín se atornilla a la campana de la caja y su vástago empuja la horquilla: primero tiene que estar la caja acoplada.'},
  pedal:{name:'Pedal de embrague',pre:[],why:''},
  bomba:{name:'Bomba de embrague',pre:['pedal'],why:'La varilla de la bomba se une al pedal: primero el pedal en la pedalera.'},
  tuberia:{name:'Tubería y latiguillo',pre:['bomba','bombin'],why:'La tubería une la bomba con el bombín, así que necesita los dos montados. Después se purga el circuito.',
        whyOut:'Primero se suelta la tubería (con un recipiente para el líquido): si no, el bombín y la bomba siguen unidos por ella.'}
},

CASES:[
  {s:'Al acelerar fuerte en una marcha larga suben las vueltas del motor pero el coche apenas gana velocidad, y huele a quemado.',ok:['disco','maza','diafragma'],
   hint:'Algo resbala en vez de agarrar.',
   ex:'El embrague patina: forros gastados o manchados de aceite, o un diafragma que ha perdido fuerza. Se cambia el kit y, si hay aceite, se repara antes la fuga (retén del cigüeñal o del primario).'},
  {s:'Con el pedal a fondo rascan las marchas al meterlas y el coche quiere avanzar estando parado.',ok:['bombin','bomba','tuberia','disco'],
   hint:'El embrague no termina de separar el disco.',
   ex:'No desembraga del todo: aire o fuga en el circuito hidráulico (falta recorrido en el bombín) o un disco alabeado o agarrotado en las estrías del primario.'},
  {s:'Se oye un silbido o un raspado que aparece al pisar el pedal y desaparece al soltarlo.',ok:['cojinete'],
   hint:'¿Qué pieza solo trabaja con el pedal pisado?',
   ex:'Cojinete de empuje gastado: solo gira y trabaja cuando empuja el diafragma. Se cambia junto con el kit.'},
  {s:'Al salir en primera el coche da tirones y vibra hasta que se suelta del todo el pedal.',ok:['disco','maza','diafragma','volante'],
   hint:'El agarre no es uniforme mientras el disco va rozando.',
   ex:'Trepidación: forros con aceite o cristalizados, muelles del disco rotos, lengüetas del diafragma desiguales o un volante dañado. Revisa también los soportes del motor.'},
  {s:'El pedal se queda abajo o vuelve muy despacio, el depósito de líquido ha bajado y hay manchas húmedas en la campana.',ok:['bombin'],
   hint:'Mira qué pieza hidráulica está pegada a la campana.',
   ex:'El retén del bombín pierde líquido. Se cambia el bombín y se purga el circuito.'},
  {s:'El pedal se va al fondo poco a poco y no hay ninguna fuga a la vista.',ok:['bomba'],
   hint:'La fuga es por dentro.',
   ex:'Los retenes interiores de la bomba dejan pasar el líquido de un lado al otro del pistón: no se ve fuga, pero no llega presión al bombín.'},
  {s:'Traqueteo metálico al arrancar y al parar el motor, y vibración fuerte al acelerar a pocas vueltas.',ok:['volante'],
   hint:'Hay volantes formados por dos masas con muelles entre ellas.',
   ex:'Volante bimasa con juego excesivo o muelles rotos. No se repara: se comprueba con el útil o el procedimiento del fabricante y se cambia.'},
  {s:'Al pisar el embrague y girar la llave no pasa nada, y el start-stop ha dejado de funcionar.',ok:['pedal'],
   hint:'¿Quién le dice a la centralita que el pedal está pisado?',
   ex:'Interruptor o sensor de posición del pedal averiado o desajustado: la centralita no sabe que el embrague está pisado y no deja arrancar.'},
  {s:'Recién cambiado el kit, el embrague tironea y a los pocos días empieza a patinar.',ok:['eje','disco'],
   hint:'¿Qué se engrasa al montar el embrague?',
   ex:'Exceso de grasa en las estrías del eje primario: ha salpicado los forros del disco. Hay que cambiar el disco y engrasar con muy poca grasa.'}
],

/* ---------- Encuadre de cámara ---------- */
vista:{origen:[-0.1,-1.05,0], suelo:-2.6, az:.75, pol:1.18,
  centro:[.15,-.15], tam:3.0,
  despiece:{centro:[2.0,.6], tam:5.6}},

/* ---------- Modelo 3D ---------- */
construir(a){
  const {THREE,root,M,piece,add,glass,edges,ring,AX}=a;
  const R={};  // referencias para la animación
  a.R=R;
  const steel=M(0x9aa4aa,.8,.32), steelDark=M(0x6e787e,.75,.4), polish=M(0xd2d9dc,.95,.15);

  /* Motor de referencia (no se monta): bloque de cristal con la brida del cigüeñal */
  const base=new THREE.Group(); root.add(base);
  const bGeo=new THREE.BoxGeometry(2.1,2.3,1.6);
  const bm=new THREE.Mesh(bGeo,new THREE.MeshStandardMaterial({color:0x8fd3e3,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide}));
  bm.position.set(-1.4,.25,0); base.add(bm); edges(base,bGeo,[-1.4,.25,0],null,.3);
  R.crank=new THREE.Group(); R.crank.position.x=-.3; base.add(R.crank);
  const ck=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.5,20),M(0x6e787e,.75,.4)); ck.rotation.set(...AX); ck.position.x=-.05; R.crank.add(ck);
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.08,24),M(0x6e787e,.75,.4)); fl.rotation.set(...AX); fl.position.x=.22; R.crank.add(fl);

  /* Volante motor */
  const gV=piece('volante',[0,0,1.9]);
  R.fly=new THREE.Group(); gV.add(R.fly);
  add('volante',R.fly,new THREE.CylinderGeometry(.92,.92,.12,56),M(0x6f797f,.75,.42),[0,0,0],AX);
  add('volante',R.fly,ring(.42,.8,.012,56),polish,[.064,0,0],AX);
  const tooth=M(0x59636a,.8,.4);
  for(let k=0;k<60;k++){const ang=k/60*Math.PI*2; add('volante',R.fly,new THREE.BoxGeometry(.1,.07,.06),tooth,[0,Math.cos(ang)*.95,Math.sin(ang)*.95],[ang,0,0]);}
  for(let k=0;k<6;k++){const ang=k/6*Math.PI*2; add('volante',R.fly,new THREE.CylinderGeometry(.04,.04,.05,10),steelDark,[.07,Math.cos(ang)*.2,Math.sin(ang)*.2],AX);}

  /* Disco de embrague (gira con el primario) */
  const gD=piece('disco',[1.0,0,0]);
  R.disc=new THREE.Group(); R.disc.position.x=.105; gD.add(R.disc);
  R.lining=M(0x5b4636,.1,.85); R.lining.userData.propio=true;  // se calienta: su brillo lo controla la animación
  a.pieces.disco.mats.add(R.lining);
  add('disco',R.disc,ring(.44,.72,.07,56),R.lining,[0,0,0],AX);
  const hubPlate=M(0xa9b2b7,.8,.3);
  add('disco',R.disc,ring(.13,.46,.03,40),hubPlate,[0,0,0],AX);
  add('disco',R.disc,ring(.075,.13,.26,24),M(0x8e989e,.85,.3),[.1,0,0],AX);
  const springM=M(0x3fae6a,.4,.5);
  for(let k=0;k<6;k++){const ang=k/6*Math.PI*2+.3; add('disco',R.disc,new THREE.CylinderGeometry(.04,.04,.15,10),springM,[.035,Math.cos(ang)*.29,Math.sin(ang)*.29],[ang+Math.PI/2,0,0]);}
  for(let k=0;k<16;k++){const ang=k/16*Math.PI*2; add('disco',R.disc,new THREE.BoxGeometry(.075,.28,.012),M(0x3f3128,.1,.9),[0,Math.cos(ang)*.58,Math.sin(ang)*.58],[ang,0,0]);}

  /* Maza: carcasa atornillada al volante + plato de presión */
  const gM=piece('maza',[1.75,0,0]);
  R.cover=new THREE.Group(); gM.add(R.cover);
  const coverM=M(0x8e989e,.75,.38);
  add('maza',R.cover,ring(.74,.88,.035,56),coverM,[.18,0,0],AX);
  add('maza',R.cover,ring(.58,.86,.03,56),coverM,[.38,0,0],AX);
  for(let k=0;k<6;k++){const ang=k/6*Math.PI*2; add('maza',R.cover,new THREE.BoxGeometry(.2,.07,.14),coverM,[.28,Math.cos(ang)*.83,Math.sin(ang)*.83],[ang,0,0]);}
  for(let k=0;k<6;k++){const ang=(k+.5)/6*Math.PI*2; add('maza',R.cover,new THREE.CylinderGeometry(.035,.035,.06,8),steelDark,[.2,Math.cos(ang)*.81,Math.sin(ang)*.81],AX);}
  R.plate=new THREE.Group(); R.plate.position.x=.2; R.cover.add(R.plate);
  add('maza',R.plate,ring(.38,.73,.12,56),M(0xb3bec4,.85,.28),[0,0,0],AX);
  add('maza',R.plate,ring(.54,.6,.13,48),M(0x9aa4aa,.8,.32),[.12,0,0],AX);

  /* Diafragma: anillo + lengüetas que basculan */
  const gF=piece('diafragma',[2.25,0,0]);
  R.diaph=new THREE.Group(); R.diaph.position.x=.40; gF.add(R.diaph);
  const dM=M(0x4d585e,.8,.35);
  add('diafragma',R.diaph,ring(.48,.68,.02,48),dM,[0,0,0],AX);
  R.fingers=[];
  for(let k=0;k<18;k++){
    const g=new THREE.Group(); g.rotation.x=k/18*Math.PI*2; R.diaph.add(g);
    const pv=new THREE.Group(); pv.position.y=.5; g.add(pv);
    add('diafragma',pv,new THREE.BoxGeometry(.018,.36,.07),dM,[0,-.18,0]);
    R.fingers.push(pv);
  }

  /* Cojinete de empuje (sobre la guía) */
  const gC=piece('cojinete',[2.75,0,0]);
  R.bear=new THREE.Group(); R.bear.position.x=.485; gC.add(R.bear);
  add('cojinete',R.bear,ring(.15,.24,.13,32),M(0x2c6fa3,.4,.45),[.04,0,0],AX);
  R.bearIn=new THREE.Group(); R.bear.add(R.bearIn);
  add('cojinete',R.bearIn,ring(.12,.2,.05,32),M(0xc9d1d5,.9,.2),[-.05,0,0],AX);
  add('cojinete',R.bearIn,new THREE.BoxGeometry(.051,.03,.05),M(0x59636a,.8,.4),[-.05,.16,0]);

  /* Horquilla: palanca que bascula sobre una rótula en la parte baja de la campana */
  const gH=piece('horquilla',[2.6,.2,1.3]);
  R.fork=new THREE.Group(); R.fork.position.set(.63,-.8,0); gH.add(R.fork);
  const fM=M(0x7d6b4f,.7,.45);
  add('horquilla',R.fork,new THREE.SphereGeometry(.08,14,10),steel,[0,0,0]);
  add('horquilla',R.fork,new THREE.BoxGeometry(.07,.5,.12),fM,[0,.25,0]);
  add('horquilla',R.fork,new THREE.BoxGeometry(.07,.08,.62),fM,[0,.5,0]);
  [-.28,.28].forEach(z=>add('horquilla',R.fork,new THREE.BoxGeometry(.07,.62,.07),fM,[0,.8,z]));
  add('horquilla',R.fork,new THREE.BoxGeometry(.07,.08,.62),fM,[0,1.1,0]);
  add('horquilla',R.fork,new THREE.BoxGeometry(.07,1.05,.12),fM,[0,1.6,0]);
  add('horquilla',R.fork,new THREE.CylinderGeometry(.06,.06,.08,12),steel,[0,2.1,0],AX);

  /* Caja: campana de cristal + guía del cojinete + cuerpo de la caja (pieza "campana") */
  const gK=piece('campana',[3.6,0,0]);
  const cone=new THREE.LatheGeometry([[1.25,0],[1.2,.35],[1.0,1.05],[.95,1.4]].map(p=>new THREE.Vector2(p[0],p[1])),40);
  glass('campana',gK,cone,[-.12,0,0],[0,0,-Math.PI/2],0x7a868c);
  [[1.25,-.12],[1.0,.93],[.95,1.28]].forEach(([r,x])=>{const c=new THREE.EllipseCurve(0,0,r,r,0,Math.PI*2); const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(60).map(p=>new THREE.Vector3(x,p.x,p.y))),new THREE.LineBasicMaterial({color:0x5fd3e6,transparent:true,opacity:.5})); gK.add(l);});
  const body=new THREE.BoxGeometry(1.35,1.7,1.5);
  glass('campana',gK,body,[1.95,-.15,0],null,0x7a868c); edges(gK,body,[1.95,-.15,0]);
  add('campana',gK,new THREE.CylinderGeometry(.1,.11,.93,20),M(0x8e989e,.75,.4),[.935,0,0],AX);
  add('campana',gK,new THREE.CylinderGeometry(.08,.1,.1,12),steelDark,[.71,-.84,0]);

  /* Eje primario (gira con el disco) */
  const gE=piece('eje',[4.3,0,0]);
  R.shaft=new THREE.Group(); gE.add(R.shaft);
  add('eje',R.shaft,new THREE.CylinderGeometry(.065,.065,2.55,16),steel,[1.27,0,0],AX);
  for(let k=0;k<8;k++){const ang=k/8*Math.PI*2; add('eje',R.shaft,new THREE.BoxGeometry(.32,.02,.02),steelDark,[.15,Math.cos(ang)*.07,Math.sin(ang)*.07],[ang,0,0]);}
  // Piñones de salida con dientes y marcas: se ve claro si el primario gira (embragado) o está quieto (desembragado)
  const gearM=M(0xd9a441,.6,.35), markM=M(0xf2f5f7,.3,.4), markD=M(0x1e2428,.3,.6);
  [[1.7,24,.16],[2.05,18,.14],[2.35,13,.12]].forEach(([x,z,w])=>{
    add('eje',R.shaft,ENG.gearGeo(z,.03,w,.06),gearM,[x,0,0]);
    const r=.03*z/2;
    add('eje',R.shaft,new THREE.BoxGeometry(w+.012,r*.9,.05),markM,[x,r*.45,0]);
    add('eje',R.shaft,new THREE.BoxGeometry(w+.01,r*.6,.035),markD,[x,-r*.5,0]);
  });
  add('eje',R.shaft,new THREE.BoxGeometry(2.0,.02,.03),markM,[1.35,.066,0]);

  /* Bombín sobre la campana, empujando el extremo de la horquilla */
  const gB=piece('bombin',[3.6,.6,0]);
  const bY=1.3;
  add('bombin',gB,new THREE.CylinderGeometry(.11,.11,.42,18),M(0x9aa5ab,.7,.35),[1.27,bY,0],AX);
  add('bombin',gB,new THREE.CylinderGeometry(.03,.03,.12,8),M(0x2fa36a,.4,.5),[1.36,bY+.14,0]);
  add('bombin',gB,new THREE.BoxGeometry(.06,.3,.06),M(0x9aa5ab,.7,.35),[1.3,bY-.22,0]);
  R.rod=new THREE.Group(); gB.add(R.rod);
  add('bombin',R.rod,new THREE.CylinderGeometry(.025,.025,.4,8),steel,[.865,bY,0],AX);

  /* Pedal, bomba y tubería (en el coche están lejos: aquí van encima de la caja) */
  const gP=piece('pedal',[3.4,1.3,0]);
  R.pedal=new THREE.Group(); R.pedal.position.set(2.6,3.35,0); gP.add(R.pedal);
  const pM=M(0x3d474d,.6,.5);
  add('pedal',R.pedal,new THREE.CylinderGeometry(.05,.05,.4,12),steel,[0,0,0],[Math.PI/2,0,0]);
  add('pedal',R.pedal,new THREE.BoxGeometry(.07,1.25,.07),pM,[0,-.62,0]);
  add('pedal',R.pedal,new THREE.BoxGeometry(.1,.22,.36),M(0x1e2428,.2,.9),[-.03,-1.28,0]);
  add('pedal',R.pedal,new THREE.BoxGeometry(.12,.1,.1),M(0xe24c3a,.3,.5),[.12,-.05,.12]);

  const gBo=piece('bomba',[3.4,1.3,0]);
  const mY=3.0;
  add('bomba',gBo,new THREE.CylinderGeometry(.095,.095,.55,18),M(0x9aa5ab,.7,.35),[2.05,mY,0],AX);
  add('bomba',gBo,new THREE.CylinderGeometry(.11,.11,.2,18),new THREE.MeshStandardMaterial({color:0xffd04a,transparent:true,opacity:.55,roughness:.3}),[2.05,mY+.22,0]);
  R.push=new THREE.Group(); gBo.add(R.push);
  add('bomba',R.push,new THREE.CylinderGeometry(.022,.022,.3,8),steel,[2.43,mY,0],AX);

  const gT=piece('tuberia',[3.5,.9,.5]);
  R.pipe=new THREE.CatmullRomCurve3([[1.78,mY,0],[1.62,2.85,.1],[1.7,2.1,.3],[1.62,1.6,.25],[1.5,bY,0]].map(p=>new THREE.Vector3(...p)));
  add('tuberia',gT,new THREE.TubeGeometry(R.pipe,60,.025,6,false),M(0x2b3237,.3,.6));
  R.drops=[];
  const dropM=new THREE.MeshBasicMaterial({color:0xffd04a,transparent:true,opacity:0});
  for(let k=0;k<10;k++){const d=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),dropM); gT.add(d); R.drops.push(d);}
  R.dropM=dropM;

  /* Estado del sistema */
  a.emb={pedal:0,pedalT:0,we:0,wp:0,thE:0,thP:0,heat:0,flow:0,u:0};
},

/* ---------- Mandos: pedal de embrague ---------- */
mandos(a,dock){
  dock.innerHTML=`<label for="pedal">Pedal de embrague <b id="pedalVal">0 %</b></label>
    <input type="range" id="pedal" min="0" max="100" value="0" aria-label="Recorrido del pedal de embrague">
    <button id="pisar" type="button" title="Mantén pulsado para pisar a fondo">Pisar</button>`;
  const s=dock.querySelector('#pedal'), out=dock.querySelector('#pedalVal'), pisar=dock.querySelector('#pisar');
  const set=v=>{a.emb.pedalT=v; s.value=Math.round(v*100); out.textContent=Math.round(v*100)+' %';};
  s.addEventListener('input',()=>set(s.value/100));
  pisar.addEventListener('pointerdown',e=>{e.preventDefault(); set(1); pisar.classList.add('on');});
  const up=()=>{if(pisar.classList.contains('on')){set(0); pisar.classList.remove('on');}};
  pisar.addEventListener('pointerup',up); pisar.addEventListener('pointerleave',up); pisar.addEventListener('pointercancel',up);
  a.setPedal=set;
},

/* ---------- Funcionamiento ---------- */
animar(a,dt){
  const R=a.R, e=a.emb, est=a.estado;
  const sm=(x0,x1,x)=>{const t=Math.min(1,Math.max(0,(x-x0)/(x1-x0))); return t*t*(3-2*t);};
  // Pedal (con inercia suave) y su recorrido útil tras la holgura inicial
  const p0=e.pedal; e.pedal+=(e.pedalT-e.pedal)*Math.min(1,dt*7);
  const vp=(e.pedal-p0)/Math.max(dt,1e-3);
  const q=Math.min(1,Math.max(0,(e.pedal-.08)/.92));
  const s=.1*q;                                    // avance del cojinete
  const F=1-sm(.3,.72,q);                          // fuerza de apriete del diafragma (1 = embragado)
  const gap=.045*sm(.55,.9,q);                      // separación del plato
  // Mando: pedal → bomba → (líquido) → bombín → horquilla → cojinete → diafragma
  const g=e.pedal*.42; R.pedal.rotation.z=-g;
  R.push.position.x=-.35*Math.sin(g);
  const beta=Math.asin(s/.8); R.fork.rotation.z=beta;
  R.rod.position.x=-2.1*Math.sin(beta);
  R.bear.position.x=.485-s;
  const fa=Math.asin(Math.min(.99,s/.36)); R.fingers.forEach(f=>f.rotation.z=-fa);
  R.plate.position.x=.2+gap;
  R.disc.position.x=.105+gap*.45;
  // Giro: motor (volante, maza, diafragma) y primario (disco, eje) acoplados por fricción
  const W=2.4;                                      // 1 = 1500 rpm en el marcador
  const we=W*est.omega; e.we=we;
  if(F>.985) e.wp=we;
  else { e.wp+=((6*F)*(we-e.wp)-1.4*e.wp)*dt; if(e.wp<0) e.wp=0; }
  const slip=Math.abs(we-e.wp);
  e.heat=Math.min(1,Math.max(0,e.heat+((F>.02&&F<.985&&we>.1)?F*slip/we*2.6:0)*dt-.08*dt));
  e.thE+=we*dt; e.thP+=e.wp*dt;
  R.crank.rotation.x=e.thE; R.fly.rotation.x=e.thE; R.cover.rotation.x=e.thE; R.diaph.rotation.x=e.thE;
  R.disc.rotation.x=e.thP; R.shaft.rotation.x=e.thP;
  R.bearIn.rotation.x= s>.004 ? e.thE : R.bearIn.rotation.x;
  // Forros al rojo cuando patina
  if(est.selected!=='disco'){R.lining.emissive.setHex(0xff4a10); R.lining.emissiveIntensity=e.heat*1.4;}
  else {R.lining.emissive.setHex(0xff7a10); R.lining.emissiveIntensity=.4;}
  // Gotas de líquido por la tubería mientras el pedal se mueve
  e.flow+=(Math.min(1,Math.abs(vp)*.8)-e.flow)*Math.min(1,dt*6);
  e.u+=vp*dt*.9;
  R.dropM.opacity=e.flow*.9;
  R.drops.forEach((d,k)=>{const u=((k/R.drops.length+e.u)%1+1)%1; d.position.copy(R.pipe.getPointAt(u));});
  SND.motor(we/W*1500,.15,we>.05);
  SND.ruido('fric',700,(F>.02&&F<.985&&we>.1)?.05*Math.min(1,slip/we):0,1.5);
  SND.tono('coj',3200,s>.004&&we>.1?.01:0,'sine');
  // Marcador
  const rpm=w=>Math.round(w/W*1500/10)*10+' rpm';
  let st, k;
  if(est.omega<.05){st='Motor parado'; k='';}
  else if(F>.985){st='Embragado'; k='ok';}
  else if(F<.02){st='Desembragado'; k='cool';}
  else {st='Patinando'; k='warn';}
  const rows=[['Motor',rpm(we),''],['Primario',rpm(e.wp),''],['Estado',st,k]];
  if(e.heat>.25) rows.push(['Disco',e.heat>.7?'¡Muy caliente!':'Calentándose',e.heat>.7?'bad':'warn']);
  return rows;
}
};
