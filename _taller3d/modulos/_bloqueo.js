/* Nivel 7: el coche completo se desbloquea al superar los seis sistemas. Se puede entrar en modo libre. */
(function(){
  if(!window.NIVELES||NIVELES.abierto(7)||sessionStorage.getItem('taller3d-libre'))return;
  const st=document.createElement('style');
  st.textContent=`#bloqueo{position:fixed;inset:0;z-index:50;display:grid;place-items:center;background:rgba(8,10,14,.86);backdrop-filter:blur(6px);padding:16px;overflow:auto}
#bloqueo .caja{max-width:520px;width:100%;background:#151a22;border:1px solid #2a3240;border-radius:18px;padding:20px;color:#e8edf4;font:15px/1.45 system-ui,sans-serif}
#bloqueo h2{margin:0 0 4px;font-size:22px}#bloqueo p{margin:0 0 12px;color:#9aa6b6}
#bloqueo ol{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:6px}
#bloqueo li a{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:10px;background:#1c232e;color:inherit;text-decoration:none;border:1px solid transparent}
#bloqueo li a:hover{border-color:#ff7a18}#bloqueo li.ok b{color:#4ade80}#bloqueo li b{width:24px;text-align:center;color:#ff9a4a}
#bloqueo li small{margin-left:auto;color:#9aa6b6}
#bloqueo .bts{display:flex;gap:8px;flex-wrap:wrap}#bloqueo button,#bloqueo .bts a{flex:1;min-width:180px;padding:11px 14px;border-radius:12px;border:0;font:600 15px system-ui;cursor:pointer;text-align:center;text-decoration:none}
#bloqueo .sig{background:#ff7a18;color:#111}#bloqueo .libre{background:#2a3240;color:#e8edf4}`;
  document.head.appendChild(st);
  const L=NIVELES.L.slice(0,6), hechos=L.filter(l=>NIVELES.superado(l.n)).length;
  const sig=L.find(l=>!NIVELES.superado(l.n));
  const d=document.createElement('div'); d.id='bloqueo'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true');
  d.innerHTML=`<div class="caja"><h2>🔒 Nivel 7: coche completo</h2>
<p>Para montar el coche entero primero tienes que superar los seis sistemas. Un nivel se supera montando bien al menos uno de sus modelos. Llevas ${hechos} de 6.</p>
<ol>${L.map(l=>{const ok=NIVELES.superado(l.n);return `<li class="${ok?'ok':''}"><a href="../${l.m[0][0]}/"><b>${ok?'✓':l.n}</b>${l.i} ${l.t}<small>${ok?'Superado':'Pendiente'}</small></a></li>`;}).join('')}</ol>
<div class="bts">${sig?`<a class="sig" href="../${sig.m[0][0]}/">Ir al nivel ${sig.n}: ${sig.t}</a>`:''}<button class="libre" type="button">Probar en modo libre</button></div></div>`;
  document.body.appendChild(d);
  d.querySelector('.libre').onclick=()=>{sessionStorage.setItem('taller3d-libre','1');d.remove();};
})();
