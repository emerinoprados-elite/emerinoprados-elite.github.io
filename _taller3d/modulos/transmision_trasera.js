/* Taller 3D de la transmisión de propulsión trasera: árbol de transmisión con crucetas y soporte central,
   puente trasero rígido con grupo cónico y diferencial, semiejes y ruedas.
   X transversal (+X izquierda), Z hacia delante: el motor y la caja van delante, longitudinales. */
window.TALLER = {
clave:'taller3d-transmision-trasera-v1',
textos:{
  sist:'la transmisión trasera', montado:'¡Transmisión montada!', desmontado:'¡Transmisión desmontada!',
  intro:'Propulsión trasera: el motor y la caja van delante, en línea, y el árbol de transmisión lleva el giro hasta el puente trasero. Allí el piñón de ataque y la corona giran el movimiento 90° y lo reducen, y el diferencial lo reparte a los semiejes. Toca cualquier pieza para ver qué hace y usa el acelerador y el volante de abajo.',
  ayuda:'Pulsa <b>Despiece</b> para separar las piezas y <b>Rayos X</b> para ver dentro del puente. Fíjate en que el árbol gira casi cuatro veces más deprisa que las ruedas. Prueba <b>Rueda dcha. en hielo</b>.',
  retoMontar:'Solo quedan en su sitio el motor con la caja y la carcasa del puente trasero.'
},

CAT:{
  arbol:{label:'Árbol de transmisión',color:'#5fd3e6',risk:'El árbol pesa y es largo: desmóntalo entre dos o con soporte, y marca su posición en las bridas antes de soltarlo para no desequilibrarlo. No te pongas debajo con el motor en marcha.'},
  puente:{label:'Puente y grupo',color:'#ff8a1f',risk:'El aceite de grupo (hipoide) huele fuerte e irrita la piel: guantes de nitrilo y recoge el aceite como residuo peligroso. El puente pesa mucho: sujétalo con gato antes de soltar la suspensión.'},
  rueda:{label:'Semiejes y ruedas',color:'#c3ccd0',risk:'Coche en elevador o sobre borriquetas, nunca solo sobre el gato. Al sacar el semieje puede caer aceite del puente sobre el freno: protégelo y límpialo.'}
},
P:{
  motorCaja:{name:'Motor y caja',cat:'arbol',
    fn:'Motor longitudinal con la caja de cambios detrás. La salida de la caja tiene estrías donde entra la junta deslizante del árbol.',
    dato:'Aquí es solo la referencia. Al sacar el árbol se tapa la salida de la caja para que no gotee aceite.'},
  arbol:{name:'Árbol de transmisión',cat:'arbol',
    fn:'Tubo de acero en dos tramos que lleva el giro de la caja al puente trasero. Delante lleva una junta deslizante: cambia de longitud cuando el puente sube y baja con la suspensión.',
    dato:'Sale equilibrado de fábrica con pequeños contrapesos soldados. Marca su posición en las bridas antes de desmontarlo y vuelve a montarlo igual.'},
  crucetas:{name:'Crucetas (juntas cardán)',cat:'arbol',
    fn:'Cruz con cuatro casquillos de agujas que une dos horquillas. Deja que el árbol transmita el giro aunque cambie de ángulo, como pasa entre la caja, el soporte central y el puente.',
    dato:'Una sola cruceta con ángulo hace que el árbol gire a tirones; por eso las horquillas de un tramo van en fase y los ángulos de los dos extremos se compensan. Revisa holguras moviendo el árbol con la mano.'},
  soporte:{name:'Soporte central',cat:'arbol',
    fn:'Rodamiento dentro de una goma, atornillado a los bajos, que sujeta el árbol por el medio para que no vibre.',
    dato:'Si la goma está rota, el árbol vibra al acelerar y a cierta velocidad. Se cambia como conjunto.'},
  puente:{name:'Carcasa del puente trasero',cat:'puente',
    fn:'Carcasa rígida que une las dos ruedas traseras. En el centro aloja el grupo cónico y el diferencial; por los tubos laterales pasan los semiejes.',
    dato:'Aquí es la referencia. El nivel de aceite se comprueba por el tapón de llenado, con el coche horizontal.'},
  pinon:{name:'Piñón de ataque',cat:'puente',
    fn:'Piñón cónico que recibe el giro del árbol por su brida. Engrana con la corona y gira el movimiento 90°, del eje del coche al eje de las ruedas, y lo reduce unas cuatro veces.',
    dato:'Va montado sobre dos rodamientos de rodillos cónicos con precarga. Piñón y corona se cambian juntos y se reglan con la huella de contacto.'},
  diferencial:{name:'Corona y diferencial',cat:'puente',
    fn:'La corona va atornillada a la caja de satélites. Los satélites reparten el giro a los planetarios, y cada planetario mueve un semieje. En curva la rueda de fuera gira más deprisa.',
    dato:'Es abierto: reparte el par a partes iguales. Muchos coches de propulsión llevan diferencial autoblocante, que frena la rueda que patina para pasar par a la otra.'},
  tapaPuente:{name:'Tapa del puente',cat:'puente',
    fn:'Tapa trasera atornillada que cierra el grupo y deja verlo para reglarlo.',
    dato:'Se monta con junta nueva o sellador. Después se llena con aceite de grupo hasta el borde del tapón de llenado.'},
  semiejes:{name:'Semiejes',cat:'rueda',
    fn:'Ejes que van por dentro de los tubos del puente, del planetario a la rueda. En el extremo llevan su rodamiento y su retén.',
    dato:'Si el retén se gasta, el aceite del puente llega al freno. El rodamiento suele ir prensado en el semieje con un anillo de retención.'},
  rueda:{name:'Ruedas traseras',cat:'rueda',
    fn:'Atornilladas a la brida de cada semieje. Son las que empujan el coche.',
    dato:'Los tornillos se aprietan en cruz y al par, con llave dinamométrica.'}
},
ORDER:['motorCaja','arbol','crucetas','soporte','puente','pinon','diferencial','tapaPuente','semiejes','rueda'],
BASE:['motorCaja','puente'],
BUILD:{
  pinon:{name:'Piñón de ataque',pre:[],why:''},
  diferencial:{name:'Corona y diferencial',pre:['pinon'],why:'La corona tiene que engranar con el piñón: primero se monta el piñón con su precarga y después el diferencial, reglando la holgura entre los dos.',
    whyOut:'La corona engrana con el piñón: mientras el diferencial esté dentro, el piñón no sale.'},
  tapaPuente:{name:'Tapa del puente',pre:['diferencial'],why:'La tapa cierra el puente cuando el grupo ya está montado y reglado.',
    whyOut:'Con la tapa puesta no se llega al diferencial.'},
  semiejes:{name:'Semiejes',pre:['diferencial'],why:'Las estrías del semieje entran en el planetario: el diferencial tiene que estar dentro.',
    whyOut:'El semieje está metido en el planetario del diferencial.'},
  rueda:{name:'Ruedas traseras',pre:['semiejes'],why:'La rueda se atornilla a la brida del semieje.',
    whyOut:'La rueda está atornillada al semieje.'},
  crucetas:{name:'Crucetas',pre:[],why:''},
  arbol:{name:'Árbol de transmisión',pre:['crucetas','pinon'],why:'Las crucetas se montan antes en las horquillas del árbol, en el banco. Luego el árbol se mete en la salida de la caja y se atornilla a la brida del piñón de ataque.',
    whyOut:'El árbol está atornillado a la brida del piñón de ataque y sujeto por el soporte central.'},
  soporte:{name:'Soporte central',pre:['arbol'],why:'El soporte central abraza el árbol por su rodamiento y se atornilla a los bajos con el árbol ya presentado.',
    whyOut:'El soporte central sujeta el árbol a los bajos.'}
},
CASES:[
  {s:'Aullido en el puente trasero que cambia al acelerar y al retener con el motor.',ok:['pinon','diferencial'],
   hint:'Cambia según qué cara de los dientes trabaja.',
   ex:'Grupo cónico (piñón de ataque y corona) desgastado o mal reglado. Se cambian juntos y se reglan con la huella de contacto y la precarga.'},
  {s:'Golpe seco bajo el coche al soltar el embrague o al pasar de acelerar a retener.',ok:['crucetas'],
   hint:'Hay holgura en algo que une dos tramos que giran.',
   ex:'Crucetas con holgura en sus casquillos de agujas. Al cambiar el sentido del par, la holgura se cierra de golpe.'},
  {s:'Vibración bajo el piso que crece con la velocidad, sobre todo a partir de 80 km/h.',ok:['arbol','soporte'],
   hint:'Algo largo que gira cuatro veces más deprisa que las ruedas.',
   ex:'Árbol desequilibrado (golpeado o sin algún contrapeso) o soporte central con la goma rota.'},
  {s:'Chasquidos en el puente al girar en curvas cerradas a poca velocidad.',ok:['diferencial'],
   hint:'Solo pasa cuando las dos ruedas giran a distinta velocidad.',
   ex:'Satélites, planetarios o sus arandelas de empuje gastados: en curva giran entre ellos y chasquean.'},
  {s:'Aceite en la cara interior de una rueda trasera y en su freno.',ok:['semiejes'],
   hint:'El aceite viene de dentro del puente.',
   ex:'Retén del semieje gastado: el aceite del puente sale hacia el freno. Cambia el retén y revisa el freno contaminado.'},
  {s:'Rezuma aceite por todo el contorno de la parte trasera del puente.',ok:['tapaPuente'],
   hint:'Es una unión atornillada con junta.',
   ex:'Junta o sellador de la tapa del puente en mal estado, o tornillos flojos.'},
  {s:'Ruido de rodamiento en una rueda trasera que cambia al tomar curvas.',ok:['semiejes'],
   hint:'El rodamiento de la rueda trasera va en una de estas piezas.',
   ex:'Rodamiento del extremo del semieje gastado. Va prensado en el semieje.'},
  {s:'Arrancando sobre hielo, una rueda trasera gira loca y la otra no se mueve.',ok:['diferencial'],
   hint:'¿Cómo reparte el par un diferencial abierto?',
   ex:'No es una avería: el diferencial abierto da el mismo par a las dos ruedas. Un autoblocante lo evitaría. Pruébalo con el botón de la rueda en hielo.'}
],

vista:{origen:[0,0,-.4], suelo:-.52, az:.75, pol:1.12,
  centro:[0,.2], tam:3.1,
  despiece:{centro:[0,.5], tam:4.3}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={spin:{i:[],d:[]},arb:[]}; a.R=R;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), rub=M(0x1c1f22,.1,.85);
  const SG={i:1,d:-1}, ZP=-2.1;
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const giro=(g,l,x)=>{const o=pos(g,[x,0,ZP]); R.spin[l].push(o); return o;};
  const cil=TRN.cil;
  const L=(id,g,l,dx)=>a.lado(id,g,SG[l],dx);

  /* Motor y caja longitudinales */
  const gM=piece('motorCaja',[0,0,0]);
  const bE=new THREE.BoxGeometry(.85,1.0,1.3); glass('motorCaja',gM,bE,[0,.7,2.45]); edges(gM,bE,[0,.7,2.45],null,.3);
  const bC=new THREE.BoxGeometry(.55,.62,.85); glass('motorCaja',gM,bC,[0,.4,1.4]); edges(gM,bC,[0,.4,1.4]);
  add('motorCaja',gM,cil(.07,.2,16),dark,[0,.3,1.0],[Math.PI/2,0,0]);

  /* Árbol: dos tramos con junta deslizante delante */
  const P0=[0,.3,.92], P1=[0,.17,-.3], P2=[0,.02,ZP+.68];
  const gA=piece('arbol',[0,.9,0]);
  R.arbM=G.mat('arbol',0x9fb0b8);
  const t1=TRN.entre(gA,P0,P1), t2=TRN.entre(gA,P1,P2); R.arb.push(t1.spin,t2.spin);
  add('arbol',t1.spin,cil(.075,t1.len-.36,20),R.arbM,[.2+(t1.len-.36)/2,0,0],AX);
  add('arbol',t1.spin,cil(.055,.22,16),steel,[.1,0,0],AX);           // junta deslizante (estriado)
  add('arbol',t2.spin,cil(.075,t2.len-.3,20),R.arbM,[.15+(t2.len-.3)/2,0,0],AX);
  [[t1,.6],[t2,.5]].forEach(([t,x])=>add('arbol',t.spin,new THREE.BoxGeometry(.06,.03,.05),dark,[x,.085,0]));

  /* Crucetas: delante, tras el soporte y en la brida del piñón */
  const gX=piece('crucetas',[0,1.5,0]);
  const xM=M(0xc9b27a,.7,.35);
  [[P0,P1,.0],[P1,P2,.06],[P1,P2,1]].forEach(([a1,a2,u])=>{
    const tt=TRN.entre(gX,a1,a2); R.arb.push(tt.spin);
    const o=pos(tt.spin,[u===1?tt.len:u,0,0]); TRN.cruceta(a,'crucetas',o,xM,dark);});

  /* Soporte central */
  const gS=piece('soporte',[0,-.75,0]);
  add('soporte',gS,ring(.08,.16,.1,24),rub,[0,P1[1],P1[2]-.12],[Math.PI/2,0,0]);
  add('soporte',gS,new THREE.BoxGeometry(.5,.05,.16),dark,[0,P1[1]+.19,P1[2]-.12]);
  add('soporte',gS,new THREE.BoxGeometry(.06,.2,.12),dark,[.2,P1[1]+.1,P1[2]-.12]);
  add('soporte',gS,new THREE.BoxGeometry(.06,.2,.12),dark,[-.2,P1[1]+.1,P1[2]-.12]);

  /* Carcasa del puente (cristal) */
  const gP=piece('puente',[0,0,0]);
  const bS=new THREE.SphereGeometry(.47,24,16); bS.scale(1,.95,.85);
  glass('puente',gP,bS,[0,0,ZP]); edges(gP,bS,[0,0,ZP],null,.25);
  [1,-1].forEach(k=>{const tg=cil(.11,1.0,20); glass('puente',gP,tg,[k*.92,0,ZP],AX);});
  const nose=cil(.13,.3,20); glass('puente',gP,nose,[0,0,ZP+.55],[Math.PI/2,0,0]);

  /* Piñón de ataque con su brida */
  const gPi=piece('pinon',[0,.6,.9]);
  const tp=TRN.entre(gPi,[0,0,ZP+.22],[0,0,ZP+.68]); R.pin=tp.spin;
  R.pinM=G.mat('pinon',0xb8c0c4);
  TRN.pinon(a,'pinon',tp.spin,.065,.095,.12,10,R.pinM);
  add('pinon',tp.spin,cil(.04,.34,14),steel,[.29,0,0],AX);
  add('pinon',tp.spin,cil(.13,.04,24),dark,[.46,0,0],AX);
  add('pinon',gPi,ring(.06,.12,.06,20),steel,[0,0,ZP+.55],[Math.PI/2,0,0]);

  /* Corona y diferencial */
  const gD=piece('diferencial',[0,1.1,0]);
  const dP=pos(gD,[0,0,ZP]);
  R.dif=TRN.diferencial(a,'diferencial',dP,1.05);
  R.corM=G.mat('diferencial',0xb8c0c4);
  const cg=pos(R.dif.caja,[.14,0,0]);
  TRN.corona(a,'diferencial',cg,.22,.34,39,R.corM,1);

  /* Tapa trasera del puente */
  const gT=piece('tapaPuente',[0,.5,-.9]);
  add('tapaPuente',gT,cil(.36,.04,32),M(0x6f7c84,.6,.45),[0,0,ZP-.41],[Math.PI/2,0,0]);
  for(let k=0;k<10;k++){const t=k/10*Math.PI*2; add('tapaPuente',gT,cil(.018,.05,6),steel,[Math.cos(t)*.32,Math.sin(t)*.32,ZP-.44],[Math.PI/2,0,0]);}

  /* Semiejes con rodamiento y brida */
  const gSe=piece('semiejes',[0,-.6,0]);
  R.sm={i:G.mat('semiejes',0x9aa4aa),d:G.mat('semiejes',0x9aa4aa)};
  ['i','d'].forEach(l=>{const s=giro(L('semiejes',gSe,l,.6),l,0), k=SG[l];
    add('semiejes',s,cil(.04,1.22),R.sm[l],[k*.8,0,0],AX);
    add('semiejes',s,cil(.17,.04,28),dark,[k*1.42,0,0],AX);
    for(let j=0;j<5;j++){const t=j/5*Math.PI*2; add('semiejes',s,cil(.015,.09,8),steel,[k*1.47,Math.cos(t)*.12,Math.sin(t)*.12],AX);}
    add('semiejes',s.parent,ring(.05,.11,.07,24),steel,[k*1.32,0,ZP],AX);});

  /* Ruedas */
  const gW=piece('rueda',[0,0,0]);
  ['i','d'].forEach(l=>{const s=giro(L('rueda',gW,l,1.3),l,0); TRN.rueda(a,'rueda',pos(s,[SG[l]*1.62,0,0]),.5,.36,SG[l]);});

  a.tr={thr:.3,steer:0,s:0,v:0,e:0,hielo:false,th:{i:0,d:0,c:0,a:0}};
},

mandos(a,dock){
  TRN.mandos(a,dock,[{id:'hielo',label:'Rueda dcha. en hielo',toast:v=>v?'La rueda trasera derecha pisa hielo':'Las dos ruedas agarran'}]);
},

animar(a,dt,now){
  const R=a.R, t=a.tr, est=a.estado, th=t.th, GR=3.9;
  const vT=t.thr*130*est.omega;
  if(t.hielo){ t.v+=(0-t.v)*Math.min(1,dt*2); t.e+=(TRN.rpmDe(vT)-t.e)*Math.min(1,dt*1.5); }
  else { t.v+=(vT-t.v)*Math.min(1,dt*.9); t.e+=(0-t.e)*Math.min(1,dt*3); }
  t.s+=(t.steer-t.s)*Math.min(1,dt*4);
  const w=TRN.cinem(t.v,t.s);
  const wi=w.ti, wd=w.td+2*t.e, c=(wi+wd)/2, wa=c*GR;
  th.i+=TRN.rad(wi)*dt; th.d+=TRN.rad(wd)*dt; th.c+=TRN.rad(c)*dt; th.a+=TRN.rad(wa)*dt;
  R.spin.i.forEach(g=>g.rotation.x=th.i); R.spin.d.forEach(g=>g.rotation.x=th.d);
  R.arb.forEach(g=>g.rotation.x=th.a); R.pin.rotation.x=th.a;
  R.dif.caja.rotation.x=th.c; R.dif.pl.i.rotation.x=th.i; R.dif.pl.d.rotation.x=th.d;
  const sat=(th.i-th.d)/2*1.6; R.dif.sats.forEach((g,j)=>g.rotation.y=j?sat:-sat);
  const f=new Set();
  if(t.thr>.01 && est.omega>.05){ f.add(R.arbM); f.add(R.pinM); f.add(R.corM); f.add(R.sm.d); if(!t.hielo) f.add(R.sm.i); }
  R.G.update(f,now);
  const satOn=Math.abs(wi-wd)>6;
  SND.motor(800+t.v*38,t.thr,est.omega>.3);
  SND.tono('dif',TRN.rpmDe(t.v)*4.1/60*41,Math.min(.022,t.v/100*.02)*est.omega,'triangle');
  SND.ruido('patina',1500,t.hielo&&t.e>20?.04:0,3);
  const rows=[['Velocidad',TRN.kmh(t.v),''],['Árbol',TRN.fmtRpm(wa),''],['Corona',TRN.fmtRpm(c),''],
    ['Rueda izq.',TRN.fmtRpm(wi),''],['Rueda dcha.',TRN.fmtRpm(wd),t.hielo&&t.e>20?'bad':''],
    ['Satélites',satOn?'Girando':'Quietos',satOn?'warn':'ok']];
  if(t.hielo && t.e>20) rows.push(['Coche','No avanza','bad']);
  return rows;
}
};
