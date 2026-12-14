/* Taller 3D de suspensión y dirección: eje delantero McPherson (trapecio, rótula, amortiguador, muelle,
   copela, mangueta), barra estabilizadora con bieletas, dirección de cremallera con bieletas y rótulas,
   columna y volante. X transversal (+X izquierda, lado del conductor), Y arriba, Z hacia delante. */
window.TALLER = {
clave:'taller3d-suspension-v1',
textos:{
  sist:'la suspensión y la dirección', montado:'¡Suspensión y dirección montadas!', desmontado:'¡Suspensión y dirección desmontadas!',
  intro:'Eje delantero con suspensión McPherson y dirección de cremallera. Toca cualquier pieza para ver qué hace. Gira el volante de abajo: la cremallera mueve las manguetas y cada rueda gira un ángulo distinto. Pulsa Bache para ver cómo el muelle se comprime y el amortiguador frena el rebote.',
  ayuda:'Pulsa <b>Despiece</b> para separar las piezas. Activa <b>Amortiguador gastado</b> y pasa otro bache: la rueda rebota. Con un bache de un lado verás la <b>barra estabilizadora</b> retorcerse.',
  retoMontar:'Solo queda el subchasis con las torretas de la carrocería.'
},

CAT:{
  susp:{label:'Suspensión',color:'#ff8a1f',risk:'Un muelle comprimido guarda muchísima energía: desmonta el amortiguador solo con compresor de muelles homologado, bien centrado, y nunca sueltes la tuerca de arriba con el muelle sin comprimir.'},
  guiado:{label:'Brazos y rótulas',color:'#5fd3e6',risk:'Coche en elevador o borriquetas. Para separar rótulas usa extractor, no golpees la rosca. Las tuercas autoblocantes son de un solo uso.'},
  dir:{label:'Dirección',color:'#ffd04a',risk:'Antes de tocar la columna o el volante, desconecta la batería y espera unos minutos: el airbag puede dispararse. Guarda el airbag con la cara hacia arriba.'},
  rueda:{label:'Rueda y estructura',color:'#c3ccd0',risk:'Después de cambiar piezas de suspensión o dirección hay que hacer la alineación de las ruedas.'}
},
P:{
  subchasis:{name:'Subchasis y torretas',cat:'rueda',
    fn:'Travesaño atornillado a la carrocería donde se anclan los trapecios y la cremallera. Arriba, las torretas de la carrocería reciben las copelas.',
    dato:'Aquí es la referencia. Si se baja el subchasis, márcalo antes: su posición cambia la alineación.'},
  trapecio:{name:'Trapecios',cat:'guiado',
    fn:'Brazo inferior en forma de triángulo. Se ancla al subchasis por dos silentblocks y sujeta la mangueta por abajo, a través de la rótula. Guía la rueda cuando sube y baja.',
    dato:'Revisa los silentblocks: si están agrietados o rotos, la rueda se mueve al frenar y acelerar. Los tornillos de los silentblocks se aprietan con el coche en el suelo.'},
  rotula:{name:'Rótulas de suspensión',cat:'guiado',
    fn:'Articulación de bola entre el trapecio y la mangueta. Deja que la mangueta gire con la dirección y suba y baje con la suspensión.',
    dato:'Se revisa con palanca, moviendo la rueda arriba y abajo. Una rótula con holgura golpea en los baches y es peligrosa.'},
  amortiguador:{name:'Amortiguadores',cat:'susp',
    fn:'En la McPherson, el amortiguador es también el brazo superior: va sujeto a la mangueta abajo y a la carrocería arriba. Frena el movimiento del muelle para que la rueda no rebote.',
    dato:'Gastado, el coche rebota tras los baches, se hunde al frenar y frena peor. Se cambian por parejas en el mismo eje.'},
  muelle:{name:'Muelles',cat:'susp',
    fn:'Muelle helicoidal alrededor del amortiguador. Aguanta el peso del coche y se comprime en los baches.',
    dato:'Un muelle roto deja el coche más bajo de un lado y puede pinchar el neumático. Se cambian por parejas.'},
  copela:{name:'Copelas',cat:'susp',
    fn:'Soporte superior del amortiguador, atornillado a la torreta. Lleva un taco de goma y un rodamiento para que todo el conjunto gire con la dirección.',
    dato:'Con el rodamiento gastado se oye un clac o un crujido en la torreta al girar el volante con el coche parado.'},
  mangueta:{name:'Manguetas',cat:'guiado',
    fn:'Soporte de la rueda. Abajo va a la rótula, arriba a la pata del amortiguador y por detrás tiene el brazo de dirección. Gira alrededor del eje que pasa por la rótula y la copela.',
    dato:'Ese eje va inclinado: con el avance y la salida, la dirección tiende a volver sola al centro.'},
  barra:{name:'Barra estabilizadora',cat:'susp',
    fn:'Barra de acero en forma de U anclada al subchasis. Si una rueda sube más que la otra, la barra se retuerce y frena la inclinación del coche en las curvas.',
    dato:'Sus gomas de anclaje se resecan y crujen. Con las dos ruedas subiendo igual, la barra no trabaja.'},
  bieletas:{name:'Bieletas de la estabilizadora',cat:'susp',
    fn:'Varillas cortas con una rótula en cada extremo que unen la barra estabilizadora con el amortiguador.',
    dato:'Son las que más golpean: con holgura dan un golpeteo seco en firme irregular, a poca velocidad.'},
  cremallera:{name:'Cremallera',cat:'dir',
    fn:'Barra dentada dentro de una carcasa. El piñón de la columna la mueve de un lado a otro y ella empuja las bieletas de dirección. Muchas llevan asistencia eléctrica o hidráulica.',
    dato:'Revisa los fuelles de sus extremos y las fugas. Si está dura o tiene holgura, se repara o se cambia, y después se alinea.'},
  rotulasDir:{name:'Bieletas y rótulas de dirección',cat:'dir',
    fn:'La bieleta axial va roscada a la cremallera y la rótula de dirección, en su extremo, se une al brazo de la mangueta. Al girar la rosca se regula la convergencia.',
    dato:'Tras cambiarlas hay que alinear: con la convergencia mal, el neumático se gasta por un borde y el coche tira hacia un lado.'},
  columna:{name:'Columna de dirección',cat:'dir',
    fn:'Eje que lleva el giro del volante al piñón de la cremallera, con juntas cardán para salvar los ángulos. En un choque se acorta.',
    dato:'Una cruceta con holgura da juego en el volante. El tornillo de la cruceta inferior se aprieta al par.'},
  volante:{name:'Volante',cat:'dir',
    fn:'Mueve la columna. Con la relación de la dirección, unos 15 grados de volante giran un grado la rueda.',
    dato:'Se monta centrado con las ruedas rectas. Lleva el airbag: desconecta la batería antes de desmontarlo.'},
  rueda:{name:'Ruedas',cat:'rueda',
    fn:'En curva, la rueda de dentro gira un ángulo mayor que la de fuera porque va por un radio más pequeño (geometría Ackermann).',
    dato:'Un desgaste irregular del neumático cuenta qué pasa en la suspensión: bordes por convergencia, centro por presión, escalones por amortiguador.'}
},
ORDER:['subchasis','trapecio','rotula','amortiguador','muelle','copela','mangueta','barra','bieletas','cremallera','rotulasDir','columna','volante','rueda'],
BASE:['subchasis'],
BUILD:{
  trapecio:{name:'Trapecios',pre:[],why:''},
  rotula:{name:'Rótulas de suspensión',pre:['trapecio'],why:'La rótula va en el extremo del trapecio: primero el trapecio.',
    whyOut:'La rótula está en el trapecio: sin sacarla, el trapecio no sale.'},
  amortiguador:{name:'Amortiguadores',pre:[],why:''},
  muelle:{name:'Muelles',pre:['amortiguador'],why:'El muelle se monta sobre el amortiguador, comprimido con el compresor de muelles.',
    whyOut:'El muelle está montado sobre el amortiguador.'},
  copela:{name:'Copelas',pre:['muelle'],why:'La copela cierra el conjunto por arriba, sobre el muelle, y se atornilla a la torreta.',
    whyOut:'La copela sujeta el muelle comprimido: con ella puesta no sale el muelle.'},
  mangueta:{name:'Manguetas',pre:['rotula','copela'],why:'La mangueta se une abajo a la rótula y arriba a la pata del amortiguador, que ya tiene que estar en su torreta.',
    whyOut:'La mangueta une la rótula con el amortiguador.'},
  barra:{name:'Barra estabilizadora',pre:[],why:''},
  bieletas:{name:'Bieletas de la estabilizadora',pre:['barra','amortiguador'],why:'La bieleta une el extremo de la barra con el amortiguador: hacen falta los dos.',
    whyOut:'Las bieletas unen la barra con los amortiguadores.'},
  cremallera:{name:'Cremallera',pre:[],why:''},
  rotulasDir:{name:'Bieletas y rótulas de dirección',pre:['cremallera','mangueta'],why:'La bieleta se rosca a la cremallera y su rótula se une al brazo de la mangueta: hacen falta las dos. Después, alineación.',
    whyOut:'Las bieletas de dirección unen la cremallera con las manguetas.'},
  columna:{name:'Columna de dirección',pre:['cremallera'],why:'La cruceta inferior de la columna abraza el piñón de la cremallera.',
    whyOut:'La columna está unida al piñón de la cremallera.'},
  volante:{name:'Volante',pre:['columna'],why:'El volante va en el extremo de la columna, centrado con las ruedas rectas.',
    whyOut:'El volante está en la columna.'},
  rueda:{name:'Ruedas',pre:['mangueta'],why:'La rueda se atornilla al buje, que va en la mangueta.',
    whyOut:'La rueda tapa la mangueta.'}
},
CASES:[
  {s:'Después de un bache, la parte delantera sube y baja varias veces antes de quedarse quieta.',ok:['amortiguador'],
   hint:'Algo tendría que frenar el movimiento del muelle.',
   ex:'Amortiguadores gastados. Pruébalo con el botón Amortiguador gastado. Se cambian por parejas.'},
  {s:'Golpeteo seco delante al pasar despacio por firme irregular o adoquines.',ok:['bieletas'],
   hint:'Piezas pequeñas con dos rótulas que trabajan cuando una rueda sube más que la otra.',
   ex:'Bieletas de la barra estabilizadora con holgura en sus rótulas.'},
  {s:'Crujido o clac en la torreta al girar el volante con el coche parado.',ok:['copela'],
   hint:'Arriba del amortiguador hay algo que tiene que girar con la dirección.',
   ex:'Rodamiento de la copela gastado o agarrotado.'},
  {s:'El neumático delantero se gasta por un borde y el coche tira hacia un lado.',ok:['rotulasDir'],
   hint:'Lo que regula la convergencia.',
   ex:'Convergencia desajustada o rótula de dirección con holgura. Hay que revisar las rótulas y hacer la alineación.'},
  {s:'Golpe al pasar baches y holgura al mover la rueda arriba y abajo con una palanca.',ok:['rotula'],
   hint:'La unión de abajo entre el brazo y la mangueta.',
   ex:'Rótula de suspensión con holgura. Es peligroso: si se sale, la rueda queda suelta.'},
  {s:'El coche está más bajo de un lado y al girar se oye un roce metálico.',ok:['muelle'],
   hint:'Lo que aguanta el peso del coche.',
   ex:'Muelle roto, normalmente la última espira. Puede rozar el neumático. Se cambian los dos.'},
  {s:'Al frenar fuerte la dirección se mueve y se oye un golpe delante.',ok:['trapecio'],
   hint:'Las gomas por las que se ancla el brazo al subchasis.',
   ex:'Silentblocks del trapecio rotos: al frenar el brazo se desplaza y cambia la geometría.'},
  {s:'Hay holgura en el volante: se mueve un poco antes de que las ruedas empiecen a girar.',ok:['columna','cremallera','rotulasDir'],
   hint:'Algo entre el volante y las ruedas tiene juego.',
   ex:'Cruceta de la columna, piñón y cremallera o rótulas de dirección con holgura. Se revisan con el coche en el suelo y alguien moviendo el volante.'},
  {s:'En las curvas el coche se inclina mucho más que antes y cruje delante.',ok:['barra'],
   hint:'La pieza que frena la inclinación en curva.',
   ex:'Barra estabilizadora suelta o con sus gomas de anclaje rotas.'}
],

vista:{origen:[0,-.3,0], suelo:-.82, az:.4, pol:1.2,
  centro:[0,.35], tam:2.15,
  despiece:{centro:[0,.7], tam:3.9}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={esq:{1:[],[-1]:[]},barras:[],lados:[1,-1]}; a.R=R;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), rub=M(0x1c1f22,.1,.85), black=M(0x22272b,.3,.6);
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const cil=TRN.cil;
  const DX={trapecio:.3,rotula:.5,mangueta:.75,amortiguador:.45,muelle:.6,copela:.35,bieletas:.5,rotulasDir:.4,rueda:1.4};
  const L=(id,g,k)=>a.lado(id,g,k,DX[id]);
  /* Varilla que se recoloca cada fotograma entre dos puntos */
  const barra=(id,g,r,mat)=>{const m=add(id,g,new THREE.CylinderGeometry(r,r,1,12),mat); m.userData.set=(p,q)=>{const d=q.clone().sub(p), L=d.length(); m.position.copy(p).add(q).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); m.scale.set(1,L,1);}; return m;};

  // Geometría de cada lado (k = +1 izquierda, −1 derecha)
  R.G={};
  R.lados.forEach(k=>{
    const BJ=V(k*1.0,-.28,0), T=V(k*.85,1.22,-.05), ax=T.clone().sub(BJ).normalize();
    const enEje=y=>BJ.clone().add(ax.clone().multiplyScalar((y-BJ.y)/ax.y));
    R.G[k]={BJ,T,ax,clamp:enEje(.3),seat:enEje(.62),bielP:enEje(.5).add(V(k*.06,0,-.1)),armEnd:V(k*.95,.05,-.33),wheel:V(k*1.32,0,0),
      piv:[V(k*.36,-.24,.22),V(k*.36,-.24,-.24)]};
  });

  /* Subchasis y torretas */
  const gB=piece('subchasis',[0,0,0]);
  add('subchasis',gB,new THREE.BoxGeometry(.9,.1,.16),dark,[0,-.24,-.02]);
  R.lados.forEach(k=>{const g=R.G[k];
    add('subchasis',gB,new THREE.BoxGeometry(.12,.14,.6),dark,[k*.36,-.24,0]);
    const tg=new THREE.BoxGeometry(.4,.25,.45); glass('subchasis',gB,tg,[g.T.x+k*.05,g.T.y+.16,g.T.z]); edges(gB,tg,[g.T.x+k*.05,g.T.y+.16,g.T.z],null,.3);});

  /* Esquina: grupo que sube con la suspensión y gira con la dirección alrededor del eje rótula-copela */
  const esquina=(g,k,conGiro)=>{const o=new THREE.Group(); g.add(o); R.esq[k].push({o,conGiro}); const c=new THREE.Group(); c.position.copy(R.G[k].BJ).negate(); o.add(c); return c;};

  /* Trapecios */
  const gT=piece('trapecio',[0,-.5,0]);
  R.trap={};
  R.lados.forEach(k=>{const g=R.G[k];
    const LT=L('trapecio',gT,k); R.trap[k]=[barra('trapecio',LT,.035,M(0x4d585e,.7,.4)),barra('trapecio',LT,.035,M(0x4d585e,.7,.4))];
    g.piv.forEach(p=>add('trapecio',LT,ring(.03,.07,.1,18),rub,[p.x,p.y,p.z],[Math.PI/2,0,0]));});

  /* Rótulas */
  const gR=piece('rotula',[0,-.8,0]);
  R.lados.forEach(k=>{const c=esquina(L('rotula',gR,k),k,false), g=R.G[k];
    add('rotula',c,new THREE.SphereGeometry(.055,14,10),steel,[g.BJ.x,g.BJ.y,g.BJ.z]);
    add('rotula',c,cil(.05,.07,14),black,[g.BJ.x,g.BJ.y-.06,g.BJ.z]);});

  /* Manguetas */
  const gM=piece('mangueta',[0,.1,0]);
  const mM=M(0x6f7c84,.6,.45);
  R.lados.forEach(k=>{const c=esquina(L('mangueta',gM,k),k,true), g=R.G[k];
    const b=barra('mangueta',c,.06,mM); b.userData.set(g.BJ.clone().add(V(0,.05,0)),g.clamp);
    add('mangueta',c,cil(.06,.24,16),mM,[k*1.15,0,0],AX);
    add('mangueta',c,cil(.15,.04,24),M(0x8e989e,.75,.38),[k*1.24,0,0],AX);
    const br=barra('mangueta',c,.025,mM); br.userData.set(V(k*.97,.05,-.04),g.armEnd);});

  /* Amortiguadores: cuerpo con la mangueta, vástago fijo a la copela */
  const gA=piece('amortiguador',[0,.5,0]);
  R.lados.forEach(k=>{const c=esquina(L('amortiguador',gA,k),k,true), g=R.G[k];
    const body=barra('amortiguador',c,.065,M(0x2f363b,.5,.5)); body.userData.set(g.clamp,g.clamp.clone().add(g.ax.clone().multiplyScalar(.58)));
    add('amortiguador',c,ring(.065,.14,.03,24),steel,[g.seat.x,g.seat.y,g.seat.z],[0,0,-k*.1]);
    const rod=barra('amortiguador',c.parent.parent,.022,M(0xd2d9dc,.95,.15)); rod.userData.set(g.T.clone().sub(g.ax.clone().multiplyScalar(.6)),g.T);});

  /* Muelles: hélice que se estira entre el asiento inferior (sube con la rueda) y la copela */
  const gMu=piece('muelle',[0,.9,0]);
  const pts=[]; for(let i=0;i<=200;i++){const t=i/200; pts.push(V(Math.cos(t*Math.PI*2*6)*.13,t,Math.sin(t*Math.PI*2*6)*.13));}
  const hel=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,.018,6);
  R.muM=M(0xd23b2a,.5,.4);
  R.muelle={};
  R.lados.forEach(k=>{const m=add('muelle',L('muelle',gMu,k),hel,R.muM); R.muelle[k]=m;});

  /* Copelas */
  const gC=piece('copela',[0,1.3,0]);
  R.lados.forEach(k=>{const g=R.G[k], LC=L('copela',gC,k);
    add('copela',LC,cil(.15,.06,24),black,[g.T.x,g.T.y-.06,g.T.z],[0,0,-k*.1]);
    add('copela',LC,ring(.06,.15,.03,24),steel,[g.T.x,g.T.y-.1,g.T.z],[0,0,-k*.1]);});

  /* Barra estabilizadora y bieletas */
  const gE=piece('barra',[0,-.5,-.6]);
  R.estM=M(0x3f4a50,.7,.4); R.estM.userData.propio=true; a.pieces.barra.mats.add(R.estM);
  const ec=barra('barra',gE,.028,R.estM); ec.userData.set(V(-.72,-.18,-.5),V(.72,-.18,-.5));
  R.estArm={}; R.lados.forEach(k=>{R.estArm[k]=barra('barra',gE,.028,R.estM); add('barra',gE,ring(.03,.06,.07,16),rub,[k*.5,-.18,-.5],AX);});
  const gBi=piece('bieletas',[0,.2,-.3]);
  R.biel={}; R.lados.forEach(k=>{R.biel[k]=barra('bieletas',L('bieletas',gBi,k),.016,steel);});

  /* Cremallera: carcasa fija, barra que se desliza y piñón */
  const gK=piece('cremallera',[0,.1,-.9]);
  add('cremallera',gK,cil(.05,1.0,18),M(0x9aa5ab,.7,.35),[0,.05,-.36],AX);
  add('cremallera',gK,cil(.07,.18,16),M(0x9aa5ab,.7,.35),[.35,.12,-.36]);
  R.lados.forEach(k=>TRN.fuelle(a,'cremallera',gK,k>0?.5:-.66,.16,k>0?.05:.035,k>0?.035:.05,rub));
  R.rack=pos(gK,[0,.05,-.36]);
  add('cremallera',R.rack,cil(.022,1.36,10),steel,[0,0,0],AX);
  /* Bieletas y rótulas de dirección */
  const gD=piece('rotulasDir',[0,.4,-.2]);
  R.tie={}; R.tieB={};
  R.lados.forEach(k=>{const LD=L('rotulasDir',gD,k); R.tie[k]=barra('rotulasDir',LD,.02,steel); R.tieB[k]=add('rotulasDir',LD,new THREE.SphereGeometry(.04,12,8),black);});

  /* Columna y volante */
  const gCo=piece('columna',[-.5,.4,0]);
  const C0=V(.35,.2,-.36), C1=V(.35,.75,-.85), C2=V(.35,1.25,-1.35);
  R.col=[TRN.entre(gCo,[C0.x,C0.y,C0.z],[C1.x,C1.y,C1.z]),TRN.entre(gCo,[C1.x,C1.y,C1.z],[C2.x,C2.y,C2.z])];
  R.col.forEach(t=>add('columna',t.spin,cil(.028,t.len,12),steel,[t.len/2,0,0],AX));
  TRN.cruceta(a,'columna',pos(R.col[1].spin,[0,0,0]),M(0xc9b27a,.7,.35),dark);
  add('columna',R.col[1].spin,cil(.06,.35,16),black,[R.col[1].len-.2,0,0],AX);
  const gV=piece('volante',[-.6,.7,-.3]);
  R.vol=TRN.entre(gV,[C2.x,C2.y,C2.z],[C2.x,C2.y+.08,C2.z-.08]);
  const tor=new THREE.TorusGeometry(.32,.03,10,40); tor.rotateY(Math.PI/2);
  add('volante',R.vol.spin,tor,black,[.06,0,0]);
  add('volante',R.vol.spin,cil(.09,.08,20),black,[.02,0,0],AX);
  [0,1,2].forEach(j=>{const t=Math.PI/2+j*2*Math.PI/3+(j?0:0); add('volante',R.vol.spin,new THREE.BoxGeometry(.03,.3,.04),black,[.05,Math.cos(t+Math.PI)*.16,Math.sin(t+Math.PI)*.16],[t,0,0]);});

  /* Ruedas */
  const gW=piece('rueda',[0,0,0]);
  R.lados.forEach(k=>{const c=esquina(L('rueda',gW,k),k,true), g=R.G[k]; TRN.rueda(a,'rueda',pos(c,[g.wheel.x+k*.04,0,0]),.5,.36,k);});

  a.su={vol:0,volT:0,s:0,h:{1:0,[-1]:0},hv:{1:0,[-1]:0},road:{1:0,[-1]:0},bache:[],gastado:false,tw:0};
},

mandos(a,dock){
  const su=a.su;
  dock.classList.add('dock-t');
  dock.innerHTML=`<label for="volS">Volante <b id="volSV">Recto</b></label>
    <input type="range" id="volS" min="-100" max="100" value="0" aria-label="Volante, de izquierda a derecha">
    <div class="btns"><button type="button" id="bI">Bache izq.</button><button type="button" id="bA">Bache</button><button type="button" id="gas" aria-pressed="false">Amortiguador gastado</button></div>`;
  const q=s=>dock.querySelector(s);
  q('#volS').addEventListener('input',e=>{const v=+e.target.value; su.volT=Math.abs(v)<4?0:v/100;
    q('#volSV').textContent=Math.abs(v)<4?'Recto':(v<0?'Izquierda ':'Derecha ')+Math.round(Math.abs(v)*5.4)+'°';});
  const t0=()=>performance.now()/1000;
  q('#bI').addEventListener('click',()=>{su.bache.push({k:1,t:t0()}); SND.golpe(.45);});
  q('#bA').addEventListener('click',()=>{su.bache.push({k:1,t:t0()}); su.bache.push({k:-1,t:t0()}); SND.golpe(.6);});
  q('#gas').addEventListener('click',e=>{su.gastado=!su.gastado; e.currentTarget.classList.toggle('on',su.gastado); e.currentTarget.setAttribute('aria-pressed',String(su.gastado));
    a.toast(su.gastado?'Amortiguadores gastados: casi no frenan el rebote':'Amortiguadores en buen estado');});
},

animar(a,dt,now){
  const R=a.R, su=a.su, est=a.estado, V=(x,y,z)=>new THREE.Vector3(x,y,z);
  // Volante → cremallera → ángulos de rueda (Ackermann)
  su.s+=(su.volT-su.s)*Math.min(1,dt*5);
  const w=TRN.cinem(10,su.s), ang={1:w.ai,[-1]:w.ad};
  // Carretera: un bache es un escalón de 0,7 s; la rueda sigue con muelle y amortiguador
  su.bache=su.bache.filter(b=>now-b.t<.7);
  const om=2*Math.PI*1.6, z=su.gastado?.05:.38;
  R.lados.forEach(k=>{
    const on=su.bache.some(b=>b.k===k && now-b.t<.18);
    const r=on?.16:0, rv=(r-su.road[k])/Math.max(dt,1e-3); su.road[k]=r;
    const acc=-om*om*(su.h[k]-r)-2*z*om*(su.hv[k]-rv*.15);
    su.hv[k]+=acc*dt; su.h[k]+=su.hv[k]*dt; su.h[k]=Math.max(-.12,Math.min(.22,su.h[k]));
  });
  R.lados.forEach(k=>{
    const g=R.G[k], h=su.h[k], q=new THREE.Quaternion().setFromAxisAngle(g.ax,ang[k]);
    const tr=p=>p.clone().sub(g.BJ).applyQuaternion(q).add(g.BJ).add(V(0,h,0));
    R.esq[k].forEach(e=>{e.o.position.copy(g.BJ).add(V(0,h,0)); e.o.quaternion.copy(e.conGiro?q:new THREE.Quaternion());});
    const bj=g.BJ.clone().add(V(0,h,0));
    g.piv.forEach((p,j)=>R.trap[k][j].userData.set(p,bj));
    const seat=tr(g.seat), top=g.T.clone().sub(g.ax.clone().multiplyScalar(.1)), d=top.clone().sub(seat);
    const mu=R.muelle[k]; mu.position.copy(seat); mu.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize()); mu.scale.set(1,d.length(),1);
    const bp=tr(g.bielP), ee=V(k*.9,bp.y-.5,-.22);
    R.biel[k].userData.set(ee,bp); R.estArm[k].userData.set(V(k*.72,-.18,-.5),ee);
    const xr=su.s*.1, inner=V(k*.68+xr,.05,-.36), outer=tr(g.armEnd);
    R.tie[k].userData.set(inner,outer); R.tieB[k].position.copy(outer);
  });
  R.rack.position.x=su.s*.1;
  const volDeg=su.s*540;
  const thC=-volDeg*Math.PI/180; R.col.forEach(t=>t.spin.rotation.x=thC); R.vol.spin.rotation.x=thC;
  // Barra estabilizadora: se retuerce si un lado sube más que el otro
  const tw=Math.abs(su.h[1]-su.h[-1]); su.tw+=(tw-su.tw)*Math.min(1,dt*8);
  R.estM.emissive.setHex(est.selected==='barra'?0xff7a10:0xff6a00); R.estM.emissiveIntensity=est.selected==='barra'?.4:Math.min(.7,su.tw*5);
  const deg=x=>Math.round(x*180/Math.PI)+'°';
  const mm=h=>Math.round(h*620)+' mm';
  const rows=[['Volante',Math.round(Math.abs(volDeg))+'°'+(Math.abs(volDeg)<2?'':(volDeg<0?' izq.':' dcha.')),''],
    ['Rueda izq.',deg(Math.abs(w.ai)),''],['Rueda dcha.',deg(Math.abs(w.ad)),''],
    ['Recorrido izq.',mm(su.h[1]),Math.abs(su.h[1])>.03?'warn':''],['Recorrido dcha.',mm(su.h[-1]),Math.abs(su.h[-1])>.03?'warn':''],
    ['Amortiguador',su.gastado?'Gastado':'Bien',su.gastado?'bad':'ok']];
  if(su.tw>.03) rows.push(['Estabilizadora','Retorciéndose','warn']);
  return rows;
}
};
