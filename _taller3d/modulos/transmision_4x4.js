/* Taller 3D de la transmisión 4x4 conectable (2H, 4H, 4L): caja de transferencia con reductora y
   acoplamiento del eje delantero por manguito y cadena (sin diferencial central), bujes de rueda libre,
   árboles delantero y trasero, grupo delantero con palieres homocinéticos y puente trasero rígido.
   X transversal (+X izquierda), Z hacia delante. */
window.TALLER = {
clave:'taller3d-transmision-4x4-v2',
textos:{
  sist:'la transmisión 4x4', montado:'¡Transmisión 4x4 montada!', desmontado:'¡Transmisión 4x4 desmontada!',
  intro:'Tracción total conectable: en 2H solo empuja el eje trasero. En 4H la caja de transferencia une el árbol delantero al trasero y los bujes de rueda libre acoplan las ruedas delanteras. En 4L, además, mete la reductora. No hay diferencial central. Toca cualquier pieza y usa los mandos de abajo.',
  ayuda:'Pulsa <b>Despiece</b> y <b>Rayos X</b> para ver dentro de la transferencia. En <b>2H</b> el eje delantero está parado. Mete la <b>rueda en hielo</b> en 2H: la rueda patina y el suelo se para, el coche no avanza. Conecta el <b>control de tracción</b> (frena la rueda que patina y el diferencial pasa el par a la otra) o pasa a <b>4H</b>: el coche vuelve a moverse. Gira el volante en 4H: sin diferencial central, la transmisión se tensa. Por eso el 4H es solo para firme deslizante.',
  retoMontar:'Quedan en su sitio el motor con la caja, las manguetas delanteras y la carcasa del puente trasero.'
},

CAT:{
  transfer:{label:'Transferencia',color:'#ffd04a',risk:'La transferencia pesa mucho: bájala con gato de transmisión. Su aceite es residuo peligroso. Nunca trabajes bajo el coche con el motor en marcha y una marcha metida: en 4x4 se mueven las cuatro ruedas.'},
  arbol:{label:'Árboles',color:'#5fd3e6',risk:'Marca la posición de cada árbol en sus bridas antes de soltarlo y sujétalo para que no caiga. Calza las ruedas: con la transferencia en punto muerto el coche rueda libre aunque haya una marcha metida.'},
  grupos:{label:'Grupos y palieres',color:'#ff8a1f',risk:'Aceite de grupo y grasa de juntas: guantes de nitrilo y bandeja. Coche en elevador o sobre borriquetas, nunca solo sobre el gato.'},
  rueda:{label:'Bujes y ruedas',color:'#c3ccd0',risk:'Las ruedas de 4x4 pesan mucho: muévelas rodando, no en brazos. Aprieta los tornillos en cruz y al par.'}
},
P:{
  motorCaja:{name:'Motor y caja',cat:'transfer',
    fn:'Motor longitudinal con la caja de cambios. La salida de la caja entra en la caja de transferencia, atornillada detrás.',
    dato:'Aquí es solo la referencia: la caja tiene su propio taller.'},
  reductora:{name:'Reductora y acoplamiento 4x4',cat:'transfer',
    fn:'A la entrada, un tren epicicloidal: en alta pasa directo y en 4L multiplica el par por 2,6 y baja la velocidad lo mismo. El eje trasero sale siempre en línea. Para 4H, un manguito desplazable une el piñón de la cadena al eje trasero y la cadena mueve la salida delantera. No hay diferencial central: en 4H los dos árboles giran igual.',
    dato:'El paso de 2H a 4H suele tener sincronizador y se puede hacer en marcha a poca velocidad. La 4L no: se mete y se saca con el coche parado y la caja en punto muerto.'},
  transfer:{name:'Carcasa de la transferencia',cat:'transfer',
    fn:'Carcasa atornillada a la caja de cambios que guarda la reductora, el manguito, la cadena y las dos salidas, con su propio aceite.',
    dato:'Revisa el nivel por su tapón y los retenes de las dos salidas. La cadena se estira con los kilómetros y empieza a golpear al acelerar y soltar.'},
  arbolDel:{name:'Árbol delantero',cat:'arbol',
    fn:'Árbol corto con dos crucetas que lleva el giro de la salida delantera de la transferencia al grupo delantero. En 2H está parado.',
    dato:'En 4H tiene que girar igual que el trasero. En curva el eje delantero querría ir más deprisa, y como no hay diferencial central la diferencia se queda tensando la transmisión.'},
  arbolTras:{name:'Árbol trasero',cat:'arbol',
    fn:'Árbol con dos crucetas y junta deslizante que lleva el giro de la salida trasera de la transferencia al piñón de ataque del puente. Gira siempre, en 2H, 4H y 4L.',
    dato:'Gira casi cuatro veces más deprisa que las ruedas: cualquier desequilibrio se nota como vibración bajo el piso.'},
  difDel:{name:'Grupo delantero',cat:'grupos',
    fn:'Carcasa atornillada al chasis con el piñón de ataque, la corona y el diferencial delantero. El piñón mira hacia atrás, hacia la transferencia.',
    dato:'Los dos grupos tienen que llevar la misma relación. Si no, en 4H los árboles no pueden girar igual y algo acaba rompiendo.'},
  palieresDel:{name:'Palieres delanteros',cat:'grupos',
    fn:'Palieres con junta homocinética en cada extremo: la interior deja subir y bajar la suspensión independiente y la exterior deja girar la rueda con la dirección. En 2H, con los bujes libres, están parados.',
    dato:'Revisa los fuelles: un fuelle roto con barro acaba con la junta. La junta exterior gastada hace clac-clac al acelerar con el volante girado.'},
  bujesLibres:{name:'Bujes de rueda libre',cat:'rueda',
    fn:'En cada rueda delantera, un acoplamiento entre el buje y el palier. Libres (2H), la rueda gira sola y el palier, el grupo y el árbol delanteros se quedan parados: menos desgaste y menos consumo. Bloqueados (4H y 4L), el palier mueve la rueda.',
    dato:'Los hay manuales (una ruleta en el centro de la rueda, Free o Lock) y automáticos, que se bloquean solos al conectar 4H. Si uno no bloquea, en 4x4 esa rueda no empuja.'},
  mangueta:{name:'Manguetas delanteras',cat:'grupos',
    fn:'Soportes de las ruedas delanteras, con su rodamiento y su buje. Giran con el volante.',
    dato:'Son de la suspensión y la dirección: aquí están de referencia.'},
  puenteTras:{name:'Carcasa del puente trasero',cat:'grupos',
    fn:'Puente rígido que une las dos ruedas traseras. En el centro va el grupo trasero y por los tubos los semiejes.',
    dato:'Aquí es la referencia. Su respiradero tiene que estar libre: al vadear, un puente caliente que se enfría de golpe aspira agua si no lo está.'},
  difTras:{name:'Grupo trasero',cat:'grupos',
    fn:'Piñón de ataque, corona y diferencial trasero dentro del puente. Gira el movimiento 90° y lo reparte a los semiejes.',
    dato:'Muchos todoterreno llevan también bloqueo en el diferencial trasero para cruzar zanjas con una rueda en el aire.'},
  semiejesTras:{name:'Semiejes traseros',cat:'grupos',
    fn:'Ejes que van por dentro de los tubos del puente, del planetario a la rueda, con su rodamiento y su retén.',
    dato:'Si el retén falla, el aceite del puente llega al freno trasero.'},
  ruedas:{name:'Ruedas',cat:'rueda',
    fn:'En 2H empujan las traseras; en 4H y 4L, las cuatro. En curva cada una gira a una velocidad distinta: las de fuera más que las de dentro y las delanteras más que las traseras.',
    dato:'Las cuatro tienen que llevar la misma medida y un desgaste parecido: en 4H una rueda distinta tensa la transmisión todo el rato.'}
},
ORDER:['motorCaja','reductora','transfer','arbolDel','arbolTras','difDel','palieresDel','bujesLibres','mangueta','puenteTras','difTras','semiejesTras','ruedas'],
BASE:['motorCaja','mangueta','puenteTras'],
BUILD:{
  reductora:{name:'Reductora y acoplamiento 4x4',pre:[],why:''},
  transfer:{name:'Carcasa de la transferencia',pre:['reductora'],why:'La carcasa se cierra sobre la reductora, el manguito y la cadena: tienen que estar dentro.',
    whyOut:'Con la carcasa cerrada no se llega a la reductora ni a la cadena.'},
  difDel:{name:'Grupo delantero',pre:[],why:''},
  difTras:{name:'Grupo trasero',pre:[],why:''},
  arbolDel:{name:'Árbol delantero',pre:['transfer','difDel'],why:'El árbol delantero se atornilla a la salida delantera de la transferencia y a la brida del grupo delantero: hacen falta los dos.',
    whyOut:'El árbol delantero está atornillado a la transferencia y al grupo delantero.'},
  arbolTras:{name:'Árbol trasero',pre:['transfer','difTras'],why:'El árbol trasero entra en la salida trasera de la transferencia y se atornilla a la brida del piñón del puente: hacen falta los dos.',
    whyOut:'El árbol trasero está metido en la transferencia y atornillado al piñón del puente.'},
  palieresDel:{name:'Palieres delanteros',pre:['difDel'],why:'La junta interior de cada palier entra en una salida del grupo delantero: el grupo tiene que estar montado.',
    whyOut:'Los palieres están metidos en las salidas del grupo delantero y unidos a los bujes de rueda libre.'},
  bujesLibres:{name:'Bujes de rueda libre',pre:['palieresDel'],why:'El buje de rueda libre engrana con las estrías del extremo del palier: el palier tiene que asomar por el buje.',
    whyOut:'El buje de rueda libre está atornillado al buje de la rueda.'},
  semiejesTras:{name:'Semiejes traseros',pre:['difTras'],why:'Las estrías del semieje entran en el planetario del grupo trasero.',
    whyOut:'Los semiejes están metidos en los planetarios del grupo trasero.'},
  ruedas:{name:'Ruedas',pre:['palieresDel','semiejesTras'],why:'Las ruedas se atornillan a los bujes delanteros y a las bridas de los semiejes traseros.',
    whyOut:'Las ruedas tapan los bujes y las bridas de los semiejes.'}
},
CASES:[
  {s:'Con el 4H conectado en asfalto seco, en curvas cerradas el coche parece frenar, las ruedas arrastran y la transmisión cruje.',ok:['reductora'],
   hint:'En curva el eje delantero quiere girar más deprisa que el trasero. ¿Hay algo en la transferencia que lo compense?',
   ex:'No hay diferencial central: en 4H el manguito une los dos árboles y la diferencia se descarga arrastrando neumáticos y tensando la transmisión. En firme seco se va en 2H.'},
  {s:'En 2H, sobre hielo, una rueda trasera gira loca y el coche no avanza.',ok:['reductora','difTras'],
   hint:'En 2H solo empuja un eje, y su diferencial es abierto.',
   ex:'No es una avería: en 2H solo empuja el puente trasero, y su diferencial abierto manda el giro a la rueda sin agarre. Conectando 4H, el eje delantero empuja. Pruébalo con los botones.'},
  {s:'La 4L rasca y no entra.',ok:['reductora'],
   hint:'¿En qué condiciones se mete la reductora?',
   ex:'La reductora no lleva sincronizador: se mete con el coche parado y la caja en punto muerto. Si aun así rasca, revisa el manguito y su horquilla.'},
  {s:'En 4H el árbol delantero gira, pero una de las ruedas delanteras no empuja.',ok:['bujesLibres'],
   hint:'Entre el palier y la rueda hay un acoplamiento.',
   ex:'Buje de rueda libre que no bloquea: en manuales, ruleta en Free o rota; en automáticos, gastado o sucio.'},
  {s:'Golpe metálico desde la transferencia al acelerar y soltar en 4H, que antes no hacía.',ok:['transfer','reductora'],
   hint:'Algo se ha estirado con los kilómetros dentro de la transferencia.',
   ex:'Cadena de la transferencia estirada o sus piñones gastados: golpea al cambiar el sentido del par.'},
  {s:'Vibración bajo el piso que crece con la velocidad, con un golpe al arrancar.',ok:['arbolTras'],
   hint:'Algo largo que gira deprisa, con juntas que pueden tener holgura.',
   ex:'Crucetas del árbol trasero con holgura o árbol desequilibrado.'},
  {s:'Clac-clac delante al acelerar en 4H con el volante girado.',ok:['palieresDel'],
   hint:'Solo con la rueda delantera girada y el eje delantero empujando.',
   ex:'Junta homocinética exterior de un palier delantero gastada, casi siempre después de romperse el fuelle.'},
  {s:'Después de vadear un río, el aceite del puente trasero sale de color café con leche.',ok:['puenteTras','difTras'],
   hint:'El agua ha entrado por algún sitio al enfriarse el puente.',
   ex:'Respiradero del puente obstruido o sin prolongar: al enfriarse en el agua aspira agua. Hay que cambiar el aceite y revisar rodamientos.'}
],

vista:{origen:[0,0,0], suelo:-.52, az:.72, pol:1.08,
  centro:[0,.2], tam:3.3,
  despiece:{centro:[0,.5], tam:4.6}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={spin:{fi:[],fd:[],ti:[],td:[],pi:[],pd:[]},piv:{i:[],d:[]},aF:[],aR:[]}; a.R=R;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), rub=M(0x1c1f22,.1,.85), cM=M(0x6f7c84,.6,.45);
  const ZF=2.1, ZR=-2.1, XF=.3;
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const cil=TRN.cil;
  const L=(id,g,k,dx)=>a.lado(id,g,k,dx);
  const giro=(g,k,v)=>{const o=pos(g,v); R.spin[k].push(o); return o;};

  /* Motor y caja */
  const gM=piece('motorCaja',[0,0,0]);
  const bE=new THREE.BoxGeometry(.8,.9,1.3); glass('motorCaja',gM,bE,[0,.8,1.75]); edges(gM,bE,[0,.8,1.75],null,.3);
  const bC=new THREE.BoxGeometry(.5,.55,.85); glass('motorCaja',gM,bC,[0,.5,.6]); edges(gM,bC,[0,.5,.6]);

  /* Reductora, manguito 2H/4H y cadena (dentro de la transferencia) */
  const gC=piece('reductora',[0,1.5,-.4]);
  R.ejeT=pos(gC,[0,.3,0]);
  add('reductora',R.ejeT,cil(.035,.5,12),steel,[0,0,-.18],[Math.PI/2,0,0]);
  R.red=pos(gC,[0,.3,.06]);
  add('reductora',R.red,ring(.12,.15,.06,32),dark,[0,0,0],[Math.PI/2,0,0]);
  R.sol=pos(R.red,[0,0,0]); add('reductora',R.sol,ENG.gearGeo(10,.012,.06,.02),steel,[0,0,0],[0,Math.PI/2,0]);
  R.sats=[0,1,2].map(k=>{const t=k/3*Math.PI*2, o=pos(R.red,[Math.cos(t)*.075,Math.sin(t)*.075,0]);
    add('reductora',o,ENG.gearGeo(9,.012,.06,.015),M(0xd9a441,.6,.35),[0,0,0],[0,Math.PI/2,0]); return o;});
  R.mgM=G.mat('reductora',0x6f8fa8,.7,.35);
  R.mang=pos(gC,[0,.3,-.2]);
  add('reductora',R.mang,ring(.05,.09,.07,24),R.mgM,[0,0,0],[Math.PI/2,0,0]);
  add('reductora',R.mang,ring(.09,.11,.03,24),R.mgM,[0,0,0],[Math.PI/2,0,0]);
  // cadena a la salida delantera
  const zc=-.06, A=[0,.3], B=[XF,.1], rr=.1, pts=[];
  for(let k=0;k<40;k++){const t=k/40*Math.PI*2; pts.push([A[0]+Math.cos(t)*rr,A[1]+Math.sin(t)*rr],[B[0]+Math.cos(t)*rr,B[1]+Math.sin(t)*rr]);}
  pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
  const cr=(o,p,q)=>(p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]);
  const lo=[],hi=[]; pts.forEach(p=>{while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0) lo.pop(); lo.push(p);});
  pts.slice().reverse().forEach(p=>{while(hi.length>1&&cr(hi[hi.length-2],hi[hi.length-1],p)<=0) hi.pop(); hi.push(p);});
  const hull=lo.slice(0,-1).concat(hi.slice(0,-1)).map(p=>new THREE.Vector3(p[0],p[1],zc));
  add('reductora',gC,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hull,true),120,.014,5,true),M(0x3a4248,.7,.4));
  R.spA=pos(gC,[A[0],A[1],zc]); R.spB=pos(gC,[B[0],B[1],zc]);
  R.cadM=G.mat('reductora',0xb8c0c4);
  [R.spA,R.spB].forEach(s=>add('reductora',s,ENG.gearGeo(24,.008,.04,.03),R.cadM,[0,0,0],[0,Math.PI/2,0]));

  /* Carcasa de la transferencia */
  const gT=piece('transfer',[0,.9,0]);
  const bT=new THREE.BoxGeometry(.62,.55,.5); glass('transfer',gT,bT,[.12,.22,-.15]); edges(gT,bT,[.12,.22,-.15]);

  /* Árbol trasero */
  const gAR=piece('arbolTras',[0,.8,0]);
  R.arM=G.mat('arbolTras',0x9fb0b8);
  const xM=M(0xc9b27a,.7,.35);
  const tR=TRN.entre(gAR,[0,.3,-.45],[0,.02,ZR+.68]); R.aR.push(tR.spin);
  add('arbolTras',tR.spin,cil(.07,tR.len-.36,20),R.arM,[.18+(tR.len-.36)/2,0,0],AX);
  add('arbolTras',tR.spin,cil(.05,.2,16),steel,[.12,0,0],AX);
  TRN.cruceta(a,'arbolTras',pos(tR.spin,[.03,0,0]),xM,dark); TRN.cruceta(a,'arbolTras',pos(tR.spin,[tR.len,0,0]),xM,dark);

  /* Árbol delantero */
  const gAF=piece('arbolDel',[.7,.6,0]);
  R.afM=G.mat('arbolDel',0x9fb0b8);
  const tF=TRN.entre(gAF,[XF,.1,.12],[XF,.02,ZF-.68]); R.aF.push(tF.spin);
  add('arbolDel',tF.spin,cil(.06,tF.len-.3,20),R.afM,[.15+(tF.len-.3)/2,0,0],AX);
  TRN.cruceta(a,'arbolDel',pos(tF.spin,[.03,0,0]),xM,dark); TRN.cruceta(a,'arbolDel',pos(tF.spin,[tF.len,0,0]),xM,dark);

  /* Grupo: carcasa, piñón, corona y diferencial. dir = +1 si el piñón mira hacia delante */
  const grupo=(id,g,x,z,dir,conCarcasa)=>{
    const o={};
    if(conCarcasa){const s=new THREE.SphereGeometry(.4,22,14); s.scale(1,.95,.85); glass(id,g,s,[x,0,z]); edges(g,s,[x,0,z],null,.25);
      const n=cil(.12,.28,18); glass(id,g,n,[x,0,z+dir*.5],[Math.PI/2,0,0]);}
    const tp=TRN.entre(g,[x,0,z+dir*.22],[x,0,z+dir*.68]); o.pin=tp.spin;
    o.pinM=G.mat(id,0xb8c0c4);
    TRN.pinon(a,id,tp.spin,.065,.095,.12,10,o.pinM);
    add(id,tp.spin,cil(.04,.34,14),steel,[.29,0,0],AX);
    add(id,tp.spin,cil(.13,.04,24),dark,[.46,0,0],AX);
    const dP=pos(g,[x,0,z]); o.dif=TRN.diferencial(a,id,dP,1.0);
    o.corM=G.mat(id,0xb8c0c4);
    TRN.corona(a,id,pos(o.dif.caja,[.14,0,0]),.22,.34,39,o.corM,1);
    return o;
  };
  const gDF=piece('difDel',[0,1.0,.5]);
  R.gF=grupo('difDel',gDF,XF,ZF,-1,true);
  add('difDel',gDF,new THREE.BoxGeometry(.5,.06,.14),dark,[XF,.38,ZF]);

  /* Palieres delanteros con dos homocinéticas cada uno */
  const gPD=piece('palieresDel',[0,-.3,0]);
  R.pdM={i:G.mat('palieresDel',0x9aa4aa),d:G.mat('palieresDel',0x9aa4aa)};
  [['i',1,XF+.36,1.22],['d',-1,XF-.36,-1.22]].forEach(([l,k,x0,x1])=>{
    const LP=L('palieresDel',gPD,k,.45), s=giro(LP,'p'+l,[0,0,ZF]);
    add('palieresDel',s,cil(.12,.16,22),dark,[x0,0,0],AX);
    add('palieresDel',s,cil(.04,Math.abs(x1-x0)-.1),R.pdM[l],[(x0+x1)/2,0,0],AX);
    TRN.fuelle(a,'palieresDel',s,k>0?x0+.06:x0-.26,.2,k>0?.11:.05,k>0?.05:.11,rub);
    TRN.fuelle(a,'palieresDel',s,k>0?x1-.2:x1,.2,k>0?.05:.11,k>0?.11:.05,rub);
    const p=pos(LP,[k*1.3,0,ZF]); R.piv[l].push(p); const sp=pos(p,[0,0,0]); R.spin['p'+l].push(sp);
    const b=new THREE.SphereGeometry(.12,18,12); b.scale(.85,1,1); add('palieresDel',sp,b,dark,[k*.02,0,0]);
    add('palieresDel',sp,cil(.045,.24,12),steel,[k*.16,0,0],AX);});

  /* Bujes de rueda libre (giran con la rueda; su ruleta asoma por el centro) */
  const gBL=piece('bujesLibres',[0,.5,0]);
  R.blM=G.mat('bujesLibres',0x6f8fa8,.7,.35);
  ['i','d'].forEach(l=>{const k=l==='i'?1:-1, p=pos(L('bujesLibres',gBL,k,.8),[k*1.3,0,ZF]); R.piv[l].push(p); const sp=pos(p,[0,0,0]); R.spin['f'+l].push(sp);
    add('bujesLibres',sp,cil(.18,.04,26),M(0x8e989e,.75,.38),[k*.22,0,0],AX);
    add('bujesLibres',sp,cil(.09,.14,20),R.blM,[k*.3,0,0],AX);
    add('bujesLibres',sp,new THREE.BoxGeometry(.03,.12,.03),M(0xd2d9dc,.9,.2),[k*.38,0,0]);});

  /* Manguetas delanteras */
  const gMa=piece('mangueta',[0,0,0]);
  ['i','d'].forEach(l=>{const k=l==='i'?1:-1, p=pos(gMa,[k*1.3,0,ZF]); R.piv[l].push(p);
    add('mangueta',p,new THREE.BoxGeometry(.1,.34,.34),cM,[k*.12,0,0]);
    add('mangueta',p,new THREE.BoxGeometry(.08,.16,.1),cM,[k*.1,.25,0]);
    add('mangueta',p,new THREE.BoxGeometry(.08,.16,.1),cM,[k*.1,-.25,0]);
    add('mangueta',p,ring(.075,.15,.1,26),steel,[k*.12,0,0],AX);});

  /* Puente trasero */
  const gPT=piece('puenteTras',[0,0,0]);
  const bS=new THREE.SphereGeometry(.45,24,16); bS.scale(1,.95,.85); glass('puenteTras',gPT,bS,[0,0,ZR]); edges(gPT,bS,[0,0,ZR],null,.25);
  [1,-1].forEach(k=>glass('puenteTras',gPT,cil(.11,1.0,20),[k*.9,0,ZR],AX));
  glass('puenteTras',gPT,cil(.12,.28,18),[0,0,ZR+.5],[Math.PI/2,0,0]);
  const gDT=piece('difTras',[0,1.0,-.5]);
  R.gR=grupo('difTras',gDT,0,ZR,1,false);

  /* Semiejes traseros */
  const gSe=piece('semiejesTras',[0,-.5,0]);
  R.stM={i:G.mat('semiejesTras',0x9aa4aa),d:G.mat('semiejesTras',0x9aa4aa)};
  ['i','d'].forEach(l=>{const k=l==='i'?1:-1, s=giro(L('semiejesTras',gSe,k,.6),'t'+l,[0,0,ZR]);
    add('semiejesTras',s,cil(.04,1.22),R.stM[l],[k*.8,0,0],AX);
    add('semiejesTras',s,cil(.17,.04,28),dark,[k*1.42,0,0],AX);
    add('semiejesTras',s.parent,ring(.05,.11,.07,24),steel,[k*1.32,0,ZR],AX);});

  /* Ruedas */
  const gW=piece('ruedas',[0,0,0]);
  ['i','d'].forEach(l=>{const k=l==='i'?1:-1;
    const LW=L('ruedas',gW,k,1.3), p=pos(LW,[k*1.3,0,ZF]); R.piv[l].push(p); const sp=pos(p,[0,0,0]); R.spin['f'+l].push(sp);
    TRN.rueda(a,'ruedas',pos(sp,[k*.34,0,0]),.52,.4,k);
    const st=giro(LW,'t'+l,[k*1.64,0,ZR]); TRN.rueda(a,'ruedas',st,.52,.4,k);});

  // Placa de hielo bajo la rueda trasera derecha (va con el coche) y el suelo que pasa por debajo
  R.suelo={};
  R.hieloM=new THREE.MeshBasicMaterial({color:0xbfeaff,transparent:true,opacity:0,depthWrite:false});
  R.hielo=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.6),R.hieloM); R.hielo.rotation.x=-Math.PI/2; R.hielo.position.set(-1.64,-.515,ZR); R.hielo.visible=false; a.root.add(R.hielo);
  a.tr={thr:.3,steer:0,s:0,v:0,e:0,hielo:false,asr:false,modo:'2H',th:{fi:0,fd:0,ti:0,td:0,pi:0,pd:0,cf:0,cr:0,af:0,ar:0,in:0},tens:0,avisado:false,mg:0};
},

mandos(a,dock){
  const t=a.tr;
  const chk=(id)=>{
    if((id==='4L'||t.modo==='4L') && t.v>3){ a.toast('Para el coche y pon punto muerto para meter o sacar la 4L',true); return false; }
    if(id==='4H' && t.modo==='2H' && t.v>80){ a.toast('Baja de 80 km/h para conectar el 4H',true); return false; } };
  TRN.mandos(a,dock,[
    {id:'2H',grupo:'modo',label:'2H',antes:chk,toast:()=>'2H: empuja el eje trasero, bujes libres'},
    {id:'4H',grupo:'modo',label:'4H',antes:chk,toast:()=>'4H: los dos ejes unidos, solo en firme deslizante'},
    {id:'4L',grupo:'modo',label:'4L',antes:chk,toast:()=>'4L: reductora ×2,6 y los dos ejes unidos'},
    {id:'hielo',label:'Rueda en hielo',toast:v=>v?'La rueda trasera derecha pisa hielo':'Las cuatro ruedas agarran'},
    {id:'asr',label:'Control de tracción',toast:v=>v?'Control de tracción conectado: frena la rueda que patina':'Control de tracción desconectado'}]);
},

animar(a,dt,now){
  const R=a.R, t=a.tr, est=a.estado, th=t.th, GR=3.9;
  const x4=t.modo!=='2H', RED=t.modo==='4L'?2.6:1;
  const vT=t.thr*130*est.omega/RED;
  const atasco=t.hielo && !x4 && !t.asr, frenaASR=t.hielo && !x4 && t.asr && t.thr>.03;
  if(atasco){ t.v+=(0-t.v)*Math.min(1,dt*2); t.e+=(TRN.rpmDe(vT)-t.e)*Math.min(1,dt*1.5); }
  else if(frenaASR){ t.v+=(vT*.45-t.v)*Math.min(1,dt*.6); t.e+=(TRN.rpmDe(vT)*.06-t.e)*Math.min(1,dt*3); }
  else { t.v+=(vT-t.v)*Math.min(1,dt*.9); t.e+=(0-t.e)*Math.min(1,dt*3); }
  t.s+=(t.steer-t.s)*Math.min(1,dt*4);
  const w=TRN.cinem(t.v,t.s);
  const fi=w.fi, fd=w.fd, ti=w.ti, td=w.td+2*t.e;
  const cr=(ti+td)/2, ar=cr*GR;
  // En 2H el eje delantero está desacoplado (bujes libres): palieres, grupo y árbol delanteros parados
  let pi=0, pd=0, cf=0, af=0;
  if(x4){ pi=fi; pd=fd; cf=(fi+fd)/2; af=cf*GR; }
  const dif=x4?Math.abs(af-ar)/Math.max(1,(af+ar)/2):0;
  const tension=x4 && t.v>3 && dif>.015;
  t.tens+=((tension?1:0)-t.tens)*Math.min(1,dt*3);
  if(tension && !t.avisado){ a.toast('En '+t.modo+' sobre asfalto la transmisión se tensa en curva',true); t.avisado=true; }
  if(!tension) t.avisado=false;
  let aF=af, aR=ar;
  if(x4){ const m=(af+ar)/2; aF=m; aR=m; }
  const inp=aR*RED;
  const S=(k,v)=>{th[k]+=TRN.rad(v)*dt; return th[k];};
  TRN.suelo(a,R.suelo,w,dt*est.omega,t.s);
  R.hieloM.opacity+=((t.hielo?.55:0)-R.hieloM.opacity)*Math.min(1,dt*5); R.hielo.visible=R.hieloM.opacity>.02;
  const aFI=S('fi',fi), aFD=S('fd',fd), aTI=S('ti',ti), aTD=S('td',td), aPI=S('pi',pi), aPD=S('pd',pd);
  R.spin.fi.forEach(g=>g.rotation.x=aFI); R.spin.fd.forEach(g=>g.rotation.x=aFD);
  R.spin.ti.forEach(g=>g.rotation.x=aTI); R.spin.td.forEach(g=>g.rotation.x=aTD);
  R.spin.pi.forEach(g=>g.rotation.x=aPI); R.spin.pd.forEach(g=>g.rotation.x=aPD);
  R.piv.i.forEach(g=>g.rotation.y=w.ai); R.piv.d.forEach(g=>g.rotation.y=w.ad);
  const xF=S('af',aF), xR=S('ar',aR), xI=S('in',inp);
  R.aF.forEach(g=>g.rotation.x=xF); R.aR.forEach(g=>g.rotation.x=xR);
  R.gF.pin.rotation.x=-xF; R.gR.pin.rotation.x=xR;
  const grupo=(o,c,i,d)=>{o.dif.caja.rotation.x=c; o.dif.pl.i.rotation.x=i; o.dif.pl.d.rotation.x=d; const s=(i-d)/2*1.6; o.dif.sats.forEach((g,j)=>g.rotation.y=j?s:-s);};
  grupo(R.gF,S('cf',cf),th.pi,th.pd); grupo(R.gR,S('cr',cr),th.ti,th.td);
  R.ejeT.rotation.z=-xR; R.spA.rotation.z=-xF; R.spB.rotation.z=-xF;
  R.sol.rotation.z=xI; R.red.rotation.z=t.modo==='4L'?xR:xI;
  t.mg+=((x4?1:0)-t.mg)*Math.min(1,dt*6); R.mang.position.z=-.2+.12*t.mg; R.mang.rotation.z=-xR;
  const f=new Set();
  if(t.thr>.01 && est.omega>.05){
    f.add(R.arM); f.add(R.gR.pinM); f.add(R.gR.corM); f.add(R.stM.d); if(!t.hielo||x4) f.add(R.stM.i);
    if(x4){ f.add(R.mgM); f.add(R.cadM); f.add(R.afM); f.add(R.gF.pinM); f.add(R.gF.corM); f.add(R.pdM.i); f.add(R.pdM.d); f.add(R.blM); }
  }
  R.G.update(f,now);
  SND.motor(800+t.v*38,t.thr,est.omega>.3);
  SND.tono('dif',TRN.rpmDe(t.v)*4.1/60*41,Math.min(.022,t.v/100*.02)*est.omega,'triangle');
  SND.ruido('patina',1500,t.hielo&&t.e>20?.04:0,3);
  SND.ruido('tens',260,t.tens*.06,1);
  const rows=[['Velocidad',TRN.kmh(t.v),''],['Modo',t.modo==='4L'?'4L · reductora ×2,6':t.modo,x4?'warn':'ok'],
    ['Salida caja',TRN.fmtRpm(inp),''],['Árbol del.',x4?TRN.fmtRpm(aF):'Parado',''],['Árbol tras.',TRN.fmtRpm(aR),''],
    ['Bujes libres',x4?'Bloqueados':'Libres','']];
  if(t.hielo) rows.push(['Rueda en hielo',TRN.fmtRpm(td),atasco&&t.e>20?'bad':'warn']);
  if(atasco && t.e>20) rows.push(['Coche','No avanza: patina','bad']);
  if(frenaASR) rows.push(['Control de tracción','Frena la rueda que patina','warn']);
  if(t.tens>.5) rows.push(['Transmisión','En tensión','bad']);
  return rows;
}
};
