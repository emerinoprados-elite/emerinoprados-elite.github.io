/* Taller 3D de la caja simplificada: caja didáctica de tres ejes (primario, intermediario y secundario),
   3 marchas + R con piñones desplazables sin sincronizar. Primario y secundario en línea (y=0), intermediario debajo. */
window.TALLER = {
clave:'taller3d-caja-simple-v1',
textos:{
  sist:'la caja simplificada', montado:'¡Caja montada!', desmontado:'¡Caja desmontada!',
  intro:'Esta caja de tres ejes es la forma más sencilla de entender un cambio de marchas. Toca cualquier pieza para ver qué hace y cambia de marcha con la palanca: los piñones que transmiten el par se iluminan.',
  ayuda:'Fíjate en que el <b>intermediario</b> gira siempre, porque el piñón de toma constante lo mueve. En 3ª (directa) el primario se une al secundario y el intermediario gira sin carga. Sin sincronizadores, si bajas de marcha en movimiento, <b>rasca</b>.',
  retoMontar:'La caja está despiezada y solo queda la carcasa en su sitio.'
},
CAT:{
  ejes:{label:'Ejes y piñones',color:'#ff8a1f',risk:'Los piñones tienen cantos vivos y pesan: usa guantes. Para sacar y meter rodamientos usa la prensa y los extractores, con gafas.'},
  mando:{label:'Mando del cambio',color:'#5fd3e6',risk:'Las bolas y muelles del enclavamiento saltan al sacar las barras: tápalas y usa gafas.'},
  carcasa:{label:'Carcasa',color:'#c3ccd0',risk:'La caja pesa mucho: muévela con grúa o gato de transmisión. El aceite usado es residuo peligroso.'}
},
P:{
  carcasa:{name:'Carcasa',cat:'carcasa',
    fn:'Sujeta los tres ejes con sus rodamientos y guarda el aceite en el que chapotean los piñones.',
    dato:'Revisa grietas y alojamientos de rodamientos. El nivel de aceite llega al borde del tapón de llenado.'},
  primario:{name:'Eje primario',cat:'ejes',
    fn:'Recibe el giro del embrague. Su piñón de toma constante está siempre engranado con el intermediario y, en su extremo, lleva dientes de acoplamiento para la directa.',
    dato:'Su punta entra en el secundario con un cojinete de agujas, porque los dos ejes están en línea pero giran a distinta velocidad salvo en directa.'},
  intermediario:{name:'Eje intermediario',cat:'ejes',
    fn:'Es un tren de piñones fijos que gira siempre que gira el primario. Sus piñones engranan con los desplazables del secundario según la marcha.',
    dato:'También se llama tren fijo. Como gira en todas las marchas menos en la directa, donde va sin carga, un ruido que desaparece en directa apunta a él o a la toma constante.'},
  secundario:{name:'Eje secundario',cat:'ejes',
    fn:'Es el eje de salida, en línea con el primario. Es estriado para que los piñones desplazables se deslicen por él y lo arrastren.',
    dato:'Revisa el estado de las estrías: si están marcadas, los desplazables se agarrotan y las marchas entran mal.'},
  despA:{name:'Desplazable de 1ª y R',cat:'ejes',
    fn:'Piñón que se desliza por las estrías del secundario. Hacia delante engrana con el piñón de 1ª del intermediario; hacia atrás, con el piñón loco de marcha atrás.',
    dato:'Al engranar con los dientes rectos girando a distinta velocidad, los cantos se golpean: con el tiempo se redondean y la marcha rasca o se sale.'},
  despB:{name:'Desplazable de 2ª y 3ª',cat:'ejes',
    fn:'Piñón desplazable que hacia atrás engrana con el piñón de 2ª del intermediario y hacia delante se acopla con dientes al primario: es la 3ª, la directa, con relación 1 : 1.',
    dato:'Sus dientes de acoplamiento y los del primario se desgastan en cono si la directa se sale. Revisa también la ranura donde trabaja la horquilla.'},
  loco:{name:'Piñón loco de marcha atrás',cat:'ejes',
    fn:'Gira en su propio eje y está siempre engranado con el piñón de R del intermediario. Al meter la R, el desplazable de 1ª-R engrana con él y se invierte el sentido de giro.',
    dato:'Revisa su casquillo o rodamiento y sus dientes. Al ser un piñón más en la cadena, la R siempre es algo más ruidosa.'},
  horquillas:{name:'Horquillas y barras',cat:'mando',
    fn:'Cada horquilla abraza la garganta de un desplazable y lo mueve. Van sujetas a las barras selectoras, que mueve la palanca.',
    dato:'Las barras llevan bolas y muelles para fijar cada posición, y un enclavamiento para que no se puedan meter dos marchas a la vez.'},
  rodamientos:{name:'Rodamientos',cat:'ejes',
    fn:'Sujetan los ejes en la carcasa y les dejan girar con poco rozamiento.',
    dato:'Se montan a presión con útil. Un rodamiento que zumba con la caja en punto muerto y el embrague suelto suele ser del primario o del intermediario.'},
  palanca:{name:'Palanca de cambios',cat:'mando',
    fn:'Con un movimiento elige la barra (de lado) y con el otro mete la marcha (adelante o atrás).',
    dato:'En esta caja va directa sobre la tapa, como en camiones y coches antiguos. Revisa la rótula y su guardapolvo.'}
},
ORDER:['carcasa','primario','intermediario','secundario','despA','despB','loco','horquillas','rodamientos','palanca'],
BASE:['carcasa'],
BUILD:{
  intermediario:{name:'Eje intermediario',pre:[],why:''},
  loco:{name:'Piñón loco de marcha atrás',pre:['intermediario'],why:'El piñón loco está siempre engranado con el piñón de marcha atrás del intermediario: primero va el intermediario.'},
  primario:{name:'Eje primario',pre:['intermediario'],why:'El piñón de toma constante del primario engrana con el intermediario: el intermediario tiene que estar ya en la carcasa.'},
  despA:{name:'Desplazable de 1ª y R',pre:[],why:''},
  despB:{name:'Desplazable de 2ª y 3ª',pre:[],why:''},
  secundario:{name:'Eje secundario',pre:['primario','despA','despB'],why:'El secundario entra con los dos desplazables ya metidos en sus estrías y su extremo se apoya en la punta del primario: hacen falta el primario y los dos desplazables.',
        whyOut:'El secundario lleva los desplazables en sus estrías: hasta que no sale el secundario no salen ellos.'},
  horquillas:{name:'Horquillas y barras',pre:['secundario'],why:'Cada horquilla abraza la garganta de su desplazable: los desplazables tienen que estar ya en su sitio, sobre el secundario.'},
  rodamientos:{name:'Rodamientos y tapas',pre:['primario','secundario'],why:'Los rodamientos y sus tapas sujetan los ejes a la carcasa: primero tienen que estar los ejes.'},
  palanca:{name:'Palanca de cambios',pre:['horquillas'],why:'La palanca mueve las barras y las horquillas: van antes que ella.'}
},
CASES:[
  {s:'Con el coche rodando en 3ª, al bajar a 2ª se oye un crujido fuerte.',ok:['despB'],
   hint:'Esta caja no tiene sincronizadores: ¿qué piñón se mueve para meter la 2ª?',
   ex:'El desplazable de 2ª-3ª intenta engranar con el piñón del intermediario girando a otra velocidad. Sin sincronizador hay que igualar velocidades a mano (doble embrague). Con el tiempo los cantos de los dientes se redondean.'},
  {s:'La 3ª se sale sola al soltar el acelerador.',ok:['despB','horquillas'],
   hint:'La directa se hace con unos dientes de acoplamiento.',
   ex:'Dientes de acoplamiento del desplazable de 2ª-3ª (o del primario) gastados en cono, o la horquilla y el muelle de su barra sin fuerza.'},
  {s:'Hay ruido en 1ª y en 2ª, pero desaparece en 3ª.',ok:['intermediario','primario'],
   hint:'En 3ª hay un eje que gira sin transmitir par.',
   ex:'En directa el par pasa del primario al secundario sin tocar el intermediario. Si el ruido desaparece en 3ª, hay que revisar el intermediario y el piñón de toma constante.'},
  {s:'Solo hace ruido en marcha atrás.',ok:['loco'],
   hint:'La R tiene un piñón más que las demás marchas.',
   ex:'Piñón loco de marcha atrás o su casquillo desgastados.'},
  {s:'En punto muerto, con el motor en marcha y el embrague suelto, se oye un zumbido.',ok:['rodamientos'],
   hint:'En punto muerto el primario y el intermediario siguen girando.',
   ex:'Rodamientos del primario o del intermediario: giran aunque no haya marcha metida. Si al pisar el embrague el ruido se va, es casi seguro.'},
  {s:'Al meter 1ª el coche no se mueve y la palanca se queda dura: hay dos marchas metidas.',ok:['horquillas'],
   hint:'Hay un mecanismo en las barras que lo impide.',
   ex:'Enclavamiento de las barras selectoras roto o sin montar: se han metido dos marchas a la vez y la caja se bloquea.'},
  {s:'Al meter 1ª en marcha, antes de parar del todo, cruje y la 1ª cada vez entra peor.',ok:['despA'],
   hint:'¿Qué piñón se desliza para meter la 1ª?',
   ex:'El desplazable de 1ª-R choca con el piñón de 1ª del intermediario: la 1ª se mete con el coche parado. Sus dientes acaban dañados.'}
],
vista:{origen:[-.9,.2,0], suelo:-2.6, az:.72, pol:1.15,
  centro:[0,0], tam:2.7,
  despiece:{centro:[0,0], tam:4.2}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={}; a.R=R;
  const m=.032, D=.8, W=.14;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), steelDark=M(0x6e787e,.75,.4);
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  // Piñón loco de R: distancia al intermediario y al secundario
  const aL=33*m/2+14*m/2, bL=12*m/2+14*m/2;
  const yL=(bL*bL-aL*aL-D*D)/(2*D), zL=Math.sqrt(aL*aL-yL*yL);
  R.L=[yL,zL];

  const gC=piece('carcasa',[0,0,0]);
  const bx=new THREE.BoxGeometry(2.95,2.25,1.5); glass('carcasa',gC,bx,[1.0,-.2,0]); edges(gC,bx,[1.0,-.2,0]);

  /* Primario con toma constante y dientes de directa */
  const gP=piece('primario',[-1.6,0,0]);
  R.prim=new THREE.Group(); gP.add(R.prim);
  add('primario',R.prim,new THREE.CylinderGeometry(.075,.075,1.5,16),steel,[-.27,0,0],AX);
  R.pT=G.mat('primario',0xb8c0c4); add('primario',R.prim,ENG.gearGeo(19,m,W),R.pT,[.3,0,0]);
  R.pD=G.mat('primario',0xa9b2b7); add('primario',R.prim,ENG.gearGeo(20,.016,.06),R.pD,[.41,0,0]);

  /* Intermediario (tren fijo) */
  const gI=piece('intermediario',[0,-1.4,0]);
  const iP=pos(gI,[0,-D,0]); R.int=new THREE.Group(); iP.add(R.int);
  add('intermediario',R.int,new THREE.CylinderGeometry(.07,.07,1.95,16),steel,[1.08,0,0],AX);
  R.iM={};
  [['T',31,.3],['2',26,1.0],['1',17,1.3],['R',12,1.8]].forEach(([k,z,x])=>{R.iM[k]=G.mat('intermediario',0xb8c0c4); add('intermediario',R.int,ENG.gearGeo(z,m,W),R.iM[k],[x,0,0]);});

  /* Secundario estriado con brida de salida */
  const gS=piece('secundario',[0,1.4,0]);
  R.sec=new THREE.Group(); gS.add(R.sec);
  add('secundario',R.sec,new THREE.CylinderGeometry(.08,.08,1.95,16),steel,[1.48,0,0],AX);
  for(let k=0;k<10;k++){const ang=k/10*Math.PI*2; add('secundario',R.sec,new THREE.BoxGeometry(1.5,.02,.02),steelDark,[1.3,Math.cos(ang)*.085,Math.sin(ang)*.085],[ang,0,0]);}
  add('secundario',R.sec,new THREE.CylinderGeometry(.22,.22,.06,6),steelDark,[2.48,0,0],AX);

  /* Desplazables (giran con el secundario) */
  const gA=piece('despA',[0,.5,1.9]), gB=piece('despB',[0,.5,1.2]);
  R.dA=new THREE.Group(); R.dB=new THREE.Group(); gA.add(R.dA); gB.add(R.dB);
  R.aM=G.mat('despA',0x9fb0b8); add('despA',R.dA,ENG.gearGeo(33,m,W,.08),R.aM);
  add('despA',R.dA,ring(.09,.2,.06,24),M(0x6f8fa8,.7,.35),[.13,0,0],AX);
  R.bM=G.mat('despB',0x9fb0b8); add('despB',R.dB,ENG.gearGeo(24,m,W,.08),R.bM);
  add('despB',R.dB,ENG.gearGeo(20,.016,.06,.08),R.bM,[-.1,0,0]);
  add('despB',R.dB,ring(.09,.2,.06,24),M(0x6f8fa8,.7,.35),[.13,0,0],AX);

  /* Piñón loco de marcha atrás */
  const gL=piece('loco',[0,0,1.6]);
  const lP=pos(gL,[1.8,yL,zL]);
  add('loco',lP,new THREE.CylinderGeometry(.04,.04,.4,10),steelDark,[0,0,0],AX);
  R.loco=new THREE.Group(); lP.add(R.loco);
  R.lM=G.mat('loco',0x9fb0b8); add('loco',R.loco,ENG.gearGeo(14,m,.12,.045),R.lM);

  /* Barras y horquillas (encima) */
  const gH=piece('horquillas',[0,1.3,-1.2]);
  const fM=M(0x7d6b4f,.7,.45);
  R.fk={};
  [['A',.13,1.55],['B',-.13,.75]].forEach(([k,z,x])=>{
    const br=new THREE.Group(); gH.add(br);
    add('horquillas',br,new THREE.CylinderGeometry(.035,.035,2.3,10),steel,[1.2,.78,z],AX);
    const fk=new THREE.Group(); fk.position.x=x+.13; br.add(fk);
    const arc=new THREE.Mesh(new THREE.TorusGeometry(.23,.022,6,24,Math.PI),fM); arc.rotation.set(0,Math.PI/2,0); arc.userData.piece='horquillas'; fk.add(arc);
    add('horquillas',fk,new THREE.BoxGeometry(.05,.55,.05),fM,[0,.5,z*.5]);
    R.fk[k]=br; br.userData.x0=0;
  });
  a.pieces.horquillas.mats.add(fM);

  /* Rodamientos */
  const gR=piece('rodamientos',[0,0,-1.7]);
  [[-.3,0],[2.3,0],[.15,-D],[2.0,-D]].forEach(([x,y])=>add('rodamientos',gR,ring(.08,.17,.11,28),M(0x2c6fa3,.4,.45),[x,y,0],AX));

  /* Palanca directa sobre la tapa */
  const gPa=piece('palanca',[0,1.5,0]);
  add('palanca',gPa,new THREE.BoxGeometry(.4,.06,.4),M(0x3d474d,.6,.5),[1.15,.95,0]);
  R.lever=new THREE.Group(); R.lever.position.set(1.15,.98,0); gPa.add(R.lever);
  add('palanca',R.lever,new THREE.SphereGeometry(.07,14,10),steel,[0,0,0]);
  add('palanca',R.lever,new THREE.CylinderGeometry(.03,.03,.8,10),steel,[0,.4,0]);
  add('palanca',R.lever,new THREE.SphereGeometry(.11,16,12),M(0x1e2428,.2,.7),[0,.82,0]);

  R.cambio=new ENG.Cambio({sincro:false,selectores:['sA','sB'],marchas:{
    '1':{sel:'sA',lado:-1,rel:(31/19)*(33/17),palanca:[-1,-1]}, 'R':{sel:'sA',lado:1,rel:-(31/19)*(33/12),palanca:[1,-1]},
    '3':{sel:'sB',lado:-1,rel:1,palanca:[-1,1]}, '2':{sel:'sB',lado:1,rel:(31/19)*(24/26),palanca:[1,1]}}});
  a.cj={thP:0,thS:0,wp:0,ws:0,crunch:0};
},

mandos(a,dock){
  const R=a.R;
  a.setMarcha=ENG.dock(a,dock,[['1','3'],['R','2']],g=>{R.cambio.pedir(g); a.setMarcha(g);});
  a.setMarcha('N');
},

animar(a,dt,now){
  const R=a.R, c=a.cj, est=a.estado, cb=R.cambio, D=.8;
  const W=2.4, we=W*est.omega;
  cb.update(dt,{
    antes:g=>{
      if(g==='R' && Math.abs(c.ws)>.12){ a.toast('¡Cruje! La R solo con el coche parado',true); c.crunch=1.2; a.setMarcha('N'); return false; }
      const need=c.ws*cb.cfg.marchas[g].rel;
      if(Math.abs(c.ws)>.12 && Math.abs(need-c.wp)>.3*Math.max(Math.abs(need),.5)){ a.toast('¡Rasca! Sin sincronizador',true); c.crunch=1.5; }
    }
  });
  const quieto=cb.fase==='quieto';
  if(quieto){ c.wp+=(we-c.wp)*Math.min(1,dt*2.2); if(cb.cur!=='N') c.ws=c.wp/cb.cfg.marchas[cb.cur].rel; }
  else c.wp+=(0-c.wp)*Math.min(1,dt*.7);
  if(!quieto||cb.cur==='N') c.ws*=Math.exp(-dt/7);
  c.thP+=c.wp*dt;
  R.prim.rotation.x=c.thP;
  const thI=ENG.fase(c.thP,19,31,Math.PI); R.int.rotation.x=thI;
  const aIL=Math.atan2(R.L[1],R.L[0]+D), aLS=Math.atan2(-R.L[1],-R.L[0]);
  const thL=ENG.fase(thI,12,14,aIL); R.loco.rotation.x=thL;
  if(quieto && cb.cur==='1') c.thS=ENG.fase(thI,17,33,0);
  else if(quieto && cb.cur==='2') c.thS=ENG.fase(thI,26,24,0);
  else if(quieto && cb.cur==='3') c.thS=c.thP;
  else if(quieto && cb.cur==='R') c.thS=ENG.fase(thL,14,33,aLS);
  else c.thS+=c.ws*dt;
  R.sec.rotation.x=c.thS; R.dA.rotation.x=c.thS; R.dB.rotation.x=c.thS;
  const xA=1.55+cb.sel.sA*.25, xB=.75+(cb.sel.sB<0?cb.sel.sB*.2:cb.sel.sB*.25);
  R.dA.position.x=xA; R.dB.position.x=xB;
  R.fk.A.position.x=xA-1.55; R.fk.B.position.x=xB-.75;
  R.lever.rotation.z=-cb.lev[0]*.32; R.lever.rotation.x=cb.lev[1]*.3;
  const f=new Set();
  if(quieto && cb.cur!=='N' && we>.05){
    f.add(R.pT);
    if(cb.cur==='3'){f.delete(R.pT); f.add(R.pD); f.add(R.bM);}
    else {f.add(R.iM.T);
      if(cb.cur==='1'){f.add(R.iM['1']); f.add(R.aM);}
      if(cb.cur==='2'){f.add(R.iM['2']); f.add(R.bM);}
      if(cb.cur==='R'){f.add(R.iM.R); f.add(R.lM); f.add(R.aM);}}
  }
  R.G.update(f,now);
  if(quieto && R.shown!==cb.cur){R.shown=cb.cur; a.setMarcha(cb.cur);}
  c.crunch=Math.max(0,c.crunch-dt);
  const mg=cb.cur, rel=mg==='N'?null:cb.cfg.marchas[mg].rel;
  const rows=[['Marcha',quieto?(mg==='N'?'Punto muerto':(mg==='R'?'Marcha atrás':mg+'ª'+(mg==='3'?' (directa)':''))):'Cambiando…',quieto?(mg==='N'?'':'ok'):'cool'],
    ['Relación',rel?ENG.coma(Math.abs(rel))+' : 1':'—',''],
    ['Primario',ENG.rpm(c.wp,W),''],['Intermediario',ENG.rpm(-c.wp*19/31,W),''],['Secundario',ENG.rpm(c.ws,W),'']];
  if(c.crunch>0) rows.push(['Caja','¡Rasca!','bad']);
  return rows;
}
};
