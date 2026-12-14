/* Taller 3D del vehículo completo: un turismo de tracción delantera con motor transversal, embrague, caja con
   diferencial, palieres, suspensión McPherson delante y eje torsional detrás, dirección de cremallera, frenos de
   disco delante y de tambor detrás con su circuito, escape, depósito, batería y ruedas, todo dentro de la carrocería.
   X transversal (+X izquierda, lado del conductor), Y arriba, Z hacia delante. */
window.TALLER = {
clave:'taller3d-vehiculo-v1',
textos:{
  sist:'el coche', montado:'¡Coche montado!', desmontado:'¡Coche desmontado!',
  intro:'Un turismo de tracción delantera con todos sus sistemas juntos: motor, embrague, caja, palieres, suspensión, dirección, frenos, escape y depósito, dentro de la carrocería. Toca cualquier pieza para ver qué hace. Abajo conduces: pisa el embrague, mete primera, suéltalo y acelera. Verás el giro llegar del motor a las ruedas.',
  ayuda:'Para cambiar de marcha hay que <b>pisar el embrague</b>. Si lo sueltas en segunda con el coche parado, o sin acelerar en primera, el motor se cala. Pulsa <b>Despiece</b> para separar los sistemas y <b>Rayos X</b> para ver dentro de la carrocería.',
  retoMontar:'Solo queda la carrocería. Piensa en qué orden se monta un coche en la cadena y deja la batería para el final.'
},

CAT:{
  estructura:{label:'Carrocería y batería',color:'#c3ccd0',risk:'Antes de trabajar en el coche desconecta la batería, empezando por el borne negativo, y espera unos minutos si vas a tocar el airbag. El coche, en elevador con los tacos bien puestos.'},
  motor:{label:'Motor, embrague y caja',color:'#ff8a1f',risk:'El motor y la caja pesan mucho: bájalos con grúa o gato de transmisiones y sujeta el motor antes de soltar sus soportes. Recoge el aceite y el refrigerante como residuo peligroso.'},
  chasis:{label:'Suspensión y dirección',color:'#5fd3e6',risk:'Los muelles comprimidos guardan mucha energía: usa compresor homologado. Después de tocar suspensión o dirección, alinea las ruedas.'},
  frenos:{label:'Frenos y ruedas',color:'#ffd04a',risk:'El líquido de frenos daña la pintura y la piel: guantes y gafas. No soples el polvo de las pastillas: límpialo con limpiador de frenos. Tornillos de rueda en cruz y al par.'},
  fluidos:{label:'Escape y combustible',color:'#9ad06a',risk:'Escape caliente: espera a que se enfríe. Con el depósito, nada de chispas ni llamas, ventila el taller y vacíalo con bomba homologada antes de bajarlo.'}
},
P:{
  carroceria:{name:'Carrocería',cat:'estructura',
    fn:'Monocasco de chapa soldada: es a la vez la carrocería y el chasis. Todos los sistemas del coche se atornillan a ella.',
    dato:'Tiene zonas de deformación programada delante y detrás para absorber un choque. Aquí es la referencia: con Rayos X la ves de cristal.'},
  subchasis:{name:'Subchasis delantero',cat:'chasis',
    fn:'Bastidor auxiliar atornillado bajo la parte delantera de la carrocería. En él se anclan los trapecios, la cremallera y el soporte inferior del motor.',
    dato:'Se baja junto con la suspensión cuando hay que sacar el motor por abajo. Márcalo antes de soltarlo: su posición cambia la alineación.'},
  motor:{name:'Motor',cat:'motor',
    fn:'Motor de gasolina de cuatro cilindros, montado de lado (transversal). Convierte la energía del combustible en giro del cigüeñal. Con Rayos X verás subir y bajar los pistones.',
    dato:'Va colgado de sus soportes de goma a la carrocería y al subchasis. Tiene su propio taller 3D, con todas sus piezas por dentro.'},
  embrague:{name:'Embrague',cat:'motor',
    fn:'Une y separa el motor de la caja. Pisado, el disco queda libre y puedes cambiar de marcha o parar sin que se cale el motor. Suelto, la maza aprieta el disco contra el volante motor.',
    dato:'Al arrancar en primera el disco patina un momento mientras sueltas el pedal: si patina siempre, está gastado. Tiene su propio taller 3D.'},
  caja:{name:'Caja de cambios y diferencial',cat:'motor',
    fn:'Caja manual de dos ejes con el diferencial dentro, en la misma carcasa. Reduce el giro del motor según la marcha y el diferencial lo reparte entre las dos ruedas delanteras.',
    dato:'En primera el motor da unas 15 vueltas por cada vuelta de rueda; en quinta, unas 3,5. Tiene su propio taller 3D, la caja simplificada.'},
  palieres:{name:'Palieres',cat:'motor',
    fn:'Ejes con junta homocinética que llevan el giro del diferencial a cada rueda delantera, aunque la rueda suba, baje y gire con el volante.',
    dato:'El derecho es más largo y lleva un semieje intermedio. Los fuelles de las juntas se revisan en cada mantenimiento.'},
  suspDel:{name:'Suspensión delantera',cat:'chasis',
    fn:'McPherson: amortiguador con muelle que hace también de brazo superior, trapecio abajo y mangueta, que gira con la dirección. Aguanta el peso y mantiene la rueda pegada al suelo.',
    dato:'Al frenar, el morro se hunde: lo verás en la carrocería. Tiene su propio taller 3D, suspensión y dirección.'},
  direccion:{name:'Dirección',cat:'chasis',
    fn:'Volante, columna y cremallera. La cremallera empuja las bieletas y gira las manguetas: cada rueda gira un ángulo distinto en las curvas.',
    dato:'Lleva asistencia eléctrica en la columna o en la cremallera. Con el volante recto, el coche tiene que ir recto: si no, hay que alinear.'},
  frenosDel:{name:'Frenos delanteros',cat:'frenos',
    fn:'Discos ventilados con pinza flotante. Delante se frena más que detrás porque al frenar el peso se va hacia delante.',
    dato:'Frena fuerte y mira cómo se calientan los discos. Las pastillas se cambian por ejes y los discos se miden con micrómetro.'},
  suspTras:{name:'Eje trasero torsional',cat:'chasis',
    fn:'Dos brazos unidos por una viga que se retuerce un poco cuando una rueda sube más que la otra. Lleva muelles y amortiguadores aparte.',
    dato:'Es sencillo y ocupa poco, por eso lo llevan muchos coches de tracción delantera. Sus silentblocks delanteros se gastan y el coche se desvía al frenar.'},
  frenosTras:{name:'Frenos traseros de tambor',cat:'frenos',
    fn:'Tambores con dos zapatas que se abren contra él. Detrás llega menos esfuerzo de frenado, y el tambor sirve también de freno de mano.',
    dato:'Dentro llevan un regulador automático de la holgura. Cuidado al desmontarlos: los muelles de las zapatas saltan.'},
  circuitoFreno:{name:'Circuito de frenos y ABS',cat:'frenos',
    fn:'Pedal, servofreno, bomba con su depósito de líquido, grupo ABS y las tuberías a cada rueda. El pedal empuja el líquido y la presión llega a las cuatro ruedas a la vez.',
    dato:'El circuito va en diagonal: si falla una mitad, todavía frena una rueda delantera y la trasera contraria. El líquido se cambia cada dos años y se purga.'},
  escape:{name:'Escape',cat:'fluidos',
    fn:'Colector, catalizador, tubos y silenciosos. Saca los gases quemados del motor, los limpia en el catalizador y reduce el ruido.',
    dato:'Va colgado de gomas a la carrocería. La sonda lambda, antes y después del catalizador, le dice al motor si mezcla bien.'},
  deposito:{name:'Depósito de combustible',cat:'fluidos',
    fn:'Depósito de plástico bajo los asientos traseros, protegido de los choques. Dentro lleva la bomba de combustible y el aforador.',
    dato:'Los vapores pasan por un filtro de carbón activo y no salen a la calle. Antes de bajarlo, vacíalo con bomba homologada.'},
  bateria:{name:'Batería',cat:'estructura',
    fn:'Batería de 12 V. Da corriente al motor de arranque y a todos los sistemas eléctricos, ABS incluido, con el motor parado.',
    dato:'Es lo primero que se desconecta antes de trabajar y lo último que se conecta: primero el negativo al desconectar y al final al conectar.'},
  ruedas:{name:'Ruedas',cat:'frenos',
    fn:'Llanta y neumático. Es lo único del coche que toca el suelo: por ellas pasan la tracción, la frenada y la dirección.',
    dato:'Revisa presión, dibujo (mínimo legal 1,6 mm) y edad. Se aprietan en cruz con llave dinamométrica.'}
},
ORDER:['carroceria','subchasis','motor','embrague','caja','palieres','suspDel','direccion','frenosDel','suspTras','frenosTras','circuitoFreno','escape','deposito','bateria','ruedas'],
BASE:['carroceria'],
BUILD:{
  subchasis:{name:'Subchasis delantero',pre:[],why:''},
  suspTras:{name:'Eje trasero torsional',pre:[],why:''},
  deposito:{name:'Depósito de combustible',pre:[],why:''},
  motor:{name:'Motor',pre:['subchasis'],why:'El soporte inferior del motor, la biela antipar, va anclado al subchasis: primero el subchasis.',
    whyOut:'El motor está sujeto al subchasis por la biela antipar.'},
  embrague:{name:'Embrague',pre:['motor'],why:'El embrague se atornilla al volante motor: tiene que estar el motor.',
    whyOut:'El embrague va atornillado al volante motor.'},
  caja:{name:'Caja de cambios y diferencial',pre:['embrague'],why:'La caja se acopla al motor con el eje primario metido en el disco de embrague: primero el embrague, centrado.',
    whyOut:'La caja tapa el embrague: hasta que no se separa la caja, el embrague no sale.'},
  suspDel:{name:'Suspensión delantera',pre:['subchasis'],why:'Los trapecios se anclan al subchasis: tiene que estar montado.',
    whyOut:'Los trapecios están anclados al subchasis.'},
  direccion:{name:'Dirección',pre:['subchasis','suspDel'],why:'La cremallera va en el subchasis y sus rótulas se unen a las manguetas: hacen falta el subchasis y la suspensión.',
    whyOut:'Las rótulas de dirección están unidas a las manguetas y la cremallera, al subchasis.'},
  palieres:{name:'Palieres',pre:['caja','suspDel'],why:'Cada palier entra por un lado en el diferencial y por el otro en el buje de la mangueta: hacen falta la caja y la suspensión.',
    whyOut:'Los palieres están metidos en el diferencial y en los bujes.'},
  frenosDel:{name:'Frenos delanteros',pre:['suspDel'],why:'El disco va en el buje y la pinza se atornilla a la mangueta: primero la suspensión.',
    whyOut:'Las pinzas van atornilladas a las manguetas.'},
  frenosTras:{name:'Frenos traseros de tambor',pre:['suspTras'],why:'El plato de las zapatas se atornilla al eje trasero: primero el eje.',
    whyOut:'Los platos de freno van atornillados al eje trasero.'},
  circuitoFreno:{name:'Circuito de frenos y ABS',pre:['frenosDel','frenosTras'],why:'Las tuberías se conectan a las pinzas y a los bombines de las cuatro ruedas, y después se purga: los frenos tienen que estar montados.',
    whyOut:'Las tuberías están conectadas a las pinzas y a los bombines.'},
  escape:{name:'Escape',pre:['motor'],why:'El colector de escape se atornilla a la culata: primero el motor.',
    whyOut:'El escape está atornillado al motor.'},
  ruedas:{name:'Ruedas',pre:['palieres','frenosDel','frenosTras'],why:'La rueda tapa el freno y se atornilla al buje, donde ya tiene que estar el palier: van al final.',
    whyOut:'Las ruedas tapan los frenos y los bujes.'},
  bateria:{name:'Batería',pre:['motor','direccion','circuitoFreno','escape'],why:'La batería se conecta lo último, con todo montado: así no hay cortocircuitos ni riesgo de que salte el airbag.',
    whyOut:'Primero se desconecta la batería, empezando por el negativo: es lo primero antes de trabajar en el coche.',
    ok:'Primero el positivo y al final el negativo. Ahora el coche está listo para arrancar.'}
},
CASES:[
  {s:'El motor sube de vueltas al acelerar en cuarta y en quinta, pero el coche apenas gana velocidad; en las cuestas huele a quemado.',ok:['embrague'],
   hint:'El motor gira más deprisa que lo que le llega a la caja.',
   ex:'Disco de embrague gastado: patina cuando el motor da mucho par. Se nota más en marchas largas y en cuesta.'},
  {s:'Rasca al pasar de segunda a tercera rápido; las demás marchas entran bien.',ok:['caja'],
   hint:'Solo pasa con una marcha concreta.',
   ex:'Sincronizador de tercera gastado: no iguala a tiempo las velocidades antes de que entre la marcha.'},
  {s:'Clac-clac rítmico al acelerar con el volante muy girado, por ejemplo al salir de un aparcamiento.',ok:['palieres'],
   hint:'Solo con la rueda muy girada y tirando.',
   ex:'Junta homocinética exterior del palier gastada, casi siempre porque se rompió el fuelle antes.'},
  {s:'Al frenar, el coche tira hacia la izquierda, y la llanta delantera izquierda está mucho más caliente que la derecha.',ok:['frenosDel'],
   hint:'Una rueda frena de más… y no se suelta del todo.',
   ex:'Pinza delantera izquierda agarrotada: frena más y sigue rozando. Hay que revisar la pinza y sus guías.'},
  {s:'El pedal de freno se hunde poco a poco si lo mantienes pisado y el nivel del depósito baja.',ok:['circuitoFreno'],
   hint:'El líquido se va por algún sitio.',
   ex:'Fuga en el circuito (tubería, latiguillo o bomba). No se circula: hay que encontrar la fuga, repararla y purgar.'},
  {s:'La parte de atrás del coche rebota varias veces después de cada bache.',ok:['suspTras'],
   hint:'Algo tiene que frenar el muelle de atrás.',
   ex:'Amortiguadores traseros gastados. Se cambian por parejas.'},
  {s:'Holgura en el volante: hay que corregir todo el rato para ir recto y se oye un golpe al girar en parado.',ok:['direccion'],
   hint:'Entre el volante y las ruedas hay juego.',
   ex:'Rótulas de dirección o cremallera con holgura. Se cambian y se alinea.'},
  {s:'Ruido fuerte y retumbante debajo del coche que sube al acelerar, y olor a gases en el habitáculo.',ok:['escape'],
   hint:'Los gases salen antes de tiempo.',
   ex:'Escape roto o con una junta soplando. Los gases pueden entrar al coche: es peligroso, se repara cuanto antes.'},
  {s:'Al girar la llave solo se oye un clic y las luces del cuadro se apagan.',ok:['bateria'],
   hint:'No hay corriente para el motor de arranque.',
   ex:'Batería descargada o bornes sulfatados. Se mide la tensión: por debajo de 12,4 V en reposo está baja.'},
  {s:'Olor a gasolina junto a la rueda trasera derecha y una mancha que se evapora bajo el coche.',ok:['deposito'],
   hint:'¿Dónde se guarda el combustible?',
   ex:'Fuga en el depósito, en su boca de llenado o en sus tubos. Riesgo de incendio: no se arranca hasta repararlo.'},
  {s:'Vibración fuerte al ralentí y un golpe seco al meter primera y al soltar el embrague: se ve todo el motor balancearse.',ok:['motor','subchasis'],
   hint:'Lo que sujeta el motor no lo sujeta bien.',
   ex:'Soportes del motor o biela antipar rotos. La biela antipar va al subchasis; los demás soportes, a la carrocería.'},
  {s:'Vibración en el volante entre 100 y 120 km/h, que desaparece a más velocidad.',ok:['ruedas'],
   hint:'Solo a una velocidad concreta, y en el volante.',
   ex:'Rueda delantera desequilibrada: se equilibra en la máquina. Si persiste, revisa la llanta y el neumático.'}
],

vista:{origen:[0,0,0], suelo:-.52, az:-.75, pol:1.1,
  centro:[0,.5], tam:4.0,
  despiece:{centro:[0,1.0], tam:6.9}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={spin:{fi:[],fd:[],ti:[],td:[]},piv:{i:[],d:[]},sh:[]}; a.R=R;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), rub=M(0x1c1f22,.1,.85), cM=M(0x6f7c84,.6,.45);
  const ZF=2.1, ZR=-2.1, XP=1.3, SG={i:1,d:-1};
  const V3=(...p)=>new THREE.Vector3(...p);
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const cil=TRN.cil;
  const L=(id,g,k,dx)=>a.lado(id,g,k,dx);
  const piv=(g,l)=>{const p=pos(g,[SG[l]*XP,0,ZF]); R.piv[l].push(p); return p;};
  const giro=(g,k)=>{const o=pos(g,[0,0,0]); R.spin[k].push(o); return o;};
  const tubo=(id,g,pts,r,mat,n)=>add(id,g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V3(...p))),n||40,r,8),mat);
  const barra=(id,g,p1,p2,r,mat)=>{const e=TRN.entre(g,p1,p2); add(id,e.g,cil(r,e.len,10),mat,[e.len/2,0,0],AX); return e;};
  const muelle=(id,g,p,h,r,vueltas,mat)=>{const pts=[]; for(let i=0;i<=vueltas*16;i++){const t=i/16*Math.PI*2; pts.push(V3(Math.cos(t)*r,i/(vueltas*16)*h,Math.sin(t)*r));}
    const m=add(id,g,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),vueltas*24,.025,6),mat); m.position.set(...p); return m;};

  /* Carrocería: silueta lateral extruida a lo ancho, con los pasos de rueda */
  const gC=piece('carroceria',[0,3.6,0]); R.gC=gC;
  const sh=new THREE.Shape();
  sh.moveTo(-3.45,-.18);
  sh.lineTo(ZR-.66,-.18); for(let i=0;i<=12;i++){const t=Math.PI-i/12*Math.PI; sh.lineTo(ZR+Math.cos(t)*.66,-.18+Math.sin(t)*.66);}
  sh.lineTo(ZF-.66,-.18); for(let i=0;i<=12;i++){const t=Math.PI-i/12*Math.PI; sh.lineTo(ZF+Math.cos(t)*.66,-.18+Math.sin(t)*.66);}
  [[3.5,-.18],[3.62,.35],[3.45,.82],[1.25,1.05],[.15,1.85],[-1.85,1.88],[-3.05,1.22],[-3.48,1.02],[-3.55,.3]].forEach(p=>sh.lineTo(...p));
  sh.closePath();
  const W=3.5, cg=new THREE.ExtrudeGeometry(sh,{depth:W,bevelEnabled:false,curveSegments:4});
  cg.rotateY(-Math.PI/2); cg.translate(W/2,0,0);
  glass('carroceria',gC,cg,[0,0,0],null,0x8a98a0); edges(gC,cg,[0,0,0],null,.4);
  // lunas y pilares (líneas de referencia)
  const lin=new THREE.LineBasicMaterial({color:0x5fd3e6,transparent:true,opacity:.35});
  [W/2+.002,-W/2-.002].forEach(x=>{
    const g=new THREE.BufferGeometry().setFromPoints([[1.1,1.1],[.25,1.75],[-1.8,1.78],[-2.85,1.2],[1.1,1.1]].map(p=>V3(x,p[1],p[0])));
    gC.add(new THREE.Line(g,lin));
    const p2=new THREE.BufferGeometry().setFromPoints([V3(x,1.08,-.55),V3(x,1.8,-.55)]); gC.add(new THREE.Line(p2,lin));});
  // asientos de referencia (dentro)
  const asiento=M(0x3a4650,.1,.8,{transparent:true,opacity:.35,depthWrite:false});
  [.7,-.7].forEach(x=>{add('carroceria',gC,new THREE.BoxGeometry(.75,.14,.7),asiento,[x,.28,-.2]); add('carroceria',gC,new THREE.BoxGeometry(.75,.9,.14),asiento,[x,.75,-.6],[-.15,0,0]);});
  add('carroceria',gC,new THREE.BoxGeometry(2.6,.14,.75),asiento,[0,.28,-1.75]); add('carroceria',gC,new THREE.BoxGeometry(2.6,.8,.14),asiento,[0,.72,-2.15],[-.2,0,0]);
  add('carroceria',gC,new THREE.BoxGeometry(3.1,.04,5.6),M(0x46525a,.4,.7,{transparent:true,opacity:.22,depthWrite:false}),[0,-.12,-.3]);

  /* Subchasis */
  const gS=piece('subchasis',[0,-.5,2.5]);
  add('subchasis',gS,new THREE.BoxGeometry(1.9,.12,.36),cM,[0,-.18,ZF-.2]);
  [-1,1].forEach(k=>{add('subchasis',gS,new THREE.BoxGeometry(.12,.12,1.3),cM,[k*.9,-.16,ZF-.05]);
    add('subchasis',gS,new THREE.BoxGeometry(.18,.18,.18),dark,[k*.9,-.05,ZF+.55]);});
  add('subchasis',gS,new THREE.BoxGeometry(.12,.1,.42),dark,[-.25,-.05,ZF-.45]);

  /* Motor transversal, con pistones y cigüeñal visibles con Rayos X */
  const gM=piece('motor',[-1.5,1.5,1.3]);
  const XM=-.38, YC=.32, ZM=2.25;
  const bM=new THREE.BoxGeometry(1.1,.95,.72); glass('motor',gM,bM,[XM,.72,ZM]); edges(gM,bM,[XM,.72,ZM],null,.3);
  const cul=new THREE.BoxGeometry(1.06,.22,.62); add('motor',gM,cul,M(0xb8c0c4,.75,.35),[XM,1.29,ZM]);
  add('motor',gM,new THREE.BoxGeometry(.9,.08,.36),M(0x2b3238,.3,.6),[XM,1.44,ZM]);
  R.cig=pos(gM,[0,YC,ZM]); R.cigM=G.mat('motor',0x9aa4aa);
  add('motor',R.cig,cil(.04,1.18,12),R.cigM,[XM,0,0],AX);
  R.pist=[]; const fases=[0,Math.PI,Math.PI,0];
  [-.39,-.13,.13,.39].forEach((dx,j)=>{
    const p=pos(gM,[XM+dx,0,ZM]); add('motor',p,cil(.1,.14,20),M(0xd2d9dc,.85,.25),[0,0,0]);
    add('motor',p,cil(.02,.36,8),steel,[0,-.2,0]);
    R.pist.push({g:p,f:fases[j]});
    // muñequilla
    add('motor',R.cig,new THREE.BoxGeometry(.05,.18,.06),R.cigM,[XM+dx,Math.cos(fases[j])*.06,Math.sin(fases[j])*.06],[fases[j],0,0]);
  });
  R.polea=pos(gM,[XM-.62,YC,ZM]); add('motor',R.polea,cil(.14,.06,24),dark,[0,0,0],AX);
  add('motor',R.polea,new THREE.BoxGeometry(.065,.04,.2),steel,[0,.07,0]);
  add('motor',gM,new THREE.BoxGeometry(.14,.22,.18),rub,[XM-.6,.95,ZM-.1]);

  /* Embrague: volante motor, disco y maza entre el motor y la caja */
  const gE=piece('embrague',[.2,1.0,2.9]);
  const XE=.27;
  R.vol=pos(gE,[XE,YC,ZM]); R.volM=G.mat('embrague',0x8e989e);
  add('embrague',R.vol,ring(.06,.33,.07,40),R.volM,[0,0,0],AX);
  add('embrague',R.vol,ENG.gearGeo(60,.011,.04,.3),dark,[-.02,0,0],[0,Math.PI/2,0]);
  add('embrague',R.vol,new THREE.BoxGeometry(.075,.06,.16),steel,[0,.27,0]);
  R.disco=pos(gE,[XE+.07,YC,ZM]); R.discoM=G.mat('embrague',0xc9b27a,.3,.7);
  add('embrague',R.disco,ring(.07,.27,.03,36),R.discoM,[0,0,0],AX);
  add('embrague',R.disco,new THREE.BoxGeometry(.035,.05,.14),dark,[0,.2,0]);
  R.maza=pos(gE,[XE+.14,YC,ZM]);
  add('embrague',R.maza,ring(.12,.31,.07,36),M(0x6e787e,.75,.4),[0,0,0],AX);
  for(let k=0;k<6;k++){const t=k/6*Math.PI*2; add('embrague',R.maza,new THREE.BoxGeometry(.04,.12,.04),steel,[.05,Math.cos(t)*.17,Math.sin(t)*.17],[t,0,0]);}

  /* Caja de cambios con el diferencial dentro */
  const gK=piece('caja',[1.5,1.0,2.4]);
  const XK=.78;
  const bK=new THREE.BoxGeometry(.72,.98,.78); glass('caja',gK,bK,[XK,.32,2.22]); edges(gK,bK,[XK,.32,2.22]);
  R.prim=pos(gK,[0,YC,ZM]); R.primM=G.mat('caja',0x9aa4aa);
  add('caja',R.prim,cil(.03,.72,10),R.primM,[XK-.06,0,0],AX);
  [[.55,22],[.7,17],[.84,13]].forEach(([x,z])=>add('caja',R.prim,ENG.gearGeo(z,.018,.06,.02),R.primM,[x,0,0],[0,Math.PI/2,0]));
  // secundario con el piñón de ataque
  R.sec=pos(gK,[0,.2,2.42]); R.secM=G.mat('caja',0xb8c0c4);
  add('caja',R.sec,cil(.03,.6,10),R.secM,[XK,0,0],AX);
  add('caja',R.sec,ENG.gearGeo(12,.016,.07,.02),R.secM,[.5,0,0],[0,Math.PI/2,0]);
  // diferencial con corona
  const dP=pos(gK,[.62,0,ZF]);
  R.dif=TRN.diferencial(a,'caja',dP,.75);
  R.corM=G.mat('caja',0xb8c0c4);
  add('caja',R.dif.caja,ENG.gearGeo(36,.016,.06,.15),R.corM,[-.12,0,0],[0,Math.PI/2,0]);
  add('caja',gK,new THREE.BoxGeometry(.08,.3,.06),dark,[XK+.1,.95,2.0]);

  /* Palieres: del diferencial a cada mangueta, con sus juntas y fuelles */
  const gP=piece('palieres',[0,-.2,1.2]);
  R.palM={i:G.mat('palieres',0x9aa4aa),d:G.mat('palieres',0x9aa4aa)};
  [['i','fi',.78],['d','fd',.46]].forEach(([l,k,x0])=>{const s=L('palieres',gP,SG[l],.5), sg=SG[l];
    const sp=pos(s,[0,0,ZF]); R.spin[k].push(sp);
    const x1=sg*(XP-.18), len=Math.abs(x1-x0);
    add('palieres',sp,cil(.04,len,10),R.palM[l],[(x0+x1)/2,0,0],AX);
    add('palieres',sp,cil(.1,.14,18),dark,[x0+sg*.07,0,0],AX);
    TRN.fuelle(a,'palieres',sp,sg>0?x0+.14:x0-.32,.18,sg>0?.09:.04,sg>0?.04:.09,rub);
    TRN.fuelle(a,'palieres',sp,sg>0?x1-.2:x1+.02,.18,sg>0?.04:.1,sg>0?.1:.04,rub);
    if(l==='d') add('palieres',sp,ring(.05,.1,.07,20),steel,[-.1,0,0],AX);
    const pv=piv(s,l); R.spin[k].push(pos(pv,[0,0,0]));
    const b=new THREE.SphereGeometry(.11,16,12); add('palieres',R.spin[k][R.spin[k].length-1],b,dark,[sg*.02,0,0]);});

  /* Suspensión delantera McPherson */
  const gSD=piece('suspDel',[0,.6,0]);
  const amM=M(0x2f3a42,.5,.5), muM=M(0xff8a1f,.4,.45);
  ['i','d'].forEach(l=>{const sg=SG[l], s=L('suspDel',gSD,sg,.9), p=piv(s,l);
    add('suspDel',p,new THREE.BoxGeometry(.1,.42,.3),cM,[sg*.1,.02,0]);
    const e=barra('suspDel',p,[sg*.1,.2,-.02],[-sg*.12,1.25,-.12],.045,amM);
    add('suspDel',e.g,cil(.075,.5,16),amM,[.3,0,0],AX);
    const mu=new THREE.Group(); e.g.add(mu); mu.position.x=.55; mu.rotation.z=-Math.PI/2;
    muelle('suspDel',mu,[0,0,0],.42,.13,6,muM);
    add('suspDel',e.g,cil(.17,.05,24),dark,[.56,0,0],AX); add('suspDel',e.g,cil(.15,.06,24),rub,[1.03,0,0],AX);
    // trapecio (no gira con la dirección)
    const r0=[sg*(XP-.04),-.24,ZF];
    barra('suspDel',s,[sg*.86,-.2,ZF+.2],r0,.035,cM); barra('suspDel',s,[sg*.86,-.2,ZF-.25],r0,.035,cM);
    add('suspDel',s,new THREE.SphereGeometry(.05,10,8),steel,r0);});

  /* Dirección: cremallera, bieletas, columna y volante */
  const gD=piece('direccion',[0,1.2,-.9]);
  const ZK=ZF-.36, YK=-.04;
  add('direccion',gD,cil(.06,1.3,16),M(0x8e989e,.7,.38),[0,YK,ZK],AX);
  [-1,1].forEach(k=>TRN.fuelle(a,'direccion',pos(gD,[0,YK,ZK]),k>0?.65:-.83,.18,k>0?.06:.04,k>0?.04:.06,rub));
  R.crem=pos(gD,[0,YK,ZK]); add('direccion',R.crem,cil(.025,1.9,8),steel,[0,0,0],AX);
  R.bie={};
  ['i','d'].forEach(l=>{const b=new THREE.Group(); gD.add(b); const m=add('direccion',b,cil(.022,1,8),steel,[.5,0,0],AX);
    const ro=add('direccion',b,new THREE.SphereGeometry(.045,10,8),dark,[1,0,0]); R.bie[l]={b,m,ro};
    const p=piv(gD,l); add('direccion',p,new THREE.BoxGeometry(.06,.06,.34),cM,[-SG[l]*.02,YK,-.19]);});
  const piCol=[.62,YK+.05,ZK], vCen=[.7,1.28,.7];
  barra('direccion',gD,piCol,[.66,.6,1.2],.03,steel);
  const col=barra('direccion',gD,[.66,.6,1.2],vCen,.035,steel);
  add('direccion',gD,new THREE.SphereGeometry(.05,10,8),dark,[.66,.6,1.2]);
  R.volante=new THREE.Group(); col.g.add(R.volante); R.volante.position.x=col.len;
  const vm=M(0x22282c,.2,.7);
  const tor=new THREE.TorusGeometry(.3,.035,10,40); tor.rotateY(Math.PI/2); add('direccion',R.volante,tor,vm);
  add('direccion',R.volante,cil(.08,.06,16),vm,[0,0,0],AX);
  [0,2.1,-2.1].forEach(t=>add('direccion',R.volante,new THREE.BoxGeometry(.03,.3,.05),vm,[0,Math.cos(t)*.15,Math.sin(t)*.15],[t,0,0]));
  add('direccion',R.volante,new THREE.BoxGeometry(.04,.06,.06),M(0xff8a1f,.3,.5),[0,.3,0]);
  R.brazo={i:null,d:null};

  /* Frenos delanteros: disco y pinza en cada mangueta */
  const gFD=piece('frenosDel',[0,.3,0]);
  R.discM=M(0x8e989e,.8,.35); R.temp=0;
  ['i','d'].forEach(l=>{const sg=SG[l], s=L('frenosDel',gFD,sg,1.1), p=piv(s,l), k=l==='i'?'fi':'fd';
    const sp=pos(p,[0,0,0]); R.spin[k].push(sp);
    add('frenosDel',sp,ring(.09,.29,.06,40),R.discM,[sg*.22,0,0],AX);
    for(let j=0;j<5;j++){const t=j/5*Math.PI*2; add('frenosDel',sp,new THREE.BoxGeometry(.015,.03,.03),dark,[sg*.255,Math.cos(t)*.2,Math.sin(t)*.2]);}
    const pz=pos(p,[sg*.22,0,0]); pz.rotation.x=-1.0;
    add('frenosDel',pz,new THREE.BoxGeometry(.2,.13,.22),M(0xd23a2a,.5,.45),[0,.27,0]);});

  /* Eje trasero torsional con muelles y amortiguadores */
  const gT=piece('suspTras',[0,-.1,-2.6]);
  add('suspTras',gT,new THREE.BoxGeometry(2.2,.14,.12),cM,[0,-.02,ZR+.35]);
  ['i','d'].forEach(l=>{const sg=SG[l], s=L('suspTras',gT,sg,.8);
    barra('suspTras',s,[sg*1.05,.05,ZR+1.05],[sg*1.2,0,ZR],.06,cM);
    add('suspTras',s,new THREE.BoxGeometry(.16,.16,.16),rub,[sg*1.05,.05,ZR+1.05]);
    add('suspTras',s,cil(.04,.3,10),steel,[sg*1.32,0,ZR],AX);
    muelle('suspTras',s,[sg*.85,.05,ZR+.35],.5,.12,5,muM);
    const e=barra('suspTras',s,[sg*1.1,0,ZR-.22],[sg*1.02,.95,ZR-.35],.04,amM); add('suspTras',e.g,cil(.07,.45,14),amM,[.3,0,0],AX);});

  /* Frenos traseros de tambor */
  const gFT=piece('frenosTras',[0,.2,-2.6]);
  R.tamM=M(0x7c868c,.7,.45);
  ['i','d'].forEach(l=>{const sg=SG[l], s=L('frenosTras',gFT,sg,1.0), k=l==='i'?'ti':'td';
    const sp=pos(s,[sg*XP,0,ZR]); R.spin[k].push(sp);
    add('frenosTras',sp,cil(.27,.16,28),R.tamM,[sg*.2,0,0],AX);
    add('frenosTras',sp,cil(.1,.18,16),dark,[sg*.24,0,0],AX);
    for(let j=0;j<6;j++){const t=j/6*Math.PI*2; add('frenosTras',sp,new THREE.BoxGeometry(.13,.03,.03),dark,[sg*.2,Math.cos(t)*.27,Math.sin(t)*.27],[t,0,0]);}
    add('frenosTras',s,cil(.28,.03,28),cM,[sg*(XP+.1),0,ZR],AX);});

  /* Circuito de frenos: pedal, servofreno, bomba, ABS y tuberías */
  const gCF=piece('circuitoFreno',[0,1.9,-.6]);
  add('circuitoFreno',gCF,cil(.26,.24,28),M(0x2b3238,.5,.45),[.7,.78,1.18],[Math.PI/2,0,0]);
  add('circuitoFreno',gCF,cil(.07,.36,14),steel,[.7,.78,1.48],[Math.PI/2,0,0]);
  add('circuitoFreno',gCF,new THREE.BoxGeometry(.2,.16,.16),M(0xe8e0c8,.1,.6,{transparent:true,opacity:.85}),[.7,.95,1.5]);
  R.pedal=pos(gCF,[.62,.75,.95]); add('circuitoFreno',R.pedal,new THREE.BoxGeometry(.04,.55,.04),steel,[0,-.27,0]);
  add('circuitoFreno',R.pedal,new THREE.BoxGeometry(.14,.04,.1),rub,[0,-.55,.02]);
  add('circuitoFreno',gCF,new THREE.BoxGeometry(.3,.22,.22),M(0x9aa4aa,.8,.3),[1.0,.55,1.55]);
  add('circuitoFreno',gCF,new THREE.BoxGeometry(.12,.08,.1),M(0x202428,.2,.6),[1.0,.69,1.55]);
  R.lineM=M(0xc9b27a,.7,.3); R.lineM.emissive=new THREE.Color(0xff3a08);
  const A=[1.0,.5,1.55];
  tubo('circuitoFreno',gCF,[[.7,.78,1.62],[.85,.7,1.66],A],.016,R.lineM,12);
  tubo('circuitoFreno',gCF,[A,[1.1,.25,1.9],[1.25,.12,ZF-.12],[1.42,.1,ZF-.1]],.016,R.lineM,20);
  tubo('circuitoFreno',gCF,[A,[.6,.4,1.8],[-.6,.25,1.85],[-1.25,.12,ZF-.12],[-1.42,.1,ZF-.1]],.016,R.lineM,30);
  [[.3,1],[.4,-1]].forEach(([x,k])=>tubo('circuitoFreno',gCF,[A,[x,-.08,1.2],[x,-.1,-.5],[x,-.1,ZR+.9],[k*1.0,.05,ZR+.2],[k*1.35,.05,ZR]],.014,R.lineM,50));

  /* Escape */
  const gX=piece('escape',[-2.1,-.1,-.9]);
  const exM=M(0x8a7f72,.6,.5);
  tubo('escape',gX,[[-.38,.85,ZM+.38],[-.38,.35,ZM+.55],[-.32,-.22,ZM+.45],[-.25,-.3,1.5],[-.45,-.32,.4],[-.62,-.3,-.6],[-.62,-.3,-2.2],[-.62,-.28,-3.55]],.045,exM,80);
  add('escape',gX,cil(.13,.5,20),exM,[-.27,-.3,1.25],[Math.PI/2,0,0]);
  add('escape',gX,new THREE.BoxGeometry(.32,.18,.5),exM,[-.55,-.3,-.2]);
  const sil=new THREE.CylinderGeometry(.22,.22,.75,24); sil.scale(1.4,1,.65); sil.rotateX(Math.PI/2);
  add('escape',gX,sil,exM,[-.62,-.26,-2.85]);

  /* Depósito de combustible */
  const gDp=piece('deposito',[2.0,-.1,-.9]);
  const dg=new THREE.BoxGeometry(1.3,.34,.7); add('deposito',gDp,dg,M(0x2b3238,.1,.7),[.32,.02,-1.15]);
  add('deposito',gDp,cil(.06,.22,12),M(0x2b3238,.1,.7),[.95,.25,-1.35]);
  tubo('deposito',gDp,[[.95,.3,-1.35],[1.3,.55,-1.7],[1.62,.8,-1.75]],.035,rub,16);
  add('deposito',gDp,cil(.09,.06,16),M(0x9ad06a,.3,.5),[.2,.22,-1.15]);

  /* Batería */
  const gB=piece('bateria',[2.3,1.7,1.4]);
  add('bateria',gB,new THREE.BoxGeometry(.42,.36,.32),M(0x1f2529,.2,.6),[1.12,.75,2.75]);
  add('bateria',gB,cil(.035,.06,10),M(0xd23a2a,.4,.5),[1.24,.96,2.75]);
  add('bateria',gB,cil(.035,.06,10),M(0x222222,.4,.5),[1.0,.96,2.75]);

  /* Ruedas */
  const gW=piece('ruedas',[0,0,0]);
  ['i','d'].forEach(l=>{const sg=SG[l];
    const s=L('ruedas',gW,sg,1.4), p=piv(s,l), sp=pos(p,[0,0,0]); R.spin[l==='i'?'fi':'fd'].push(sp);
    TRN.rueda(a,'ruedas',pos(sp,[sg*.34,0,0]),.5,.36,sg);
    const r2=pos(s,[sg*XP,0,ZR]); R.spin[l==='i'?'ti':'td'].push(r2);
    TRN.rueda(a,'ruedas',pos(r2,[sg*.34,0,0]),.5,.36,sg);});

  a.tr={thr:.3,steer:0,s:0,v:0,rpm:800,on:true,marcha:'N',emb:false,freno:false,patina:false,acc:0,rp:0,
        th:{fi:0,fd:0,ti:0,td:0,c:0,m:0,p:0,cz:0}};
},

mandos(a,dock){
  const t=a.tr, REL=TALLER_REL;
  const gear=id=>({id,label:id==='N'?'N':id+'ª',grupo:'marcha',
    antes:()=>{ if(!t.emb){ a.toast('Pisa el embrague para cambiar de marcha.',true); return false; } },
    toast:()=>id==='N'?'Punto muerto':'Metida la '+id+'ª: suelta el embrague poco a poco'});
  TRN.mandos(a,dock,[
    {id:'emb',label:'Embrague pisado',antes:v=>{
      if(v){ if(!t.on){ t.on=true; t.rpm=800; t.arr=true; } return; }
      const r=REL[t.marcha]||0, rr=TRN.rpmDe(t.v)*r;
      if(r && rr>6500){ a.toast('En '+t.marcha+'ª a '+Math.round(t.v)+' km/h el motor pasaría de 6500 rpm: mete una marcha más larga.',true); return false; }
    },toast:v=>{ if(v && t.arr){ t.arr=false; return 'Embrague pisado: el motor arranca de nuevo'; } return v?'Embrague pisado: el motor queda separado de la caja':'Embrague suelto'; }},
    gear('N'),gear('1'),gear('2'),gear('3'),gear('4'),gear('5'),
    {id:'freno',label:'Freno pisado',toast:v=>v?'Frenando':'Freno suelto'}
  ]);
},

animar(a,dt,now){
  const R=a.R, t=a.tr, est=a.estado, th=t.th, REL=TALLER_REL;
  const d=dt*est.omega;
  const r=REL[t.marcha]||0, wr=TRN.rpmDe(t.v);
  const unido=r>0 && !t.emb && t.on;
  let acc=0; t.patina=false;
  if(unido){
    const rw=wr*r;
    if(rw<850){
      if(t.marcha==='1' && t.thr>=.12){ t.patina=true; t.rpm+=(1000+t.thr*1800-t.rpm)*Math.min(1,dt*4); acc=t.thr*r*1.3; }
      else if(est.omega>.5){ t.on=false; a.toast(t.freno?'Motor calado: al frenar hasta parar hay que pisar el embrague.':t.marcha==='1'?'Motor calado: en primera hay que acelerar un poco al soltar el embrague.':'Motor calado: a esta velocidad la '+t.marcha+'ª es demasiado larga y el motor baja de 850 rpm. Pisa el embrague para arrancar y mete una marcha más corta.',true); }
    } else {
      t.rpm=rw;
      const par=rw>6200?0:(rw<1500?.75:1);
      acc=t.thr*r*1.3*par - (t.thr<.05?r*.035*rw/1000:0);
    }
  } else t.rpm+=((t.on?800+t.thr*5400:0)-t.rpm)*Math.min(1,dt*(t.on?4:2));
  const roz=t.v>0?.25+.00045*t.v*t.v:0, fr=t.freno?30:0;
  t.acc=acc-roz-(t.v>0?fr:0);
  t.v=Math.max(0,t.v+t.acc*d);
  t.s+=(t.steer-t.s)*Math.min(1,dt*4);
  const w=TRN.cinem(t.v,t.s);
  ['fi','fd','ti','td'].forEach(k=>{th[k]+=TRN.rad(w[k])*d; R.spin[k].forEach(g=>g.rotation.x=th[k]);});
  R.piv.i.forEach(g=>g.rotation.y=w.ai); R.piv.d.forEach(g=>g.rotation.y=w.ad);
  // el suelo pasa por debajo: el coche rueda (1 unidad del dibujo = 0,62 m)
  const ds=TRN.rad((w.ti+w.td)/2)*d*.5;
  if(ds>0){ R.yaw=(R.yaw||0)+(isFinite(w.Rc)?ds/(w.Rc/.62)*Math.sign(t.s):0);
    const g=a.grid, cy=Math.cos(R.yaw), sy=Math.sin(R.yaw);
    // avance del suelo en sus propios ejes, recortado a una cuadrícula para que no se acabe nunca
    R.lx=(R.lx||0)+ds*sy; R.lz=(R.lz||0)-ds*cy;
    R.lx=((R.lx%1)+1)%1; R.lz=((R.lz%1)+1)%1;
    g.rotation.y=R.yaw; g.position.x=R.lx*cy+R.lz*sy; g.position.z=-R.lx*sy+R.lz*cy; }
  // diferencial y caja
  const c=(w.fi+w.fd)/2; th.c+=TRN.rad(c)*d;
  R.dif.caja.rotation.x=th.c; R.dif.pl.i.rotation.x=th.fi; R.dif.pl.d.rotation.x=th.fd;
  const sat=(th.fi-th.fd)/2*1.6; R.dif.sats.forEach((g,j)=>g.rotation.y=j?sat:-sat);
  R.sec.rotation.x=-th.c*3;
  t.rp=r>0?c*r:(t.emb||!t.on?t.rp*Math.max(0,1-dt*1.4):t.rpm);
  th.p+=TRN.rad(t.rp)*d*.5; R.prim.rotation.x=th.p;
  // motor y embrague
  th.m+=TRN.rad(t.rpm)*d*.5;
  R.cig.rotation.x=th.m; R.polea.rotation.x=th.m; R.vol.rotation.x=th.m; R.maza.rotation.x=th.m;
  R.disco.rotation.x=th.p;
  R.pist.forEach(p=>p.g.position.y=.82+Math.cos(th.m+p.f)*.06);
  // dirección
  const sh=t.s*.17; R.crem.position.x=sh;
  R.volante.rotation.x=-t.s*6;
  ['i','d'].forEach(l=>{const sg=l==='i'?1:-1, ang=l==='i'?w.ai:w.ad;
    const p0=new THREE.Vector3(sg*.68+sh,-.04,2.1-.36);
    const ax=-sg*.02, az=-.36, ca=Math.cos(ang), sa=Math.sin(ang);
    const p1=new THREE.Vector3(sg*1.3+ax*ca+az*sa,-.04,2.1-ax*sa+az*ca);
    const dv=p1.clone().sub(p0), len=dv.length(), b=R.bie[l];
    b.b.position.copy(p0); b.b.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),dv.normalize());
    b.m.scale.y=len; b.m.position.x=len/2; b.ro.position.x=len;});
  // frenos
  R.temp+=((t.freno&&t.v>1?Math.min(1,t.v/80):0)*.5*d) - R.temp*.12*d; R.temp=Math.max(0,Math.min(1,R.temp));
  R.discM.emissive.setHex(est.selected==='frenosDel'?0xff7a10:0xff3a08); R.discM.emissiveIntensity=est.selected==='frenosDel'?.4:R.temp*1.2;
  R.lineM.emissiveIntensity=t.freno?.45+.15*Math.sin(now*8):0;
  if(est.selected==='circuitoFreno') R.lineM.emissiveIntensity=.4;
  R.pedal.rotation.x+=((t.freno?.35:0)-R.pedal.rotation.x)*Math.min(1,dt*8);
  // la carrocería se hunde al frenar y se inclina en las curvas
  const cab=Math.max(-.035,Math.min(.035,-t.acc*.0012)), bal=Math.max(-.035,Math.min(.035,t.s*t.v*t.v*.000004));
  R.gC.rotation.x+=(cab-R.gC.rotation.x)*Math.min(1,dt*3); R.gC.rotation.z+=(bal-R.gC.rotation.z)*Math.min(1,dt*3);
  SND.motor(t.rpm,t.thr,t.on&&est.omega>.3);
  SND.tono('dif',c/60*36,Math.min(.025,t.v/100*.02)*est.omega,'triangle');
  SND.ruido('freno',2600,t.freno&&t.v>1?Math.min(.06,t.v/60*.05):0,6);
  // flujo del par
  const f=new Set();
  if(t.on) f.add(R.cigM), f.add(R.volM);
  if(unido && t.thr>.04){ f.add(R.discoM); f.add(R.primM); f.add(R.secM); f.add(R.corM); f.add(R.palM.i); f.add(R.palM.d); }
  R.G.update(f,now);
  const rows=[['Velocidad',TRN.kmh(t.v),''],
    ['Motor',t.on?TRN.fmtRpm(t.rpm):'Calado',!t.on?'bad':t.rpm>6000?'bad':t.rpm>5000?'warn':''],
    ['Marcha',t.marcha==='N'?'Punto muerto':t.marcha+'ª',''],
    ['Embrague',t.emb?'Pisado':t.patina?'Patinando':'Suelto',t.patina?'warn':t.emb?'cool':''],
    ['Frenos',t.freno?'Frenando':'Sueltos',t.freno?'warn':'']];
  if(R.temp>.55) rows.push(['Discos','Muy calientes','bad']);
  return rows;
}
};
/* Relación total de cada marcha (caja × grupo final) */
window.TALLER_REL={N:0,'1':3.6*4.1,'2':2.1*4.1,'3':1.4*4.1,'4':1.05*4.1,'5':.85*4.1};
