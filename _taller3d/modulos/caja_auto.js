/* Taller 3D de la caja automática de convertidor: convertidor de par (impulsor, turbina, estator con rueda libre y
   embrague de anulación), bomba, tres trenes epicicloidales en serie con sus embragues y frenos multidisco, cuerpo de
   válvulas, eje de salida y trinquete de aparcamiento. 4 marchas y R. Eje a lo largo de X: motor en −X. */
window.TALLER = {
clave:'taller3d-caja-auto-v1',
textos:{
  sist:'la caja automática', montado:'¡Caja automática montada!', desmontado:'¡Caja automática desmontada!',
  intro:'Caja automática con convertidor de par y trenes epicicloidales. No hay pedal de embrague: el convertidor une el motor y la caja con aceite, y las marchas salen de frenar o unir piezas de los trenes con embragues y frenos de discos. Pon D y acelera: verás qué elementos se aplican en cada marcha.',
  ayuda:'Con el freno pisado en D el coche está parado y el motor no se cala: el convertidor patina. Acelera desde parado y mira cómo el convertidor <b>multiplica el par</b>; a velocidad se <b>anula</b> y gira todo junto. Activa <b>Cámara lenta</b> para ver los cambios.',
  retoMontar:'Solo queda la carcasa de la caja.'
},
CAT:{
  conv:{label:'Convertidor de par',color:'#ff8a1f',risk:'El convertidor pesa y está lleno de aceite: sácalo recto y en horizontal, con bandeja. Al montarlo, gíralo hasta notar que engrana con la bomba: si no entra del todo, al atornillar la caja se rompe la bomba.'},
  trenes:{label:'Trenes y elementos',color:'#5fd3e6',risk:'Los paquetes de discos se montan en orden y empapados en el aceite de la caja. Mide la holgura de cada paquete con galgas: si no es la correcta, patina o cambia a golpes.'},
  mando:{label:'Mando hidráulico',color:'#ffd04a',risk:'Desconecta la batería antes de soltar el cuerpo de válvulas. Trabaja muy limpio: una mota de suciedad agarrota una válvula. Usa solo el aceite que indica el fabricante.'},
  salida:{label:'Carcasa y salida',color:'#c3ccd0',risk:'Pon calzos a las ruedas: con la caja abierta el trinquete de aparcamiento no sujeta el coche.'}
},
P:{
  carcasa:{name:'Carcasa',cat:'salida',fn:'Envuelve la caja, guarda el aceite y sujeta los discos de los frenos, que van estriados en ella.',dato:'Aquí es la referencia. El nivel de aceite se revisa en caliente y con el motor en marcha, según el fabricante.'},
  impulsor:{name:'Impulsor (bomba del convertidor)',cat:'conv',fn:'Va soldado a la tapa del convertidor y gira con el motor. Sus álabes lanzan el aceite hacia la turbina.',dato:'Con su buje mueve también la bomba de aceite de la caja.'},
  turbina:{name:'Turbina',cat:'conv',fn:'Recibe el aceite que lanza el impulsor y gira con él. Está unida al eje de entrada de la caja. Con el coche parado y una marcha metida, la turbina está quieta y el impulsor gira: por eso el motor no se cala.',dato:'La diferencia de giro entre impulsor y turbina es el deslizamiento del convertidor.'},
  estator:{name:'Estator (reactor)',cat:'conv',fn:'Rueda de álabes entre turbina e impulsor, montada sobre una rueda libre. A pocas vueltas de la turbina se queda quieto y desvía el aceite: así el convertidor multiplica el par hasta unas dos veces. Cuando la turbina se acerca al impulsor, gira libre.',dato:'Con la rueda libre patinando, el coche arranca muy flojo pero a velocidad va bien. Agarrotada, el coche corre poco y el aceite se calienta.'},
  anulacion:{name:'Embrague de anulación',cat:'conv',fn:'Disco que une la turbina con la tapa del convertidor a velocidad de crucero. Así se acaba el deslizamiento y se ahorra combustible.',dato:'Si no cierra, a 100 km/h el motor va unas 300 rpm más alto y el aceite se calienta. Si no abre, el motor se cala al parar.'},
  bombaAceite:{name:'Bomba de aceite',cat:'mando',fn:'La mueve el impulsor. Da la presión para aplicar embragues y frenos, para el convertidor y para lubricar.',dato:'Gastada, los cambios tardan y la caja tarda en coger la D o la R en frío. Zumba con el motor, incluso en P.'},
  trenA:{name:'Tren epicicloidal A',cat:'trenes',fn:'Planetario, satélites, portasatélites y corona. Entra por la corona y sale por el portasatélites. Con el planetario frenado reduce (×1,7); con el embrague que lo une al portasatélites va directo.',dato:'Si una pieza del tren se frena o se une a otra, cambia la relación: así salen las marchas sin desplazar ruedas.'},
  trenB:{name:'Tren epicicloidal B',cat:'trenes',fn:'Igual que el A pero con otra relación (×1,35). Recibe en su corona lo que sale del tren A.',dato:'Combinando A y B, reduciendo o directos, salen las cuatro marchas.'},
  trenC:{name:'Tren epicicloidal C (marcha atrás)',cat:'trenes',fn:'Entra por el planetario y sale por la corona. Con su embrague va directo; con el portasatélites frenado, la corona gira al revés: la marcha atrás.',dato:'En marcha atrás el par es alto: si su freno patina, la R falla la primera.'},
  embragues:{name:'Embragues multidisco',cat:'trenes',fn:'Tres paquetes de discos en aceite, uno por tren. Al aplicarlos con presión unen dos piezas del tren y lo hacen girar en bloque (directo).',dato:'Tabla: EA en 3.ª, 4.ª y R; EB en 2.ª y 4.ª; EC en todas las marchas adelante.'},
  frenos:{name:'Frenos multidisco',cat:'trenes',fn:'Tres paquetes de discos que sujetan una pieza de cada tren contra la carcasa.',dato:'Tabla: FA en 1.ª y 2.ª; FB en 1.ª, 3.ª y R; FC solo en R.'},
  cuerpoValvulas:{name:'Cuerpo de válvulas',cat:'mando',fn:'Bloque con las válvulas y electroválvulas que mandan la presión a cada embrague y freno. La centralita decide cuándo cambiar según velocidad y acelerador.',dato:'Con una electroválvula averiada, la caja entra en modo de emergencia (a menudo en 3.ª fija). Tras repararlo se reinician las adaptaciones.'},
  ejeSalida:{name:'Eje de salida',cat:'salida',fn:'Unido a la corona del tren C. Lleva la rueda dentada del aparcamiento y va hacia el diferencial.',dato:'Su retén trasero es un punto típico de fuga de aceite.'},
  aparcamiento:{name:'Trinquete de aparcamiento',cat:'salida',fn:'Uñeta que entra en la rueda dentada del eje de salida al poner la P y bloquea las ruedas.',dato:'No es un freno: con el coche en movimiento no entra y salta. En cuesta, pon primero el freno de mano y luego la P.'}
},
ORDER:['carcasa','impulsor','turbina','estator','anulacion','bombaAceite','trenA','trenB','trenC','embragues','frenos','cuerpoValvulas','ejeSalida','aparcamiento'],
BASE:['carcasa'],
BUILD_OF:{impulsor:'convertidor',turbina:'convertidor',estator:'convertidor',anulacion:'convertidor'},
BUILD:{
  ejeSalida:{name:'Eje de salida',pre:[],why:''},
  aparcamiento:{name:'Trinquete de aparcamiento',pre:['ejeSalida'],why:'El trinquete entra en la rueda dentada del eje de salida: primero el eje.',whyOut:'El trinquete está encajado en la rueda del eje de salida.'},
  trenC:{name:'Tren epicicloidal C',pre:['ejeSalida'],why:'La corona del tren C va unida al eje de salida: primero el eje.',whyOut:'El tren C está unido al eje de salida.'},
  trenB:{name:'Tren epicicloidal B',pre:['trenC'],why:'El portasatélites del B mueve el planetario del C: los trenes se montan desde atrás hacia delante.',whyOut:'El tren B está encajado en el C.'},
  trenA:{name:'Tren epicicloidal A',pre:['trenB'],why:'El portasatélites del A mueve la corona del B: primero el B.',whyOut:'El tren A está encajado en el B.'},
  embragues:{name:'Embragues multidisco',pre:['trenA'],why:'Cada paquete une dos piezas de su tren: tienen que estar los tres trenes.',whyOut:'Los embragues unen piezas de los trenes.'},
  frenos:{name:'Frenos multidisco',pre:['embragues'],why:'Los frenos van por fuera, estriados en la carcasa, rodeando a los embragues.',whyOut:'Los frenos rodean a los embragues.'},
  bombaAceite:{name:'Bomba de aceite',pre:['frenos'],why:'La bomba cierra la caja por delante y lleva los conductos a los elementos: va después de ellos.',whyOut:'La bomba cierra la caja por delante.'},
  cuerpoValvulas:{name:'Cuerpo de válvulas',pre:['embragues','frenos','bombaAceite'],why:'El cuerpo de válvulas reparte la presión de la bomba a embragues y frenos: tienen que estar todos.',whyOut:'El cuerpo de válvulas está conectado a la bomba, los embragues y los frenos.'},
  convertidor:{name:'Convertidor de par',pre:['bombaAceite'],why:'El convertidor es una unidad cerrada que se mete girándola hasta que engrana con la bomba: primero la bomba.',whyOut:'El convertidor tapa la bomba por delante.',ok:'Gíralo hasta notar dos o tres «clics»: el último es cuando engrana con la bomba.'}
},
CASES:[
  {s:'Patina en 3.ª, en 4.ª y en marcha atrás; 1.ª y 2.ª van bien.',ok:['embragues'],hint:'Busca en la tabla el elemento que se aplica justo en esas tres.',ex:'Embrague EA gastado o con su pistón perdiendo: es el único común a 3.ª, 4.ª y R.'},
  {s:'No hay marcha atrás; todas las marchas adelante van bien.',ok:['frenos'],hint:'¿Qué elemento solo trabaja en R?',ex:'Freno FC (portasatélites del tren C) patinando o sin presión.'},
  {s:'A 100 km/h en llano el motor va 300 rpm más alto de lo normal y la caja se calienta.',ok:['anulacion'],hint:'A esa velocidad el convertidor no debería deslizar.',ex:'El embrague de anulación no cierra: el convertidor sigue patinando a velocidad de crucero.'},
  {s:'Arranca muy flojo desde parado, como si tirara poco, pero a partir de 50 km/h va normal.',ok:['estator'],hint:'¿Qué multiplica el par a pocas vueltas?',ex:'Rueda libre del estator patinando: el convertidor ya no multiplica el par al arrancar. Se cambia el convertidor.'},
  {s:'Cambios bruscos y la caja se queda fija en 3.ª; la diagnosis marca una electroválvula.',ok:['cuerpoValvulas'],hint:'¿Quién manda la presión a cada elemento?',ex:'Electroválvula del cuerpo de válvulas averiada: la caja entra en modo de emergencia.'},
  {s:'Con la P puesta, en una cuesta, el coche se mueve un poco y se oye un clac.',ok:['aparcamiento'],hint:'¿Qué bloquea la caja en P?',ex:'Trinquete o rueda de aparcamiento gastados: la uñeta salta. Usa siempre el freno de mano.'},
  {s:'Zumbido que sube con las vueltas del motor incluso en P, y en frío la D tarda en entrar.',ok:['bombaAceite'],hint:'Suena aunque el coche esté parado: gira con el motor.',ex:'Bomba de aceite gastada: da poca presión. Revisa antes el nivel y el filtro.'}
],

vista:{origen:[-.3,.25,0], suelo:-1.0, az:-.5, pol:1.16,
  centro:[0,-.05], tam:2.4,
  despiece:{centro:[0,.6], tam:4.8}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={}; a.R=R; const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), cil=TRN.cil, RY=Math.PI/2, m=.018;
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const marca=(id,g,r,x)=>add(id,g,new THREE.BoxGeometry(.03,.05,.05),M(0xf2f2f2,.2,.5),[x,r,0]);
  const XC=-1.25;
  /* media rosca del convertidor: lado −1 (hacia el motor) o +1 */
  const mediaRosca=(lado)=>{const pts=[]; for(let i=0;i<=16;i++){const t=-Math.PI/2+i/16*Math.PI; pts.push(new THREE.Vector2(.38+.15*Math.sin(t),lado*.15*Math.cos(t)));}
    const g=new THREE.LatheGeometry(pts,40); g.rotateZ(-Math.PI/2); return g;};
  const alabes=(id,g,lado,mat)=>{for(let k=0;k<12;k++){const t=k/12*Math.PI*2; add(id,g,new THREE.BoxGeometry(.13,.14,.01),mat,[lado*.07,Math.cos(t)*.38,Math.sin(t)*.38],[t,0,0]);}};

  /* Carcasa */
  const gC=piece('carcasa',[0,0,-2.2]);
  const cg=new THREE.CylinderGeometry(.75,.75,1.0,36,1,true); cg.rotateZ(Math.PI/2); glass('carcasa',gC,cg,[XC,0,0]);
  const bx=new THREE.CylinderGeometry(.68,.68,2.4,36,1,true); bx.rotateZ(Math.PI/2); glass('carcasa',gC,bx,[.55,0,0]); edges(gC,new THREE.CylinderGeometry(.68,.68,2.4,18,1,true).rotateZ(Math.PI/2),[.55,0,0],null,.25);

  /* Convertidor */
  const gI=piece('impulsor',[-.9,0,0]); R.imp=pos(gI,[XC,0,0]); R.impM=G.mat('impulsor',0x8e989e);
  add('impulsor',R.imp,mediaRosca(1),R.impM,[.02,0,0]); alabes('impulsor',R.imp,1,M(0xb8c0c4,.8,.3));
  const tapa=new THREE.CylinderGeometry(.56,.56,.42,40,1,true); tapa.rotateZ(Math.PI/2);
  add('impulsor',R.imp,tapa,M(0x8fd3e3,.2,.3,{transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}),[-.12,0,0]);
  add('impulsor',R.imp,ring(.06,.56,.03,40),M(0x8fd3e3,.2,.3,{transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}),[-.33,0,0],AX);
  marca('impulsor',R.imp,.55,.0);
  const gT=piece('turbina',[-1.5,1.1,0]); R.tur=pos(gT,[XC,0,0]); R.turM=G.mat('turbina',0xd9a441);
  add('turbina',R.tur,mediaRosca(-1),R.turM,[-.02,0,0]); alabes('turbina',R.tur,-1,M(0xe0b45a,.6,.35)); marca('turbina',R.tur,.52,-.1);
  const gE=piece('estator',[-1.2,-1.0,0]); R.est=pos(gE,[XC,0,0]); R.estM=G.mat('estator',0x5fd3e6);
  add('estator',R.est,ring(.1,.24,.06,28),R.estM,[0,0,0],AX);
  for(let k=0;k<9;k++){const t=k/9*Math.PI*2; add('estator',R.est,new THREE.BoxGeometry(.06,.1,.015),R.estM,[0,Math.cos(t)*.29,Math.sin(t)*.29],[t,.5,0]);}
  const gL=piece('anulacion',[-2.2,0,0]); R.anu=pos(gL,[XC-.26,0,0]); R.anuM=G.mat('anulacion',0xc9b27a,.3,.7);
  add('anulacion',R.anu,ring(.08,.5,.03,40),R.anuM,[0,0,0],AX); marca('anulacion',R.anu,.48,0);
  R.anuX=XC-.26;

  /* Bomba de aceite */
  const gB=piece('bombaAceite',[-.6,1.2,0]);
  add('bombaAceite',gB,cil(.5,.14,32),M(0x6e787e,.6,.45),[-.6,0,0],AX);
  R.bo=pos(gB,[-.6,0,0]); add('bombaAceite',R.bo,ENG.gearGeo(14,.03,.16,.06),M(0xb8c0c4,.8,.3),[0,0,0],[0,RY,0]);

  /* Trenes epicicloidales: planetario, satélites, portasatélites y corona */
  const TR={A:{x:-.15,zs:28,zp:6,zr:40,col:0xff8a1f},B:{x:.45,zs:14,zp:13,zr:40,col:0x5fd3e6},C:{x:1.05,zs:20,zp:10,zr:40,col:0xd2d9dc}};
  R.tr={};
  Object.entries(TR).forEach(([k,s])=>{
    const id='tren'+k, g=piece(id,k==='A'?[-.1,1.5,0]:k==='B'?[.2,2.2,0]:[.5,2.9,0]);
    const sun=pos(g,[s.x,0,0]), car=pos(g,[s.x,0,0]), rng=pos(g,[s.x,0,0]);
    const sm=G.mat(id,s.col), pm=G.mat(id,0xb8c0c4), rm=G.mat(id,0x8e989e);
    add(id,sun,ENG.gearGeo(s.zs,m,.1,.04),sm,[0,0,0],[0,RY,0]); marca(id,sun,m*s.zs/2-.04,.06);
    const rP=m*(s.zs+s.zp)/2, sats=[];
    add(id,car,ring(.05,rP+.02,.02,28),dark,[.08,0,0],AX);
    for(let j=0;j<3;j++){const t=j/3*Math.PI*2, p=pos(car,[0,Math.cos(t)*rP,Math.sin(t)*rP]);
      add(id,p,ENG.gearGeo(s.zp,m,.1,.01),pm,[0,0,0],[0,RY,0]); add(id,p,new THREE.BoxGeometry(.03,.02,.02),M(0xf2f2f2,.2,.5),[.06,m*s.zp/2-.02,0]); sats.push(p);}
    const rIn=m*s.zr/2;
    add(id,rng,ring(rIn+.012,rIn+.06,.1,48),rm,[0,0,0],AX);
    for(let j=0;j<s.zr;j++){const t=j/s.zr*Math.PI*2; add(id,rng,new THREE.BoxGeometry(.1,.022,.014),rm,[0,Math.cos(t)*(rIn+.006),Math.sin(t)*(rIn+.006)],[t,0,0]);}
    marca(id,rng,rIn+.06,.06);
    R.tr[k]={...s,sun,car,rng,sats,sm,pm,rm,thS:0,thC:0,thR:0,thP:0};
  });
  // uniones: entrada a la corona A, portasatélites A → corona B, portasatélites B → planetario C, corona C → salida
  add('trenA',R.tr.A.rng,ring(.05,.43,.02,36),dark,[-.08,0,0],AX);
  add('trenB',R.tr.B.rng,new THREE.CylinderGeometry(.43,.43,.5,36,1,true).rotateZ(Math.PI/2),M(0x6e787e,.6,.45,{side:THREE.DoubleSide,transparent:true,opacity:.35,depthWrite:false}),[-.3,0,0]);
  add('trenC',R.tr.C.sun,cil(.04,.6,10),steel,[-.3,0,0],AX);

  /* Embragues y frenos: un paquete de discos de cada en cada tren */
  R.el={};
  const gEm=piece('embragues',[0,-1.3,.9]), gFr=piece('frenos',[0,-1.3,-1.0]);
  Object.entries(TR).forEach(([k,s])=>{
    const ce=pos(gEm,[s.x+.17,0,0]), me=M(0x5fd3e6,.5,.45); me.emissive=new THREE.Color(0x5fd3e6);
    for(let j=0;j<4;j++) add('embragues',ce,ring(.26,.33,.012,36),j%2?me:M(0xc8d0d4,.85,.3),[j*.022,0,0],AX);
    const cf=pos(gFr,[s.x-.17,0,0]), mf=M(0xff8a1f,.5,.45); mf.emissive=new THREE.Color(0xff6a00);
    for(let j=0;j<4;j++) add('frenos',cf,ring(.52,.62,.012,40),j%2?mf:M(0xc8d0d4,.85,.3),[j*.022,0,0],AX);
    R.el['E'+k]={g:ce,m:me,p:0}; R.el['F'+k]={g:cf,m:mf,p:0};
  });

  /* Eje de salida con la rueda de aparcamiento, y el trinquete */
  const gS=piece('ejeSalida',[1.3,0,0]);
  R.sal=pos(gS,[0,0,0]); R.salM=G.mat('ejeSalida',0xb8c0c4);
  add('ejeSalida',R.sal,cil(.05,.9,12),steel,[1.55,0,0],AX);
  add('ejeSalida',R.sal,ring(.05,.43,.02,36),dark,[1.13,0,0],AX);
  add('ejeSalida',R.sal,ENG.gearGeo(18,.025,.08,.05),R.salM,[1.55,0,0],[0,RY,0]); marca('ejeSalida',R.sal,.2,1.6);
  const gP=piece('aparcamiento',[1.3,.9,0]);
  R.tri=pos(gP,[1.55,.5,0]); add('aparcamiento',R.tri,new THREE.BoxGeometry(.07,.28,.06),M(0xff8a1f,.4,.45),[0,-.12,0]);
  add('aparcamiento',gP,cil(.02,.2,8),steel,[1.55,.5,0],AX);

  /* Cuerpo de válvulas */
  const gV=piece('cuerpoValvulas',[0,-1.1,0]);
  add('cuerpoValvulas',gV,new THREE.BoxGeometry(1.6,.18,.6),M(0x6e787e,.6,.45),[.4,-.82,0]);
  for(let k=0;k<6;k++) add('cuerpoValvulas',gV,cil(.035,.22,10),M(0x2b3238,.4,.5),[-.2+k*.25,-.72,.3],[Math.PI/2,0,0]);
  add('cuerpoValvulas',gV,new THREE.BoxGeometry(.25,.1,.16),M(0x14181b,.2,.6),[1.05,-.7,-.15]);

  a.at={thr:.35,v:0,sel:'P',g:1,sh:null,freno:false,lenta:false,rpm:750,wt:0,lock:0,tr:1,th:{e:0,t:0,st:0,o:0}};
},

mandos(a,dock){
  const t=a.at;
  dock.classList.add('dock-t');
  dock.innerHTML=`<label for="acel">Acelerador <b id="acelVal">35 %</b></label>
    <input type="range" id="acel" min="0" max="100" value="35" aria-label="Acelerador">
    <div class="btns">${['P','R','N','D'].map(s=>`<button type="button" data-s="${s}">${s}</button>`).join('')}
      <button type="button" data-b="freno">Freno</button><button type="button" data-b="lenta">Cámara lenta</button></div>`;
  const q=s=>dock.querySelector(s);
  q('#acel').addEventListener('input',e=>{t.thr=e.target.value/100; q('#acelVal').textContent=e.target.value+' %';});
  const marcar=()=>{dock.querySelectorAll('[data-s]').forEach(b=>{const on=b.dataset.s===t.sel; b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on));});
    [['freno',t.freno],['lenta',t.lenta]].forEach(([id,on])=>{const b=q(`[data-b="${id}"]`); b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on));});};
  dock.querySelectorAll('[data-s]').forEach(b=>b.addEventListener('click',()=>{
    const s=b.dataset.s;
    if((s==='P'||s==='R'||(t.sel==='R'&&s==='D')) && t.v>3){ a.toast(s==='P'?'La P no entra en marcha: el trinquete saltaría. Para el coche.':'Para el coche antes de cambiar de sentido.',true); return; }
    if((s==='D'||s==='R') && !t.freno && t.sel!=='D' && t.sel!=='R' && t.v<1) a.toast('Consejo: pisa el freno al meter D o R desde parado.');
    t.sel=s; t.sh=null; if(s==='D') t.g=1;
    a.toast({P:'P: trinquete de aparcamiento metido',R:'R: EA, FB y FC aplicados',N:'N: la salida queda libre',D:'D: 1.ª con FA, FB y EC'}[s]);
    marcar();}));
  dock.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.b; if(id==='freno') t.freno=!t.freno; else { t.lenta=!t.lenta; a.toast(t.lenta?'Cámara lenta':'Velocidad normal'); } marcar();}));
  marcar();
},

animar(a,dt,now){
  const R=a.R, t=a.at, est=a.estado, th=t.th, TRs=R.tr;
  const d=dt*est.omega*(t.lenta?.2:1);
  // Tabla de elementos aplicados y relaciones de cada tren
  const TAB={1:['FA','FB','EC'],2:['FA','EB','EC'],3:['EA','FB','EC'],4:['EA','EB','EC'],R:['EA','FB','FC'],N:['FA','FB'],P:['FA','FB']};
  const rd=s=>(s.zs+s.zr)/s.zr;
  const rel=g=>{const e=TAB[g]; let r=1; if(e.includes('FA')) r*=rd(TRs.A); if(e.includes('FB')) r*=rd(TRs.B); if(e.includes('FC')) r*=-TRs.C.zr/TRs.C.zs; return r;};
  const FINAL=4.4;
  // Cambio automático según velocidad y acelerador
  if(t.sel==='D' && !t.sh){
    const sube=[0,14+32*t.thr,30+48*t.thr,46+60*t.thr][t.g], baja=[0,0,8+18*t.thr,22+30*t.thr,36+40*t.thr][t.g];
    if(t.g<4 && t.v>sube) t.sh={de:t.g,a:t.g+1,p:0}; else if(t.g>1 && t.v<baja) t.sh={de:t.g,a:t.g-1,p:0};
  }
  const gNow=t.sel==='D'?t.g:t.sel;
  let aplic=new Set(TAB[gNow]||[]);
  let rT=(t.sel==='D'||t.sel==='R')?rel(gNow)*FINAL:0;
  if(t.sh){ t.sh.p+=d/.5; const s=Math.min(1,t.sh.p), r0=rel(t.sh.de), r1=rel(t.sh.a); rT=(r0+(r1-r0)*s)*FINAL;
    aplic=new Set([...TAB[t.sh.de].filter(e=>TAB[t.sh.a].includes(e)||s<.5),...TAB[t.sh.a].filter(e=>s>.35)]);
    if(t.sh.p>=1){ t.g=t.sh.a; t.sh=null; } }
  const wo=TRN.rpmDe(t.v)*(t.sel==='R'?-1:1);
  const enMarcha=(t.sel==='D'||t.sel==='R');
  const wtGear=enMarcha?Math.abs(wo)*Math.abs(rT):0;
  // Convertidor: deslizamiento, multiplicación de par y anulación
  const lockT=(t.sel==='D' && t.g>=3 && t.v>55 && t.thr<.75 && !t.sh)?1:0; t.lock+=(lockT-t.lock)*Math.min(1,dt*3);
  const base=750+t.thr*2000;
  if(enMarcha){ t.wt=wtGear; const libre=Math.max(base,t.wt*(1.04+.12*t.thr)); t.rpm+=((t.wt*t.lock+libre*(1-t.lock))-t.rpm)*Math.min(1,dt*5); }
  else { t.rpm+=(750+t.thr*5000-t.rpm)*Math.min(1,dt*4); t.wt+=(t.rpm*.92-t.wt)*Math.min(1,dt*2); }
  const sr=t.rpm>1?t.wt/t.rpm:0;
  t.tr=t.lock>.5?1:1+1.1*Math.max(0,1-sr/.85);
  let acc=0;
  if(enMarcha){ const par=t.rpm>6000?0:1; acc=t.thr*Math.abs(rT)*t.tr*.75*par; if(t.thr<.03 && t.v<8 && !t.freno) acc=1.3; if(t.thr<.03 && t.v>=8) acc=-Math.abs(rT)*.05; }
  const roz=t.v>0?.25+.00045*t.v*t.v:0;
  t.v=Math.max(0,t.v+(acc-roz-(t.freno&&t.v>0?30:0))*d);
  if(t.sel==='P') t.v=Math.max(0,t.v-30*d);
  // Giro de cada pieza (fórmula de Willis en cada tren)
  const W=(s,{sun,car,ring})=>{ if(sun==null) sun=(car*(s.zs+s.zr)-ring*s.zr)/s.zs; else if(car==null) car=(sun*s.zs+ring*s.zr)/(s.zs+s.zr); else if(ring==null) ring=(car*(s.zs+s.zr)-sun*s.zs)/s.zr; return {sun,car,ring}; };
  let wA,wB,wC;
  if(enMarcha||t.sh){
    const E=aplic;
    wC=E.has('EC')?{sun:wo,car:wo,ring:wo}:(E.has('FC')?W(TRs.C,{car:0,ring:wo}):{sun:0,car:0,ring:wo});
    wB=E.has('EB')?{sun:wC.sun,car:wC.sun,ring:wC.sun}:W(TRs.B,{sun:0,car:wC.sun});
    wA=E.has('EA')?{sun:wB.ring,car:wB.ring,ring:wB.ring}:W(TRs.A,{sun:0,car:wB.ring});
  } else {
    wA=W(TRs.A,{sun:0,ring:t.wt}); wB=W(TRs.B,{sun:0,ring:wA.car});
    wC=t.sel==='P'?W(TRs.C,{sun:wB.car,ring:0}):W(TRs.C,{sun:wB.car,ring:wo});
  }
  const k=d*.5;
  [['A',wA],['B',wB],['C',wC]].forEach(([n,w])=>{const s=TRs[n];
    s.thS+=TRN.rad(w.sun)*k; s.thC+=TRN.rad(w.car)*k; s.thR+=TRN.rad(w.ring)*k; s.thP+=TRN.rad((w.ring-w.car)*s.zr/s.zp)*k;
    s.sun.rotation.x=s.thS; s.car.rotation.x=s.thC; s.rng.rotation.x=s.thR; s.sats.forEach(p=>p.rotation.x=s.thP);});
  th.e+=TRN.rad(t.rpm)*k; th.t+=TRN.rad(t.wt)*k; th.o+=TRN.rad(wo)*k;
  R.imp.rotation.x=th.e; R.bo.rotation.x=th.e; R.tur.rotation.x=th.t;
  R.anu.rotation.x=t.lock>.5?th.e:th.t; R.anu.position.x=R.anuX-.03*t.lock;
  const libreEst=sr>.85; if(libreEst) th.st+=TRN.rad(t.wt)*k; R.est.rotation.x=th.st;
  R.sal.rotation.x=th.o;
  R.tri.rotation.z+=(((t.sel==='P')?0:.5)-R.tri.rotation.z)*Math.min(1,dt*6);
  // Elementos aplicados: se iluminan y se aprietan
  Object.entries(R.el).forEach(([n,e])=>{e.p+=((aplic.has(n)?1:0)-e.p)*Math.min(1,d*10); e.m.emissiveIntensity=e.p*.7; e.g.position.x=(e.g.userData.x0??(e.g.userData.x0=e.g.position.x))-(n[0]==='E'?-.015:.015)*e.p;});
  if(est.selected==='embragues') Object.keys(R.el).forEach(n=>{if(n[0]==='E') R.el[n].m.emissiveIntensity=.5;});
  if(est.selected==='frenos') Object.keys(R.el).forEach(n=>{if(n[0]==='F') R.el[n].m.emissiveIntensity=.5;});
  // Flujo del par
  const f=new Set();
  if(enMarcha && t.thr>.03){ f.add(R.impM); f.add(R.turM); if(!libreEst&&t.lock<.5) f.add(R.estM); if(t.lock>.5) f.add(R.anuM);
    ['A','B','C'].forEach(n=>{const s=TRs[n]; f.add(s.rm); f.add(s.pm); if(!(aplic.has('F'+n)&&n!=='C')) f.add(s.sm);}); f.add(R.salM); }
  R.G.update(f,now);
  SND.motor(t.rpm,t.thr,est.omega>.3);
  SND.tono('bomba',t.rpm/60*7,Math.min(.012,t.rpm/6000*.012)*est.omega,'triangle');
  SND.tono('planet',Math.abs(wo*Math.abs(rT))/60*28,Math.min(.018,t.v/100*.018)*est.omega,'sine');
  const nom={1:'1.ª',2:'2.ª',3:'3.ª',4:'4.ª'};
  const mar=t.sel==='D'?(t.sh?nom[t.sh.de]+' → '+nom[t.sh.a]:'D · '+nom[t.g]):t.sel;
  const desl=Math.round(Math.max(0,1-sr)*100);
  return [['Velocidad',TRN.kmh(t.v),''],['Motor',TRN.fmtRpm(t.rpm),t.rpm>5800?'bad':''],['Selector',mar,t.sh?'warn':''],
    ['Turbina',TRN.fmtRpm(t.wt),''],
    ['Convertidor',t.lock>.5?'Anulado':(enMarcha?'Desliza '+desl+' %':'Libre'),t.lock>.5?'ok':(desl>40&&enMarcha?'warn':'')],
    ['Par ×',t.tr.toFixed(2).replace('.',','),t.tr>1.3?'warn':''],
    ['Aplicados',[...aplic].sort().join(' · ')||'—','cool']];
}
};
