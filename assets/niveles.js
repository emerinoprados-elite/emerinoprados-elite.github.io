/* Recorrido por niveles de los Talleres 3D. Un nivel se supera montando bien al menos un modelo de ese sistema
   (el progreso de cada simulador se guarda en este dispositivo). El coche completo se desbloquea con los seis. */
window.NIVELES=(function(){
'use strict';
const L=[
  {n:1,t:'Motor',i:'🔧',m:[['taller-motor','taller3d-motor-v1','Motor']]},
  {n:2,t:'Embragues',i:'⚙️',m:[['taller-embrague','taller3d-embrague-v1','Monodisco'],['taller-doble-embrague','taller3d-doble-embrague-v1','Doble embrague']]},
  {n:3,t:'Cajas de cambio',i:'⚙️',m:[['taller-caja-cambios','taller3d-caja-tres-ejes-v1','Ejes paralelos'],['taller-caja-simplificada','taller3d-caja-dos-ejes-v1','Simplificada'],['taller-caja-pilotada','taller3d-caja-dct-v1','Pilotada 8V'],['taller-caja-automatica','taller3d-caja-auto-v1','Automática']]},
  {n:4,t:'Transmisiones',i:'🛞',m:[['taller-transmision-delantera','taller3d-transmision-delantera-v1','Delantera'],['taller-transmision-trasera','taller3d-transmision-trasera-v1','Trasera'],['taller-transmision-4x4','taller3d-transmision-4x4-v2','4x4']]},
  {n:5,t:'Frenos',i:'🛑',m:[['taller-frenos','taller3d-frenos-v1','Frenos y ruedas']]},
  {n:6,t:'Suspensión y dirección',i:'🛞',m:[['taller-suspension','taller3d-suspension-v1','McPherson'],['taller-direccion-electrica','taller3d-dir-electrica-v1','Dir. eléctrica'],['taller-direccion-hidraulica','taller3d-dir-hidraulica-v1','Dir. hidráulica']]},
  {n:7,t:'Coche completo',i:'🚗',m:[['taller-vehiculo','taller3d-vehiculo-v1','Coche completo']]}
];
const leer=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')||{};}catch(e){return {};}};
const montado=k=>!!leer(k).best;
const superado=n=>L[n-1].m.some(m=>montado(m[1]));
const abierto=n=>n<7||L.slice(0,6).every(l=>superado(l.n));
/* Mapa del recorrido (r = ruta relativa a la raíz de la web) */
function mapa(el,r){
  r=r||'';
  const hechos=L.filter(l=>superado(l.n)).length;
  el.innerHTML=`<div class="niv-cab"><b>Tu recorrido</b><span>${hechos} de 7 niveles superados</span></div><ol class="niveles">${L.map(l=>{
    const ok=superado(l.n), ab=abierto(l.n);
    return `<li class="${ok?'ok':(ab?'':'cerrado')}"><a href="${r}${l.m[0][0]}/"><span class="niv-n">${ok?'✓':(ab?l.n:'🔒')}</span><span class="niv-t">${l.i} ${l.t}</span><span class="niv-e">${ok?'Superado':(ab?'Monta un modelo':'Supera los 6 niveles')}</span></a></li>`;}).join('')}</ol>`;
}
return {L,montado,superado,abierto,mapa};
})();
