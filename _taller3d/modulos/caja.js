/* Taller 3D de la caja de cambios: manual de ejes paralelos (primario y secundario), 5 marchas + R,
   sincronizadores en el secundario y marcha atrás por piñón intermedio deslizante.
   Ejes a lo largo de X; primario en (y=0,z=0), secundario debajo. */
window.TALLER = {
clave:'taller3d-caja-v1',
textos:{
  sist:'la caja de cambios', montado:'¡Caja montada!', desmontado:'¡Caja desmontada!',
  intro:'Toca cualquier pieza de la caja, o su nombre arriba, para ver qué hace, cómo es y qué precauciones tomar en el taller. Cambia de marcha con la palanca de abajo: los piñones que transmiten el par se iluminan.',
  ayuda:'Pulsa <b>Despiece</b> para separar las piezas y <b>Rayos X</b> para ver la carcasa por dentro. Al meter una marcha verás el <b>sincronizador</b> igualar velocidades antes de engranar. Prueba a meter la <b>R</b> con el coche en movimiento.',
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
    fn:'Es la caja de aluminio que sujeta los ejes con sus rodamientos y guarda el aceite. En los turismos de tracción delantera también aloja el diferencial.',
    dato:'Se une en dos mitades con junta líquida. Revisa grietas, roscas y los alojamientos de los rodamientos. El nivel de aceite se comprueba por el tapón de llenado, con el coche horizontal.'},
  tapa:{name:'Tapa (cárter de 5ª)',cat:'carcasa',
    fn:'Cierra la caja por el extremo donde van la 5ª y su sincronizador.',
    dato:'Se sella con junta líquida o junta de papel según el fabricante. Aprieta sus tornillos en cruz y al par indicado.'},
  primario:{name:'Eje primario',cat:'ejes',
    fn:'Recibe el giro del motor a través del embrague y lleva los piñones conductores de todas las marchas, fijos al eje. También lleva el piñón de marcha atrás.',
    dato:'Revisa los dientes (picados, desconchados), las estrías del embrague y las pistas de los rodamientos. Un piñón dañado obliga a cambiar el eje y su pareja del secundario.'},
  secundario:{name:'Eje secundario',cat:'ejes',
    fn:'Es el eje de salida. Lleva los piñones locos y los sincronizadores, y en su extremo el piñón de ataque que mueve la corona del diferencial.',
    dato:'Revisa las pistas de las jaulas de agujas y del piñón de ataque. El piñón de ataque y la corona se cambian siempre juntos, porque van emparejados.'},
  pinones:{name:'Piñones locos',cat:'ejes',
    fn:'Son los piñones del secundario de 1ª a 5ª. Están siempre engranados con su pareja del primario y giran libres sobre jaulas de agujas hasta que su sincronizador los une al eje.',
    dato:'Cada uno lleva a un lado su corona de dientes de acoplamiento y el cono para el anillo sincronizador. Revisa dientes, conos y jaulas de agujas.'},
  sincros:{name:'Sincronizadores',cat:'mando',
    fn:'Cada uno tiene un buje fijo al eje, un desplazable que mueve la horquilla y dos anillos de bronce. Al meter la marcha, el anillo frena o acelera el piñón por rozamiento hasta igualar velocidades y entonces el desplazable engrana.',
    dato:'El anillo se mide contra su cono: si la holgura entre ambos (con el anillo apretado) baja del mínimo del fabricante, se cambia. Un anillo gastado hace que la marcha rasque. El desplazable de 1ª-2ª lleva por fuera los dientes de la marcha atrás.'},
  rodamientos:{name:'Rodamientos',cat:'ejes',
    fn:'Sujetan los ejes a la carcasa y les dejan girar con poco rozamiento, soportando los empujes de los piñones.',
    dato:'Se montan a presión con útil, empujando por la pista que va forzada. Si zumban o tienen holgura, se cambian. Muchos fabricantes piden cambiar los que se desmontan.'},
  horquillas:{name:'Horquillas',cat:'mando',
    fn:'Abrazan la ranura de cada desplazable y lo mueven a un lado o al otro para meter la marcha.',
    dato:'Mide el espesor de sus patines y su holgura en la ranura del desplazable. Una horquilla gastada o torcida hace que la marcha se salga.'},
  barras:{name:'Barras selectoras',cat:'mando',
    fn:'Llevan las horquillas. La palanca elige una barra (plano de la H) y la desplaza (marcha).',
    dato:'Llevan el enclavamiento: bolas y muelles que fijan cada barra en su posición y bloqueos que impiden meter dos marchas a la vez.'},
  marchaAtras:{name:'Piñón de marcha atrás',cat:'ejes',
    fn:'Es un piñón intermedio que se desliza en su propio eje. Al meter la R se coloca entre el piñón de R del primario y los dientes del desplazable de 1ª-2ª e invierte el giro.',
    dato:'La marcha atrás no suele estar sincronizada: hay que meterla con el coche parado y esperar un par de segundos con el embrague pisado.'},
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
ORDER:['carcasa','primario','secundario','pinones','sincros','rodamientos','horquillas','barras','marchaAtras','tapa','reten','contactor','palanca'],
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
  tapa:{name:'Tapa (cárter de 5ª)',pre:['rodamientos','barras','marchaAtras'],why:'La tapa cierra la caja: todo lo de dentro (ejes con rodamientos, barras con horquillas y piñón de marcha atrás) tiene que estar montado.',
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
  {s:'Silbido que solo aparece en 5ª y cambia con la velocidad.',ok:['pinones','primario'],
   hint:'Solo pasa en una marcha: busca su pareja de piñones.',
   ex:'El par de piñones de 5ª está desgastado (piñón del primario y piñón loco del secundario). Se cambian los dos.'},
  {s:'Hay una mancha de aceite en la unión entre motor y caja, y el embrague empieza a patinar.',ok:['reten'],
   hint:'El aceite sale por donde un eje atraviesa la carcasa hacia el embrague.',
   ex:'El retén del eje primario pierde aceite hacia la campana y mancha el disco de embrague. Se cambia el retén, y también el disco si está empapado.'},
  {s:'Al meter la marcha atrás no se encienden las luces de marcha atrás, aunque las lámparas están bien.',ok:['contactor'],
   hint:'¿Quién avisa de que la R está metida?',
   ex:'El contactor de marcha atrás no cierra el circuito. Se comprueba con el polímetro y se cambia.'},
  {s:'Cruje siempre al meter la marcha atrás, aunque el coche esté parado y se espere con el embrague pisado.',ok:['marchaAtras'],
   hint:'La R no lleva sincronizador: si cruje aun así, busca dientes dañados.',
   ex:'Dientes del piñón intermedio de marcha atrás dañados (también conviene comprobar que el embrague desembraga del todo).'},
  {s:'Todas las marchas entran duras y alguna no entra, con el motor parado.',ok:['palanca'],
   hint:'Con el motor parado no influye el embrague: mira el mando desde la palanca.',
   ex:'Cables o timonería gastados, agarrotados o mal regulados. Se revisan y se regulan en punto muerto.'},
  {s:'Tras una reparación, la caja se bloquea: el coche no se mueve y la palanca no sale de la marcha.',ok:['barras'],
   hint:'Hay un mecanismo que impide meter dos marchas a la vez.',
   ex:'Falta o está mal montado el enclavamiento de las barras (bolas o bloqueos): se han metido dos marchas a la vez.'}
],

vista:{origen:[-.8,.4,0], suelo:-2.9, az:.78, pol:1.12,
  centro:[0,-.05], tam:3.0,
  despiece:{centro:[.2,-.3], tam:4.6}},

construir(a){
  const {THREE,root,M,piece,add,glass,edges,ring,AX}=a;
  const R={}; a.R=R;
  const m=.032, D=m*52/2, W=.14;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), steelDark=M(0x6e787e,.75,.4), bronze=M(0xc08a4a,.7,.35);
  const SEC=[-D,0];
  // Marchas: x del plano, dientes primario/secundario, selector y lado
  const MX={'1':.2,'2':.76,'3':1.06,'4':1.6,'5':1.9}, SX={s12:.48,s34:1.33,s5:2.17};
  const Z={'1':[11,41],'2':[17,35],'3':[22,30],'4':[25,27],'5':[29,23]};
  R.Z=Z; R.D=D;
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(v[0]||0,v[1]||0,v[2]||0); g.add(o); return o;};

  /* Carcasa (semicarcasa de cristal, base) y tapa */
  const gC=piece('carcasa',[0,0,0]);
  const b1=new THREE.BoxGeometry(2.0,2.3,1.65); glass('carcasa',gC,b1,[.45,-.45,-.05]); edges(gC,b1,[.45,-.45,-.05]);
  const gT=piece('tapa',[2.2,0,0]);
  const b2=new THREE.BoxGeometry(1.1,2.3,1.65); glass('tapa',gT,b2,[2.0,-.45,-.05]); edges(gT,b2,[2.0,-.45,-.05]);

  /* Primario */
  const gP=piece('primario',[0,1.5,0]);
  R.prim=new THREE.Group(); gP.add(R.prim);
  add('primario',R.prim,new THREE.CylinderGeometry(.075,.075,3.45,18),steel,[.72,0,0],AX);
  for(let k=0;k<10;k++){const ang=k/10*Math.PI*2; add('primario',R.prim,new THREE.BoxGeometry(.4,.02,.02),steelDark,[-.8,Math.cos(ang)*.08,Math.sin(ang)*.08],[ang,0,0]);}
  R.pm={};
  for(const g in MX){R.pm[g]=G.mat('primario',0xb8c0c4); add('primario',R.prim,ENG.gearGeo(Z[g][0],m,W),R.pm[g],[MX[g],0,0]);}
  R.pm.R=G.mat('primario',0xb8c0c4); add('primario',R.prim,ENG.gearGeo(11,m,.1),R.pm.R,[SX.s12,0,0]);

  /* Secundario con piñón de ataque */
  const gS=piece('secundario',[0,-1.5,0]);
  const sPos=pos(gS,[0,-D,0]); R.sec=new THREE.Group(); sPos.add(R.sec);
  add('secundario',R.sec,new THREE.CylinderGeometry(.07,.07,2.9,18),steel,[1.0,0,0],AX);
  R.ataqueM=G.mat('secundario',0xb8c0c4);
  add('secundario',R.sec,ENG.gearGeo(14,.04,.16),R.ataqueM,[-.2,0,0]);
  Object.values(SX).forEach(x=>add('secundario',R.sec,new THREE.CylinderGeometry(.1,.1,.12,16),steelDark,[x,0,0],AX));

  /* Piñones locos (giran libres hasta que su sincronizador los une) */
  const gL=piece('pinones',[0,-1.5,1.6]);
  const lPos=pos(gL,[0,-D,0]); R.loose={}; R.sm={};
  for(const g in MX){
    const o=new THREE.Group(); o.position.x=MX[g]; lPos.add(o); R.loose[g]=o;
    R.sm[g]=G.mat('pinones',0x9fb0b8);
    add('pinones',o,ENG.gearGeo(Z[g][1],m,W,.08),R.sm[g]);
    const side=(g==='1'||g==='3')?1:-1;      // la corona de acoplamiento mira al sincronizador
    add('pinones',o,ENG.gearGeo(24,.016,.04,.08),M(0xa9b2b7,.85,.25),[side*(W/2+.02),0,0]);
  }

  /* Sincronizadores: buje, anillos y desplazable (el de 1ª-2ª con dientes de R por fuera) */
  const gY=piece('sincros',[0,-1.5,2.7]);
  const yPos=pos(gY,[0,-D,0]); R.hub=new THREE.Group(); yPos.add(R.hub); R.sleeve={}; R.slM={};
  for(const n in SX){
    add('sincros',R.hub,ring(.08,.2,.12,32),steelDark,[SX[n],0,0],AX);
    [-1,1].forEach(sd=>{ if(n==='s5'&&sd>0) return; add('sincros',R.hub,ring(.17,.215,.03,32),bronze,[SX[n]+sd*.085,0,0],AX); });
    const sl=new THREE.Group(); sl.position.x=SX[n]; R.hub.add(sl); R.sleeve[n]=sl;
    R.slM[n]=G.mat('sincros',0x6f8fa8,.7,.35);
    add('sincros',sl,ring(.2,.3,.13,36),R.slM[n],[0,0,0],AX);
    add('sincros',sl,ring(.29,.33,.035,36),R.slM[n],[0,0,0],AX);
    if(n==='s12') add('sincros',sl,ENG.gearGeo(36,m,.1,.3),R.slM[n],[0,0,0]);
  }

  /* Marcha atrás: piñón intermedio deslizante */
  const a1=11*m/2+16*m/2, b1d=36*m/2+16*m/2;
  const yI=(b1d*b1d-a1*a1-D*D)/(2*D), zI=Math.sqrt(a1*a1-yI*yI);
  R.idlerYZ=[yI,zI];
  const gR=piece('marchaAtras',[0,.5,1.7]);
  const iPos=pos(gR,[0,yI,zI]);
  add('marchaAtras',iPos,new THREE.CylinderGeometry(.04,.04,.9,10),steelDark,[.45,0,0],AX);
  R.idler=new THREE.Group(); R.idler.position.x=SX.s12-.14; iPos.add(R.idler);
  R.idM=G.mat('marchaAtras',0x9fb0b8);
  add('marchaAtras',R.idler,ENG.gearGeo(16,m,.1,.045),R.idM);

  /* Rodamientos */
  const gB=piece('rodamientos',[0,0,-1.9]);
  [[-.42,0],[2.42,0],[-.42,-D],[2.42,-D]].forEach(([x,y])=>{
    add('rodamientos',gB,ring(.08,.17,.11,28),M(0x2c6fa3,.4,.45),[x,y,0],AX);
    add('rodamientos',gB,ring(.09,.16,.112,28),M(0xc9d1d5,.9,.2),[x,y,0],AX);
  });

  /* Barras selectoras y horquillas (lado -z) */
  const BAR={s12:-.22,s34:-.42,s5:-.62}, BZ=-.66;
  const gBa=piece('barras',[0,.4,-2.3]); const gH=piece('horquillas',[0,.2,-1.4]);
  R.bar={}; R.fork={};
  const fM=M(0x7d6b4f,.7,.45);
  for(const n in BAR){
    const br=new THREE.Group(); gBa.add(br); R.bar[n]=br;
    add('barras',br,new THREE.CylinderGeometry(.035,.035,2.7,10),steel,[1.05,BAR[n],BZ],AX);
    add('barras',br,new THREE.BoxGeometry(.06,.06,.08),steelDark,[n==='s5'?2.3:-.1,BAR[n],BZ+.06]);
    const fk=new THREE.Group(); fk.position.x=SX[n]; gH.add(fk); R.fork[n]=fk;
    const arc=new THREE.Mesh(new THREE.TorusGeometry(.33,.022,6,24,Math.PI),fM);
    arc.rotation.set(0,Math.PI/2,Math.PI/2); arc.position.y=-D; arc.userData.piece='horquillas'; fk.add(arc); a.pieces.horquillas.mats.add(fM);
    const p1=new THREE.Vector3(0,-D,-.33), p2=new THREE.Vector3(0,BAR[n],BZ);
    const len=p1.distanceTo(p2), mid=p1.clone().add(p2).multiplyScalar(.5);
    const arm=add('horquillas',fk,new THREE.BoxGeometry(.05,len,.05),fM,[0,mid.y,mid.z]);
    arm.rotation.x=Math.atan2(p2.z-p1.z,p2.y-p1.y);
    add('horquillas',fk,new THREE.CylinderGeometry(.055,.055,.12,12),fM,[0,BAR[n],BZ],AX);
  }
  // Horquilla del piñón de marcha atrás, movida por la barra de 5ª-R
  R.rfork=new THREE.Group(); R.rfork.position.x=SX.s12-.14; gH.add(R.rfork);
  add('horquillas',R.rfork,new THREE.BoxGeometry(.05,.05,Math.abs(BZ-zI)+.1),fM,[0,yI+.33,(BZ+zI)/2]);
  add('horquillas',R.rfork,new THREE.BoxGeometry(.05,.3,.05),fM,[0,yI+.18,zI]);

  /* Retenes: primario y salida de palier */
  const gRt=piece('reten',[-1.3,0,0]);
  const rub=M(0x8a2c22,.1,.8);
  add('reten',gRt,ring(.075,.16,.06,28),rub,[-.62,0,0],AX);
  /* Diferencial de referencia (no se monta aquí: es del módulo de transmisión) */
  const cY=-D-.7, cZ=-Math.sqrt(Math.pow(14*.04/2+52*.04/2,2)-.49);
  R.cor=new THREE.Group(); R.cor.position.set(-.2,cY,cZ); root.add(R.cor);
  const ghost=new THREE.MeshStandardMaterial({color:0x8fd3e3,transparent:true,opacity:.18,depthWrite:false,metalness:.2,roughness:.3});
  const cg=new THREE.Mesh(ENG.gearGeo(52,.04,.16,.75),ghost); R.cor.add(cg);
  R.corA=Math.atan2(cZ-0,cY-(-D));  // dirección secundario → corona
  add('reten',gRt,ring(.12,.22,.06,28),rub,[-.55,cY,cZ],AX);

  /* Contactor de marcha atrás, junto a la barra de 5ª-R */
  const gK=piece('contactor',[.9,0,-1.4]);
  add('contactor',gK,new THREE.CylinderGeometry(.06,.06,.3,12),M(0x9aa5ab,.7,.35),[2.3,BAR.s5,BZ-.28],[Math.PI/2,0,0]);
  add('contactor',gK,new THREE.BoxGeometry(.14,.12,.12),M(0x1e2428,.2,.8),[2.3,BAR.s5,BZ-.48]);

  /* Palanca sobre la caja */
  const gPa=piece('palanca',[0,1.5,0]);
  R.lever=new THREE.Group(); R.lever.position.set(.9,.95,-.2); gPa.add(R.lever);
  add('palanca',gPa,new THREE.BoxGeometry(.4,.08,.4),M(0x3d474d,.6,.5),[.9,.92,-.2]);
  add('palanca',R.lever,new THREE.SphereGeometry(.07,14,10),steel,[0,0,0]);
  add('palanca',R.lever,new THREE.CylinderGeometry(.03,.03,.85,10),steel,[0,.42,0]);
  add('palanca',R.lever,new THREE.SphereGeometry(.11,16,12),M(0x1e2428,.2,.7),[0,.88,0]);
  add('palanca',gPa,new THREE.CylinderGeometry(.025,.025,.9,8),steelDark,[.9,.5,-.2]);

  /* Cambio */
  R.cambio=new ENG.Cambio({sincro:true,selectores:['s12','s34','s5','sR'],marchas:{
    '1':{sel:'s12',lado:-1,rel:41/11,palanca:[-1,-1]}, '2':{sel:'s12',lado:1,rel:35/17,palanca:[1,-1]},
    '3':{sel:'s34',lado:-1,rel:30/22,palanca:[-1,0]}, '4':{sel:'s34',lado:1,rel:27/25,palanca:[1,0]},
    '5':{sel:'s5',lado:-1,rel:23/29,palanca:[-1,1]}, 'R':{sel:'sR',lado:1,rel:-36/11,palanca:[1,1]}}});
  a.cj={thP:0,thS:0,wp:0,ws:0,thI:0,crunch:0,msg:''};
},

mandos(a,dock){
  const R=a.R;
  a.setMarcha=ENG.dock(a,dock,[['1','3','5'],['2','4','R']],g=>{R.cambio.pedir(g); a.setMarcha(g);});
  a.setMarcha('N');
},

animar(a,dt,now){
  const R=a.R, c=a.cj, est=a.estado, cb=R.cambio, D=R.D, Z=R.Z;
  const W=2.4, we=W*est.omega;
  const dist=.13, MX={'1':.2,'2':.76,'3':1.06,'4':1.6,'5':1.9};
  cb.update(dt,{
    antes:g=>{ if(g==='R' && Math.abs(c.ws)>.12){ a.toast('¡Cruje! La R solo con el coche parado',true); c.crunch=1.2; a.setMarcha('N'); return false; } },
    sincro:(g,d)=>{ const t=c.ws*cb.cfg.marchas[g].rel; c.wp+=(t-c.wp)*Math.min(1,d*14); }
  });
  // Embrague automático: suelto en marcha o en punto muerto, pisado mientras se cambia
  const quieto=cb.fase==='quieto';
  if(quieto){
    c.wp+=(we-c.wp)*Math.min(1,dt*2.2);
    if(cb.cur!=='N') c.ws=c.wp/cb.cfg.marchas[cb.cur].rel;
  } else if(!cb.sync) c.wp+=(0-c.wp)*Math.min(1,dt*.7);
  if(!quieto||cb.cur==='N') c.ws*=Math.exp(-dt/7);
  c.thP+=c.wp*dt;
  R.prim.rotation.x=c.thP;
  for(const g in R.loose) R.loose[g].rotation.x=ENG.fase(c.thP,Z[g][0],Z[g][1],Math.PI);
  // Marcha atrás: el intermedio solo gira cuando está engranado
  const sR=cb.sel.sR, aPI=Math.atan2(R.idlerYZ[1],R.idlerYZ[0]);
  R.idler.position.x=.48-.14*(1-sR);
  if(sR>.5) c.thI=ENG.fase(c.thP,11,16,aPI);
  R.idler.rotation.x=c.thI;
  if(quieto && cb.cur==='R'){
    c.thS=ENG.fase(c.thI,16,36,Math.atan2(0-R.idlerYZ[1],-D-R.idlerYZ[0]));
  } else if(quieto && cb.cur!=='N'){
    c.thS=R.loose[cb.cur].rotation.x;
  } else c.thS+=c.ws*dt;
  R.sec.rotation.x=c.thS; R.hub.rotation.x=c.thS;
  R.cor.rotation.x=ENG.fase(c.thS,14,52,R.corA);
  // Desplazables, horquillas, barras y palanca
  for(const n of ['s12','s34','s5']){ R.sleeve[n].position.x=({s12:.48,s34:1.33,s5:2.17})[n]+cb.sel[n]*dist; R.fork[n].position.x=({s12:.48,s34:1.33,s5:2.17})[n]+cb.sel[n]*dist; }
  R.bar.s12.position.x=cb.sel.s12*dist; R.bar.s34.position.x=cb.sel.s34*dist; R.bar.s5.position.x=(cb.sel.s5-cb.sel.sR)*dist;
  R.fork.s5.position.x=2.17+cb.sel.s5*dist;
  R.rfork.position.x=.48-.14*(1-sR);
  R.lever.rotation.z=-cb.lev[0]*.32; R.lever.rotation.x=cb.lev[1]*.3;
  // Flujo de par iluminado
  const f=new Set();
  if(quieto && cb.cur!=='N' && we>.05){
    if(cb.cur==='R'){f.add(R.pm.R); f.add(R.idM); f.add(R.slM.s12);}
    else {f.add(R.pm[cb.cur]); f.add(R.sm[cb.cur]); f.add(R.slM[({'1':'s12','2':'s12','3':'s34','4':'s34','5':'s5'})[cb.cur]]);}
    f.add(R.ataqueM);
  }
  R.G.update(f,now);
  if(quieto && a.setMarcha && R.shown!==cb.cur){R.shown=cb.cur; a.setMarcha(cb.cur);}
  // Marcador
  c.crunch=Math.max(0,c.crunch-dt);
  const mg=cb.cur, rel=mg==='N'?null:cb.cfg.marchas[mg].rel;
  const rows=[['Marcha',quieto?(mg==='N'?'Punto muerto':(mg==='R'?'Marcha atrás':mg+'ª')):'Cambiando…',quieto?(mg==='N'?'':'ok'):'cool'],
    ['Relación',rel?ENG.coma(Math.abs(rel))+' : 1':'—',''],
    ['Primario',ENG.rpm(c.wp,W),''],['Secundario',ENG.rpm(c.ws,W),'']];
  if(cb.sync) rows.push(['Sincronizador','Igualando','warn']);
  if(c.crunch>0) rows.push(['Caja','¡Cruje!','bad']);
  return rows;
}
};
