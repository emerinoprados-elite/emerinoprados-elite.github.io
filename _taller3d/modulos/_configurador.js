/* Configurador del coche completo: eliges cada sistema, se comprueba que sean compatibles y el coche se
   construye con esas piezas (se recarga la página). Si no hay configuración guardada, se abre al entrar. */
(function(){
  const CLAVE='taller3d-vehiculo-config';
  const G=[
    ['trac','Tracción',[['del','Delantera','Motor transversal y palieres'],['tras','Trasera','Motor longitudinal, árbol y puente'],['4x4','4x4 conectable','Transferencia con 2H, 4H y 4L']]],
    ['emb','Embrague',[['mono','Monodisco','Con pedal de embrague'],['doble','Doble embrague','En aceite, sin pedal'],['conv','Convertidor de par','Hidráulico, sin pedal']]],
    ['caja','Caja de cambios',[['manual','Manual','5 marchas'],['dct','Pilotada','8 marchas, doble embrague'],['auto','Automática','4 marchas, trenes epicicloidales']]],
    ['dir','Dirección',[['elec','Eléctrica','Motor en la columna'],['hidr','Hidráulica','Bomba movida por el motor']]],
    ['fren','Frenos traseros',[['tambor','Tambor','Zapatas y bombín'],['disco','Disco','Pinza flotante']]]
  ];
  const PAR={mono:'manual',doble:'dct',conv:'auto'};
  function fallo(c){
    if(PAR[c.emb]===c.caja) return '';
    if(c.caja==='dct') return 'La caja pilotada tiene dos primarios, uno para las marchas impares y otro para las pares: necesita un doble embrague, uno para cada eje.';
    if(c.caja==='auto') return 'La caja automática no lleva embrague de fricción: el motor se une a la caja por el convertidor de par, que deja parar el coche con una marcha puesta.';
    if(c.emb==='doble') return 'El doble embrague lo abre y cierra la mecatrónica de una caja pilotada de dos primarios. Una caja manual tiene un solo primario: necesita un embrague monodisco con pedal.';
    return 'El convertidor de par trabaja con una caja automática de trenes epicicloidales. Una caja manual necesita un embrague monodisco con pedal para cambiar de marcha.';
  }
  let guardada=null; try{guardada=JSON.parse(localStorage.getItem(CLAVE)||'null');}catch(e){}
  const st=document.createElement('style');
  st.textContent=`#config{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:rgba(8,10,14,.84);backdrop-filter:blur(5px);padding:14px;overflow:auto}
#config[hidden]{display:none}
#config .caja{max-width:640px;width:100%;background:#151a22;border:1px solid #2a3240;border-radius:18px;padding:18px;color:#e8edf4;font:15px/1.4 system-ui,sans-serif}
#config h2{margin:0 0 4px;font-size:21px}#config>div>p{margin:0 0 12px;color:#9aa6b6}
#config fieldset{border:0;margin:0 0 10px;padding:0}#config legend{font-weight:700;margin-bottom:6px;font-size:14px;color:#ff9a4a;text-transform:uppercase;letter-spacing:.04em}
#config .ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px}
#config label{display:block;padding:8px 10px;border-radius:12px;background:#1c232e;border:1px solid #2a3240;cursor:pointer}
#config label small{display:block;color:#9aa6b6;font-size:12px}
#config input{position:absolute;opacity:0;pointer-events:none}
#config input:checked+label{border-color:#ff7a18;background:rgba(255,122,24,.12)}
#config input:focus-visible+label{outline:2px solid #ff7a18}
#config .aviso{min-height:20px;margin:6px 0 10px;font-size:14px}#config .aviso.mal{color:#ff8b7a}#config .aviso.bien{color:#4ade80}
#config .bts{display:flex;gap:8px;flex-wrap:wrap}#config button{flex:1;min-width:150px;padding:11px 14px;border-radius:12px;border:0;font:600 15px system-ui;cursor:pointer}
#config .montar{background:#ff7a18;color:#111}#config button:disabled{opacity:.4;cursor:not-allowed}#config .ver,#config .cerrar{background:#2a3240;color:#e8edf4}`;
  document.head.appendChild(st);
  const d=document.createElement('div'); d.id='config'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-labelledby','configT');
  const c=Object.assign({},window.COCHE_CFG);
  d.innerHTML=`<div class="caja"><h2 id="configT">🚗 Configura tu coche</h2>
<p>Elige cada sistema. Tienen que ser compatibles entre sí: el embrague con su caja. Después lo montas pieza a pieza y lo conduces.</p>
${G.map(([k,t,ops])=>`<fieldset><legend>${t}</legend><div class="ops">${ops.map(([v,n,s])=>`<input type="radio" name="${k}" id="cf-${k}-${v}" value="${v}"${c[k]===v?' checked':''}><label for="cf-${k}-${v}">${n}<small>${s}</small></label>`).join('')}</div></fieldset>`).join('')}
<div class="aviso" role="status"></div>
<div class="bts"><button type="button" class="montar">Montar este coche</button><button type="button" class="ver">Verlo montado</button>${guardada?'<button type="button" class="cerrar">Cancelar</button>':''}</div></div>`;
  document.body.appendChild(d);
  const av=d.querySelector('.aviso'), bm=d.querySelector('.montar'), bv=d.querySelector('.ver');
  const leer=()=>{G.forEach(([k])=>{c[k]=d.querySelector(`input[name="${k}"]:checked`).value;});};
  const pinta=()=>{leer(); const f=fallo(c); av.textContent=f||'✓ Configuración compatible.'; av.className='aviso '+(f?'mal':'bien'); bm.disabled=bv.disabled=!!f;};
  d.addEventListener('change',pinta); pinta();
  const ir=montar=>{ if(fallo(c)) return; localStorage.setItem(CLAVE,JSON.stringify(c)); if(montar) sessionStorage.setItem('taller3d-vehiculo-montar','1'); location.reload(); };
  bm.onclick=()=>ir(true); bv.onclick=()=>ir(false);
  const bc=d.querySelector('.cerrar'); if(bc) bc.onclick=()=>{d.hidden=true;};
  d.hidden=!!guardada;
  // Botón para volver a abrirlo
  const tools=document.querySelector('.tools');
  if(tools){ const b=document.createElement('button'); b.className='tool'; b.id='btnConfig'; b.type='button';
    b.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="2.4"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4"/></svg>Configurar';
    b.onclick=()=>{d.hidden=false;}; tools.insertBefore(b,tools.firstChild); }
  // Tras elegir «Montar este coche», empieza en el modo Montar
  if(sessionStorage.getItem('taller3d-vehiculo-montar')){ sessionStorage.removeItem('taller3d-vehiculo-montar');
    setTimeout(()=>{const t=document.querySelector('.tab[data-mode="build"]'); if(t) t.click();},400); }
})();
