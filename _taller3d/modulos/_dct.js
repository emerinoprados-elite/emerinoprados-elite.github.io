/* Conducción común de la caja pilotada de doble embrague (8 marchas + R): mandos, cambio automático y manual,
   preselección en el eje libre y cruce de presión entre K1 (impares, eje macizo) y K2 (pares y R, eje hueco).
   Lo usan el taller del doble embrague y el de la caja pilotada. */
window.DCT=(function(){
'use strict';
// Relaciones = dientes de la rueda del secundario / dientes del piñón del primario (suman 55 dientes)
const REL=[0,45/10,40/15,36/19,32/23,29/26,26/29,23/32,21/34], RR=30/12, FINAL=3.3;
const rel=g=>g==='R'?RR:(REL[g]||0);
const tot=g=>rel(g)*FINAL;
const rpmEje=(v,g)=>g?TRN.rpmDe(v)*tot(g):0;
const imp=g=>g!=='R' && g%2===1;
function estado(){ return {thr:.35,v:0,sel:'N',g:0,pre:0,man:false,lenta:false,freno:false,sh:null,rpm:800,p1:0,p2:0,e1:0,e2:0,patina:false}; }
function cambiar(t,n){ if(n===t.g||t.sh) return; if(imp(n)===imp(t.g)){ t.g=n; return; } t.pre=n; t.sh={de:t.g,a:n,p:0}; }

function mandos(a,dock,t){
  dock.classList.add('dock-t');
  dock.innerHTML=`<label for="acel">Acelerador <b id="acelVal">35 %</b></label>
    <input type="range" id="acel" min="0" max="100" value="35" aria-label="Acelerador">
    <div class="btns">
      <button type="button" data-b="R">R</button><button type="button" data-b="N">N</button><button type="button" data-b="D">D</button>
      <button type="button" data-b="menos" aria-label="Bajar marcha">−</button><button type="button" data-b="mas" aria-label="Subir marcha">+</button>
      <button type="button" data-b="freno">Freno</button><button type="button" data-b="lenta">Cámara lenta</button>
    </div>`;
  const q=s=>dock.querySelector(s);
  q('#acel').addEventListener('input',e=>{t.thr=e.target.value/100; q('#acelVal').textContent=e.target.value+' %';});
  const marcar=()=>{[['R',t.sel==='R'],['N',t.sel==='N'],['D',t.sel==='D'],['freno',t.freno],['lenta',t.lenta],['mas',t.man],['menos',t.man]].forEach(([id,on])=>{const b=q(`[data-b="${id}"]`); b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on));});};
  const pedir=d=>{
    if(t.sel!=='D'){ a.toast('Pon primero la D.',true); return; }
    if(t.sh) return;
    const n=t.g+d; if(n<1||n>8) return;
    if(d<0 && rpmEje(t.v,n)>6300){ a.toast('La mecatrónica no baja a '+n+'.ª: el motor pasaría de 6300 rpm.',true); return; }
    t.man=true; cambiar(t,n); a.toast('Modo manual: '+n+'.ª');
  };
  dock.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click',()=>{
    const id=b.dataset.b;
    if(id==='N'){ t.sel='N'; t.man=false; t.sh=null; a.toast('Punto muerto: los dos embragues abiertos'); }
    else if(id==='D'){
      if(t.sel==='R' && t.v>2){ a.toast('Para el coche antes de pasar de R a D.',true); }
      else if(t.sel!=='D'){ t.sel='D'; t.g=1; t.pre=2; t.man=false; t.sh=null; a.toast('D: 1.ª metida en el eje impar y 2.ª preseleccionada en el par'); }
      else if(t.man){ t.man=false; a.toast('Vuelve al modo automático'); } }
    else if(id==='R'){
      if(t.sel==='D' && t.v>2){ a.toast('Para el coche antes de meter la R.',true); }
      else { t.sel='R'; t.g='R'; t.pre=1; t.man=false; t.sh=null; a.toast('R: la marcha atrás va en el eje par, con K2'); } }
    else if(id==='mas') pedir(1);
    else if(id==='menos') pedir(-1);
    else if(id==='freno') t.freno=!t.freno;
    else if(id==='lenta'){ t.lenta=!t.lenta; a.toast(t.lenta?'Cámara lenta: el cambio dura 5 veces más':'Velocidad normal'); }
    marcar();
  }));
  marcar();
}

/* Un paso de simulación. Devuelve el tiempo efectivo (con pausa y cámara lenta) */
function paso(a,t,dt){
  const est=a.estado, d=dt*est.omega*(t.lenta?.2:1), D=t.sel==='D', marcha=D||t.sel==='R';
  if(D && !t.man && !t.sh && t.g){
    const sube=2300+t.thr*3600, baja=1100+t.thr*900;
    if(t.rpm>sube && t.g<8) cambiar(t,t.g+1);
    else if(t.rpm<baja && t.g>1 && t.v>2) cambiar(t,t.g-1);
  }
  if(D && t.man && !t.sh && t.g>1 && t.rpm<1000 && t.v>2) cambiar(t,t.g-1);
  if(D && !t.sh && t.g>1 && t.v<2){ t.g=1; t.pre=2; }
  if(D && !t.sh && t.g){ const n=t.thr>.08?t.g+1:t.g-1; t.pre=t.g===1?2:(t.g===8?7:n); }
  let p1=0,p2=0,acc=0,libre=!marcha; t.patina=false;
  if(marcha && t.g){
    if(t.sh){
      t.sh.p+=d/.45; const p=Math.min(1,t.sh.p), s=p*p*(3-2*p);
      if(imp(t.sh.de)){p1=1-s;p2=s;} else {p2=1-s;p1=s;}
      t.rpm=rpmEje(t.v,t.sh.de)*(1-s)+rpmEje(t.v,t.sh.a)*s;
      acc=t.thr*tot(t.sh.a)*1.1;
      if(t.sh.p>=1){ t.g=t.sh.a; t.sh=null; }
    } else {
      const rw=rpmEje(t.v,t.g), arranque=(t.g===1||t.g==='R') && rw<1100;
      if(t.freno && t.v<4) libre=true;
      else if(arranque){
        t.patina=true; const k=.35+.5*Math.max(.15,t.thr); if(imp(t.g)) p1=k; else p2=k;
        t.rpm+=(900+t.thr*1800-t.rpm)*Math.min(1,dt*4);
        acc=t.thr<.03?(t.v<6?1.5:0):t.thr*tot(t.g)*1.1;
      } else {
        if(imp(t.g)) p1=1; else p2=1;
        t.rpm=rw; const par=rw>6300?0:(rw<1500?.8:1);
        acc=t.thr*tot(t.g)*1.1*par-(t.thr<.04?tot(t.g)*.03*rw/1000:0);
      }
    }
  }
  if(libre) t.rpm+=(800+t.thr*5400-t.rpm)*Math.min(1,dt*4);
  t.p1+=(p1-t.p1)*Math.min(1,dt*12); t.p2+=(p2-t.p2)*Math.min(1,dt*12);
  const roz=t.v>0?.25+.00045*t.v*t.v:0;
  t.v=Math.max(0,t.v+(acc-roz-(t.freno&&t.v>0?30:0))*d);
  // Régimen de cada eje de entrada: el de la marcha que empuja y el de la preseleccionada
  const sh=t.sh, gImp=!t.g?0:(sh?(imp(sh.de)?sh.de:sh.a):(imp(t.g)?t.g:t.pre)), gPar=!t.g?0:(sh?(imp(sh.de)?sh.a:sh.de):(imp(t.g)?t.pre:t.g));
  t.e1=marcha?rpmEje(t.v,gImp):(t.p1>.5?t.rpm:0);
  t.e2=marcha?rpmEje(t.v,gPar):0;
  if(t.patina){ if(imp(t.g)) t.e1=Math.max(t.e1,t.rpm*t.p1*.6); else t.e2=Math.max(t.e2,t.rpm*t.p2*.6); }
  t.gImp=gImp; t.gPar=gPar;
  return d;
}
/* Filas comunes del marcador */
function filas(t){
  const pc=p=>Math.round(p*100)+' %', sh=t.sh;
  const nom=g=>g==='R'?'R':g+'.ª';
  const mar=t.sel==='N'?'N':(sh?nom(sh.de)+' → '+nom(sh.a):nom(t.g)+(t.man?' (M)':''));
  return [['Velocidad',TRN.kmh(t.v),''],['Motor',TRN.fmtRpm(t.rpm),t.rpm>6000?'bad':t.rpm>5200?'warn':''],
    ['Marcha',mar,sh?'warn':''],['Preselec.',t.sel==='D'&&!sh&&t.pre?nom(t.pre):'—','cool'],
    ['K1 impares',pc(t.p1),t.p1>.05&&t.p1<.95?'warn':t.p1>=.95?'ok':''],['K2 pares y R',pc(t.p2),t.p2>.05&&t.p2<.95?'warn':t.p2>=.95?'ok':'']];
}
return {REL,RR,FINAL,rel,tot,rpmEje,imp,estado,cambiar,mandos,paso,filas};
})();
