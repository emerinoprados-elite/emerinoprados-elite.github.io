/* Sonidos sintetizados (Web Audio), comunes a todos los talleres 3D. Nada de archivos: todo se genera.
   - motor(rpm, acelerador, enMarcha): 4 cilindros, dos explosiones por vuelta.
   - tono(nombre, Hz, volumen, forma): zumbidos continuos (engranajes, diferencial, cojinete, ABS).
   - ruido(nombre, Hz, volumen, Q): roces y chirridos (embrague patinando, pastillas, neumático).
   - golpe(volumen) y rascar(): sonidos cortos (bache, marcha que rasca).
   El navegador solo deja sonar tras un toque; el botón Sonido de la barra lo silencia todo y se recuerda. */
window.SND=(function(){
'use strict';
let ctx=null, master=null, motorN=null, ruidoBuf=null;
const canales={};
let activo=localStorage.getItem('taller3d-sonido')!=='no';
function iniciar(){
  if(ctx) return;
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  ctx=new AC(); master=ctx.createGain(); master.gain.value=activo?1:0; master.connect(ctx.destination);
  ruidoBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
  const d=ruidoBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
}
function fuenteRuido(){ const s=ctx.createBufferSource(); s.buffer=ruidoBuf; s.loop=true; return s; }
function crearMotor(){
  const sierra=ctx.createOscillator(); sierra.type='sawtooth';
  const sub=ctx.createOscillator(); sub.type='triangle';
  const lfo=ctx.createOscillator(); const lfoG=ctx.createGain(); lfoG.gain.value=.35;
  const trem=ctx.createGain(); trem.gain.value=.65;
  const filtro=ctx.createBiquadFilter(); filtro.type='lowpass'; filtro.Q.value=4;
  const mS=ctx.createGain(); mS.gain.value=.5; const mB=ctx.createGain(); mB.gain.value=.8;
  const sal=ctx.createGain(); sal.gain.value=0;
  sierra.connect(mS); sub.connect(mB); mS.connect(trem); mB.connect(trem); lfo.connect(lfoG); lfoG.connect(trem.gain);
  trem.connect(filtro); filtro.connect(sal); sal.connect(master);
  [sierra,sub,lfo].forEach(o=>{o.frequency.value=30; o.start();});
  motorN={sierra,sub,lfo,filtro,sal};
}
function canal(nombre,tipo,forma,q){
  if(canales[nombre]) return canales[nombre];
  const sal=ctx.createGain(); sal.gain.value=0; sal.connect(master);
  let c;
  if(tipo==='tono'){ const o=ctx.createOscillator(); o.type=forma||'sine'; o.connect(sal); o.start(); c={o,sal}; }
  else { const s=fuenteRuido(), f=ctx.createBiquadFilter(); f.type='bandpass'; f.Q.value=q||1.5; s.connect(f); f.connect(sal); s.start(); c={f,sal}; }
  return canales[nombre]=c;
}
const listo=()=>ctx && ctx.state==='running';
function boton(){
  const tools=document.querySelector('.tools'); if(!tools || document.getElementById('btnSound')) return;
  const b=document.createElement('button'); b.className='tool'; b.id='btnSound'; b.type='button';
  const pinta=()=>{ b.setAttribute('aria-pressed',String(activo)); b.innerHTML='<i aria-hidden="true">'+(activo?'🔊':'🔇')+'</i> <span>Sonido</span>'; b.title=activo?'Silenciar':'Activar el sonido'; };
  pinta(); tools.appendChild(b);
  b.addEventListener('click',()=>{ activo=!activo; localStorage.setItem('taller3d-sonido',activo?'si':'no'); pinta();
    if(master) master.gain.setTargetAtTime(activo?1:0,ctx.currentTime,.05); });
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boton); else boton();
['pointerdown','keydown'].forEach(ev=>window.addEventListener(ev,()=>{iniciar(); if(ctx&&ctx.state==='suspended'&&!document.hidden) ctx.resume();},{passive:true}));
document.addEventListener('visibilitychange',()=>{ if(ctx){ document.hidden?ctx.suspend():ctx.resume(); } });
return {
  get activo(){return activo;},
  motor(rpm,thr,on){
    if(!listo()) return; if(!motorN) crearMotor();
    const t=ctx.currentTime, f=Math.max(8,rpm/60*2);
    motorN.sierra.frequency.setTargetAtTime(f,t,.03); motorN.sub.frequency.setTargetAtTime(f/2,t,.03); motorN.lfo.frequency.setTargetAtTime(f/4,t,.03);
    motorN.filtro.frequency.setTargetAtTime(220+thr*1400+rpm*.12,t,.05);
    motorN.sal.gain.setTargetAtTime((on&&rpm>150)?Math.min(1,rpm/700)*(.07+.11*thr+rpm/6500*.05):0,t,.06);
  },
  tono(nombre,hz,vol,forma){
    if(!listo()) return; const c=canal(nombre,'tono',forma), t=ctx.currentTime;
    c.o.frequency.setTargetAtTime(Math.max(5,Math.min(8000,hz)),t,.04); c.sal.gain.setTargetAtTime(Math.max(0,vol),t,.05);
  },
  ruido(nombre,hz,vol,q){
    if(!listo()) return; const c=canal(nombre,'ruido',null,q), t=ctx.currentTime;
    c.f.frequency.setTargetAtTime(Math.max(40,hz),t,.05); c.sal.gain.setTargetAtTime(Math.max(0,vol),t,.05);
  },
  golpe(vol){
    if(!listo()) return; const t=ctx.currentTime, v=vol==null?.5:vol;
    const o=ctx.createOscillator(), g=ctx.createGain(); o.type='sine';
    o.frequency.setValueAtTime(120,t); o.frequency.exponentialRampToValueAtTime(45,t+.18);
    g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.001,t+.25);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+.3);
    const s=fuenteRuido(), f=ctx.createBiquadFilter(), gn=ctx.createGain(); f.type='lowpass'; f.frequency.value=700;
    gn.gain.setValueAtTime(v*.5,t); gn.gain.exponentialRampToValueAtTime(.001,t+.12);
    s.connect(f); f.connect(gn); gn.connect(master); s.start(t); s.stop(t+.15);
  },
  rascar(){
    if(!listo()) return; const t=ctx.currentTime;
    const s=fuenteRuido(), f=ctx.createBiquadFilter(), g=ctx.createGain(), am=ctx.createOscillator(), amG=ctx.createGain();
    f.type='bandpass'; f.frequency.value=2400; f.Q.value=3;
    am.type='square'; am.frequency.value=38; amG.gain.value=.12;
    g.gain.setValueAtTime(.12,t); g.gain.linearRampToValueAtTime(0,t+.6);
    am.connect(amG); amG.connect(g.gain);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); am.start(t); s.stop(t+.65); am.stop(t+.65);
  }
};
})();
