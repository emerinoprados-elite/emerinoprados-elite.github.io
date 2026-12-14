/* Taller 3D del vehículo completo: un turismo de tracción delantera con motor transversal, embrague, caja con
   diferencial, palieres, suspensión McPherson delante y eje torsional detrás, dirección de cremallera, frenos de
   disco delante y de tambor detrás con su circuito, escape, depósito, batería y ruedas, todo dentro de la carrocería.
   X transversal (+X izquierda, lado del conductor), Y arriba, Z hacia delante. */
/* Configuración elegida en el configurador (se guarda en este navegador) */
window.COCHE_CFG=(function(){
  const def={emb:'mono',caja:'manual',trac:'del',dir:'elec',fren:'tambor'};
  let c={}; try{c=JSON.parse(localStorage.getItem('taller3d-vehiculo-config')||'{}')||{};}catch(e){}
  return Object.assign({},def,c);
})();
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

  /* Motor: transversal (tracción delantera) o longitudinal (trasera y 4x4), con pistones y cigüeñal visibles con Rayos X */
  const CFG=window.COCHE_CFG, LONG=CFG.trac!=='del'; R.cfg=CFG; R.LONG=LONG;
  const XM=-.38, YC=.32, ZM=2.25, ZL=1.92;
  // Todo el grupo motopropulsor se dibuja en transversal; en longitudinal se gira 90° alrededor de Y
  const PT={}, aT=p=>LONG?[p[2]-ZM,p[1],ZL-p[0]]:p;  R.aT=aT;
  const pt=(id,ex)=>{const g=piece(id,ex), t=new THREE.Group(); g.add(t); if(LONG){ t.rotation.y=Math.PI/2; t.position.set(-ZM,0,ZL);} PT[id]=t; return t;};
  const gM=pt('motor',LONG?[0,1.8,1.5]:[-1.5,1.5,1.3]);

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

  /* Embrague y caja: los mismos modelos de sus talleres, a escala y en línea con el cigüeñal */
  const gE=pt('embrague',LONG?[1.8,1.2,.5]:[.2,1.0,2.9]);
  const gK=pt('caja',LONG?[-1.9,1.1,-.6]:[1.5,1.0,2.4]);
  const padre=d=>PT[d];
  let incE, incK;
  if(CFG.caja==='auto'){
    incE=incK=INC.crear(a,'caja_auto',{impulsor:'embrague',turbina:'embrague',estator:'embrague',anulacion:'embrague','*':'caja'},padre);
    incK.sub.estado=a.estado;
  } else {
    incE=CFG.caja==='dct'?INC.crear(a,'doble_embrague',{volanteBimasa:'embrague',arrastre:'embrague',k1:'embrague',k2:'embrague',pistones:'embrague'},padre)
                         :INC.crear(a,'embrague',{volante:'embrague',disco:'embrague',maza:'embrague',diafragma:'embrague',cojinete:'embrague',horquilla:'embrague'},padre);
    incK=CFG.caja==='dct'?INC.crear(a,'caja_dct',{dobleEmbrague:null,diferencial:LONG?null:'caja','*':'caja'},padre)
                         :INC.crear(a,LONG?'caja_tres_ejes':'caja_dos_ejes',{palanca:null,'*':'caja'},padre);
    if(CFG.caja==='dct'){ incE.sub.estado=a.estado; incK.sub.estado=a.estado; incE.sub.dc=incK.sub.dc; }
  }
  R.incE=incE; R.incK=incK;
  const mover=(inc,dx)=>inc.conts.forEach(c=>c.position.x+=dx);
  const eR=incE.sub.R;
  const aE=INC.punto(incE, CFG.caja==='auto'?eR.imp:CFG.caja==='dct'?eR.vol:eR.fly);
  const bE=INC.caja(incE,['embrague']), bT=INC.caja(incE);
  const sE=CFG.caja==='auto'?Math.min(.62/(bE.max.y-bE.min.y),(LONG?1.6:1.0)/(bT.max.x-bT.min.x)):(CFG.caja==='dct'?.5:.62)/(bE.max.y-bE.min.y);
  INC.colocar(incE,sE,0,0,aE,[0,YC,ZM]);
  let bc=INC.cajaCoche(incE,['embrague']); mover(incE,.2-bc.min.x); bc=INC.cajaCoche(incE,['embrague']);
  R.xE=bc.max.x;
  const kR=incK.sub.R;
  if(incK!==incE){
    const aK=INC.punto(incK, CFG.caja==='dct'?kR.pm:kR.prim);
    let sK, rx=0; const b=INC.caja(incK), largo=b.max.x-b.min.x;
    if(!LONG){ const bK=INC.punto(incK, CFG.caja==='dct'?kR.dif.caja:kR.cor), my=bK.y-aK.y, mz=bK.z-aK.z, ty=-YC, tz=ZF-ZM;
      sK=Math.min(Math.hypot(ty,tz)/Math.hypot(my,mz),(1.1-R.xE)/largo); rx=Math.atan2(tz,ty)-Math.atan2(mz,my); }
    else sK=Math.min(.9/(b.max.y-b.min.y),1.2/largo);
    INC.colocar(incK,sK,rx,0,aK,[0,YC,ZM]);
    const bk=INC.cajaCoche(incK); mover(incK,R.xE-.04-bk.min.x);
    if(!LONG){ const pd=INC.aCoche(incK,INC.punto(incK,CFG.caja==='dct'?kR.dif.caja:kR.cor)); R.xDif=pd.x; R.yDif=pd.y; R.zDif=pd.z; }
  }
  const bK=INC.cajaCoche(incK); R.xFin=bK.max.x;
  if(window.DEPURAR) console.log('CAJA', JSON.stringify({sE, xE:R.xE, bK:[bK.min,bK.max], xDif:R.xDif}));
  // Salida de la caja: árbol de transmisión (longitudinal) o diferencial delantero propio (automática transversal)
  const salida=CFG.caja==='dct'?kR.sec:CFG.caja==='auto'?kR.sal:kR.sec;
  R.salidaP=INC.aCoche(incK,INC.punto(incK,salida));
  if(!LONG && CFG.caja==='auto'){
    const xG=Math.min(R.xFin-.06,.78); R.xDif=xG; R.yDif=0; R.zDif=ZF;
    R.salG=pos(gK,[xG,YC,ZM]); R.salGM=G.mat('caja',0xb8c0c4);
    add('caja',R.salG,ENG.gearGeo(12,.0167,.06,.02),R.salGM,[0,0,0],[0,Math.PI/2,0]);
    const dP=pos(gK,[xG,0,ZF]); R.dif=TRN.diferencial(a,'caja',dP,.7); R.corM=G.mat('caja',0xb8c0c4);
    add('caja',R.dif.caja,ENG.gearGeo(30,.0167,.06,.15),R.corM,[0,0,0],[0,Math.PI/2,0]);
  }

  /* Grupo (diferencial con corona y piñón de ataque), como en el taller de la transmisión 4x4 */
  R.GR=3.9;
  const grupo=(id,g,x,z,dir,carcasa)=>{
    const o={};
    if(carcasa){const sg=new THREE.SphereGeometry(.36,22,14); sg.scale(1,.95,.85); glass(id,g,sg,[x,0,z]); edges(g,sg,[x,0,z],null,.25);
      glass(id,g,cil(.11,.28,18),[x,0,z+dir*.48],[Math.PI/2,0,0]);}
    const tp=TRN.entre(g,[x,0,z+dir*.2],[x,0,z+dir*.62]); o.pin=tp.spin; o.pinM=G.mat(id,0xb8c0c4);
    TRN.pinon(a,id,tp.spin,.06,.09,.11,10,o.pinM);
    add(id,tp.spin,cil(.12,.04,24),dark,[.42,0,0],AX);
    const dP=pos(g,[x,0,z]); o.dif=TRN.diferencial(a,id,dP,.9); o.corM=G.mat(id,0xb8c0c4);
    TRN.corona(a,id,pos(o.dif.caja,[.13,0,0]),.2,.31,39,o.corM,1);
    return o;
  };
  const arbol=(id,g,p1,p2,lista,mat)=>{const e=TRN.entre(g,p1,p2); lista.push(e.spin);
    add(id,e.spin,cil(.045,e.len-.3,14),mat,[e.len/2,0,0],AX);
    TRN.cruceta(a,id,pos(e.spin,[.08,0,0]),steel,dark); TRN.cruceta(a,id,pos(e.spin,[e.len-.08,0,0]),steel,dark); return e;};

  /* Palieres delanteros (tracción delantera y 4x4), con el grupo delantero propio en el 4x4 */
  R.pal={i:[],d:[]};
  if(CFG.trac==='4x4'){ R.xDif=.34; R.yDif=0; R.zDif=ZF; }
  if(CFG.trac!=='tras'){
    const gP=piece('palieres',LONG?[0,-.1,1.6]:[0,-.2,1.2]);
    R.palM={i:G.mat('palieres',0x9aa4aa),d:G.mat('palieres',0x9aa4aa)};
    [['i',R.xDif+.16],['d',R.xDif-.16]].forEach(([l,x0])=>{const s=L('palieres',gP,SG[l],.5), sg=SG[l];
      // del planetario (donde quede el diferencial) a la rueda, con su ángulo
      const x1=sg*(XP-.18), e=TRN.entre(s,[x0,R.yDif,R.zDif],[x1,0,ZF]), sp=e.spin, len=e.len; R.pal[l].push(sp);
      add('palieres',sp,cil(.04,len,10),R.palM[l],[len/2,0,0],AX);
      add('palieres',sp,cil(.1,.14,18),dark,[.07,0,0],AX);
      TRN.fuelle(a,'palieres',sp,.14,.18,.09,.04,rub);
      TRN.fuelle(a,'palieres',sp,len-.2,.18,.04,.1,rub);
      const pv=piv(s,l), ext=pos(pv,[0,0,0]); R.pal[l].push(ext);
      add('palieres',ext,new THREE.SphereGeometry(.11,16,12),dark,[sg*.02,0,0]);});
    if(CFG.trac==='4x4') R.difD=grupo('palieres',gP,R.xDif,ZF,-1,true);
  }

  /* Árbol de transmisión, transferencia y puente trasero (propulsión trasera y 4x4) */
  if(LONG){
    const sp=R.salidaP, x0=sp.z-ZM, y0=sp.y, z0=ZL-R.xFin-.02;
    let zA=z0;
    if(CFG.trac==='4x4'){
      const gTf=piece('transfer',[-2.2,.9,-.6]);
      const bx=new THREE.BoxGeometry(.5,.62,.5); glass('transfer',gTf,bx,[x0+.1,y0-.18,z0-.25]); edges(gTf,bx,[x0+.1,y0-.18,z0-.25],null,.4);
      R.tfM=G.mat('transfer',0xb8c0c4);
      R.tf1=pos(gTf,[x0,y0,z0-.25]); add('transfer',R.tf1,ENG.gearGeo(20,.012,.07,.03),R.tfM,[0,0,0],[0,Math.PI/2,Math.PI/2]);
      R.tf2=pos(gTf,[R.xDif,y0-.42,z0-.25]); add('transfer',R.tf2,ENG.gearGeo(20,.012,.07,.03),R.tfM,[0,0,0],[0,Math.PI/2,Math.PI/2]);
      add('transfer',gTf,new THREE.BoxGeometry(.03,.5,.13),M(0x6e787e,.7,.4),[(x0+R.xDif)/2,y0-.21,z0-.25],[0,0,Math.atan2(R.xDif-x0,.42)]);
      R.mangT=pos(gTf,[x0,y0,z0-.1]); add('transfer',R.mangT,cil(.07,.08,16),M(0xd9a441,.6,.35),[0,0,0],[Math.PI/2,0,0]);
      zA=z0-.5;
      const gAD=piece('cardanDel',[1.6,.2,1.0]); R.arbD=[]; R.arbDM=G.mat('cardanDel',0x9aa4aa);
      arbol('cardanDel',gAD,[R.xDif,y0-.42,z0-.22],[R.xDif,0,ZF-.64],R.arbD,R.arbDM);
    }
    const gA=piece('cardan',[2.4,.4,-.8]); R.arbT=[]; R.arbM=G.mat('cardan',0x9aa4aa);
    arbol('cardan',gA,[x0,y0,zA],[0,0,ZR+.64],R.arbT,R.arbM);
    const gPT=piece('puente',[0,1.0,-3.0]);
    R.difT=grupo('puente',gPT,0,ZR,1,true);
    R.semi={i:[],d:[]};
    [['i',1],['d',-1]].forEach(([l,k])=>{glass('puente',gPT,cil(.09,1.0,18),[k*.75,0,ZR],AX);
      const g=pos(gPT,[0,0,ZR]); R.semi[l].push(g); add('puente',g,cil(.035,1.1,10),steel,[k*.68,0,0],AX);
      add('puente',g,cil(.13,.05,22),dark,[k*1.22,0,0],AX);});
  }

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
  // Asistencia: motor eléctrico en la columna, o bomba hidráulica movida por el motor con su depósito
  R.asisM=M(0x5fd3e6,.5,.4); a.pieces.direccion.mats.add(R.asisM);
  if(CFG.dir==='hidr'){
    const pB=aT([XM-.55,.55,ZM+.42]), pD=aT([XM-.75,1.15,ZM+.3]);
    add('direccion',gD,cil(.1,.16,18),R.asisM,pB,LONG?[0,0,0]:AX);
    add('direccion',gD,cil(.09,.2,16),M(0xe8e0c8,.1,.6,{transparent:true,opacity:.8}),pD);
    tubo('direccion',gD,[pD,[pD[0]*.6+pB[0]*.4,(pD[1]+pB[1])/2,pD[2]],pB],.022,rub,12);
    tubo('direccion',gD,[pB,[pB[0]*.5+.3,.1,(pB[2]+ZK)/2],[.45,YK+.08,ZK]],.022,rub,24);
    tubo('direccion',gD,[[.35,YK+.08,ZK],[.1,.25,(pD[2]+ZK)/2],pD],.02,rub,24);
    add('direccion',gD,new THREE.BoxGeometry(.16,.14,.14),R.asisM,[.5,YK,ZK]);
  } else {
    add('direccion',gD,cil(.075,.2,16),R.asisM,[.8,.92,.95],AX);
    add('direccion',gD,new THREE.BoxGeometry(.12,.14,.16),M(0x2b3238,.3,.6),[.68,.94,.95]);
  }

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
  if(!LONG) add('suspTras',gT,new THREE.BoxGeometry(2.2,.14,.12),cM,[0,-.02,ZR+.35]);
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
    if(CFG.fren==='disco'){
      add('frenosTras',sp,ring(.08,.26,.03,40),R.discM,[sg*.22,0,0],AX);
      const pz=pos(s,[sg*(XP+.22),0,ZR]); pz.rotation.x=1.0;
      add('frenosTras',pz,new THREE.BoxGeometry(.16,.11,.18),M(0xd23a2a,.5,.45),[0,.24,0]);
    } else {
      add('frenosTras',sp,cil(.27,.16,28),R.tamM,[sg*.2,0,0],AX);
      add('frenosTras',sp,cil(.1,.18,16),dark,[sg*.24,0,0],AX);
      for(let j=0;j<6;j++){const t=j/6*Math.PI*2; add('frenosTras',sp,new THREE.BoxGeometry(.13,.03,.03),dark,[sg*.2,Math.cos(t)*.27,Math.sin(t)*.27],[t,0,0]);}
      add('frenosTras',s,cil(.28,.03,28),cM,[sg*(XP+.1),0,ZR],AX);
    }});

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
  if(LONG) tubo('escape',gX,[[-.38,.85,2.3],[-.5,.4,2.2],[-.55,-.2,1.9],[-.55,-.3,1.2],[-.6,-.3,.4],[-.62,-.3,-.6],[-.62,-.3,-2.2],[-.62,-.28,-3.55]],.045,exM,80);
  else tubo('escape',gX,[[-.38,.85,ZM+.38],[-.38,.35,ZM+.55],[-.32,-.22,ZM+.45],[-.25,-.3,1.5],[-.45,-.32,.4],[-.62,-.3,-.6],[-.62,-.3,-2.2],[-.62,-.28,-3.55]],.045,exM,80);
  add('escape',gX,cil(.13,.5,20),exM,LONG?[-.56,-.3,1.0]:[-.27,-.3,1.25],[Math.PI/2,0,0]);
  add('escape',gX,new THREE.BoxGeometry(.32,.18,.5),exM,[-.55,-.3,-.2]);
  const sil=new THREE.CylinderGeometry(.22,.22,.75,24); sil.scale(1.4,1,.65); sil.rotateX(Math.PI/2);
  add('escape',gX,sil,exM,[-.62,-.26,-2.85]);

  /* Depósito de combustible */
  const gDp=piece('deposito',[2.0,-.1,-.9]);
  const dg=new THREE.BoxGeometry(LONG?.78:1.3,.34,.7); add('deposito',gDp,dg,M(0x2b3238,.1,.7),[LONG?.56:.32,.02,-1.15]);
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

  // Estado de la conducción: el de la caja elegida (la pilotada y la automática traen su propia simulación)
  const base={thr:.3,steer:0,s:0,v:0,rpm:800,on:true,freno:false,acc:0,rp:0,modo4:'2H'};
  if(CFG.caja==='dct'){ a.tr=Object.assign(incK.sub.dc,base); }
  else if(CFG.caja==='auto'){ a.tr=Object.assign(incK.sub.at,base); }
  else a.tr=Object.assign(base,{marcha:'N',emb:false,patina:false});
  R.th={fi:0,fd:0,ti:0,td:0,c:0,m:0,cd:0,cf:0}; R.suelo={};
  R.k4=()=>CFG.trac==='4x4'&&a.tr.modo4==='4L'?2.6:1;
},

mandos(a,dock){
  const t=a.tr, R=a.R, CFG=R.cfg, REL=TALLER_REL;
  let bot=[];
  if(CFG.caja==='manual'){
    const gear=id=>({id,label:id==='N'?'N':id+'ª',grupo:'marcha',
      antes:()=>{ if(!t.emb){ a.toast('Pisa el embrague para cambiar de marcha.',true); return false; } },
      toast:()=>id==='N'?'Punto muerto':'Metida la '+id+'ª: suelta el embrague poco a poco'});
    bot=[{id:'emb',label:'Embrague pisado',antes:v=>{
        if(v){ if(!t.on){ t.on=true; t.rpm=800; t.arr=true; } return; }
        const r=(REL[t.marcha]||0)*R.k4(), rr=TRN.rpmDe(t.v)*r;
        if(r && rr>6500){ a.toast('En '+t.marcha+'ª a '+Math.round(t.v)+' km/h el motor pasaría de 6500 rpm: mete una marcha más larga.',true); return false; }
      },toast:v=>{ if(v && t.arr){ t.arr=false; return 'Embrague pisado: el motor arranca de nuevo'; } return v?'Embrague pisado: el motor queda separado de la caja':'Embrague suelto'; }},
      gear('N'),gear('1'),gear('2'),gear('3'),gear('4'),gear('5')];
  } else if(CFG.caja==='dct'){
    const pedir=d=>{ if(t.sel!=='D'){ a.toast('Pon primero la D.',true); return false; } if(t.sh) return false;
      const n=t.g+d; if(n<1||n>8) return false;
      if(d<0 && DCT.rpmEje(t.v*R.k4(),n)>6300){ a.toast('La mecatrónica no baja a '+n+'.ª: el motor pasaría de 6300 rpm.',true); return false; }
      t.man=true; DCT.cambiar(t,n); a.toast('Modo manual: '+n+'.ª (pulsa D para volver al automático)'); return false; };
    bot=[{id:'R',grupo:'sel',label:'R',antes:()=>{ if(t.sel==='D'&&t.v>2){ a.toast('Para el coche antes de meter la R.',true); return false; } t.g='R'; t.pre=1; t.man=false; t.sh=null; },toast:()=>'R: la marcha atrás va en el eje par, con K2'},
      {id:'N',grupo:'sel',label:'N',antes:()=>{ t.man=false; t.sh=null; },toast:()=>'Punto muerto: los dos embragues abiertos'},
      {id:'D',grupo:'sel',label:'D',repite:true,antes:()=>{ if(t.sel==='D'){ if(t.man){ t.man=false; a.toast('Vuelve al modo automático'); } return false; }
        if(t.sel==='R'&&t.v>2){ a.toast('Para el coche antes de pasar de R a D.',true); return false; } t.g=1; t.pre=2; t.man=false; t.sh=null; },toast:()=>'D: 1.ª en el eje impar y 2.ª preseleccionada en el par'},
      {id:'menos',label:'−',antes:()=>pedir(-1)},{id:'mas',label:'+',antes:()=>pedir(1)}];
  } else {
    bot=['P','R','N','D'].map(sl=>({id:sl,grupo:'sel',label:sl,antes:()=>{
      if((sl==='P'||sl==='R'||(t.sel==='R'&&sl==='D')) && t.v>3){ a.toast(sl==='P'?'La P no entra en marcha: el trinquete saltaría. Para el coche.':'Para el coche antes de cambiar de sentido.',true); return false; }
      t.sh=null; if(sl==='D') t.g=1; },
      toast:()=>({P:'P: trinquete de aparcamiento metido',R:'R: marcha atrás',N:'N: la salida queda libre',D:'D: la caja cambia sola'}[sl])}));
  }
  if(CFG.trac==='4x4'){
    const chk=id=>{ if((id==='4L'||t.modo4==='4L') && t.v>3){ a.toast('Para el coche para meter o sacar la 4L',true); return false; } };
    bot=bot.concat([{id:'2H',grupo:'modo4',label:'2H',antes:chk,toast:()=>'2H: solo empuja el eje trasero'},
      {id:'4H',grupo:'modo4',label:'4H',antes:chk,toast:()=>'4H: los dos ejes unidos, solo en firme deslizante'},
      {id:'4L',grupo:'modo4',label:'4L',antes:chk,toast:()=>'4L: reductora ×2,6 y los dos ejes unidos'}]);
  }
  bot.push({id:'freno',label:'Freno pisado',toast:v=>v?'Frenando':'Freno suelto'});
  TRN.mandos(a,dock,bot);
},

animar(a,dt,now){
  const R=a.R, t=a.tr, est=a.estado, th=R.th, CFG=R.cfg, REL=TALLER_REL, K4=R.k4();
  const d=dt*est.omega;
  let unido=false, marcha='', embr='', embK='';
  /* ---------- Motor, embrague y caja ---------- */
  if(CFG.caja==='manual'){
    const r=(REL[t.marcha]||0)*K4, wr=TRN.rpmDe(t.v);
    unido=r>0 && !t.emb && t.on;
    let acc=0; t.patina=false;
    if(unido){
      const rw=wr*r;
      if(rw<850){
        if(t.marcha==='1' && t.thr>=.12){ t.patina=true; t.rpm+=(1000+t.thr*1800-t.rpm)*Math.min(1,dt*4); acc=t.thr*r*1.3; }
        else if(est.omega>.5){ t.on=false; a.toast(t.freno?'Motor calado: al frenar hasta parar hay que pisar el embrague.':t.marcha==='1'?'Motor calado: en primera hay que acelerar un poco al soltar el embrague.':'Motor calado: a esta velocidad la '+t.marcha+'ª es demasiado larga y el motor baja de 850 rpm. Pisa el embrague para arrancar y mete una marcha más corta.',true); }
      } else { t.rpm=rw; const par=rw>6200?0:(rw<1500?.75:1); acc=t.thr*r*1.3*par-(t.thr<.05?r*.035*rw/1000:0); }
    } else t.rpm+=((t.on?800+t.thr*5400:0)-t.rpm)*Math.min(1,dt*(t.on?4:2));
    const roz=t.v>0?.25+.00045*t.v*t.v:0, fr=t.freno?30:0;
    t.acc=acc-roz-(t.v>0?fr:0); t.v=Math.max(0,t.v+t.acc*d);
    const c=TRN.rpmDe(t.v)*(REL[t.marcha]||0)*K4/((REL[t.marcha]||1));   // giro del secundario (rpm de rueda × grupo)
    t.rp=r>0?(unido||t.patina?TRN.rpmDe(t.v)*r:(t.emb?t.rp*Math.max(0,1-dt*1.4):t.rpm)):(t.emb||!t.on?t.rp*Math.max(0,1-dt*1.4):t.rpm);
    // los talleres incrustados giran con el régimen del motor y del primario
    const sE=R.incE.sub, sK=R.incK.sub;
    sE.estado.omega=(t.on?t.rpm:0)/1500*est.omega; sE.emb.pedalT=t.emb?1:0; INC.animar(R.incE,dt,now);
    sK.estado.omega=Math.abs(t.rp)/1500*est.omega;
    if(R.marchaK!==t.marcha){ R.marchaK=t.marcha; sK.R.cambio.pedir(t.marcha); }
    INC.animar(R.incK,dt,now);
    marcha=t.marcha==='N'?'Punto muerto':t.marcha+'ª'; embr=t.emb?'Pisado':t.patina?'Patinando':'Suelto'; embK=t.patina?'warn':t.emb?'cool':'';
  } else {
    // pilotada y automática: su propia simulación, con la velocidad que ve la caja (×2,6 en 4L)
    t.v*=K4;
    if(CFG.caja==='dct'){
      INC.animar(R.incK,dt,now);
      const paso=DCT.paso; DCT.paso=()=>dt*est.omega*(t.lenta?.2:1); try{ INC.animar(R.incE,dt,now); } finally { DCT.paso=paso; }
      const nom=g=>g==='R'?'R':g+'.ª';
      marcha=t.sel==='N'?'N':(t.sh?nom(t.sh.de)+' → '+nom(t.sh.a):'D · '+nom(t.g)+(t.man?' (M)':'')); if(t.sel==='R') marcha='R';
      embr=t.p1>t.p2?'K1 '+Math.round(t.p1*100)+' %':'K2 '+Math.round(t.p2*100)+' %'; embK=(t.p1>.05&&t.p1<.95)||(t.p2>.05&&t.p2<.95)?'warn':'ok';
      unido=t.sel!=='N' && (t.p1>.5||t.p2>.5);
    } else {
      INC.animar(R.incK,dt,now);
      marcha=t.sel==='D'?(t.sh?t.sh.de+'.ª → '+t.sh.a+'.ª':'D · '+t.g+'.ª'):t.sel;
      embr=t.lock>.5?'Anulado':((t.sel==='D'||t.sel==='R')?'Desliza '+Math.round(Math.max(0,1-(t.rpm>1?t.wt/t.rpm:0))*100)+' %':'Libre'); embK=t.lock>.5?'ok':'';
      unido=t.sel==='D'||t.sel==='R';
    }
    t.v/=K4;
  }
  /* ---------- Ruedas, suelo y dirección ---------- */
  t.s+=(t.steer-t.s)*Math.min(1,dt*4);
  const w=TRN.cinem(t.v,t.s), atras=t.sel==='R'||t.marcha==='R';
  ['fi','fd','ti','td'].forEach(k=>{th[k]+=TRN.rad(w[k])*d*(atras?-1:1); R.spin[k].forEach(g=>g.rotation.x=th[k]);});
  R.piv.i.forEach(g=>g.rotation.y=w.ai); R.piv.d.forEach(g=>g.rotation.y=w.ad);
  TRN.suelo(a,R.suelo,w,d*(atras?-1:1),t.s);
  // grupos y árboles de transmisión
  const x4=CFG.trac==='4x4' && t.modo4!=='2H';
  const cF=(w.fi+w.fd)/2, cT=(w.ti+w.td)/2;
  if(R.dif){ th.c+=TRN.rad(cF)*d; R.dif.caja.rotation.x=th.c; R.dif.pl.i.rotation.x=th.fi; R.dif.pl.d.rotation.x=th.fd;
    const sat=(th.fi-th.fd)/2*1.6; R.dif.sats.forEach((g,j)=>g.rotation.y=j?sat:-sat);
    if(R.salG) R.salG.rotation.x=-th.c*2.5; }
  if(R.pal) ['i','d'].forEach(l=>R.pal[l].forEach(g=>g.rotation.x=(CFG.trac==='4x4'&&!x4)?0:th[l==='i'?'fi':'fd']));
  if(R.difT){ th.cd+=TRN.rad(cT*R.GR)*d; R.arbT.forEach(g=>g.rotation.x=th.cd); R.difT.pin.rotation.x=th.cd;
    R.difT.dif.caja.rotation.x=th.cd/R.GR; R.difT.dif.pl.i.rotation.x=th.ti; R.difT.dif.pl.d.rotation.x=th.td;
    const st=(th.ti-th.td)/2*1.6; R.difT.dif.sats.forEach((g,j)=>g.rotation.y=j?st:-st); R.semi.i.forEach(g=>g.rotation.x=th.ti); R.semi.d.forEach(g=>g.rotation.x=th.td); }
  if(R.difD){ if(x4) th.cf+=TRN.rad(cF*R.GR)*d; R.arbD.forEach(g=>g.rotation.x=th.cf); R.difD.pin.rotation.x=th.cf;
    R.difD.dif.caja.rotation.x=th.cf/R.GR; if(x4){ R.difD.dif.pl.i.rotation.x=th.fi; R.difD.dif.pl.d.rotation.x=th.fd; } }
  // motor
  th.m+=TRN.rad(t.rpm)*d*.5;
  R.cig.rotation.x=th.m; R.polea.rotation.x=th.m;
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
  const asist=CFG.dir==='hidr'?(t.on?Math.min(.8,.45+t.rpm/8000):0):Math.max(.3,Math.min(.85,.85-t.v/200));
  const giroVol=Math.abs(t.steer-t.s);
  if(R.asisM){ R.asisM.emissive.setHex(0x5fd3e6); R.asisM.emissiveIntensity=est.selected==='direccion'?.4:(CFG.dir==='hidr'?(t.on?.25:0):Math.min(.7,giroVol*6)); }
  // frenos
  R.temp+=((t.freno&&t.v>1?Math.min(1,t.v/80):0)*.5*d) - R.temp*.12*d; R.temp=Math.max(0,Math.min(1,R.temp));
  R.discM.emissive.setHex(est.selected==='frenosDel'?0xff7a10:0xff3a08); R.discM.emissiveIntensity=est.selected==='frenosDel'?.4:R.temp*1.2;
  R.lineM.emissiveIntensity=t.freno?.45+.15*Math.sin(now*8):0;
  if(est.selected==='circuitoFreno') R.lineM.emissiveIntensity=.4;
  R.pedal.rotation.x+=((t.freno?.35:0)-R.pedal.rotation.x)*Math.min(1,dt*8);
  // la carrocería se hunde al frenar y se inclina en las curvas
  const accV=t.acc!=null?t.acc:0;
  const cab=Math.max(-.035,Math.min(.035,-accV*.0012-(t.freno&&t.v>1?.03:0))), bal=Math.max(-.035,Math.min(.035,t.s*t.v*t.v*.000004));
  R.gC.rotation.x+=(cab-R.gC.rotation.x)*Math.min(1,dt*3); R.gC.rotation.z+=(bal-R.gC.rotation.z)*Math.min(1,dt*3);
  // sonido
  SND.motor(t.rpm,t.thr,t.on!==false&&est.omega>.3);
  SND.tono('dif',cF/60*36,Math.min(.025,t.v/100*.02)*est.omega,'triangle');
  SND.ruido('freno',2600,t.freno&&t.v>1?Math.min(.06,t.v/60*.05):0,6);
  if(CFG.dir==='hidr') SND.tono('bombaDir',t.rpm/60*9,t.on?.006+giroVol*.05:0,'sawtooth'); else SND.tono('eps',900,Math.min(.02,giroVol*.2),'square');
  // flujo del par por el motor, los palieres y los árboles
  const f=new Set();
  if(t.on!==false) f.add(R.cigM);
  if(unido && t.thr>.04){ if(R.palM){ f.add(R.palM.i); f.add(R.palM.d); } if(R.corM) f.add(R.corM); if(R.salGM) f.add(R.salGM); if(R.arbM) f.add(R.arbM); if(x4 && R.arbDM) f.add(R.arbDM); }
  R.G.update(f,now);
  const rows=[['Velocidad',TRN.kmh(t.v)+(atras?' atrás':''),''],
    ['Motor',t.on===false?'Calado':TRN.fmtRpm(t.rpm),t.on===false?'bad':t.rpm>6000?'bad':t.rpm>5000?'warn':''],
    [CFG.caja==='auto'?'Selector':'Marcha',marcha,''],
    [CFG.caja==='auto'?'Convertidor':(CFG.caja==='dct'?'Doble embrague':'Embrague'),embr,embK]];
  if(CFG.trac==='4x4') rows.push(['Tracción',t.modo4==='4L'?'4L · reductora':t.modo4,x4?'warn':'ok']);
  rows.push(['Asistencia',asist>0?Math.round(asist*100)+' %'+(CFG.dir==='hidr'?' (bomba)':' (motor eléctrico)'):'Sin asistencia: motor parado',asist>0?'cool':'bad']);
  rows.push(['Frenos',t.freno?'Frenando':'Sueltos',t.freno?'warn':'']);
  if(R.temp>.55) rows.push(['Discos','Muy calientes','bad']);
  return rows;
}
};
/* Relación total de cada marcha (caja × grupo final) */
window.TALLER_REL={N:0,'1':3.6*4.1,'2':2.1*4.1,'3':1.4*4.1,'4':1.05*4.1,'5':.85*4.1};

/* ---------- El coche según la configuración elegida: nombres, textos, orden de montaje y averías ---------- */
(function(){
  const T=window.TALLER, C=window.COCHE_CFG, P=T.P, B=T.BUILD, LONG=C.trac!=='del';
  const quitar=id=>{ delete P[id]; delete B[id]; T.ORDER=T.ORDER.filter(x=>x!==id);
    Object.values(B).forEach(b=>{b.pre=b.pre.filter(x=>x!==id);}); T.CASES=T.CASES.filter(c=>!c.ok.includes(id)); };
  const poner=(id,p,b,tras)=>{ P[id]=p; B[id]=b; const i=T.ORDER.indexOf(tras); T.ORDER.splice(i+1,0,id); };
  const nombre=(id,n)=>{ P[id].name=n; if(B[id]) B[id].name=n; };
  const TR={del:'tracción delantera',tras:'propulsión trasera','4x4':'tracción 4x4 conectable'}[C.trac];
  const CJ={manual:'caja manual de 5 marchas',dct:'caja pilotada de doble embrague y 8 marchas',auto:'caja automática de 4 marchas'}[C.caja];
  T.textos.intro='Tu coche: motor '+(LONG?'longitudinal':'transversal')+', '+CJ+', '+TR+', dirección '+(C.dir==='hidr'?'hidráulica':'eléctrica')+' y frenos traseros de '+(C.fren==='disco'?'disco':'tambor')+'. El embrague y la caja son los mismos modelos de sus talleres 3D. Toca cualquier pieza para ver qué hace, móntalo y después condúcelo con los mandos de abajo.';
  if(C.caja!=='manual') T.textos.ayuda=(C.caja==='dct'?'Pon la <b>D</b> y acelera: la caja cambia sola y preselecciona la siguiente marcha. Con <b>−</b> y <b>+</b> cambias tú.':'Pon la <b>D</b> y acelera: el convertidor deja arrancar sin pedal de embrague y la caja cambia sola.')+' Pulsa <b>Despiece</b> para separar los sistemas y <b>Rayos X</b> para ver dentro de la carrocería.';
  P.motor.fn='Motor de gasolina de cuatro cilindros, montado '+(LONG?'en línea con el coche (longitudinal), con la caja detrás':'de lado (transversal), con la caja al lado')+'. Convierte la energía del combustible en giro del cigüeñal. Con Rayos X verás subir y bajar los pistones.';
  if(C.caja==='dct'){
    nombre('embrague','Doble embrague');
    P.embrague.fn='Dos embragues de discos en baño de aceite, uno dentro del otro: K1 mueve el primario macizo (marchas impares) y K2 el hueco (pares y R). Al cambiar, uno se abre mientras el otro se cierra.';
    P.embrague.dato='No hay pedal: la mecatrónica los abre y cierra con presión de aceite. Es el mismo modelo de su taller 3D.';
    nombre('caja','Caja pilotada de 8 marchas'+(LONG?'':' y diferencial'));
    P.caja.fn='Caja de doble embrague: dos primarios concéntricos y un secundario. Mientras rueda en una marcha, la siguiente ya está metida en el otro eje: el cambio se hace sin cortar el empuje.';
    P.caja.dato='La mecatrónica mueve las horquillas y los embragues. Es el mismo modelo de su taller 3D.';
    B.caja.why='La caja se acopla al motor con sus dos primarios metidos en el doble embrague: primero el doble embrague, centrado.';
  } else if(C.caja==='auto'){
    nombre('embrague','Convertidor de par');
    P.embrague.fn='Sustituye al embrague: el impulsor, unido al motor, lanza aceite contra la turbina, que mueve la caja. El estator devuelve el aceite y multiplica el par al arrancar; el embrague de anulación lo une todo a velocidad constante.';
    P.embrague.dato='Por eso el coche no se cala al parar con una marcha puesta. Es el mismo modelo de su taller 3D.';
    B.embrague.why='El convertidor se atornilla a la placa de arrastre del cigüeñal: tiene que estar el motor.';
    nombre('caja','Caja automática de 4 marchas');
    P.caja.fn='Tres trenes epicicloidales con embragues y frenos multidisco. El cuerpo de válvulas aplica en cada marcha los elementos que tocan y cambia solo según la velocidad y el acelerador.';
    P.caja.dato='El aceite (ATF) se revisa en caliente y con el motor en marcha en muchas cajas. Es el mismo modelo de su taller 3D.';
    B.caja.why='La caja se monta con el eje de la turbina metido en el convertidor: primero el convertidor, bien encajado en la bomba.';
  } else {
    P.embrague.dato='Al arrancar en primera el disco patina un momento mientras sueltas el pedal: si patina siempre, está gastado. Es el mismo modelo de su taller 3D.';
    if(LONG){ nombre('caja','Caja de cambios de ejes paralelos'); P.caja.fn='Caja manual de tres ejes: primario, intermediario y secundario, con el secundario en línea con el primario. Reduce el giro del motor según la marcha y lo saca por detrás hacia el árbol de transmisión.'; P.caja.dato='En cuarta pasa directa, sin engranajes: relación 1:1. Es el mismo modelo de su taller 3D.'; }
    else P.caja.dato='En primera el motor da unas 15 vueltas por cada vuelta de rueda. Es el mismo modelo de su taller 3D, la caja simplificada.';
  }
  if(C.trac!=='del'){
    if(C.trac==='tras') quitar('palieres');
    else { nombre('palieres','Grupo delantero y palieres'); P.palieres.fn='Diferencial delantero con su piñón y corona, y los palieres con junta homocinética. En 2H no reciben par; en 4H y 4L mueven las ruedas delanteras.';
      B.palieres.why='Los palieres entran en el grupo delantero y en los bujes: hace falta la suspensión delantera.'; B.palieres.pre=['suspDel']; }
    const cat='motor';
    poner('puente',{name:'Puente trasero y diferencial',cat,fn:'Carcasa rígida con el grupo cónico (piñón de ataque y corona) y el diferencial, y los semiejes hasta las ruedas. Gira el movimiento 90° y lo reduce unas cuatro veces.',dato:'Su aceite es específico para grupos hipoides. Un zumbido que cambia al acelerar y al retener suele ser el piñón o sus rodamientos.'},
      {name:'Puente trasero y diferencial',pre:['suspTras'],why:'El puente se sujeta a los muelles y brazos de la suspensión trasera: primero la suspensión.',whyOut:'El puente está sujeto a la suspensión y unido al árbol de transmisión.'},'caja');
    poner('cardan',{name:'Árbol de transmisión',cat,fn:'Árbol con dos crucetas que lleva el giro de la salida de la caja'+(C.trac==='4x4'?' (por la transferencia)':'')+' al piñón de ataque del puente trasero.',dato:'Se equilibra de fábrica: marca su posición antes de desmontarlo. Las crucetas con holgura dan un golpe al acelerar y soltar.'},
      {name:'Árbol de transmisión',pre:[C.trac==='4x4'?'transfer':'caja','puente'],why:'El árbol se atornilla por delante a la salida de la '+(C.trac==='4x4'?'transferencia':'caja')+' y por detrás al piñón del puente: tienen que estar los dos.',whyOut:'El árbol une la caja con el puente.'},'puente');
    if(C.trac==='4x4'){
      poner('transfer',{name:'Caja de transferencia',cat,fn:'Detrás de la caja de cambios. En 2H pasa el giro solo al árbol trasero; en 4H une por una cadena el árbol delantero; en 4L mete además la reductora (×2,6). No tiene diferencial central.',dato:'La 4L se mete parado y en punto muerto. El 4H solo en firme deslizante: en asfalto seco la transmisión se tensa en las curvas.'},
        {name:'Caja de transferencia',pre:['caja'],why:'La transferencia se atornilla detrás de la caja, con su eje de entrada en la salida de la caja: primero la caja.',whyOut:'La transferencia está atornillada detrás de la caja.'},'caja');
      poner('cardanDel',{name:'Árbol delantero',cat,fn:'Árbol corto que lleva el giro de la transferencia al grupo delantero. En 2H está parado.',dato:'Las crucetas del árbol delantero trabajan con más ángulo: revísalas en cada mantenimiento.'},
        {name:'Árbol delantero',pre:['transfer','palieres'],why:'Une la salida delantera de la transferencia con el piñón del grupo delantero: tienen que estar los dos.',whyOut:'El árbol delantero une la transferencia con el grupo delantero.'},'cardan');
      T.CASES.push({s:'En curvas cerradas sobre asfalto seco el coche se resiste, rechinan las ruedas y la transmisión da golpes.',ok:['transfer'],hint:'¿En qué modo va la transferencia?',ex:'Va en 4H sobre asfalto: sin diferencial central, los dos ejes giran igual y la transmisión se tensa. En firme seco se circula en 2H.'});
    }
    nombre('suspTras','Suspensión trasera de puente rígido');
    P.suspTras.fn='Muelles, amortiguadores y brazos que sujetan el puente trasero. Las dos ruedas van unidas por el puente: si una sube, inclina a la otra.';
    T.CASES.push({s:'Vibración en el piso que aumenta con la velocidad y un golpe seco al acelerar y soltar.',ok:['cardan'],hint:'Algo largo que gira bajo el coche.',ex:'Crucetas del árbol de transmisión con holgura o árbol desequilibrado. Se revisan moviéndolo con la mano.'});
    T.CASES.push({s:'Zumbido detrás que cambia al acelerar y al retener, sobre todo a 80 km/h.',ok:['puente'],hint:'Un engranaje cónico detrás.',ex:'Piñón de ataque y corona o sus rodamientos gastados, a menudo por falta de aceite en el puente.'});
    B.ruedas.pre=B.ruedas.pre.filter(x=>x!=='palieres').concat(['puente']);
    T.CASES=T.CASES.filter(c=>!c.ok.includes('palieres')||C.trac==='4x4');
  }
  if(C.dir==='hidr'){ nombre('direccion','Dirección asistida hidráulica');
    P.direccion.fn='Volante, columna y cremallera con un cilindro hidráulico. Una bomba movida por la correa del motor manda aceite a presión, y la válvula de la columna lo envía al lado que ayuda a girar.';
    P.direccion.dato='Con el motor parado no hay asistencia y el volante pesa mucho. Revisa el nivel del depósito y la correa.';
    T.CASES.push({s:'El volante está duro al aparcar y se oye un chirrido al girarlo a tope.',ok:['direccion'],hint:'¿Qué da la fuerza en esta dirección?',ex:'Falta de aceite en el depósito de la dirección o correa que patina: la bomba no da presión. Revisa fugas, nivel y correa.'});
  } else { nombre('direccion','Dirección asistida eléctrica');
    P.direccion.fn='Volante, columna y cremallera con un motor eléctrico en la columna. Un sensor de par mide la fuerza en el volante y la centralita ayuda más en parado que a alta velocidad.';
    P.direccion.dato='No gasta potencia del motor cuando vas recto. Tras cambiar la batería o la cremallera, a veces hay que calibrar el sensor de ángulo.';
    T.CASES.push({s:'Se enciende el testigo de la dirección y el volante se pone duro de repente, también en marcha.',ok:['direccion'],hint:'Una ayuda eléctrica que deja de funcionar.',ex:'Fallo del sensor de par, del motor de asistencia o de su alimentación. Se diagnostica con el equipo: la dirección sigue funcionando, pero sin ayuda.'});
  }
  if(C.fren==='disco'){ nombre('frenosTras','Frenos traseros de disco');
    P.frenosTras.fn='Discos macizos con pinza flotante. Atrás frenan menos que delante porque al frenar el peso se va hacia delante.';
    P.frenosTras.dato='Muchos llevan el freno de mano en la pinza, eléctrico o por cable: para recoger el pistón hay que usar el útil o el equipo de diagnosis.';
    B.frenosTras.name=P.frenosTras.name;
  }
})();
