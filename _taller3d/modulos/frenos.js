/* Taller 3D de frenos y ruedas: las cuatro ruedas, con frenos de disco y pinza flotante delante y de tambor
   detrás (plato, bombín, zapatas, regulador, muelles y freno de mano), circuito hidráulico (pedal, servofreno,
   bomba, grupo ABS, tuberías y latiguillos), ABS con sensor y anillo fónico, y apriete de tornillos en cruz.
   Se dibuja el lado derecho (+X hacia fuera) y el izquierdo sale en espejo. Z hacia delante. */
window.TALLER = {
clave:'taller3d-frenos-v1',
textos:{
  sist:'los frenos y las ruedas', montado:'¡Frenos y ruedas montados!', desmontado:'¡Frenos y ruedas desmontados!',
  intro:'Los frenos de las cuatro ruedas con todo su circuito: discos y pinzas delante, tambores con zapatas detrás, y pedal, servofreno, bomba, grupo ABS, tuberías y latiguillos. Toca cualquier pieza para ver qué hace. Pisa el freno con el pedal de abajo: delante el pistón aprieta las pastillas y detrás el bombín abre las zapatas contra el tambor. Echa el freno de mano y mira cómo el cable abre solo las zapatas traseras.',
  ayuda:'Acerca la cámara a una rueda para verla de cerca. Pulsa <b>Despiece</b> para separar las piezas y <b>Rayos X</b> para ver dentro del tambor. Activa <b>Hielo</b> y frena a fondo: sin <b>ABS</b> las ruedas se bloquean y el coche deja de obedecer y se cruza; con ABS las ruedas siguen girando y el coche sigue recto. Usa <b>Rueda delantera</b> y <b>Rueda trasera</b> para verlas de cerca. En <b>Montar</b>, los tornillos de la rueda se aprietan <b>en cruz</b>.',
  retoMontar:'Solo quedan en su sitio las manguetas con los bujes, el eje trasero y el pedal.'
},

CAT:{
  friccion:{label:'Disco y pinza',color:'#ff8a1f',risk:'El polvo de las pastillas es nocivo: no lo soples, límpialo con limpiador de frenos y usa guantes y mascarilla. Después de frenar, el disco y la pinza queman.'},
  hidraulico:{label:'Circuito hidráulico',color:'#ffd04a',risk:'El líquido de frenos irrita la piel y los ojos y se come la pintura: guantes de nitrilo y gafas. Es higroscópico: no reutilices el que sale, y entrégalo como residuo peligroso.'},
  abs:{label:'ABS',color:'#5fd3e6',risk:'Desconecta la batería antes de soltar el conector del grupo ABS. No golpees el anillo fónico ni acerques imanes al sensor.'},
  tambor:{label:'Freno de tambor',color:'#9ad06a',risk:'Los muelles de las zapatas saltan con fuerza: usa los alicates de muelles y gafas. No soples el polvo del tambor. Quita el freno de mano y recoge el regulador antes de sacar el tambor.'},
  rueda:{label:'Rueda',color:'#c3ccd0',risk:'Coche en elevador o sobre borriquetas, nunca solo sobre el gato. La rueda pesa: muévela rodando. Aprieta con llave dinamométrica, nunca solo con la pistola de impacto.'}
},
P:{
  mangueta:{name:'Manguetas, bujes y eje trasero',cat:'rueda',
    fn:'Soportes de las ruedas con su rodamiento y el buje, que gira con la rueda. Delante, a la mangueta se atornillan el soporte de la pinza y el sensor del ABS; detrás, el eje lleva atornillados los platos de los tambores.',
    dato:'Es de la suspensión: aquí está de referencia. La cara del buje tiene que estar limpia de óxido; si no, el disco no asienta plano y vibra.'},
  anillo:{name:'Anillo fónico',cat:'abs',
    fn:'Corona dentada (o magnética) que gira con la rueda. El sensor cuenta sus dientes para saber a qué velocidad gira.',
    dato:'Un diente roto, suciedad o un anillo agrietado dan una señal falsa y encienden el testigo del ABS.'},
  sensorABS:{name:'Sensor del ABS',cat:'abs',
    fn:'Sensor atornillado a la mangueta que lee el anillo fónico y manda a la centralita del ABS la velocidad de la rueda.',
    dato:'Se comprueba con el polímetro o el osciloscopio y con el equipo de diagnosis. Limpia su alojamiento antes de montarlo: el óxido lo separa del anillo.'},
  disco:{name:'Disco de freno',cat:'friccion',
    fn:'Disco de fundición que gira con la rueda. Las pastillas lo aprietan y convierten el movimiento en calor. Este es ventilado: dos caras con aletas en medio para enfriarse.',
    dato:'Mide el espesor (tiene un mínimo grabado) y el alabeo con reloj comparador. Se cambian por parejas en el mismo eje, con pastillas nuevas.'},
  soporte:{name:'Soporte de la pinza',cat:'friccion',
    fn:'Pieza atornillada a la mangueta que abraza el disco. Sujeta las pastillas y lleva las guías por las que se desliza la pinza.',
    dato:'Limpia los asientos de las pastillas y engrasa las guías con grasa para frenos. Guías agarrotadas hacen que frene más una pastilla que otra.'},
  pastillas:{name:'Pastillas',cat:'friccion',
    fn:'Dos placas con material de fricción, una a cada lado del disco. Al frenar se aprietan contra él.',
    dato:'Tienen un espesor mínimo y muchas llevan testigo de desgaste, metálico o eléctrico. Tras cambiarlas hay que asentarlas con frenadas suaves.'},
  pinza:{name:'Pinza y pistón',cat:'friccion',
    fn:'Pinza flotante: el líquido empuja el pistón contra la pastilla interior, y la pinza, que desliza en sus guías, tira de la pastilla exterior. Así las dos aprietan el disco.',
    dato:'Al cambiar pastillas, el pistón se recoge con útil. Un pistón agarrotado hace que la rueda frene sola y se caliente, o que el coche se vaya a un lado.'},
  latiguillo:{name:'Latiguillo',cat:'hidraulico',
    fn:'Tubo flexible que lleva el líquido de la tubería rígida del chasis a la pinza, que se mueve con la suspensión y la dirección.',
    dato:'Revisa grietas y que no esté hinchado: un latiguillo que se hincha deja el pedal esponjoso. No dejes la pinza colgando de él.'},
  tuberias:{name:'Tuberías rígidas',cat:'hidraulico',
    fn:'Tubos metálicos que llevan el líquido de la bomba al grupo ABS y de ahí a cada rueda.',
    dato:'Revisa la corrosión, sobre todo en las grapas. Después de abrir el circuito hay que purgarlo para sacar el aire.'},
  grupoABS:{name:'Grupo hidráulico del ABS',cat:'abs',
    fn:'Bloque con electroválvulas, bomba de retorno y centralita. Si una rueda se va a bloquear, baja y sube la presión de esa rueda muchas veces por segundo para que siga girando.',
    dato:'Al actuar se nota vibrar el pedal y se oye un zumbido: es normal. Algunos necesitan el equipo de diagnosis para purgarlos.'},
  bomba:{name:'Bomba de freno',cat:'hidraulico',
    fn:'Cilindro principal con su depósito de líquido. El pedal empuja sus pistones y crea la presión en el circuito, que va en dos circuitos separados por seguridad.',
    dato:'Revisa el nivel del depósito: si baja, las pastillas están gastadas o hay una fuga. El líquido se cambia cada dos años porque absorbe agua.'},
  servo:{name:'Servofreno',cat:'hidraulico',
    fn:'Membrana grande entre el pedal y la bomba. Usa el vacío del motor (o una bomba de vacío) para multiplicar la fuerza del pie.',
    dato:'Prueba: con el motor parado, bombea el pedal hasta que esté duro, pisa y arranca. Si el pedal baja un poco, el servo funciona.'},
  pedal:{name:'Pedal de freno',cat:'hidraulico',
    fn:'Palanca que multiplica la fuerza del pie y empuja la varilla del servofreno. Lleva el interruptor de las luces de freno.',
    dato:'Aquí es la referencia. Su recorrido libre y su altura dicen mucho del estado del circuito.'},
  plato:{name:'Platos portazapatas',cat:'tambor',
    fn:'Chapa atornillada al eje trasero, detrás de cada tambor. Sujeta el bombín, las zapatas, los muelles y el regulador, y lleva el apoyo fijo de abajo donde empujan las zapatas al frenar.',
    dato:'Revisa que no esté doblado ni oxidado en los apoyos de las zapatas: un punto de apoyo gastado hace chirriar el freno. Engrasa esos apoyos con un poco de grasa para frenos.'},
  bombin:{name:'Bombines de rueda',cat:'tambor',
    fn:'Cilindro con dos pistones, arriba en el plato. La presión del líquido empuja los dos pistones hacia fuera y estos abren las zapatas contra el tambor.',
    dato:'Al sacar el tambor, levanta los guardapolvos del bombín: si hay líquido, el bombín pierde y empapa las zapatas. Se cambia y se purga.'},
  zapatas:{name:'Zapatas',cat:'tambor',
    fn:'Dos medias lunas de acero con material de fricción. Al frenar se abren y rozan por dentro del tambor. La zapata delantera se arrastra con el giro y aprieta más (efecto autobloqueante).',
    dato:'Se cambian por ejes, nunca una sola. Si el forro está manchado de líquido o grasa, no se limpia: se cambia.'},
  muelles:{name:'Muelles de retorno',cat:'tambor',
    fn:'Muelles que unen las dos zapatas. Al soltar el pedal las cierran y las separan del tambor para que la rueda gire libre.',
    dato:'Con el calor pierden fuerza: si las zapatas no vuelven, el freno roza y se calienta. Se cambian con el kit de muelles al cambiar zapatas.'},
  regulador:{name:'Regulador automático',cat:'tambor',
    fn:'Barra entre las dos zapatas con una rueda dentada. Cuando el forro se gasta y las zapatas se abren de más, la rueda avanza un diente y alarga la barra: así la holgura con el tambor se mantiene.',
    dato:'Si se agarrota, el pedal baja más y el freno de mano necesita más recorrido. Al montar, déjalo recogido y deja que se ajuste pisando el freno varias veces.'},
  tambor:{name:'Tambores',cat:'tambor',
    fn:'Campana de fundición que gira con la rueda. Las zapatas rozan su cara interior. Encierra todo el freno y lo protege del agua y la suciedad.',
    dato:'Tiene grabado el diámetro interior máximo: se mide con calibre de tambores. Si cuesta sacarlo, recoge el regulador: el borde gastado hace escalón.'},
  frenoMano:{name:'Freno de mano',cat:'tambor',
    fn:'Palanca, igualador y dos cables hasta los tambores traseros. El cable mueve una palanca en la zapata trasera y abre las dos zapatas sin usar el líquido: sirve para dejar el coche parado y de freno de emergencia.',
    dato:'En la ITV se mide su eficacia. Si hay que tirar mucho, primero revisa el regulador de los tambores; solo después se tensa el cable en el igualador.'},
  rueda:{name:'Ruedas',cat:'rueda',
    fn:'Llanta y neumático. El neumático es quien de verdad frena el coche: el freno solo puede llegar hasta el agarre que tenga.',
    dato:'Comprueba presiones, dibujo (mínimo legal 1,6 mm) y desgaste: un desgaste irregular avisa de problemas de suspensión.'},
  tornillos:{name:'Tornillos de rueda',cat:'rueda',
    fn:'Sujetan la llanta y el disco contra el buje. Se aprietan en cruz para que la llanta asiente plana.',
    dato:'Primero se arriman a mano, luego se aprietan en cruz y al final al par con la rueda en el suelo. Revisa el apriete a los 50-100 km.'}
},
ORDER:['mangueta','anillo','sensorABS','disco','soporte','pastillas','pinza','plato','bombin','zapatas','regulador','muelles','frenoMano','tambor','latiguillo','tuberias','grupoABS','bomba','servo','pedal','rueda','tornillos'],
BASE:['mangueta','pedal'],
BUILD:{
  anillo:{name:'Anillo fónico',pre:[],why:''},
  sensorABS:{name:'Sensor del ABS',pre:['anillo'],why:'El sensor lee el anillo fónico: se monta con el anillo en su sitio para comprobar la distancia entre los dos.',
    whyOut:'El sensor tapa el anillo fónico.'},
  disco:{name:'Disco de freno',pre:[],why:''},
  soporte:{name:'Soporte de la pinza',pre:['disco'],why:'El soporte abraza el disco: con el soporte puesto el disco no entra.',
    whyOut:'El soporte abraza el disco: con el soporte puesto el disco no sale.'},
  pastillas:{name:'Pastillas',pre:['soporte'],why:'Las pastillas se colocan en el soporte, con sus grapas: primero el soporte.',
    whyOut:'Las pastillas están sujetas en el soporte.'},
  pinza:{name:'Pinza y pistón',pre:['pastillas'],why:'La pinza se monta sobre las pastillas con el pistón recogido.',
    whyOut:'La pinza tapa las pastillas.'},
  plato:{name:'Platos portazapatas',pre:[],why:''},
  bombin:{name:'Bombines de rueda',pre:['plato'],why:'El bombín se atornilla al plato portazapatas: primero el plato.',
    whyOut:'El bombín va atornillado al plato.'},
  zapatas:{name:'Zapatas',pre:['bombin'],why:'Las puntas de arriba de las zapatas apoyan en los pistones del bombín: primero el bombín.',
    whyOut:'Las zapatas apoyan en el bombín: mientras estén puestas, el bombín no sale.'},
  regulador:{name:'Regulador automático',pre:['zapatas'],why:'El regulador va entre las dos zapatas, con ellas un poco abiertas: primero las zapatas.',
    whyOut:'El regulador está entre las dos zapatas.'},
  muelles:{name:'Muelles de retorno',pre:['zapatas','regulador'],why:'Los muelles unen las dos zapatas y dejan el regulador sujeto entre ellas: se ponen al final, con los alicates de muelles.',
    whyOut:'Los muelles sujetan las zapatas y el regulador.'},
  frenoMano:{name:'Freno de mano',pre:['zapatas'],why:'Cada cable se engancha en la palanca de la zapata trasera: tiene que estar la zapata.',
    whyOut:'Los cables están enganchados a las zapatas traseras.'},
  tambor:{name:'Tambores',pre:['muelles','frenoMano'],why:'El tambor tapa todo el freno: se monta con las zapatas, el regulador, los muelles y el cable ya en su sitio.',
    whyOut:'El tambor tapa las zapatas, los muelles y el regulador: se saca antes, con el freno de mano quitado.'},
  latiguillo:{name:'Latiguillos',pre:['pinza','bombin'],why:'Cada latiguillo se rosca a su pinza o a su bombín con arandelas nuevas: primero las pinzas y los bombines.',
    whyOut:'Los latiguillos están unidos a las pinzas, a los bombines y a las tuberías.'},
  servo:{name:'Servofreno',pre:[],why:''},
  bomba:{name:'Bomba de freno',pre:['servo'],why:'La bomba se atornilla delante del servofreno, que la empuja.',
    whyOut:'La bomba va atornillada al servofreno y unida a las tuberías.'},
  grupoABS:{name:'Grupo hidráulico del ABS',pre:[],why:''},
  tuberias:{name:'Tuberías rígidas',pre:['bomba','grupoABS','latiguillo'],why:'Las tuberías unen la bomba, el grupo ABS y el latiguillo: tienen que estar los tres. Después se purga el circuito.',
    whyOut:'Las tuberías unen la bomba, el grupo ABS y el latiguillo.'},
  rueda:{name:'Ruedas',pre:['pinza','sensorABS','tambor'],why:'La rueda tapa el freno: delante el disco, la pinza y el sensor, y detrás el tambor. Va cuando los frenos están montados.',
    whyOut:'La rueda tapa el freno: primero hay que sacarla.'},
  tornillos:{name:'Tornillos de rueda',pre:['rueda'],why:'Los tornillos sujetan la rueda contra el buje: primero hay que presentar la rueda.',
    whyOut:'Los tornillos sujetan la rueda.', ok:'Bien apretados en cruz. Al final, al par con la dinamométrica y la rueda en el suelo.'}
},
CASES:[
  {s:'Al frenar desde autovía, el volante y el pedal vibran; a poca velocidad no se nota.',ok:['disco'],
   hint:'Algo que gira con la rueda y no es plano.',
   ex:'Disco alabeado o con espesor desigual. Se mide con reloj comparador y micrómetro; se cambian los dos del eje con pastillas nuevas.'},
  {s:'El pedal está esponjoso, baja mucho y mejora si se bombea.',ok:['tuberias','latiguillo'],
   hint:'Hay algo compresible en el circuito.',
   ex:'Aire en el circuito, casi siempre tras abrirlo sin purgar bien, o un latiguillo que se hincha. Hay que purgar rueda por rueda, de la más lejana a la más cercana a la bomba.'},
  {s:'Ruido metálico agudo al frenar, que antes no hacía.',ok:['pastillas'],
   hint:'El material de fricción se gasta.',
   ex:'Pastillas gastadas: el testigo metálico roza el disco, o ya roza la placa de acero. Cambia pastillas y revisa el disco.'},
  {s:'Al frenar, el coche se va hacia un lado.',ok:['pinza','soporte'],
   hint:'Una rueda frena más que la otra.',
   ex:'Pistón o guías de la pinza agarrotados en una rueda: esa rueda frena menos. También puede ser un latiguillo obstruido o neumáticos distintos.'},
  {s:'El testigo del ABS está encendido y los frenos van bien.',ok:['sensorABS','anillo'],
   hint:'El ABS no sabe a qué velocidad gira una rueda.',
   ex:'Sensor del ABS averiado o sucio, cable roto o anillo fónico dañado. La diagnosis dice qué rueda falla. Los frenos funcionan, pero sin ABS.'},
  {s:'El pedal está muy duro y hay que pisar con mucha fuerza para frenar.',ok:['servo'],
   hint:'Falta la ayuda que multiplica la fuerza del pie.',
   ex:'Servofreno sin vacío: membrana rota, válvula antirretorno o tubo de vacío dañados, o bomba de vacío averiada.'},
  {s:'Parado en un semáforo, el pedal se hunde poco a poco y no hay fugas por fuera.',ok:['bomba'],
   hint:'El líquido se escapa por dentro, no por fuera.',
   ex:'Retenes internos de la bomba de freno gastados: el líquido pasa de una cámara a otra y la presión se pierde.'},
  {s:'Tras un viaje sin apenas frenar, una llanta quema y huele a quemado; el coche parece frenado.',ok:['pinza'],
   hint:'Algo no vuelve a su sitio al soltar el pedal.',
   ex:'Pistón de la pinza agarrotado que no retrocede: la pastilla roza siempre, el disco se calienta y gasta frenos y combustible.'},
  {s:'Hay que tirar mucho de la palanca del freno de mano y, aun así, el coche se mueve en cuesta.',ok:['regulador','frenoMano'],
   hint:'La holgura entre las zapatas y el tambor.',
   ex:'Regulador automático agarrotado o cable estirado: las zapatas quedan lejos del tambor. Primero se libera y ajusta el regulador; después, si hace falta, se tensa el cable en el igualador.'},
  {s:'Una llanta trasera está húmeda por dentro y el coche frena peor.',ok:['bombin'],
   hint:'Por dentro del tambor hay líquido.',
   ex:'Bombín de rueda con fuga: el líquido empapa las zapatas. Se cambia el bombín y las zapatas de los dos lados y se purga el circuito.'},
  {s:'Chirrido metálico atrás al frenar; al sacar el tambor, tiene un escalón y rayas por dentro.',ok:['zapatas','tambor'],
   hint:'Algo se ha gastado hasta el metal.',
   ex:'Zapatas gastadas hasta el remache que han rayado el tambor. Se mide el diámetro interior (el máximo va grabado) y se cambian zapatas y tambores por ejes.'},
  {s:'Al soltar el freno, una rueda trasera sigue rozando y se calienta; las zapatas no vuelven.',ok:['muelles'],
   hint:'¿Qué cierra las zapatas al soltar el pedal?',
   ex:'Muelles de retorno vencidos o rotos: las zapatas no se separan del tambor. Se cambia el kit de muelles en los dos lados.'},
  {s:'Después de cambiar una rueda, se nota un golpeteo que aumenta con la velocidad.',ok:['tornillos'],
   hint:'¿Cómo se apretó la rueda?',
   ex:'Tornillos flojos o apretados seguidos en vez de en cruz: la llanta no asienta. Para enseguida y aprieta en cruz y al par.'}
],

vista:{origen:[1.5,-.2,2.1], suelo:-.82, az:.62, pol:1.05,
  centro:[0,.2], tam:3.6,
  despiece:{centro:[0,.4], tam:4.6}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={giro:[]}; a.R=R;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), rub=M(0x1c1f22,.1,.85), black=M(0x22272b,.3,.6);
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const cil=TRN.cil;
  const PHI=1.16;    // posición de la pinza: delante y arriba del disco
  const enPinza=g=>{const o=new THREE.Group(); o.rotation.x=PHI; g.add(o); return o;};
  const mundo=(x,y,z)=>[x,y*Math.cos(PHI)-z*Math.sin(PHI),y*Math.sin(PHI)+z*Math.cos(PHI)];

  /* Mangueta y buje */
  const gM=piece('mangueta',[0,0,0]);
  const mM=M(0x6f7c84,.6,.45);
  add('mangueta',gM,new THREE.BoxGeometry(.14,.4,.36),mM,[-.3,0,0]);
  add('mangueta',gM,new THREE.BoxGeometry(.1,.45,.1),mM,[-.3,.42,0],[0,0,.1]);
  add('mangueta',gM,new THREE.BoxGeometry(.1,.22,.1),mM,[-.3,-.3,0]);
  add('mangueta',gM,new THREE.BoxGeometry(.1,.14,.3),mM,[-.28,.1,-.3]);
  const bj=pos(gM,[0,0,0]); R.giro.push(bj);
  add('mangueta',bj,cil(.09,.2,20),M(0x8e989e,.75,.38),[-.14,0,0],AX);
  add('mangueta',bj,cil(.17,.04,26),M(0x8e989e,.75,.38),[-.02,0,0],AX);

  /* Anillo fónico */
  const gAn=piece('anillo',[-.4,-.7,0]);
  const an=pos(gAn,[-.2,0,0]); R.giro.push(an);
  add('anillo',an,ring(.08,.11,.05,32),steel,[0,0,0],AX);
  for(let k=0;k<36;k++){const t=k/36*Math.PI*2; add('anillo',an,new THREE.BoxGeometry(.05,.025,.012),steel,[0,Math.cos(t)*.12,Math.sin(t)*.12],[t,0,0]);}

  /* Sensor del ABS */
  const gS=piece('sensorABS',[-.3,.7,.4]);
  add('sensorABS',gS,cil(.025,.14,12),black,[-.2,.2,0]);
  add('sensorABS',gS,new THREE.BoxGeometry(.06,.04,.08),black,[-.2,.28,0]);
  add('sensorABS',gS,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.2,.3,0],[-.3,.5,.05],[-.45,.75,-.1],[-.6,.95,-.3]].map(p=>new THREE.Vector3(...p))),30,.012,5),black);

  /* Disco ventilado */
  const gD=piece('disco',[.85,0,0]);
  const dg=pos(gD,[0,0,0]); R.giro.push(dg);
  R.discM=M(0x8a9298,.75,.38); R.discM.userData.propio=true; a.pieces.disco.mats.add(R.discM);
  add('disco',dg,ring(.17,.4,.022,56),R.discM,[-.025,0,0],AX);
  add('disco',dg,ring(.17,.4,.022,56),R.discM,[.025,0,0],AX);
  for(let k=0;k<30;k++){const t=k/30*Math.PI*2; add('disco',dg,new THREE.BoxGeometry(.03,.2,.012),dark,[0,Math.cos(t)*.29,Math.sin(t)*.29],[t,0,0]);}
  add('disco',dg,cil(.17,.1,32),M(0x6e787e,.7,.4),[.06,0,0],AX);
  for(let k=0;k<5;k++){const t=k/5*Math.PI*2; add('disco',dg,cil(.02,.11,8),dark,[.06,Math.cos(t)*.11,Math.sin(t)*.11],AX);}

  /* Soporte de la pinza (abraza el disco) */
  const gSo=piece('soporte',[0,.35,.9]);
  const so=enPinza(gSo), soM=M(0x5d676d,.6,.45);
  [-1,1].forEach(k=>{
    add('soporte',so,new THREE.BoxGeometry(.24,.08,.05),soM,[-.02,.32,k*.15]);
    add('soporte',so,new THREE.BoxGeometry(.05,.22,.05),soM,[-.16,.2,k*.15]);
    add('soporte',so,cil(.022,.26,10),steel,[-.02,.4,k*.17],AX);    // guías
  });

  /* Pastillas */
  const gPa=piece('pastillas',[.2,.6,.5]);
  const pa=enPinza(gPa), fr=M(0x3f3128,.1,.9), pl=M(0x8e989e,.7,.4);
  R.padIn=pos(pa,[0,0,0]); R.padOut=pos(pa,[0,0,0]);
  [[R.padIn,-1],[R.padOut,1]].forEach(([g,k])=>{
    add('pastillas',g,new THREE.BoxGeometry(.025,.13,.22),fr,[k*.05,.31,0]);
    add('pastillas',g,new THREE.BoxGeometry(.012,.15,.25),pl,[k*.07,.31,0]);});

  /* Pinza flotante y pistón */
  const gPi=piece('pinza',[.3,.9,.6]);
  const pz=enPinza(gPi), pzM=M(0xc23a22,.5,.45);
  R.body=pos(pz,[0,0,0]);
  add('pinza',R.body,new THREE.BoxGeometry(.14,.22,.3),pzM,[-.15,.31,0]);
  add('pinza',R.body,new THREE.BoxGeometry(.3,.06,.26),pzM,[-.03,.45,0]);
  add('pinza',R.body,new THREE.BoxGeometry(.04,.14,.24),pzM,[.1,.33,0]);
  R.piston=pos(pz,[0,0,0]);
  add('pinza',R.piston,cil(.055,.06,20),M(0xd2d9dc,.95,.15),[-.105,.31,0],AX);

  /* Latiguillo: de la pinza al soporte del chasis */
  const gL=piece('latiguillo',[0,.55,-.2]);
  const L0=mundo(-.2,.42,0);
  R.curvaL=new THREE.CatmullRomCurve3([L0,[-.32,.5,.5],[-.5,.8,.45],[-.62,.95,.25]].map(p=>new THREE.Vector3(...p)));
  add('latiguillo',gL,new THREE.TubeGeometry(R.curvaL,40,.022,6),black);
  add('latiguillo',gL,new THREE.BoxGeometry(.08,.06,.1),dark,[-.62,.95,.25]);

  /* Tuberías rígidas: bomba → grupo ABS → latiguillo */
  const gT=piece('tuberias',[0,.5,.3]);
  R.curvaT=new THREE.CatmullRomCurve3([[-2.3,1.55,-.35],[-2.05,1.5,-.35],[-1.75,1.3,-.55],[-1.45,1.28,-.6],[-1.05,1.1,-.1],[-.62,.95,.25]].map(p=>new THREE.Vector3(...p)));
  add('tuberias',gT,new THREE.TubeGeometry(R.curvaT,60,.014,6),M(0xb8c0c4,.85,.25));

  /* Grupo ABS */
  const gA=piece('grupoABS',[0,.6,.5]);
  R.absM=M(0x7f8a90,.75,.35); R.absM.userData.propio=true; a.pieces.grupoABS.mats.add(R.absM);
  add('grupoABS',gA,new THREE.BoxGeometry(.3,.22,.24),R.absM,[-1.5,1.3,-.6]);
  add('grupoABS',gA,cil(.07,.16,16),dark,[-1.5,1.3,-.82],[Math.PI/2,0,0]);
  add('grupoABS',gA,new THREE.BoxGeometry(.26,.08,.2),black,[-1.5,1.45,-.6]);

  /* Bomba de freno con depósito */
  const gB=piece('bomba',[0,.6,.7]);
  add('bomba',gB,cil(.07,.45,18),M(0x9aa5ab,.7,.35),[-2.3,1.55,-.55],[Math.PI/2,0,0]);
  add('bomba',gB,new THREE.BoxGeometry(.18,.14,.22),new THREE.MeshStandardMaterial({color:0xffd04a,transparent:true,opacity:.55,roughness:.3}),[-2.3,1.7,-.52]);
  R.bombaP=pos(gB,[0,0,0]);
  add('bomba',R.bombaP,cil(.03,.12,10),steel,[-2.3,1.55,-.82],[Math.PI/2,0,0]);

  /* Servofreno */
  const gSv=piece('servo',[-.4,0,-.7]);
  add('servo',gSv,cil(.34,.3,40),M(0x2f363b,.5,.5),[-2.3,1.55,-.95],[Math.PI/2,0,0]);
  add('servo',gSv,ring(.3,.35,.31,40),M(0x59636a,.7,.4),[-2.3,1.55,-.95],[Math.PI/2,0,0]);

  /* Pedal */
  const gPe=piece('pedal',[0,0,0]);
  R.pedal=pos(gPe,[-2.3,1.55,-1.35]);
  add('pedal',R.pedal,cil(.03,.14,10),steel,[0,0,0],AX);
  add('pedal',R.pedal,new THREE.BoxGeometry(.05,.75,.05),dark,[0,-.37,.04]);
  add('pedal',R.pedal,new THREE.BoxGeometry(.14,.05,.12),black,[0,-.75,.08]);
  R.varilla=pos(gPe,[0,0,0]);
  add('pedal',R.varilla,cil(.015,.3,8),steel,[-2.3,1.4,-1.18],[Math.PI/2,0,0]);

  /* Rueda y tornillos */
  const gW=piece('rueda',[1.5,0,0]);
  const wg=pos(gW,[.3,0,0]); R.giro.push(wg);
  TRN.rueda(a,'rueda',wg,.62,.42,1);
  const gTo=piece('tornillos',[2.1,0,0]);
  const tg=pos(gTo,[0,0,0]); R.giro.push(tg);
  R.tornillos=[];
  for(let k=0;k<5;k++){const t=k/5*Math.PI*2; const o=pos(tg,[.2,Math.cos(t)*.11,Math.sin(t)*.11]);
    add('tornillos',o,cil(.022,.06,6),M(0xd2d9dc,.9,.2),[0,0,0],AX); add('tornillos',o,cil(.012,.08,8),steel,[-.06,0,0],AX); R.tornillos.push(o);}

  /* ---------- Frenos de tambor traseros (lado derecho; el izquierdo sale en espejo) ---------- */
  const ZR=-4.2, V3=(...p)=>new THREE.Vector3(...p);
  const helice=(id,g,z0,z1,y,r,n,mat)=>{const pts=[]; for(let i=0;i<=n*12;i++){const t=i/12*Math.PI*2; pts.push(V3(-.02+Math.cos(t)*r,y+Math.sin(t)*r,z0+(z1-z0)*i/(n*12)));}
    return add(id,g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n*16,.006,5),mat);};
  // buje trasero (de la mangueta: referencia)
  const bjT=pos(gM,[0,0,ZR]); R.giro.push(bjT);
  add('mangueta',bjT,cil(.08,.2,18),M(0x8e989e,.75,.38),[-.1,0,0],AX);
  add('mangueta',bjT,cil(.15,.04,24),M(0x8e989e,.75,.38),[.03,0,0],AX);
  add('mangueta',gM,new THREE.BoxGeometry(.16,.16,.5),mM,[-.3,0,ZR+.2]);
  // plato portazapatas
  const gPl=piece('plato',[-.25,-.45,-.5]);
  const pl0=pos(gPl,[0,0,ZR]), plM=M(0x4a545a,.55,.5);
  glass('plato',pl0,ring(.07,.36,.018,44),[-.12,0,0],AX,0x4a545a); edges(pl0,ring(.07,.36,.018,22),[-.12,0,0],AX,.3);
  add('plato',pl0,new THREE.BoxGeometry(.06,.07,.12),plM,[-.08,-.28,0]);
  // bombín con sus dos pistones
  const gBo=piece('bombin',[.15,.8,-.25]);
  const bo=pos(gBo,[0,0,ZR]), boM=M(0xc23a22,.5,.45);
  add('bombin',bo,cil(.035,.17,16),boM,[-.06,.27,0],[Math.PI/2,0,0]);
  add('bombin',bo,cil(.012,.06,8),steel,[-.1,.3,.02]);
  R.bomP=[-1,1].map(k=>{const g=pos(bo,[0,0,0]); add('bombin',g,cil(.028,.04,14),M(0xd2d9dc,.9,.2),[-.06,.27,k*.1],[Math.PI/2,0,0]); return {g,k};});
  // zapatas: forro por fuera, alma de acero por dentro (delantera hacia +Z, trasera hacia −Z)
  const gZa=piece('zapatas',[.65,.45,0]);
  const za=pos(gZa,[0,0,ZR]), forro=M(0x4a3a2c,.1,.9), alma=M(0x8e989e,.7,.4);
  R.zapM=forro; forro.userData.propio=true; a.pieces.zapatas.mats.add(forro);
  const arco=(r,h,t0,tl,mat,g,x)=>{const ge=new THREE.CylinderGeometry(r,r,h,28,1,true,t0,tl); ge.rotateZ(Math.PI/2); add('zapatas',g,ge,mat,[x||-.03,0,0]); };
  R.zap=[1,-1].map(k=>{const g=pos(za,[0,0,0]), t0=k>0?-1.31:1.83, tl=2.62;
    arco(.3,.07,t0,tl,forro,g); arco(.285,.08,t0,tl,alma,g); arco(.24,.012,t0,tl,alma,g,-.04);
    for(let j=0;j<5;j++){const t=t0+tl*(j+.5)/5; add('zapatas',g,new THREE.BoxGeometry(.012,.045,.012),alma,[-.04,Math.sin(t)*.262,Math.cos(t)*.262],[-t,0,0]);}
    return {g,k};});
  R.palZ=pos(za,[0,0,0]); add('zapatas',R.palZ,new THREE.BoxGeometry(.012,.36,.035),steel,[-.055,.02,-.2]);
  // regulador automático, abajo entre las zapatas
  const gRe=piece('regulador',[.45,-.55,0]);
  const re=pos(gRe,[0,0,ZR]);
  add('regulador',re,cil(.012,.38,8),steel,[-.05,.16,0],[Math.PI/2,0,0]);
  R.estrella=pos(re,[-.05,.16,.06]);
  add('regulador',R.estrella,ring(.012,.035,.018,12),M(0xd9a441,.6,.35),[0,0,0],[Math.PI/2,0,0]);
  for(let j=0;j<10;j++){const t=j/10*Math.PI*2; add('regulador',R.estrella,new THREE.BoxGeometry(.012,.012,.018),M(0xd9a441,.6,.35),[Math.cos(t)*.04,Math.sin(t)*.04,0]);}
  // muelles de retorno, arriba y abajo
  const gMu=piece('muelles',[.45,.95,0]);
  const mu=pos(gMu,[0,0,ZR]), muM=M(0x5fd3e6,.6,.35);
  R.mueA=helice('muelles',mu,-.13,.13,.2,.014,9,muM);
  R.mueB=helice('muelles',mu,-.15,.15,-.22,.014,10,muM);
  // tambor (de cristal con Rayos X para ver dentro)
  const gTa=piece('tambor',[1.15,0,0]);
  const ta=pos(gTa,[0,0,ZR]); R.giro.push(ta);
  const tw=new THREE.CylinderGeometry(.335,.335,.15,44,1,true); tw.rotateZ(Math.PI/2);
  glass('tambor',ta,tw,[0,0,0],null,0x7c868c); edges(ta,new THREE.CylinderGeometry(.335,.335,.15,22,1,true).rotateZ(Math.PI/2),[0,0,0],null,.35);
  glass('tambor',ta,ring(.09,.335,.02,44),[.075,0,0],AX,0x7c868c);
  add('tambor',ta,cil(.1,.06,20),M(0x6e787e,.7,.4),[.09,0,0],AX);
  for(let k=0;k<4;k++){const t=k/4*Math.PI*2+.4; add('tambor',ta,cil(.018,.03,8),dark,[.1,Math.cos(t)*.07,Math.sin(t)*.07],AX);}
  // rueda trasera
  const wt=pos(gW,[.3,0,ZR]); R.giro.push(wt);
  TRN.rueda(a,'rueda',wt,.62,.42,1);
  [0,1,2,3,4].forEach(k=>{const t=k/5*Math.PI*2; add('rueda',wt,cil(.022,.06,6),M(0xd2d9dc,.9,.2),[-.1,Math.cos(t)*.11,Math.sin(t)*.11],AX);});

  /* ---------- Lado izquierdo: copia en espejo de las piezas de rueda ---------- */
  const XL=-3.0, animados=new Set([...R.giro,R.padIn,R.padOut,R.body,R.piston,...R.tornillos,...R.bomP.map(b=>b.g),...R.zap.map(z=>z.g),R.palZ,R.estrella]);
  R.espejos=[]; R.pares=[];
  ['mangueta','anillo','sensorABS','disco','soporte','pastillas','pinza','latiguillo','rueda','tornillos','plato','bombin','zapatas','regulador','muelles','tambor'].forEach(id=>{
    const pc=a.pieces[id], hijos=[...pc.g.children], m=new THREE.Group(); m.position.x=XL; m.scale.x=-1;
    hijos.forEach(h=>{const c=h.clone(); m.add(c);
      const par=(o,k)=>{ if(animados.has(o)) R.pares.push([o,k]); if(o.isMesh){ a.pickables.push(k); if(pc.glassMeshes.includes(o)) pc.glassMeshes.push(k);} o.children.forEach((ch,j)=>par(ch,k.children[j])); };
      par(h,c);});
    pc.g.add(m); R.espejos.push({m,pc});});
  // eje trasero (viga) entre los dos lados
  add('mangueta',gM,new THREE.BoxGeometry(2.2,.14,.12),mM,[-1.5,0,ZR+.42]);

  /* Tuberías al resto de ruedas y freno de mano */
  const tuboM=M(0xb8c0c4,.85,.25);
  const tub=(pts)=>add('tuberias',gT,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V3(...p))),60,.014,6),tuboM);
  tub([[-1.5,1.18,-.6],[-1.75,1.1,-.3],[-2.1,1.05,.1],[-2.38,.95,.25]]);
  [[-.62,1],[-2.38,-1]].forEach(([x,k])=>{
    tub([[-1.5,1.18,-.6],[-1.5+k*.08,.6,-.9],[-1.5+k*.1,.25,-1.4],[-1.5+k*.1,.25,ZR+1.3],[x-k*.1,.4,ZR+.6],[x,.55,ZR+.35]]);
    add('latiguillo',gL,new THREE.BoxGeometry(.08,.06,.1),dark,[x,.55,ZR+.35]);});
  // latiguillos traseros: del chasis al bombín (se copian en espejo con el resto del latiguillo izquierdo… ya hecho: aquí el derecho e izquierdo)
  [[-.62,1],[-2.38,-1]].forEach(([x,k])=>add('latiguillo',gL,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[x,.55,ZR+.35],[x+k*.3,.5,ZR+.2],[x+k*.5,.32,ZR+.05],(k>0?[-.12,.3,ZR+.02]:[XL+.12,.3,ZR+.02])].map(p=>V3(...p))),30,.02,6),black));
  const gFm=piece('frenoMano',[0,.9,0]);
  R.palanca=pos(gFm,[-1.5,.35,-1.6]);
  add('frenoMano',R.palanca,new THREE.BoxGeometry(.06,.06,.5),dark,[0,0,-.25]);
  add('frenoMano',R.palanca,new THREE.BoxGeometry(.08,.08,.16),black,[0,0,-.5]);
  add('frenoMano',gFm,new THREE.BoxGeometry(.14,.08,.2),dark,[-1.5,.3,-1.6]);
  add('frenoMano',gFm,new THREE.BoxGeometry(.18,.05,.06),steel,[-1.5,.05,-2.5]);
  R.cableM=M(0x2b3238,.5,.5);
  add('frenoMano',gFm,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1.5,.3,-1.65],[-1.5,.12,-2.0],[-1.5,.05,-2.5]].map(p=>V3(...p))),20,.012,5),R.cableM);
  [[-.12,1],[XL+.12,-1]].forEach(([x,k])=>add('frenoMano',gFm,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1.5+k*.09,.05,-2.5],[-1.5+k*.6,.0,ZR+1.0],[x-k*.25,-.1,ZR+.25],[x,-.12,ZR-.16]].map(p=>V3(...p))),40,.012,5),R.cableM));

  /* Gotas de líquido */
  R.dropM=new THREE.MeshBasicMaterial({color:0xffd04a,transparent:true,opacity:0});
  R.drops=[];
  for(let k=0;k<14;k++){const d=new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),R.dropM); a.root.add(d); R.drops.push(d);}

  a.fr={pedal:0,pedalT:0,v:90,ws:90,T:60,abs:true,hielo:false,mano:false,yaw:0,yawV:0,lado:1,der:false,dist:0,th:0,u:0,flow:0,bloq:false,act:0,pulse:0,zr:0};
},

/* ---------- Apriete en cruz al montar los tornillos ---------- */
paso(a,b,colocar){
  if(b!=='tornillos') return;
  const R=a.R, st=document.getElementById('stage');
  this.cancelarPaso(a);
  const ov=document.createElement('div'); ov.className='cruz'; ov.id='cruz';
  const pts=[0,1,2,3,4].map(k=>{const t=-Math.PI/2+k/5*Math.PI*2; return [50+Math.cos(t)*30,50+Math.sin(t)*30];});
  ov.innerHTML=`<div class="caja"><p><b>Aprieta los tornillos en cruz.</b> Toca los cinco en el orden en que los apretarías.</p>
    <div class="llanta">${pts.map((p,k)=>`<button type="button" data-k="${k}" style="left:${p[0]}%;top:${p[1]}%">·</button>`).join('')}</div>
    <small>Empieza por cualquiera.</small></div>`;
  st.appendChild(ov);
  R.tornillos.forEach(o=>o.position.x=.2+.08);
  let seq=[];
  ov.querySelectorAll('button').forEach(btn=>btn.addEventListener('click',()=>{
    const k=+btn.dataset.k; if(seq.includes(k)) return;
    if(seq.length){ const d=(k-seq[seq.length-1]+5)%5; if(d!==2 && d!==3){
      seq=[]; ov.querySelectorAll('button').forEach(x=>{x.classList.remove('ok'); x.textContent='·';});
      R.tornillos.forEach(o=>o.position.x=.28);
      a.fallo('tornillos','Así no se aprieta una rueda.','Después de un tornillo se aprieta uno de enfrente, saltando uno: en cruz, o en estrella con cinco tornillos. Si se aprietan seguidos, la llanta asienta torcida. Vuelve a empezar.');
      return; } }
    seq.push(k); btn.classList.add('ok'); btn.textContent=seq.length;
    R.tornillos[k].position.x=.2;
    if(seq.length===5){ setTimeout(()=>{ ov.remove(); colocar(); },450); }
  }));
  return false;
},
cancelarPaso(a){ const o=document.getElementById('cruz'); if(o) o.remove(); if(a.R) a.R.tornillos.forEach(o=>o.position.x=.2); },

/* ---------- Mandos ---------- */
mandos(a,dock){
  const f=a.fr;
  dock.classList.add('dock-t');
  dock.innerHTML=`<label for="pedalF">Pedal de freno <b id="pedalFV">0 %</b></label>
    <input type="range" id="pedalF" min="0" max="100" value="0" aria-label="Pedal de freno">
    <div class="btns"><button type="button" id="frenar">Frenar</button><button type="button" data-t="abs" class="on" aria-pressed="true">ABS</button><button type="button" data-t="hielo" aria-pressed="false">Hielo</button><button type="button" data-t="mano" aria-pressed="false">Freno de mano</button></div>
    <div class="btns"><button type="button" data-v="coche" class="on" aria-pressed="true">Ver coche</button><button type="button" data-v="del" aria-pressed="false">Rueda delantera</button><button type="button" data-v="tras" aria-pressed="false">Rueda trasera</button></div>`;
  const s=dock.querySelector('#pedalF'), out=dock.querySelector('#pedalFV'), fb=dock.querySelector('#frenar');
  const set=v=>{f.pedalT=v; s.value=Math.round(v*100); out.textContent=Math.round(v*100)+' %';};
  s.addEventListener('input',()=>set(s.value/100));
  fb.addEventListener('pointerdown',e=>{e.preventDefault(); set(1); fb.classList.add('on');});
  const up=()=>{if(fb.classList.contains('on')){set(0); fb.classList.remove('on');}};
  fb.addEventListener('pointerup',up); fb.addEventListener('pointerleave',up); fb.addEventListener('pointercancel',up);
  dock.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.t; f[k]=!f[k]; b.classList.toggle('on',f[k]); b.setAttribute('aria-pressed',String(f[k]));
    a.toast(k==='abs'?(f.abs?'ABS conectado':'ABS desconectado: las ruedas se pueden bloquear'):k==='mano'?(f.mano?(f.v>5?'Freno de mano en marcha: solo frena detrás y, con poco agarre, el coche puede cruzarse':'Freno de mano echado: el cable abre las zapatas traseras'):'Freno de mano quitado'):(f.hielo?'Asfalto con hielo: poco agarre':'Asfalto seco'));}));
  const FOCO={coche:null,del:[[1.35,0,2.1],1.25,.9],tras:[[1.35,0,-2.1],1.1,-2.3]};
  dock.querySelectorAll('[data-v]').forEach(b=>b.addEventListener('click',()=>{
    dock.querySelectorAll('[data-v]').forEach(x=>{const on=x===b; x.classList.toggle('on',on); x.setAttribute('aria-pressed',String(on));});
    const fo=FOCO[b.dataset.v]; if(fo) a.enfocar(fo[0],fo[1],fo[2]); else a.enfocar(null);}));
  a.setPedal=set;
},

/* ---------- Funcionamiento ---------- */
animar(a,dt,now){
  const R=a.R, f=a.fr, est=a.estado;
  f.pedal+=(f.pedalT-f.pedal)*Math.min(1,dt*8);
  const p=f.pedal, mu=f.hielo?.15:1, g=9.8, vms=f.v/3.6;
  const aReq=p*10.5, lim=mu*g;
  let dec, ws=vms, absOn=false, bloq=false;
  if(vms>1.5 && aReq>lim){
    if(f.abs){ absOn=true; f.pulse+=dt*9; dec=lim*.93; ws=vms*(.8+.14*Math.abs(Math.sin(f.pulse*Math.PI))); }
    else { bloq=true; dec=lim*.75; ws=0; }
  } else dec=aReq;
  if(f.mano) dec+=f.hielo?1:2.5;
  if(p<.02 && !f.mano) f.v+=(90-f.v)*Math.min(1,dt*.35*est.omega);
  f.v=Math.max(0,f.v-dec*dt*3.6*(vms>0?1:0)); if(f.v<.5 && p>.05) f.v=0;
  if(f.v<=0) ws=0;
  f.ws=ws;
  // Temperatura del disco: entra el calor de la frenada (si la rueda gira) y sale por las aletas
  const pot=(bloq?0:dec)*vms;
  f.T=Math.min(750,f.T+pot*.95*dt-(f.T-40)*.05*dt);
  const glow=Math.max(0,(f.T-280)/420);
  R.discM.emissive.setHex(est.selected==='disco'?0xff7a10:0xff3a08); R.discM.emissiveIntensity=est.selected==='disco'?.4:glow*1.3;
  f.act+=((absOn?1:0)-f.act)*Math.min(1,dt*6);
  R.absM.emissive.setHex(0xff6a00); R.absM.emissiveIntensity=est.selected==='grupoABS'?.4:f.act*(.3+.3*Math.sin(now*40));
  // Giro de la rueda
  f.th+=TRN.rad(TRN.rpmDe(ws*3.6))*dt; R.giro.forEach(o=>o.rotation.x=f.th);
  // Mando: pedal → varilla → bomba; pistón, pastillas y pinza
  const pe=absOn?p*(.75+.25*Math.abs(Math.sin(f.pulse*Math.PI))):p;
  R.pedal.rotation.x=-p*.35; R.varilla.position.z=p*.1; R.bombaP.position.z=p*.08;
  const c=Math.min(1,pe*4);
  R.piston.position.x=.02*(1-c)*-1; R.padIn.position.x=-.02*(1-c); R.body.position.x=-.02*c; R.padOut.position.x=.02*(1-c)-.0;
  // Gotas por el circuito mientras se mueve el pedal o actúa el ABS
  const vp=(f.pedalT-p);
  f.flow+=(Math.min(1,Math.abs(vp)*4+f.act*.8)-f.flow)*Math.min(1,dt*6);
  f.u+=(vp*1.2+f.act*Math.sin(now*40)*.02)*dt*3;
  R.dropM.opacity=f.flow*.9;
  // Detrás: el bombín abre las zapatas (y el freno de mano, por su cable)
  const zr=Math.max(Math.min(1,pe*3),f.mano?1:0); f.zr+=(zr-f.zr)*Math.min(1,dt*10);
  R.zap.forEach(z=>z.g.position.z=z.k*.014*f.zr);
  R.bomP.forEach(b=>b.g.position.z=b.k*.014*Math.min(1,pe*3));
  R.palZ.rotation.x=f.mano?.06:0; R.palZ.position.z=f.mano?-.014:0;
  R.palanca.rotation.x+=((f.mano?.5:0)-R.palanca.rotation.x)*Math.min(1,dt*8);
  R.cableM.emissive.setHex(0x5fd3e6); R.cableM.emissiveIntensity=est.selected==='frenoMano'?.4:(f.mano?.35:0);
  R.zapM.emissive.setHex(est.selected==='zapatas'?0xff7a10:0xff3a08); R.zapM.emissiveIntensity=est.selected==='zapatas'?.4:glow*.8;
  // El coche avanza sobre el suelo. Con las ruedas bloqueadas (sin ABS, o freno de mano en hielo) deja de
  // obedecer y se cruza; con el ABS las ruedas siguen girando y el coche sigue recto.
  const derrapa=f.v>4 && (bloq || (f.mano && f.hielo && f.v>8));
  if(derrapa && !f.der) f.lado=Math.random()<.5?-1:1; f.der=derrapa;
  if(derrapa) f.yawV+=(f.lado*.9-f.yawV)*Math.min(1,dt*2); else f.yawV*=Math.exp(-dt*4);
  f.yaw=Math.max(-1.3,Math.min(1.3,f.yaw+f.yawV*Math.min(1,f.v/50)*dt*est.omega));
  if(!derrapa && f.v>20 && p<.02 && !f.mano) f.yaw*=Math.exp(-dt*.8);
  const rt=a.root, cy=Math.cos(f.yaw), sy=Math.sin(f.yaw);
  rt.rotation.y=f.yaw; rt.position.set(-(-1.5*cy-2.1*sy),-.2,-(1.5*sy-2.1*cy));
  f.dist=((f.dist+f.v/3.6*dt*est.omega*.35)%1+1)%1; if(a.grid) a.grid.position.z=-f.dist;
  // Lado izquierdo: copia el movimiento del derecho (y su despiece, hacia fuera)
  R.pares.forEach(([o,k])=>{k.position.copy(o.position); k.rotation.copy(o.rotation);});
  R.espejos.forEach(e=>e.m.position.x=-3.0-2*e.pc.g.position.x);
  R.drops.forEach((d,k)=>{const u=((k/R.drops.length+f.u)%1+1)%1; const curva=k%2?R.curvaT:R.curvaL; d.position.copy(curva.getPointAt(u));});
  const bar=Math.round(pe*120);
  SND.ruido('rodar',250,Math.min(.03,f.v/90*.025)*est.omega,.7);
  SND.ruido('pastilla',2800,p>.02&&f.v>1?Math.min(.05,p*f.v/90*.06):0,5);
  SND.ruido('neum',1100,bloq&&f.v>1?.08:0,8);
  SND.tono('abs',18,absOn?.05:0,'square');
  const rows=[['Velocidad',Math.round(f.v)+' km/h',''],['Presión',bar+' bar',p>.02?'warn':''],
    ['Rueda',Math.round(TRN.rpmDe(ws*3.6))+' rpm',bloq?'bad':''],['Disco',Math.round(f.T)+' °C',f.T>450?'bad':(f.T>250?'warn':'')],
    ['ABS',!f.abs?'Desconectado':(absOn?'Actuando':'En espera'),!f.abs?'bad':(absOn?'warn':'ok')]];
  if(bloq) rows.push(['Rueda','Bloqueada','bad']);
  if(f.mano) rows.push(['Freno de mano','Echado','warn']);
  if(Math.abs(f.yaw)>.12) rows.push(['Coche',derrapa?'Derrapa y se cruza':'Cruzado','bad']);
  else if(f.hielo && p>.5 && f.abs && f.v>4) rows.push(['Coche','Recto: el ABS deja girar las ruedas','ok']);
  return rows;
}
};
