/* Taller 3D de la dirección asistida eléctrica (EPS de columna): sensor de par con barra de torsión, motor eléctrico
   con reductor de tornillo sinfín en la columna, centralita, cremallera, bieletas, manguetas y ruedas. */
window.TALLER = {
clave:'taller3d-dir-electrica-v1',
textos:{
  sist:'la dirección eléctrica', montado:'¡Dirección eléctrica montada!', desmontado:'¡Dirección eléctrica desmontada!',
  intro:'Dirección asistida eléctrica: un sensor mide cuánta fuerza haces en el volante y la centralita manda a un motor eléctrico en la columna que ayude. Gira el volante con el coche parado y luego a 100 km/h: la asistencia baja con la velocidad para que el coche vaya firme.',
  ayuda:'Mira el <b>esfuerzo en el volante</b> con y sin asistencia: quita el <b>Contacto</b> o pulsa <b>Avería</b> y gira aparcando. Pulsa <b>Despiece</b> para separar las piezas.',
  retoMontar:'Solo quedan las manguetas con las ruedas.'
},
CAT:{
  asist:{label:'Asistencia eléctrica',color:'#5fd3e6',risk:'Desconecta la batería antes de soltar el motor o la centralita. Después de cambiar la columna, la cremallera o hacer la alineación hay que calibrar el sensor de ángulo con la diagnosis.'},
  mec:{label:'Mecánica de la dirección',color:'#ffd04a',risk:'Para separar las rótulas usa extractor. Las tuercas autoblocantes son de un solo uso. Tras cambiar bieletas o rótulas, alineación.'},
  conductor:{label:'Volante y columna',color:'#c3ccd0',risk:'El volante lleva el airbag: desconecta la batería, espera unos minutos y guárdalo con la cara hacia arriba.'}
},
P:{
  ruedas:{name:'Manguetas y ruedas',cat:'mec',fn:'Las manguetas giran sobre su eje con la dirección y llevan las ruedas. Cada rueda gira un ángulo distinto en las curvas.',dato:'Aquí son la referencia. Tienen su propio taller 3D, suspensión y dirección.'},
  cremallera:{name:'Cremallera',cat:'mec',fn:'Barra dentada que el piñón de la columna mueve de un lado a otro para empujar las bieletas.',dato:'Si tiene holgura, se nota un golpeteo en el volante al pasar baches. Revisa sus fuelles.'},
  bieletas:{name:'Bieletas y rótulas',cat:'mec',fn:'Unen la cremallera con el brazo de cada mangueta. Girando su rosca se ajusta la convergencia.',dato:'Con holgura, el coche se va de un lado a otro en recta. Después de cambiarlas, alineación.'},
  columna:{name:'Columna con cardán',cat:'conductor',fn:'Lleva el giro del volante al piñón de la cremallera. En este tipo de dirección lleva también el sensor de par y el motor de asistencia.',dato:'En un choque se acorta para proteger al conductor.'},
  sensorPar:{name:'Sensor de par y de ángulo',cat:'asist',fn:'Una barra de torsión dentro de la columna se retuerce un poco cuando haces fuerza. El sensor mide ese giro: así la centralita sabe cuánto ayudar y hacia qué lado. También mide el ángulo del volante.',dato:'Si da una señal desviada, el volante tira solo hacia un lado. Tras cambiarlo, calibración con la diagnosis.'},
  motorEPS:{name:'Motor y reductor',cat:'asist',fn:'Motor eléctrico sin escobillas que mueve la columna con un tornillo sinfín y una corona. Solo gasta energía cuando giras, por eso ahorra combustible frente a la hidráulica.',dato:'Si la corona de plástico del reductor se gasta, se oye un golpeteo en la columna al girar en parado.'},
  centralita:{name:'Centralita de la dirección',cat:'asist',fn:'Lee el par, el ángulo y la velocidad del coche y decide cuánta corriente manda al motor. A más velocidad, menos asistencia.',dato:'Con la tensión de la batería baja reduce la asistencia para protegerse. También hace que el volante vuelva al centro y ayuda al asistente de carril.'},
  volante:{name:'Volante',cat:'conductor',fn:'Sobre él actúa el conductor. Con la relación de la dirección, unos 15° de volante giran 1° la rueda.',dato:'Se monta centrado con las ruedas rectas y lleva el airbag.'}
},
ORDER:['ruedas','cremallera','bieletas','columna','sensorPar','motorEPS','centralita','volante'],
BASE:['ruedas'],
BUILD:{
  cremallera:{name:'Cremallera',pre:[],why:''},
  bieletas:{name:'Bieletas y rótulas',pre:['cremallera'],why:'Las bieletas van roscadas a los extremos de la cremallera.',whyOut:'Las bieletas están roscadas a la cremallera.'},
  columna:{name:'Columna con cardán',pre:['cremallera'],why:'El cardán inferior de la columna se acopla al piñón de la cremallera.',whyOut:'La columna está acoplada al piñón de la cremallera.'},
  sensorPar:{name:'Sensor de par',pre:['columna'],why:'El sensor va en la columna, sobre la barra de torsión.',whyOut:'El sensor va en la columna.'},
  motorEPS:{name:'Motor y reductor',pre:['columna'],why:'El reductor engrana con la corona de la columna.',whyOut:'El motor engrana con la columna.'},
  centralita:{name:'Centralita',pre:['sensorPar','motorEPS'],why:'La centralita se conecta al sensor y al motor: tienen que estar los dos.',whyOut:'La centralita está conectada al sensor y al motor.'},
  volante:{name:'Volante',pre:['columna','sensorPar'],why:'El volante va al final, centrado con las ruedas rectas, sobre la columna con su sensor.',whyOut:'El volante tapa el extremo de la columna.',ok:'Ahora toca calibrar el sensor de ángulo con la diagnosis.'}
},
CASES:[
  {s:'Sin tocar el volante, el coche tira hacia la derecha; las ruedas y la alineación están bien.',ok:['sensorPar'],hint:'La asistencia ayuda como si alguien girara el volante.',ex:'Sensor de par con la señal desviada: la centralita asiste sin que el conductor haga fuerza. Se cambia o se calibra.'},
  {s:'Golpeteo en la columna al girar con el coche parado.',ok:['motorEPS'],hint:'El ruido sale de dentro de la columna, de algo que engrana.',ex:'Corona del reductor de tornillo sinfín gastada.'},
  {s:'Tras cambiar la cremallera el volante no vuelve bien al centro y el ESP marca un error.',ok:['centralita'],hint:'Las piezas están bien, pero alguien no sabe dónde está el centro.',ex:'Falta calibrar el sensor de ángulo con la diagnosis: la centralita y el ESP no conocen la posición recta.'},
  {s:'El coche se va de un lado a otro en recta y hay que corregir todo el rato.',ok:['bieletas'],hint:'Hay juego entre la cremallera y las ruedas.',ex:'Rótulas o bieletas con holgura. Se cambian y se alinea.'},
  {s:'Golpe seco en el volante al pasar baches, fuelle roto y la barra con holgura.',ok:['cremallera'],hint:'La holgura está en la barra dentada.',ex:'Cremallera con holgura en el piñón o en sus casquillos.'},
  {s:'Volante muy duro de repente y testigo de dirección encendido, sin ruidos.',ok:['centralita','motorEPS'],hint:'La asistencia se ha cortado del todo.',ex:'Fallo de la centralita o del motor: la dirección sigue funcionando, pero sin ayuda. Lee los códigos con la diagnosis.'}
],
vista:{origen:[0,-.1,0], suelo:-.52, az:.55, pol:1.15, centro:[0,.3], tam:2.3, despiece:{centro:[0,.5], tam:3.8}},

construir(a){
  const {THREE,M,piece,add,AX}=a; a.R={}; const R=a.R, cil=TRN.cil;
  DIR.base(a,{exCrem:[0,-1.1,.2],exCol:[0,.4,-.9]});
  const pos=(g,v)=>{const p=new THREE.Group(); p.position.set(...v); g.add(p); return p;};
  const c=R.colB; // tramo superior de la columna
  /* Sensor de par: anillo sobre la columna */
  const gS=piece('sensorPar',[-.6,.6,-.5]);
  const sg=TRN.entre(gS,R.p1,R.vc); R.senM=M(0x5fd3e6,.4,.45); R.senM.emissive=new THREE.Color(0x5fd3e6);
  add('sensorPar',sg.g,cil(.09,.12,20),R.senM,[c.len*.55,0,0],AX);
  add('sensorPar',sg.g,new THREE.BoxGeometry(.06,.1,.08),M(0x14181b,.2,.6),[c.len*.55,.12,0]);
  /* Motor y reductor */
  const gMo=piece('motorEPS',[.9,.3,-.3]);
  const mg=TRN.entre(gMo,R.p1,R.vc);
  add('motorEPS',mg.g,cil(.13,.16,24),M(0x6e787e,.6,.45),[c.len*.35,0,0],AX);
  R.cor=pos(mg.g,[c.len*.35,0,0]); add('motorEPS',R.cor,ENG.gearGeo(26,.008,.05,.03),M(0xd2d9dc,.3,.6),[0,0,0],[0,Math.PI/2,0]);
  R.motM=M(0x2b3238,.5,.45); R.motM.emissive=new THREE.Color(0xff6a00);
  add('motorEPS',mg.g,cil(.09,.32,20),R.motM,[c.len*.35,-.05,.28],[Math.PI/2,0,0]);
  R.rot=pos(mg.g,[c.len*.35,-.05,.46]); add('motorEPS',R.rot,new THREE.BoxGeometry(.12,.02,.02),M(0xf2f2f2,.2,.5),[0,0,0]);
  /* Centralita */
  const gU=piece('centralita',[1.0,.8,-.2]);
  add('centralita',gU,new THREE.BoxGeometry(.24,.16,.12),M(0x14181b,.3,.55),[.85,.62,-.42]);
  add('centralita',gU,new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[.85,.62,-.36],[.8,.55,-.2],[.7,.5,-.2]].map(p=>new THREE.Vector3(...p))),12,.015,6),M(0x111111,.2,.6));
  a.ds={steer:0,steerT:0,v:0,contacto:true,averia:false,ang:0,s0:0,thM:0};
},
mandos(a,dock){ DIR.mandos(a,dock,a.ds,[{id:'contacto',label:'Contacto',toast:v=>v?'Contacto puesto: la asistencia funciona aunque el motor esté parado':'Sin contacto: sin asistencia'},{id:'averia',label:'Avería asistencia',toast:v=>v?'Avería: la dirección sigue funcionando, pero sin ayuda':'Asistencia reparada'}]); },
animar(a,dt,now){
  const R=a.R, t=a.ds, est=a.estado;
  t.steer+=(t.steerT-t.steer)*Math.min(1,dt*3);
  const w=DIR.mover(a,t.steer), vel=(t.steer-t.s0)/Math.max(dt,1e-3); t.s0=t.steer;
  const ang=(Math.abs(w.ai)+Math.abs(w.ad))/2;
  const F=DIR.fuerza(ang,t.v), T0=F*.012;
  const asis=(t.contacto&&!t.averia)?Math.max(.3,Math.min(.85,.85-t.v/200)):0;
  const Tv=T0*(1-asis)+Math.abs(vel)*.6, I=T0*asis*3.2+(Math.abs(vel)>.02&&asis?2:0);
  t.thM+=vel*dt*40*(asis?1:0); R.rot.rotation.z=t.thM; R.cor.rotation.x=-t.steer*6;
  R.motM.emissiveIntensity=Math.min(.8,I/40); R.senM.emissiveIntensity=Math.min(.7,(Math.abs(vel)*2+T0*(asis?1:0)/30));
  SND.tono('eps',180+Math.abs(vel)*900,asis&&Math.abs(vel)>.02?.015:0,'sawtooth');
  return [['Volante',Math.round(Math.abs(t.steer)*540)+'°'+(Math.abs(t.steer)<.04?'':(t.steer<0?' izq.':' dcha.')),''],
    ['Velocidad',t.v+' km/h',''],
    ['Esfuerzo',Tv.toFixed(1).replace('.',',')+' N·m',Tv>12?'bad':Tv>6?'warn':'ok'],
    ['Asistencia',Math.round(asis*100)+' %',asis?'cool':'bad'],
    ['Motor EPS',Math.round(I)+' A',I>30?'warn':'']];
}
};
