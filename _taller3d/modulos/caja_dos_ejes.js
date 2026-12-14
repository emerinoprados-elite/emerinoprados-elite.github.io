/* Taller 3D de la caja simplificada: dos ejes (primario y secundario) con el diferencial incorporado
   (transeje de tracción delantera), 6 marchas + R,
   todas sincronizadas (sincronizadores en el secundario; la R con piñón intermedio siempre engranado).
   Ejes a lo largo de X; primario en (y=0,z=0), secundario debajo. */
window.TALLER = {
clave:'taller3d-caja-dos-ejes-v1',
textos:{
  sist:'la caja simplificada', montado:'¡Caja montada!', desmontado:'¡Caja desmontada!',
  intro:'Caja simplificada de dos ejes: el giro entra por el primario y sale por el secundario, que con su piñón de ataque mueve la corona del diferencial que va dentro de la misma carcasa. Toca cualquier pieza para ver qué hace. Cambia de marcha con la palanca de abajo: los piñones que transmiten el par se iluminan.',
  ayuda:'Pulsa <b>Despiece</b> para separar las piezas y <b>Rayos X</b> para ver la carcasa por dentro. Al meter una marcha verás el <b>sincronizador</b> igualar velocidades antes de engranar. La <b>R</b> también está sincronizada, pero su sincronizador no la deja entrar con el coche en marcha hacia delante.',
  retoMontar:'La caja está despiezada y solo queda la semicarcasa en su sitio.'
},

CAT:{
  ejes:{label:'Ejes y piñones',color:'#ff8a1f',risk:'Los piñones tienen cantos vivos y pesan: usa guantes. Al calentar o prensar rodamientos y piñones usa la prensa y los extractores adecuados, gafas y nada de martillazos directos.'},
  mando:{label:'Mando del cambio',color:'#5fd3e6',risk:'Las bolas y muelles del enclavamiento saltan al sacar las barras: tápalas con la mano o un trapo y usa gafas. No pierdas ninguna bola.'},
  carcasa:{label:'Carcasa y estanqueidad',color:'#c3ccd0',risk:'La caja pesa mucho: bájala con gato de transmisión. El aceite usado es residuo peligroso: recógelo en su bidón. Los productos de junta líquida irritan: guantes de nitrilo.'},
  electrico:{label:'Eléctrico',color:'#ffd04a',risk:'Desconecta la batería antes de tocar el contactor y su conector.'}
},
P:{
  carcasa:{name:'Carcasa de la caja',cat:'carcasa',
    fn:'Es la caja de aluminio que sujeta los ejes con sus rodamientos y guarda el aceite. En esta caja aloja también el diferencial, así que el mismo aceite lubrica cambio y diferencial.',
    dato:'Se une en dos mitades con junta líquida. Revisa grietas, roscas y los alojamientos de los rodamientos. El nivel de aceite se comprueba por el tapón de llenado, con el coche horizontal.'},
  tapa:{name:'Tapa trasera',cat:'carcasa',
    fn:'Cierra la caja por el extremo donde van la 6ª, la marcha atrás y sus sincronizadores.',
    dato:'Se sella con junta líquida o junta de papel según el fabricante. Aprieta sus tornillos en cruz y al par indicado.'},
  primario:{name:'Eje primario',cat:'ejes',
    fn:'Recibe el giro del motor a través del embrague y lleva los piñones conductores de todas las marchas, fijos al eje. También lleva el piñón de marcha atrás.',
    dato:'Revisa los dientes (picados, desconchados), las estrías del embrague y las pistas de los rodamientos. Un piñón dañado obliga a cambiar el eje y su pareja del secundario.'},
  secundario:{name:'Eje secundario',cat:'ejes',
    fn:'Es el eje de salida. Lleva los piñones locos y los sincronizadores, y en su extremo el piñón de ataque que mueve la corona del diferencial.',
    dato:'Revisa las pistas de las jaulas de agujas y del piñón de ataque. El piñón de ataque y la corona se cambian siempre juntos, porque van emparejados.'},
  pinones:{name:'Piñones locos',cat:'ejes',
    fn:'Son los piñones del secundario de 1ª a 6ª y el de marcha atrás. Están siempre engranados con su pareja del primario y giran libres sobre jaulas de agujas hasta que su sincronizador los une al eje.',
    dato:'Cada uno lleva a un lado su corona de dientes de acoplamiento y el cono para el anillo sincronizador. Revisa dientes, conos y jaulas de agujas.'},
  diferencial:{name:'Diferencial',cat:'ejes',
    fn:'Va dentro de la misma carcasa. El piñón de ataque del secundario mueve la corona, atornillada a la caja de satélites; los satélites reparten el giro a los dos planetarios, que mueven los palieres. En curva deja que cada rueda gire a distinta velocidad.',
    dato:'La corona y el piñón de ataque van emparejados y se cambian juntos. Revisa los dientes de satélites y planetarios, sus arandelas de empuje y los rodamientos de la caja de satélites, que suelen llevar precarga.'},
  sincros:{name:'Sincronizadores',cat:'mando',
    fn:'Cada uno tiene un buje fijo al eje, un desplazable que mueve la horquilla y dos anillos de bronce. Al meter la marcha, el anillo frena o acelera el piñón por rozamiento hasta igualar velocidades y entonces el desplazable engrana.',
    dato:'El anillo se mide contra su cono: si la holgura entre ambos (con el anillo apretado) baja del mínimo del fabricante, se cambia. Un anillo gastado hace que la marcha rasque. Hay cuatro: 1ª-2ª, 3ª-4ª, 5ª-6ª y marcha atrás. Las marchas cortas suelen llevar sincronizadores dobles o triples, con más anillos, porque tienen que igualar más diferencia de velocidad.'},
  rodamientos:{name:'Rodamientos',cat:'ejes',
    fn:'Sujetan los ejes a la carcasa y les dejan girar con poco rozamiento, soportando los empujes de los piñones.',
    dato:'Se montan a presión con útil, empujando por la pista que va forzada. Si zumban o tienen holgura, se cambian. Muchos fabricantes piden cambiar los que se desmontan.'},
  horquillas:{name:'Horquillas',cat:'mando',
    fn:'Abrazan la ranura de cada desplazable y lo mueven a un lado o al otro para meter la marcha.',
    dato:'Mide el espesor de sus patines y su holgura en la ranura del desplazable. Una horquilla gastada o torcida hace que la marcha se salga.'},
  barras:{name:'Barras selectoras',cat:'mando',
    fn:'Llevan las horquillas. La palanca elige una barra (plano de la H) y la desplaza (marcha).',
    dato:'Llevan el enclavamiento: bolas y muelles que fijan cada barra en su posición y bloqueos que impiden meter dos marchas a la vez.'},
  marchaAtras:{name:'Piñón intermedio de marcha atrás',cat:'ejes',
    fn:'Gira en su propio eje y está siempre engranado entre el piñón de R del primario y el piñón loco de R del secundario. Por eso el piñón de R del secundario gira al revés que los demás.',
    dato:'En esta caja la R está sincronizada, así que entra suave con el coche parado. Con el coche moviéndose hacia delante el anillo la bloquea: hay que parar del todo. Revisa su eje y su casquillo.'},
  reten:{name:'Retenes',cat:'carcasa',
    fn:'Cierran el paso del aceite donde los ejes salen de la caja: el primario hacia el embrague y los palieres hacia las ruedas.',
    dato:'Se montan con útil, con el labio hacia el aceite y lubricado. Si al desmontar se toca un retén, se cambia.'},
  contactor:{name:'Contactor de marcha atrás',cat:'electrico',
    fn:'Es un interruptor roscado en la carcasa. Cuando se mete la R, la barra lo empuja y enciende las luces de marcha atrás.',
    dato:'Se comprueba con el polímetro: continuidad solo con la R metida. Lleva arandela de estanqueidad.'},
  palanca:{name:'Palanca y timonería',cat:'mando',
    fn:'El conductor mueve la palanca en H: un movimiento elige la barra (de lado) y el otro mete la marcha (adelante o atrás). En los turismos suele llegar a la caja por dos cables.',
    dato:'Se regula con la caja en punto muerto. Unos cables gastados o mal regulados hacen que las marchas entren duras o que no entre alguna.'}
},
ORDER:['carcasa','primario','secundario','pinones','sincros','diferencial','rodamientos','horquillas','barras','marchaAtras','tapa','reten','contactor','palanca'],
BASE:['carcasa'],
BUILD:{
  primario:{name:'Eje primario',pre:[],why:''},
  secundario:{name:'Eje secundario',pre:[],why:''},
  pinones:{name:'Piñones locos',pre:['secundario'],why:'Los piñones locos van sobre el secundario con sus jaulas de agujas: primero tiene que estar el eje.'},
  sincros:{name:'Sincronizadores',pre:['pinones'],why:'Cada sincronizador va entre dos piñones locos, con sus anillos apoyados en los conos de los piñones: los piñones van antes.'},
  rodamientos:{name:'Rodamientos',pre:['primario','sincros'],why:'Los rodamientos se montan a presión en los extremos de los ejes ya armados, con todos sus piñones y sincronizadores.'},
  horquillas:{name:'Horquillas',pre:['sincros'],why:'Cada horquilla se encaja en la ranura de su desplazable: primero tienen que estar los sincronizadores.'},
  barras:{name:'Barras selectoras',pre:['horquillas'],why:'Las barras pasan por las horquillas y llevan el enclavamiento de bolas y muelles: van después de las horquillas.'},
  marchaAtras:{name:'Piñón de marcha atrás',pre:[],why:''},
  diferencial:{name:'Diferencial',pre:[],why:''},
  tapa:{name:'Tapa trasera',pre:['rodamientos','barras','marchaAtras','diferencial'],why:'La tapa cierra la caja: todo lo de dentro (ejes con rodamientos, barras con horquillas, piñón de marcha atrás y diferencial) tiene que estar montado.',
        whyOut:'Mientras la tapa esté puesta no se llega a nada de dentro de la caja.'},
  reten:{name:'Retenes',pre:['tapa'],why:'Los retenes se montan al final, con la caja cerrada y los ejes en su sitio, para no dañar el labio.'},
  contactor:{name:'Contactor de marcha atrás',pre:['barras','tapa'],why:'El contactor se rosca en la carcasa cerrada y su palpador toca la barra de la marcha atrás.'},
  palanca:{name:'Palanca y timonería',pre:['tapa'],why:'La timonería se une a la caja ya cerrada y se regula en punto muerto.',
        whyOut:'Primero se suelta la timonería de la palanca.'}
},
CASES:[
  {s:'Al meter 2ª deprisa, sobre todo en frío, rasca, aunque el embrague desembraga bien.',ok:['sincros'],
   hint:'¿Qué pieza iguala las velocidades antes de engranar?',
   ex:'El anillo sincronizador de 2ª está gastado: ya no frena bien el piñón y los dientes chocan antes de igualar velocidades. Se cambia el anillo y se revisa el cono del piñón.'},
  {s:'La 3ª se sale sola al soltar el acelerador y retener con el motor.',ok:['sincros','horquillas','barras'],
   hint:'Algo no mantiene el desplazable en su sitio.',
   ex:'Dientes de acoplamiento gastados en cono, horquilla gastada o torcida, o el muelle y la bola del enclavamiento de esa barra sin fuerza.'},
  {s:'Zumbido con el coche parado en punto muerto y el embrague suelto; desaparece al pisar el embrague.',ok:['rodamientos'],
   hint:'Al pisar el embrague, ¿qué eje deja de girar?',
   ex:'Rodamiento del eje primario: con el embrague suelto el primario gira aunque no haya marcha; al pisar se para y el ruido desaparece.'},
  {s:'Silbido que solo aparece en 6ª y cambia con la velocidad.',ok:['pinones','primario'],
   hint:'Solo pasa en una marcha: busca su pareja de piñones.',
   ex:'El par de piñones de 6ª está desgastado (piñón del primario y piñón loco del secundario). Se cambian los dos.'},
  {s:'Hay una mancha de aceite en la unión entre motor y caja, y el embrague empieza a patinar.',ok:['reten'],
   hint:'El aceite sale por donde un eje atraviesa la carcasa hacia el embrague.',
   ex:'El retén del eje primario pierde aceite hacia la campana y mancha el disco de embrague. Se cambia el retén, y también el disco si está empapado.'},
  {s:'Zumbido que sube con la velocidad del coche en todas las marchas, al acelerar y al retener.',ok:['diferencial','secundario'],
   hint:'Depende de la velocidad del coche, no de la marcha: busca lo que gira siempre con las ruedas.',
   ex:'Piñón de ataque y corona desgastados o mal reglados, o rodamientos del diferencial. Como el diferencial va dentro de la caja, se oye como si fuera la caja.'},
  {s:'Chasquidos desde la caja al girar en curvas cerradas a poca velocidad, que no se oyen en recta.',ok:['diferencial'],
   hint:'Solo pasa cuando las dos ruedas giran a distinta velocidad.',
   ex:'Satélites, planetarios o sus arandelas de empuje gastados: en recta no se mueven entre ellos, en curva sí.'},
  {s:'Al meter la marcha atrás no se encienden las luces de marcha atrás, aunque las lámparas están bien.',ok:['contactor'],
   hint:'¿Quién avisa de que la R está metida?',
   ex:'El contactor de marcha atrás no cierra el circuito. Se comprueba con el polímetro y se cambia.'},
  {s:'La marcha atrás rasca al meterla aunque el coche esté parado y el embrague desembrague bien.',ok:['sincros'],
   hint:'En esta caja la R también iguala velocidades antes de engranar.',
   ex:'El anillo sincronizador de la marcha atrás está gastado. Se cambia el anillo y se revisa el cono del piñón loco de R.'},
  {s:'Ruido que solo se oye en marcha atrás.',ok:['marchaAtras','pinones'],
   hint:'La R tiene un piñón más en la cadena.',
   ex:'Piñón intermedio de marcha atrás o su casquillo gastados, o el piñón loco de R dañado.'},
  {s:'Todas las marchas entran duras y alguna no entra, con el motor parado.',ok:['palanca'],
   hint:'Con el motor parado no influye el embrague: mira el mando desde la palanca.',
   ex:'Cables o timonería gastados, agarrotados o mal regulados. Se revisan y se regulan en punto muerto.'},
  {s:'Tras una reparación, la caja se bloquea: el coche no se mueve y la palanca no sale de la marcha.',ok:['barras'],
   hint:'Hay un mecanismo que impide meter dos marchas a la vez.',
   ex:'Falta o está mal montado el enclavamiento de las barras (bolas o bloqueos): se han metido dos marchas a la vez.'}
],

vista:{origen:[-1.1,.7,0], suelo:-3.0, az:.78, pol:1.12,
  centro:[0,-.3], tam:3.4,
  despiece:{centro:[.2,-.6], tam:5.2}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={}; a.R=R;
  const m=.032, D=m*52/2, W=.14;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), steelDark=M(0x6e787e,.75,.4);
  // Planos de cada marcha (x), dientes primario:secundario y sincronizadores
  const MX={'1':.2,'2':.76,'3':1.04,'4':1.58,'5':1.86,'6':2.4,'R':2.68};
  const SX={s12:.48,s34:1.31,s56:2.13,sR:2.94};
  const Z={'1':[11,41],'2':[17,35],'3':[21,31],'4':[24,28],'5':[27,25],'6':[29,23],'R':[11,36]};
  const SIDE={'1':1,'2':-1,'3':1,'4':-1,'5':1,'6':-1,'R':1};
  Object.assign(R,{Z,D,MX,SX});
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(v[0]||0,v[1]||0,v[2]||0); g.add(o); return o;};

  /* Carcasa (semicarcasa de cristal, base) y tapa trasera */
  const gC=piece('carcasa',[0,0,0]);
  const b1=new THREE.BoxGeometry(2.0,2.3,1.65); glass('carcasa',gC,b1,[.45,-.45,-.05]); edges(gC,b1,[.45,-.45,-.05]);
  const gT=piece('tapa',[2.4,0,0]);
  const b2=new THREE.BoxGeometry(1.75,2.3,1.65); glass('tapa',gT,b2,[2.33,-.45,-.05]); edges(gT,b2,[2.33,-.45,-.05]);

  /* Primario: piñones fijos de 1ª a 6ª y piñón de R */
  const gP=piece('primario',[0,1.5,0]);
  R.prim=new THREE.Group(); gP.add(R.prim);
  add('primario',R.prim,new THREE.CylinderGeometry(.075,.075,4.1,18),steel,[1.05,0,0],AX);
  for(let k=0;k<10;k++){const ang=k/10*Math.PI*2; add('primario',R.prim,new THREE.BoxGeometry(.4,.02,.02),steelDark,[-.8,Math.cos(ang)*.08,Math.sin(ang)*.08],[ang,0,0]);}
  R.pm={};
  for(const g in MX){R.pm[g]=G.mat('primario',0xb8c0c4); add('primario',R.prim,ENG.gearGeo(Z[g][0],m,g==='R'?.12:W),R.pm[g],[MX[g],0,0]);}

  /* Secundario con piñón de ataque */
  const gS=piece('secundario',[0,-1.5,0]);
  const sPos=pos(gS,[0,-D,0]); R.sec=new THREE.Group(); sPos.add(R.sec);
  add('secundario',R.sec,new THREE.CylinderGeometry(.07,.07,3.55,18),steel,[1.32,0,0],AX);
  R.ataqueM=G.mat('secundario',0xb8c0c4);
  add('secundario',R.sec,ENG.gearGeo(14,.04,.16),R.ataqueM,[-.2,0,0]);

  /* Piñones locos (giran libres sobre jaulas de agujas hasta que su sincronizador los une al eje) */
  const gL=piece('pinones',[0,-1.5,1.6]);
  const lPos=pos(gL,[0,-D,0]); R.loose={}; R.sm={};
  for(const g in MX){ R.sm[g]=G.mat('pinones',0x9fb0b8); R.loose[g]=ENG.loco(a,'pinones',lPos,MX[g],Z[g==='R'?'R':g][1],m,g==='R'?.12:W,SIDE[g],R.sm[g]); }

  /* Sincronizadores (giran con el secundario) */
  const gY=piece('sincros',[0,-1.5,2.7]);
  const yPos=pos(gY,[0,-D,0]); R.hub=new THREE.Group(); yPos.add(R.hub); R.sleeve={}; R.slM={};
  for(const n in SX){ R.slM[n]=G.mat('sincros',0x6f8fa8,.7,.35); R.sleeve[n]=ENG.sincro(a,'sincros',R.hub,SX[n],n==='sR'?[-1]:[-1,1],R.slM[n]); }

  /* Piñón intermedio de marcha atrás, siempre engranado */
  const a1=11*m/2+16*m/2, b1d=36*m/2+16*m/2;
  const yI=(b1d*b1d-a1*a1-D*D)/(2*D), zI=Math.sqrt(a1*a1-yI*yI);
  R.idlerYZ=[yI,zI];
  const gR=piece('marchaAtras',[0,.6,1.7]);
  const iPos=pos(gR,[MX.R,yI,zI]);
  add('marchaAtras',iPos,new THREE.CylinderGeometry(.04,.04,.4,10),steelDark,[0,0,0],AX);
  R.idler=new THREE.Group(); iPos.add(R.idler);
  R.idM=G.mat('marchaAtras',0x9fb0b8);
  add('marchaAtras',R.idler,ENG.gearGeo(16,m,.12,.045),R.idM);

  /* Rodamientos */
  const gB=piece('rodamientos',[0,0,-1.9]);
  [[-.42,0],[3.1,0],[-.42,-D],[3.1,-D]].forEach(([x,y])=>{
    add('rodamientos',gB,ring(.08,.17,.11,28),M(0x2c6fa3,.4,.45),[x,y,0],AX);
    add('rodamientos',gB,ring(.09,.16,.112,28),M(0xc9d1d5,.9,.2),[x,y,0],AX);
  });

  /* Barras selectoras y horquillas (lado -z) */
  const BAR={s12:-.2,s34:-.36,s56:-.52,sR:-.68}, BZ=-.68;
  const gBa=piece('barras',[0,.4,-2.3]); const gH=piece('horquillas',[0,.2,-1.4]);
  R.bar={}; R.fork={};
  const fM=M(0x7d6b4f,.7,.45); a.pieces.horquillas.mats.add(fM);
  for(const n in BAR){
    const br=new THREE.Group(); gBa.add(br); R.bar[n]=br;
    add('barras',br,new THREE.CylinderGeometry(.03,.03,3.4,10),steel,[1.35,BAR[n],BZ],AX);
    add('barras',br,new THREE.BoxGeometry(.06,.06,.08),steelDark,[-.2,BAR[n],BZ+.06]);
    const fk=new THREE.Group(); fk.position.x=SX[n]; gH.add(fk); R.fork[n]=fk;
    const arc=new THREE.Mesh(new THREE.TorusGeometry(.32,.022,6,24,Math.PI),fM);
    arc.rotation.set(0,Math.PI/2,Math.PI/2); arc.position.y=-D; arc.userData.piece='horquillas'; fk.add(arc);
    const p1=new THREE.Vector3(0,-D,-.32), p2=new THREE.Vector3(0,BAR[n],BZ);
    const len=p1.distanceTo(p2), mid=p1.clone().add(p2).multiplyScalar(.5);
    const arm=add('horquillas',fk,new THREE.BoxGeometry(.05,len,.05),fM,[0,mid.y,mid.z]);
    arm.rotation.x=Math.atan2(p2.z-p1.z,p2.y-p1.y);
    add('horquillas',fk,new THREE.CylinderGeometry(.05,.05,.12,12),fM,[0,BAR[n],BZ],AX);
  }

  /* Retenes: primario y salidas de palier */
  const gRt=piece('reten',[-1.3,0,0]);
  const rub=M(0x8a2c22,.1,.8);
  add('reten',gRt,ring(.075,.16,.06,28),rub,[-.62,0,0],AX);
  /* Diferencial incorporado: corona, caja de satélites, satélites, planetarios y salidas a palieres */
  const cY=-D-.7, cZ=-Math.sqrt(Math.pow(14*.04/2+52*.04/2,2)-.49);
  const bD=new THREE.BoxGeometry(1.5,2.3,2.3); glass('carcasa',gC,bD,[.05,cY,cZ]); edges(gC,bD,[.05,cY,cZ]);
  const gDf=piece('diferencial',[0,-1.0,-1.6]);
  const dP=pos(gDf,[-.2,cY,cZ]); R.cor=new THREE.Group(); dP.add(R.cor);
  R.corM=G.mat('diferencial',0xb8c0c4);
  add('diferencial',R.cor,ENG.gearGeo(52,.04,.16,.62),R.corM);
  const hM=M(0x8e989e,.75,.38);
  add('diferencial',R.cor,ring(.3,.62,.04,40),hM,[.1,0,0],AX);
  [.06,.44].forEach(x=>add('diferencial',R.cor,ring(.26,.33,.05,32),hM,[x,0,0],AX));
  [-1,1].forEach(sd=>add('diferencial',R.cor,new THREE.BoxGeometry(.4,.06,.06),hM,[.25,0,sd*.3]));
  add('diferencial',R.cor,new THREE.CylinderGeometry(.035,.035,.62,10),steel,[.25,0,0]);
  const satM=M(0xd9a441,.6,.35), plaM=M(0xe0b45a,.6,.35);
  [-1,1].forEach(sd=>{
    add('diferencial',R.cor,new THREE.CylinderGeometry(.07,.13,.1,18),satM,[.25,sd*.17,0],[sd>0?0:Math.PI,0,0]);
    add('diferencial',R.cor,new THREE.CylinderGeometry(.08,.15,.1,20),plaM,[.25+sd*.16,0,0],[0,0,sd>0?Math.PI/2:-Math.PI/2]);
  });
  add('diferencial',dP,new THREE.CylinderGeometry(.065,.065,1.0,14),steel,[-.35,0,0],AX);
  add('diferencial',dP,new THREE.CylinderGeometry(.065,.065,1.0,14),steel,[.85,0,0],AX);
  R.corA=Math.atan2(cZ,cY+D);
  add('reten',gRt,ring(.07,.16,.06,28),rub,[-.72,cY,cZ],AX);
  add('reten',gRt,ring(.07,.16,.06,28),rub,[.82,cY,cZ],AX);

  /* Contactor de marcha atrás, junto a la barra de R */
  const gK=piece('contactor',[.9,0,-1.4]);
  add('contactor',gK,new THREE.CylinderGeometry(.06,.06,.3,12),M(0x9aa5ab,.7,.35),[3.0,BAR.sR,BZ-.28],[Math.PI/2,0,0]);
  add('contactor',gK,new THREE.BoxGeometry(.14,.12,.12),M(0x1e2428,.2,.8),[3.0,BAR.sR,BZ-.48]);

  /* Palanca sobre la caja */
  const gPa=piece('palanca',[0,1.5,0]);
  R.lever=new THREE.Group(); R.lever.position.set(1.2,.95,-.2); gPa.add(R.lever);
  add('palanca',gPa,new THREE.BoxGeometry(.4,.08,.4),M(0x3d474d,.6,.5),[1.2,.92,-.2]);
  add('palanca',R.lever,new THREE.SphereGeometry(.07,14,10),steel,[0,0,0]);
  add('palanca',R.lever,new THREE.CylinderGeometry(.03,.03,.85,10),steel,[0,.42,0]);
  add('palanca',R.lever,new THREE.SphereGeometry(.11,16,12),M(0x1e2428,.2,.7),[0,.88,0]);
  add('palanca',gPa,new THREE.CylinderGeometry(.025,.025,.9,8),steelDark,[1.2,.5,-.2]);

  const rel=g=>Z[g][1]/Z[g][0];
  R.cambio=new ENG.Cambio({sincro:true,selectores:['s12','s34','s56','sR'],marchas:{
    '1':{sel:'s12',lado:-1,rel:rel('1'),palanca:[-1,-.6]}, '2':{sel:'s12',lado:1,rel:rel('2'),palanca:[1,-.6]},
    '3':{sel:'s34',lado:-1,rel:rel('3'),palanca:[-1,0]}, '4':{sel:'s34',lado:1,rel:rel('4'),palanca:[1,0]},
    '5':{sel:'s56',lado:-1,rel:rel('5'),palanca:[-1,.6]}, '6':{sel:'s56',lado:1,rel:rel('6'),palanca:[1,.6]},
    'R':{sel:'sR',lado:-1,rel:-rel('R'),palanca:[-1,-1.2]}}});
  R.selOf={'1':'s12','2':'s12','3':'s34','4':'s34','5':'s56','6':'s56','R':'sR'};
  a.cj={thP:0,thS:0,wp:0,ws:0,crunch:0};
},

mandos(a,dock){
  const R=a.R;
  a.setMarcha=ENG.dock(a,dock,[['R','1','3','5'],['','2','4','6']],g=>{R.cambio.pedir(g); a.setMarcha(g);});
  a.setMarcha('N');
},

animar(a,dt,now){
  const R=a.R, c=a.cj, est=a.estado, cb=R.cambio, D=R.D, Z=R.Z;
  const W=2.4, we=W*est.omega, dist=.13;
  cb.update(dt,{
    antes:g=>{ if(g==='R' && c.ws>.12){ a.toast('La R no entra: para el coche',true); c.crunch=1.4; a.setMarcha('N'); return false; }
               if(g!=='R' && c.ws<-.12){ a.toast('Para el coche antes de meter una marcha adelante',true); c.crunch=1.4; a.setMarcha('N'); return false; } },
    sincro:(g,d)=>{ const t=c.ws*cb.cfg.marchas[g].rel; c.wp+=(t-c.wp)*Math.min(1,d*14); }
  });
  // Embrague automático: suelto en marcha o en punto muerto, pisado mientras se cambia
  const quieto=cb.fase==='quieto';
  if(quieto){ c.wp+=(we-c.wp)*Math.min(1,dt*2.2); if(cb.cur!=='N') c.ws=c.wp/cb.cfg.marchas[cb.cur].rel; }
  else if(!cb.sync) c.wp+=(0-c.wp)*Math.min(1,dt*.7);
  if(!quieto||cb.cur==='N') c.ws*=Math.exp(-dt/7);
  c.thP+=c.wp*dt;
  R.prim.rotation.x=c.thP;
  for(const g in R.loose) if(g!=='R') R.loose[g].rotation.x=ENG.fase(c.thP,Z[g][0],Z[g][1],Math.PI);
  const [yI,zI]=R.idlerYZ;
  const thI=ENG.fase(c.thP,11,16,Math.atan2(zI,yI)); R.idler.rotation.x=thI;
  R.loose.R.rotation.x=ENG.fase(thI,16,36,Math.atan2(-zI,-D-yI));
  if(quieto && cb.cur!=='N') c.thS=R.loose[cb.cur].rotation.x; else c.thS+=c.ws*dt;
  R.sec.rotation.x=c.thS; R.hub.rotation.x=c.thS;
  R.cor.rotation.x=ENG.fase(c.thS,14,52,R.corA);
  for(const n in R.SX){ const x=R.SX[n]+cb.sel[n]*dist; R.sleeve[n].position.x=x; R.fork[n].position.x=x; R.bar[n].position.x=cb.sel[n]*dist; }
  R.lever.rotation.z=-cb.lev[0]*.32; R.lever.rotation.x=cb.lev[1]*.3;
  const f=new Set();
  if(quieto && cb.cur!=='N' && we>.05){
    const g=cb.cur; f.add(R.pm[g]); f.add(R.sm[g]); f.add(R.slM[R.selOf[g]]); f.add(R.ataqueM); f.add(R.corM);
    if(g==='R') f.add(R.idM);
  }
  R.G.update(f,now);
  if(quieto && R.shown!==cb.cur){R.shown=cb.cur; a.setMarcha(cb.cur);}
  if(c.crunch>1.3 && !c.sono){SND.rascar(); c.sono=true;} if(c.crunch<=0) c.sono=false;
  SND.motor(we/W*1500,.15,we>.05);
  SND.tono('eng',Math.abs(c.wp)/W*1500/60*17,Math.min(.022,Math.abs(c.wp)/W*.014),'triangle');
  SND.ruido('sinc',1800,cb.sync?.025:0,4);
  c.crunch=Math.max(0,c.crunch-dt);
  const mg=cb.cur, rel=mg==='N'?null:cb.cfg.marchas[mg].rel;
  const rows=[['Marcha',quieto?(mg==='N'?'Punto muerto':(mg==='R'?'Marcha atrás':mg+'ª')):'Cambiando…',quieto?(mg==='N'?'':'ok'):'cool'],
    ['Relación',rel?ENG.coma(Math.abs(rel))+' : 1':'—',''],
    ['Primario',ENG.rpm(c.wp,W),''],['Secundario',ENG.rpm(c.ws,W),'']];
  if(cb.sync) rows.push(['Sincronizador','Igualando','warn']);
  if(c.crunch>0) rows.push(['Sincronizador','Bloquea','bad']);
  return rows;
}
};
