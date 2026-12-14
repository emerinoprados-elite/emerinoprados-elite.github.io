/* Taller 3D de la transmisión de tracción delantera: del diferencial del transeje a las ruedas delanteras.
   Palieres con junta trípode interior y homocinética exterior, semieje intermedio en el lado derecho,
   manguetas, rodamientos, bujes y ruedas. X transversal (+X izquierda), Z hacia delante. */
window.TALLER = {
clave:'taller3d-transmision-delantera-v1',
textos:{
  sist:'la transmisión delantera', montado:'¡Transmisión montada!', desmontado:'¡Transmisión desmontada!',
  intro:'Tracción delantera: el diferencial va dentro de la caja y dos palieres con juntas homocinéticas llevan el giro a las ruedas, que además giran con el volante. Toca cualquier pieza para ver qué hace. Abajo tienes el acelerador y el volante: en curva verás los satélites girar y cada rueda a su velocidad.',
  ayuda:'Pulsa <b>Despiece</b> para separar las piezas y <b>Rayos X</b> para ver el diferencial dentro de la caja. Prueba <b>Rueda derecha en hielo</b>: con un diferencial abierto, la rueda sin agarre gira sola y el coche no avanza.',
  retoMontar:'Los palieres, los bujes y las ruedas están fuera; quedan el motor con la caja y las manguetas.'
},

CAT:{
  caja:{label:'Caja y diferencial',color:'#c3ccd0',risk:'Al sacar los palieres sale aceite de la caja: recógelo en una bandeja y entrégalo como residuo peligroso. Limpia el suelo enseguida para no resbalar.'},
  ejes:{label:'Palieres y juntas',color:'#ff8a1f',risk:'La grasa de las juntas irrita la piel: usa guantes de nitrilo. Sujeta el palier al sacarlo, porque pesa y la junta interior puede salirse de su vaso.'},
  rueda:{label:'Buje y rueda',color:'#5fd3e6',risk:'Coche en elevador o sobre borriquetas, nunca solo sobre el gato. Prensa los rodamientos con prensa o útil y gafas, sin golpes. La tuerca de palier lleva mucho par: llave larga y postura estable.'}
},
P:{
  motorCaja:{name:'Motor y caja (transeje)',cat:'caja',
    fn:'Motor transversal con la caja simplificada de dos ejes. El secundario termina en el piñón de ataque, que mueve la corona del diferencial dentro de la misma carcasa.',
    dato:'Aquí es solo la referencia: la caja tiene su propio taller. Para sacar los palieres no hace falta bajarla, pero hay que recoger el aceite que sale por las salidas.'},
  diferencial:{name:'Diferencial',cat:'caja',
    fn:'Recibe el giro de la corona y lo reparte entre las dos ruedas con los satélites y los planetarios. En recta todo gira junto; en curva los satélites giran sobre su eje y la rueda de fuera va más deprisa que la de dentro.',
    dato:'Es abierto: reparte el par siempre a partes iguales. Si una rueda pierde el agarre, la otra tampoco empuja y la que patina gira al doble de la corona. Pruébalo con la rueda en hielo.'},
  reten:{name:'Retenes de salida',cat:'caja',
    fn:'Cierran la carcasa alrededor de cada junta interior para que no salga el aceite de la caja.',
    dato:'Se cambian siempre que se saca un palier. Se montan con su útil, con el labio engrasado y mirando hacia dentro.'},
  palierInt:{name:'Semieje intermedio',cat:'ejes',
    fn:'En el lado derecho, el más alejado de la caja, un semieje intermedio con su rodamiento de apoyo en el bloque deja los dos palieres de la misma longitud y con el mismo ángulo.',
    dato:'Con palieres iguales el volante no tira hacia un lado al acelerar fuerte (efecto par). Si su rodamiento de apoyo tiene holgura, vibra a una velocidad concreta.'},
  juntaInt:{name:'Juntas interiores (trípode)',cat:'ejes',
    fn:'En el lado de la caja: un trípode con tres rodillos que deslizan dentro de un vaso. Deja que el palier cambie de longitud y de ángulo cuando la suspensión sube y baja.',
    dato:'Cuando se gastan, vibran al acelerar fuerte en recta y dejan de vibrar al soltar el acelerador.'},
  palier:{name:'Palieres',cat:'ejes',
    fn:'Ejes macizos que llevan el giro de cada planetario del diferencial a su rueda. Cada uno gira a la velocidad de su rueda.',
    dato:'Revisa que no estén torcidos y el estado de las estrías. No dejes el palier colgando de la junta exterior con la rueda suelta: el fuelle se rompe.'},
  fuelles:{name:'Fuelles',cat:'ejes',
    fn:'Fundas de goma sujetas con abrazaderas que guardan la grasa de las juntas y no dejan entrar agua ni polvo.',
    dato:'Un fuelle roto acaba con la junta en pocas semanas: se ve grasa salpicada por dentro de la llanta. Al cambiarlo, limpia y engrasa la junta con la grasa del kit.'},
  juntaExt:{name:'Juntas homocinéticas exteriores',cat:'ejes',
    fn:'En el lado de la rueda: una junta de bolas que transmite el giro a velocidad constante aunque la rueda esté girada casi 50°. Por eso se llama homocinética.',
    dato:'Gastada, hace clac-clac al acelerar con el volante muy girado. Va estriada en el buje y sujeta con la tuerca de palier.'},
  mangueta:{name:'Manguetas',cat:'rueda',
    fn:'Soporte de la rueda: une el amortiguador, la rótula y la bieleta de dirección, y gira con el volante. Aloja el rodamiento de rueda.',
    dato:'Es de la suspensión y la dirección, aquí está de referencia. Gira el volante y verás cómo la junta exterior se dobla con ella.'},
  rodamiento:{name:'Rodamientos de rueda',cat:'rueda',
    fn:'Rodamientos de doble hilera de bolas prensados en la mangueta. Sobre ellos gira el buje con la rueda.',
    dato:'Se cambian con prensa o con útil de tracción, nunca a golpes. Muchos llevan la rueda fónica del ABS: no la golpees ni la acerques a imanes.'},
  buje:{name:'Bujes',cat:'rueda',
    fn:'Brida con los espárragos de la rueda, prensada en el rodamiento. Por dentro va estriada a la junta exterior del palier.',
    dato:'Revisa el alabeo de la cara de apoyo: un buje torcido alabea el disco de freno y hace vibrar el pedal.'},
  tuerca:{name:'Tuercas de palier',cat:'rueda',
    fn:'Aprietan la junta exterior contra el buje y dan la precarga al rodamiento.',
    dato:'Son de un solo uso o se aseguran con chaveta o graneteado. Se aprietan al par del fabricante con la rueda en el suelo o con alguien pisando el freno, nunca con la pistola de impacto.'},
  rueda:{name:'Ruedas',cat:'rueda',
    fn:'Llanta y neumático, atornillados al buje. En curva la rueda de fuera recorre más camino y gira más deprisa que la de dentro.',
    dato:'Los tornillos se aprietan en cruz y al par, con llave dinamométrica.'}
},
ORDER:['motorCaja','diferencial','reten','palierInt','juntaInt','palier','fuelles','juntaExt','mangueta','rodamiento','buje','tuerca','rueda'],
BASE:['motorCaja','diferencial','mangueta'],
BUILD:{
  rodamiento:{name:'Rodamientos de rueda',pre:[],why:''},
  buje:{name:'Bujes',pre:['rodamiento'],why:'El buje se prensa en el aro interior del rodamiento: primero tiene que estar el rodamiento en la mangueta.',
        whyOut:'El buje está prensado en el rodamiento: sin sacar antes el buje, el rodamiento no sale.'},
  reten:{name:'Retenes de salida',pre:[],why:''},
  palierInt:{name:'Semieje intermedio',pre:[],why:''},
  palier:{name:'Palieres',pre:[],why:''},
  fuelles:{name:'Fuelles',pre:['palier'],why:'Los fuelles se pasan por el eje antes de montar las juntas, porque la junta no cabe por su boca: primero el palier.',
        whyOut:'Los fuelles están sujetos entre las juntas y el eje: sin sacar las juntas no salen.'},
  juntaExt:{name:'Juntas homocinéticas exteriores',pre:['fuelles','buje'],why:'La junta exterior lleva su fuelle puesto y se mete por las estrías del buje: hacen falta el fuelle y el buje.',
        whyOut:'La junta exterior está estriada en el buje y sujeta con la tuerca.'},
  juntaInt:{name:'Juntas interiores (trípode)',pre:['fuelles','reten','palierInt'],why:'La junta interior entra en la salida de la caja (con el retén nuevo ya puesto) y en el lado derecho en el semieje intermedio. Además lleva su fuelle.',
        whyOut:'La junta interior está metida en la salida del diferencial y en el semieje intermedio.'},
  tuerca:{name:'Tuercas de palier',pre:['juntaExt'],why:'La tuerca se rosca en el extremo de la junta exterior, que ya tiene que asomar por el buje.',
        whyOut:'Con la tuerca puesta la junta exterior no sale del buje.'},
  rueda:{name:'Ruedas',pre:['tuerca','buje'],why:'La rueda tapa el buje y la tuerca: se monta al final, y la tuerca se aprieta al par con la rueda en el suelo.',
        whyOut:'La rueda tapa el buje y la tuerca de palier.'}
},
CASES:[
  {s:'Clac-clac rítmico al acelerar con el volante muy girado, por ejemplo al salir de un aparcamiento.',ok:['juntaExt'],
   hint:'Solo con la rueda muy girada: ¿qué pieza trabaja con mucho ángulo?',
   ex:'Junta homocinética exterior gastada, casi siempre porque antes se rompió su fuelle y entró suciedad.'},
  {s:'Grasa negra salpicada por dentro de la llanta y en el brazo de la suspensión.',ok:['fuelles'],
   hint:'La grasa de las juntas tiene que ir encerrada.',
   ex:'Fuelle roto o abrazadera suelta: la grasa sale despedida al girar. Hay que cambiarlo pronto, antes de que se dañe la junta.'},
  {s:'Vibración al acelerar fuerte en recta, que desaparece al soltar el acelerador.',ok:['juntaInt'],
   hint:'Pasa en recta y con carga, no al girar.',
   ex:'Junta trípode interior gastada: con par, sus rodillos golpean en las pistas del vaso.'},
  {s:'Zumbido que sube con la velocidad y cambia en las curvas: aumenta al cargar el peso del coche hacia un lado.',ok:['rodamiento'],
   hint:'Cambia según qué rueda lleva más peso.',
   ex:'Rodamiento de rueda gastado: al cargarlo en curva cambia el ruido. Con el coche levantado se nota holgura o aspereza al girar la rueda.'},
  {s:'Mancha de aceite en la unión de la caja con el palier izquierdo.',ok:['reten'],
   hint:'¿Qué cierra la caja alrededor del palier?',
   ex:'Retén de salida del diferencial gastado o dañado al meter la junta. Hay que cambiarlo y reponer el aceite de la caja.'},
  {s:'Golpe metálico al empezar a andar y al soltar el acelerador; la rueda tiene holgura.',ok:['tuerca'],
   hint:'Algo que debería apretar la junta contra el buje no aprieta.',
   ex:'Tuerca de palier floja o mal apretada: la junta se mueve en las estrías del buje y el rodamiento pierde la precarga.'},
  {s:'Vibración que solo aparece entre 90 y 120 km/h y se nota en el piso del lado derecho.',ok:['palierInt'],
   hint:'Solo pasa en un lado y a una velocidad concreta.',
   ex:'Rodamiento de apoyo del semieje intermedio gastado: el semieje se descentra al girar deprisa.'},
  {s:'En una cuesta con hielo, una rueda delantera gira sin parar, la otra se queda quieta y el coche no sube.',ok:['diferencial'],
   hint:'¿Cómo reparte el par un diferencial abierto?',
   ex:'No es una avería: el diferencial abierto da el mismo par a las dos ruedas, y la que no agarra admite muy poco. Pruébalo con el botón de la rueda en hielo.'}
],

vista:{origen:[0,0,0], suelo:-.52, az:.32, pol:1.18,
  centro:[0,.15], tam:2.05,
  despiece:{centro:[0,.2], tam:3.9}},

construir(a){
  const {THREE,M,piece,add,glass,edges,ring,AX}=a;
  const R={spin:{i:[],d:[]},piv:{i:[],d:[]}}; a.R=R;
  const G=ENG.brillos(a); R.G=G;
  const steel=M(0x9aa4aa,.8,.32), dark=M(0x59636a,.7,.4), rub=M(0x1c1f22,.1,.85);
  const XD=.3, SG={i:1,d:-1};
  const pos=(g,v)=>{const o=new THREE.Group(); o.position.set(...v); g.add(o); return o;};
  const giro=(g,l,x)=>{const o=pos(g,[x,0,0]); R.spin[l].push(o); return o;};
  const piv=(g,l)=>{const p=pos(g,[SG[l]*1.3,0,0]); R.piv[l].push(p); return p;};
  const pivGiro=(g,l)=>{const p=piv(g,l); const s=pos(p,[0,0,0]); R.spin[l].push(s); return s;};
  const cil=TRN.cil;
  const DX={juntaInt:.25,palier:.45,fuelles:.55,juntaExt:.8,rodamiento:1.0,buje:1.25,tuerca:1.55,rueda:2.0};
  const L=(id,g,l)=>DX[id]?a.lado(id,g,SG[l]||l,DX[id]):g;

  /* Motor y caja de referencia, con el piñón de ataque */
  const gM=piece('motorCaja',[0,0,0]);
  const bE=new THREE.BoxGeometry(1.0,1.15,.95); glass('motorCaja',gM,bE,[-.5,.7,-.52]); edges(gM,bE,[-.5,.7,-.52],null,.3);
  const bC=new THREE.BoxGeometry(.9,1.3,1.2); glass('motorCaja',gM,bC,[.45,.25,-.2]); edges(gM,bC,[.45,.25,-.2]);
  R.pinY=.25; R.pinZ=-.331;
  R.pin=pos(gM,[0,R.pinY,R.pinZ]);
  add('motorCaja',R.pin,cil(.03,.75,12),steel,[XD+.17,0,0],AX);
  R.pinM=G.mat('motorCaja',0xb8c0c4);
  add('motorCaja',R.pin,ENG.gearGeo(12,.014,.08,.025),R.pinM,[XD+.17,0,0]);

  /* Diferencial con su corona */
  const gD=piece('diferencial',[0,-1.0,0]);
  const dP=pos(gD,[XD,0,0]);
  R.dif=TRN.diferencial(a,'diferencial',dP,1);
  R.corM=G.mat('diferencial',0xb8c0c4);
  add('diferencial',R.dif.caja,ENG.gearGeo(47,.014,.07,.2),R.corM,[.17,0,0]);
  R.corA=Math.atan2(R.pinZ,R.pinY);

  /* Retenes de salida */
  const gR=piece('reten',[0,.6,0]);
  [XD+.27,XD-.27].forEach(x=>add('reten',gR,ring(.06,.15,.05,28),rub,[x,0,0],AX));

  /* Semieje intermedio derecho con su rodamiento de apoyo */
  const gPI=piece('palierInt',[0,-.6,0]);
  R.pmI=G.mat('palierInt',0x9aa4aa);
  const sI=giro(gPI,'d',0);
  add('palierInt',sI,cil(.045,.62),R.pmI,[-.3,0,0],AX);
  add('palierInt',gPI,ring(.05,.11,.08,24),steel,[-.52,0,0],AX);
  add('palierInt',gPI,new THREE.BoxGeometry(.1,.24,.16),dark,[-.52,.13,0]);

  /* Juntas interiores (vaso del trípode) */
  const gJI=piece('juntaInt',[0,.45,0]);
  ['i','d'].forEach(l=>{const s=giro(L('juntaInt',gJI,l),l,SG[l]*.7);
    add('juntaInt',s,cil(.13,.18,24),dark,[0,0,0],AX);
    add('juntaInt',s,cil(.05,.12,12),steel,[-SG[l]*.12,0,0],AX);});

  /* Palieres */
  const gP=piece('palier',[0,-.45,0]);
  R.pm={i:G.mat('palier',0x9aa4aa),d:G.mat('palier',0x9aa4aa)};
  ['i','d'].forEach(l=>{const s=giro(L('palier',gP,l),l,0); add('palier',s,cil(.04,.5),R.pm[l],[SG[l]*1.0,0,0],AX);});

  /* Fuelles: interior y exterior de cada lado */
  const gF=piece('fuelles',[0,.8,0]);
  ['i','d'].forEach(l=>{const s=giro(L('fuelles',gF,l),l,0), k=SG[l];
    if(k>0){TRN.fuelle(a,'fuelles',s,.76,.22,.12,.05,rub); TRN.fuelle(a,'fuelles',s,1.02,.2,.05,.12,rub);}
    else {TRN.fuelle(a,'fuelles',s,-.98,.22,.05,.12,rub); TRN.fuelle(a,'fuelles',s,-1.22,.2,.12,.05,rub);}});

  /* Juntas homocinéticas exteriores (giran con la rueda y con la dirección) */
  const gJE=piece('juntaExt',[0,0,0]);
  ['i','d'].forEach(l=>{const s=pivGiro(L('juntaExt',gJE,l),l), k=SG[l];
    const b=new THREE.SphereGeometry(.13,20,14); b.scale(.85,1,1); add('juntaExt',s,b,dark,[k*.02,0,0]);
    add('juntaExt',s,cil(.045,.22,12),steel,[k*.15,0,0],AX);});

  /* Manguetas (referencia de suspensión y dirección) */
  const gMa=piece('mangueta',[0,0,0]);
  const mM=M(0x6f7c84,.6,.45);
  ['i','d'].forEach(l=>{const p=piv(gMa,l), k=SG[l];
    add('mangueta',p,new THREE.BoxGeometry(.1,.34,.34),mM,[k*.12,0,0]);
    add('mangueta',p,new THREE.BoxGeometry(.08,.42,.1),mM,[k*.1,.36,0],[0,0,k*.1]);
    add('mangueta',p,new THREE.BoxGeometry(.08,.2,.1),mM,[k*.1,-.26,0]);
    add('mangueta',p,new THREE.BoxGeometry(.07,.07,.32),mM,[k*.08,.04,-.3]);});

  /* Rodamientos de rueda */
  const gRo=piece('rodamiento',[0,.7,0]);
  ['i','d'].forEach(l=>{const p=piv(L('rodamiento',gRo,l),l), k=SG[l];
    add('rodamiento',p,ring(.075,.15,.1,28),steel,[k*.12,0,0],AX);
    add('rodamiento',p,ring(.1,.125,.104,28),M(0xd2d9dc,.95,.15),[k*.12,0,0],AX);});

  /* Bujes */
  const gB=piece('buje',[0,-.5,0]);
  const bM=M(0x8e989e,.75,.38);
  ['i','d'].forEach(l=>{const s=pivGiro(L('buje',gB,l),l), k=SG[l];
    add('buje',s,cil(.07,.14,18),bM,[k*.14,0,0],AX);
    add('buje',s,cil(.19,.04,28),bM,[k*.21,0,0],AX);
    for(let j=0;j<4;j++){const t=j/4*Math.PI*2+.4; add('buje',s,cil(.016,.1,8),steel,[k*.25,Math.cos(t)*.13,Math.sin(t)*.13],AX);}});

  /* Tuercas de palier */
  const gT=piece('tuerca',[0,.5,0]);
  ['i','d'].forEach(l=>{const s=pivGiro(L('tuerca',gT,l),l); add('tuerca',s,cil(.06,.06,6),M(0xc9b27a,.8,.3),[SG[l]*.25,0,0],AX);});

  /* Ruedas */
  const gW=piece('rueda',[0,0,0]);
  ['i','d'].forEach(l=>{const s=pivGiro(L('rueda',gW,l),l); TRN.rueda(a,'rueda',pos(s,[SG[l]*.36,0,0]),.5,.36,SG[l]);});

  a.tr={thr:.3,steer:0,s:0,v:0,e:0,hielo:false,th:{i:0,d:0,c:0}};
},

mandos(a,dock){
  TRN.mandos(a,dock,[{id:'hielo',label:'Rueda dcha. en hielo',toast:v=>v?'La rueda derecha pisa hielo':'Las dos ruedas agarran'}]);
},

animar(a,dt,now){
  const R=a.R, t=a.tr, est=a.estado, th=t.th;
  const vT=t.thr*130*est.omega, k=Math.min(1,dt*.9);
  if(t.hielo){ t.v+=(0-t.v)*Math.min(1,dt*2); t.e+=(TRN.rpmDe(vT)-t.e)*Math.min(1,dt*1.5); }
  else { t.v+=(vT-t.v)*k; t.e+=(0-t.e)*Math.min(1,dt*3); }
  t.s+=(t.steer-t.s)*Math.min(1,dt*4);
  const w=TRN.cinem(t.v,t.s);
  const wi=w.fi, wd=w.fd+2*t.e, c=(wi+wd)/2;
  th.i+=TRN.rad(wi)*dt; th.d+=TRN.rad(wd)*dt; th.c+=TRN.rad(c)*dt;
  R.spin.i.forEach(g=>g.rotation.x=th.i); R.spin.d.forEach(g=>g.rotation.x=th.d);
  R.piv.i.forEach(g=>g.rotation.y=w.ai); R.piv.d.forEach(g=>g.rotation.y=w.ad);
  R.dif.caja.rotation.x=th.c;
  R.dif.pl.i.rotation.x=th.i; R.dif.pl.d.rotation.x=th.d;
  const sat=(th.i-th.d)/2*1.6;
  R.dif.sats.forEach((g,j)=>g.rotation.y=j?sat:-sat);
  R.pin.rotation.x=ENG.fase(th.c,47,12,R.corA);
  // Par: se ilumina lo que empuja
  const f=new Set();
  if(t.thr>.01 && est.omega>.05){ f.add(R.pinM); f.add(R.corM); f.add(R.pm.d); f.add(R.pmI); if(!t.hielo) f.add(R.pm.i); }
  R.G.update(f,now);
  const satOn=Math.abs(wi-wd)>6;
  SND.motor(800+t.v*38,t.thr,est.omega>.3);
  SND.tono('dif',TRN.rpmDe(t.v)*4.1/60*41,Math.min(.022,t.v/100*.02)*est.omega,'triangle');
  SND.ruido('patina',1500,t.hielo&&t.e>20?.04:0,3);
  const rows=[['Velocidad',TRN.kmh(t.v),''],['Corona',TRN.fmtRpm(c),''],
    ['Rueda izq.',TRN.fmtRpm(wi),''],['Rueda dcha.',TRN.fmtRpm(wd),t.hielo&&t.e>20?'bad':''],
    ['Satélites',satOn?'Girando':'Quietos',satOn?'warn':'ok']];
  if(t.hielo && t.e>20) rows.push(['Coche','No avanza','bad']);
  return rows;
}
};
