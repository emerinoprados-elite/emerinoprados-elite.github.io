/* Taller 3D de la caja de cambios de ejes paralelos: tres ejes (primario, intermediario y secundario),
   sin diferencial dentro (va aparte, en el puente trasero o en un grupo independiente);
   6 marchas sincronizadas con 4ª directa y marcha atrás sincronizada con piñón intermedio.
   Primario y secundario en y=0, intermediario debajo. */
window.TALLER = {
clave:'taller3d-caja-tres-ejes-v1',
textos:{
  sist:'la caja de cambios', montado:'¡Caja montada!', desmontado:'¡Caja desmontada!',
  intro:'Caja de ejes paralelos de tres ejes: el primario mueve al intermediario por la toma constante y el intermediario mueve los piñones del secundario, que sale en línea con el primario. No lleva el diferencial dentro. Cambia de marcha con la palanca: los piñones que transmiten el par se iluminan.',
  ayuda:'Fíjate en que el <b>intermediario</b> gira siempre. En <b>4ª (directa)</b> el sincronizador une el primario con el secundario, la relación es 1 : 1 y el intermediario gira sin carga. En 5ª y 6ª el secundario gira más rápido que el motor (superdirectas).',
  retoMontar:'La caja está despiezada y solo queda la carcasa en su sitio.'
},
CAT:{
  ejes:{label:'Ejes y piñones',color:'#ff8a1f',risk:'Los piñones tienen cantos vivos y pesan: usa guantes. Para sacar y meter rodamientos y piñones usa la prensa y los extractores, con gafas.'},
  mando:{label:'Mando del cambio',color:'#5fd3e6',risk:'Las bolas y muelles del enclavamiento y las chavetas de los sincronizadores saltan al desmontar: tápalos y usa gafas.'},
  carcasa:{label:'Carcasa',color:'#c3ccd0',risk:'La caja pesa mucho: muévela con grúa o gato de transmisión. El aceite usado es residuo peligroso.'}
},
P:{
  carcasa:{name:'Carcasa',cat:'carcasa',
    fn:'Sujeta los tres ejes con sus rodamientos y guarda el aceite que lubrica piñones y sincronizadores.',
    dato:'Revisa grietas y alojamientos de rodamientos. El nivel de aceite llega al borde del tapón de llenado.'},
  primario:{name:'Eje primario',cat:'ejes',
    fn:'Recibe el giro del embrague. Su piñón de toma constante está siempre engranado con el intermediario y lleva al lado la corona de acoplamiento de la 4ª directa.',
    dato:'Su punta entra en el secundario con un cojinete de agujas: los dos ejes están en línea pero giran a distinta velocidad salvo en directa.'},
  intermediario:{name:'Eje intermediario',cat:'ejes',
    fn:'Es un tren de piñones fijos que gira siempre que gira el primario. Cada uno de sus piñones está siempre engranado con un piñón loco del secundario.',
    dato:'También se llama tren fijo. Como en directa gira sin carga, un ruido que desaparece en 4ª apunta a él o a la toma constante.'},
  secundario:{name:'Eje secundario',cat:'ejes',
    fn:'Es el eje de salida, en línea con el primario. Lleva los piñones locos y los bujes de los sincronizadores.',
    dato:'Revisa las pistas de las jaulas de agujas y las estrías de los bujes. Su brida trasera va al árbol de transmisión y de ahí al diferencial, que en esta caja va fuera.'},
  pinones:{name:'Piñones locos',cat:'ejes',
    fn:'Son los piñones del secundario: 1ª, 2ª, 3ª, 5ª, 6ª y marcha atrás. Giran libres sobre jaulas de agujas hasta que su sincronizador los une al eje.',
    dato:'Cada uno lleva su cono de sincronización y su corona de dientes de acoplamiento. Revisa dientes, conos y jaulas.'},
  sincros:{name:'Sincronizadores',cat:'mando',
    fn:'Cada uno tiene un buje fijo al eje, tres chavetas, un desplazable y anillos de bronce. Al meter la marcha, el anillo roza contra el cono del piñón hasta igualar velocidades; entonces el desplazable pasa y engrana con los dientes de acoplamiento.',
    dato:'Hay cuatro: 3ª-4ª (el de 4ª acopla con el primario), 1ª-2ª, marcha atrás y 5ª-6ª. Mide la holgura entre anillo y cono: si baja del mínimo, la marcha rasca.'},
  marchaAtras:{name:'Piñón intermedio de marcha atrás',cat:'ejes',
    fn:'Gira en su propio eje, siempre engranado entre el piñón de R del intermediario y el piñón loco de R del secundario, e invierte el giro.',
    dato:'Revisa su eje y su casquillo. La R está sincronizada, pero su anillo no la deja entrar con el coche rodando hacia delante.'},
  horquillas:{name:'Horquillas y barras',cat:'mando',
    fn:'Cada horquilla abraza la garganta de un desplazable y lo mueve. Van sujetas a las barras selectoras, que mueve la palanca.',
    dato:'Las barras llevan bolas y muelles para fijar cada posición y un enclavamiento para que no entren dos marchas a la vez. Mide el desgaste de los patines de las horquillas.'},
  rodamientos:{name:'Rodamientos',cat:'ejes',
    fn:'Sujetan los ejes en la carcasa y les dejan girar con poco rozamiento.',
    dato:'Se montan a presión con útil. Un zumbido en punto muerto con el embrague suelto suele ser del primario o del intermediario.'},
  palanca:{name:'Palanca de cambios',cat:'mando',
    fn:'Con un movimiento elige la barra (de lado) y con el otro mete la marcha (adelante o atrás).',
    dato:'En esta caja va directa sobre la tapa, como en muchos coches de propulsión trasera y camiones. Revisa la rótula y su guardapolvo.'}
},
ORDER:['carcasa','primario','intermediario','secundario','pinones','sincros','marchaAtras','horquillas','rodamientos','palanca'],
BASE:['carcasa'],
BUILD:{
  intermediario:{name:'Eje intermediario',pre:[],why:''},
  marchaAtras:{name:'Piñón intermedio de marcha atrás',pre:['intermediario'],why:'El piñón intermedio de R está siempre engranado con el piñón de R del intermediario: primero va el intermediario.'},
  primario:{name:'Eje primario',pre:['intermediario'],why:'La toma constante del primario engrana con el intermediario: el intermediario tiene que estar ya en la carcasa.'},
  secundario:{name:'Eje secundario',pre:[],why:''},
  pinones:{name:'Piñones locos',pre:['secundario'],why:'Los piñones locos van sobre el secundario con sus jaulas de agujas: primero el eje.'},
  sincros:{name:'Sincronizadores',pre:['pinones'],why:'Cada sincronizador va entre dos piñones, con sus anillos apoyados en los conos: los piñones van antes.'},
  rodamientos:{name:'Rodamientos y tapas',pre:['primario','sincros'],why:'Los rodamientos y sus tapas fijan en la carcasa los ejes ya armados, con la punta del primario metida en el secundario.',
        whyOut:'Mientras los rodamientos y sus tapas sujeten los ejes, no sale nada de dentro.'},
  horquillas:{name:'Horquillas y barras',pre:['sincros'],why:'Cada horquilla abraza la garganta de su desplazable: los sincronizadores tienen que estar ya en el secundario.'},
  palanca:{name:'Palanca de cambios',pre:['horquillas','rodamientos'],why:'La palanca va sobre la tapa, con la caja cerrada, y mueve las barras y las horquillas.'}
},
CASES:[
  {s:'Al meter 2ª deprisa rasca, aunque el embrague desembraga bien.',ok:['sincros'],
   hint:'¿Qué pieza iguala las velocidades antes de engranar?',
   ex:'Anillo sincronizador de 2ª gastado: ya no iguala la velocidad del piñón y los dientes chocan. Se cambia el anillo y se revisa el cono.'},
  {s:'La 4ª se sale sola al soltar el acelerador.',ok:['sincros','horquillas','primario'],
   hint:'La directa se hace con dientes de acoplamiento en el primario.',
   ex:'Dientes de acoplamiento del desplazable de 3ª-4ª o de la corona del primario gastados en cono, o la horquilla y el muelle de su barra sin fuerza.'},
  {s:'Hay ruido en todas las marchas menos en 4ª.',ok:['intermediario','primario'],
   hint:'En 4ª hay un eje que gira sin transmitir par.',
   ex:'En directa el par pasa del primario al secundario sin tocar el intermediario. Si el ruido desaparece en 4ª, revisa el intermediario y la toma constante.'},
  {s:'Solo hace ruido en marcha atrás.',ok:['marchaAtras','pinones'],
   hint:'La R tiene un piñón más en la cadena.',
   ex:'Piñón intermedio de marcha atrás o su casquillo gastados, o el piñón loco de R dañado.'},
  {s:'En punto muerto, con el motor en marcha y el embrague suelto, se oye un zumbido.',ok:['rodamientos'],
   hint:'En punto muerto el primario y el intermediario siguen girando.',
   ex:'Rodamientos del primario o del intermediario: giran aunque no haya marcha. Si al pisar el embrague el ruido se va, es casi seguro.'},
  {s:'Tras una reparación, al meter 1ª el coche no se mueve y la palanca se queda dura.',ok:['horquillas'],
   hint:'Hay un mecanismo en las barras que impide meter dos marchas.',
   ex:'Enclavamiento de las barras roto o mal montado: hay dos marchas metidas a la vez y la caja se bloquea.'},
  {s:'Silbido que solo aparece en 6ª y cambia con la velocidad.',ok:['pinones','intermediario'],
   hint:'Solo pasa en una marcha: busca su pareja de piñones.',
   ex:'Par de piñones de 6ª (piñón loco del secundario y piñón del intermediario) desgastado. Se cambian juntos.'}
],
vista:{origen:[-1.4,.2,0], suelo:-2.6, az:.72, pol:1.15,
  centro:[0,0], tam:3.0,
  despiece:{centro:[0,0], tam:4.6}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={}; a.R=R;
  const m=.032, D=m*48/2, W=.14;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), steelDark=M(0x6e787e,.75,.4);
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  // Dientes intermediario:secundario y plano de cada marcha; toma constante 17:31
  const Z={'1':[17,31],'2':[22,26],'3':[27,21],'5':[33,15],'6':[35,13],'R':[15,26]};
  const MX={'3':.9,'2':1.2,'1':1.75,'R':2.05,'5':2.6,'6':3.14};
  const SIDE={'3':-1,'2':1,'1':-1,'R':1,'5':1,'6':-1};
  const SX={s34:.62,s12:1.475,sR:2.3,s56:2.87};
  Object.assign(R,{Z,D,MX,SX});
  // Piñón intermedio de R (15 dientes): distancia al secundario y al intermediario
  const aL=26*m/2+15*m/2, bL=15*m/2+15*m/2;
  const yL=(bL*bL-aL*aL-D*D)/(2*D), zL=Math.sqrt(aL*aL-yL*yL);
  R.L=[yL,zL];

  const gC=piece('carcasa',[0,0,0]);
  const bx=new THREE.BoxGeometry(4.05,2.35,1.5); glass('carcasa',gC,bx,[1.575,-.2,0]); edges(gC,bx,[1.575,-.2,0]);

  /* Primario: toma constante y corona de la directa */
  const gP=piece('primario',[-1.6,0,0]);
  R.prim=new THREE.Group(); gP.add(R.prim);
  add('primario',R.prim,new THREE.CylinderGeometry(.075,.075,1.5,16),steel,[-.27,0,0],AX);
  for(let k=0;k<10;k++){const ang=k/10*Math.PI*2; add('primario',R.prim,new THREE.BoxGeometry(.4,.02,.02),steelDark,[-.8,Math.cos(ang)*.08,Math.sin(ang)*.08],[ang,0,0]);}
  R.pT=G.mat('primario',0xb8c0c4); add('primario',R.prim,ENG.gearGeo(17,m,W),R.pT,[.3,0,0]);
  R.pD=G.mat('primario',0xa9b2b7); add('primario',R.prim,ENG.gearGeo(40,.011,.035,.08),R.pD,[.41,0,0]);
  const cone=new THREE.Mesh(new THREE.CylinderGeometry(.15,.175,.05,28,1,true),M(0x8e989e,.85,.25)); cone.rotation.z=-Math.PI/2; cone.position.x=.46; R.prim.add(cone);

  /* Intermediario (tren fijo) */
  const gI=piece('intermediario',[0,-1.5,0]);
  const iP=pos(gI,[0,-D,0]); R.int=new THREE.Group(); iP.add(R.int);
  add('intermediario',R.int,new THREE.CylinderGeometry(.07,.07,3.2,16),steel,[1.72,0,0],AX);
  R.iM={T:G.mat('intermediario',0xb8c0c4)};
  add('intermediario',R.int,ENG.gearGeo(31,m,W),R.iM.T,[.3,0,0]);
  for(const g in MX){R.iM[g]=G.mat('intermediario',0xb8c0c4); add('intermediario',R.int,ENG.gearGeo(Z[g][0],m,g==='R'?.12:W),R.iM[g],[MX[g],0,0]);}

  /* Secundario con brida de salida */
  const gS=piece('secundario',[0,1.5,0]);
  R.sec=new THREE.Group(); gS.add(R.sec);
  add('secundario',R.sec,new THREE.CylinderGeometry(.075,.075,3.0,16),steel,[1.95,0,0],AX);
  add('secundario',R.sec,new THREE.CylinderGeometry(.22,.22,.06,6),steelDark,[3.5,0,0],AX);

  /* Piñones locos del secundario */
  const gL=piece('pinones',[0,.4,1.7]);
  R.loose={}; R.sm={};
  for(const g in MX){ R.sm[g]=G.mat('pinones',0x9fb0b8); R.loose[g]=ENG.loco(a,'pinones',gL,MX[g],Z[g][1],m,g==='R'?.12:W,SIDE[g],R.sm[g]); }

  /* Sincronizadores (giran con el secundario) */
  const gY=piece('sincros',[0,.4,2.6]);
  R.hub=new THREE.Group(); gY.add(R.hub); R.sleeve={}; R.slM={};
  for(const n in SX){ R.slM[n]=G.mat('sincros',0x6f8fa8,.7,.35); R.sleeve[n]=ENG.sincro(a,'sincros',R.hub,SX[n],n==='sR'?[-1]:[-1,1],R.slM[n]); }

  /* Piñón intermedio de marcha atrás */
  const gR=piece('marchaAtras',[0,0,1.6]);
  const lP=pos(gR,[MX.R,yL,zL]);
  add('marchaAtras',lP,new THREE.CylinderGeometry(.04,.04,.4,10),steelDark,[0,0,0],AX);
  R.loco=new THREE.Group(); lP.add(R.loco);
  R.lM=G.mat('marchaAtras',0x9fb0b8); add('marchaAtras',R.loco,ENG.gearGeo(15,m,.12,.045),R.lM);

  /* Barras y horquillas (encima) */
  const gH=piece('horquillas',[0,1.3,-1.4]);
  const fM=M(0x7d6b4f,.7,.45); a.pieces.horquillas.mats.add(fM);
  const BZ={s34:-.24,s12:-.08,sR:.08,s56:.24};
  R.bar={};
  for(const n in SX){
    const br=new THREE.Group(); gH.add(br); R.bar[n]=br;
    add('horquillas',br,new THREE.CylinderGeometry(.03,.03,3.6,10),steel,[1.75,.8,BZ[n]],AX);
    const fk=new THREE.Group(); fk.position.x=SX[n]; br.add(fk);
    const arc=new THREE.Mesh(new THREE.TorusGeometry(.32,.022,6,24,Math.PI),fM); arc.rotation.set(0,Math.PI/2,0); arc.userData.piece='horquillas'; fk.add(arc);
    const p1=new THREE.Vector3(0,.32,0), p2=new THREE.Vector3(0,.8,BZ[n]);
    const len=p1.distanceTo(p2), mid=p1.clone().add(p2).multiplyScalar(.5);
    const arm=add('horquillas',fk,new THREE.BoxGeometry(.05,len,.05),fM,[0,mid.y,mid.z]);
    arm.rotation.x=Math.atan2(p2.z-p1.z,p2.y-p1.y);
  }

  /* Rodamientos */
  const gB=piece('rodamientos',[0,0,-1.9]);
  [[-.3,0],[3.35,0],[.12,-D],[3.33,-D]].forEach(([x,y])=>{
    add('rodamientos',gB,ring(.08,.17,.11,28),M(0x2c6fa3,.4,.45),[x,y,0],AX);
    add('rodamientos',gB,ring(.09,.16,.112,28),M(0xc9d1d5,.9,.2),[x,y,0],AX);
  });

  /* Palanca directa sobre la tapa */
  const gPa=piece('palanca',[0,1.5,0]);
  add('palanca',gPa,new THREE.BoxGeometry(.4,.06,.4),M(0x3d474d,.6,.5),[1.6,.97,0]);
  R.lever=new THREE.Group(); R.lever.position.set(1.6,1.0,0); gPa.add(R.lever);
  add('palanca',R.lever,new THREE.SphereGeometry(.07,14,10),steel,[0,0,0]);
  add('palanca',R.lever,new THREE.CylinderGeometry(.03,.03,.8,10),steel,[0,.4,0]);
  add('palanca',R.lever,new THREE.SphereGeometry(.11,16,12),M(0x1e2428,.2,.7),[0,.82,0]);

  const tc=31/17, rel=g=>tc*Z[g][1]/Z[g][0];
  R.cambio=new ENG.Cambio({sincro:true,selectores:['s34','s12','sR','s56'],marchas:{
    '1':{sel:'s12',lado:1,rel:rel('1'),palanca:[-1,-.6]}, '2':{sel:'s12',lado:-1,rel:rel('2'),palanca:[1,-.6]},
    '3':{sel:'s34',lado:1,rel:rel('3'),palanca:[-1,0]}, '4':{sel:'s34',lado:-1,rel:1,palanca:[1,0]},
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
  const quieto=cb.fase==='quieto';
  if(quieto){ c.wp+=(we-c.wp)*Math.min(1,dt*2.2); if(cb.cur!=='N') c.ws=c.wp/cb.cfg.marchas[cb.cur].rel; }
  else if(!cb.sync) c.wp+=(0-c.wp)*Math.min(1,dt*.7);
  if(!quieto||cb.cur==='N') c.ws*=Math.exp(-dt/7);
  c.thP+=c.wp*dt;
  R.prim.rotation.x=c.thP;
  const thI=ENG.fase(c.thP,17,31,Math.PI); R.int.rotation.x=thI;
  const [yL,zL]=R.L;
  const thL=ENG.fase(thI,15,15,Math.atan2(zL,yL+D)); R.loco.rotation.x=thL;
  for(const g in R.loose){
    R.loose[g].rotation.x = g==='R' ? ENG.fase(thL,15,26,Math.atan2(-zL,-yL)) : ENG.fase(thI,Z[g][0],Z[g][1],0);
  }
  if(quieto && cb.cur==='4') c.thS=c.thP;
  else if(quieto && cb.cur!=='N') c.thS=R.loose[cb.cur].rotation.x;
  else c.thS+=c.ws*dt;
  R.sec.rotation.x=c.thS; R.hub.rotation.x=c.thS;
  for(const n in R.SX){ const x=R.SX[n]+cb.sel[n]*dist; R.sleeve[n].position.x=x; R.bar[n].position.x=cb.sel[n]*dist; }
  R.lever.rotation.z=-cb.lev[0]*.32; R.lever.rotation.x=cb.lev[1]*.3;
  const f=new Set();
  if(quieto && cb.cur!=='N' && we>.05){
    const g=cb.cur; f.add(R.slM[R.selOf[g]]);
    if(g==='4') f.add(R.pD);
    else { f.add(R.pT); f.add(R.iM.T); f.add(R.iM[g]); f.add(R.sm[g]); if(g==='R') f.add(R.lM); }
  }
  R.G.update(f,now);
  if(quieto && R.shown!==cb.cur){R.shown=cb.cur; a.setMarcha(cb.cur);}
  if(c.crunch>1.3 && !c.sono){SND.rascar(); c.sono=true;} if(c.crunch<=0) c.sono=false;
  SND.motor(we/W*1500,.15,we>.05);
  SND.tono('eng',Math.abs(c.wp)/W*1500/60*17,Math.min(.022,Math.abs(c.wp)/W*.014),'triangle');
  SND.ruido('sinc',1800,cb.sync?.025:0,4);
  c.crunch=Math.max(0,c.crunch-dt);
  const mg=cb.cur, rel=mg==='N'?null:cb.cfg.marchas[mg].rel;
  const rows=[['Marcha',quieto?(mg==='N'?'Punto muerto':(mg==='R'?'Marcha atrás':mg+'ª'+(mg==='4'?' (directa)':''))):'Cambiando…',quieto?(mg==='N'?'':'ok'):'cool'],
    ['Relación',rel?ENG.coma(Math.abs(rel))+' : 1':'—',''],
    ['Primario',ENG.rpm(c.wp,W),''],['Intermediario',ENG.rpm(-c.wp*17/31,W),''],['Secundario',ENG.rpm(c.ws,W),'']];
  if(cb.sync) rows.push(['Sincronizador','Igualando','warn']);
  if(c.crunch>0) rows.push(['Sincronizador','Bloquea','bad']);
  return rows;
}
};
