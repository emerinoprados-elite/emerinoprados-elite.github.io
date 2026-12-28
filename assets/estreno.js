/* Simuladores que se estrenan en la app el día de su vídeo tutorial (fechas de la app, las pone herramientas/generar.py).
   Hasta esa hora la web dice «📅 Se abre el …»; al llegar, este script pone el texto de siempre sin volver a generar la web. */
(function () {
  const ahora = Date.now();
  document.querySelectorAll("[data-abre]").forEach(el => {
    if (ahora >= Date.parse(el.dataset.abre)) el.outerHTML = el.dataset.luego || "";
  });
  document.querySelectorAll("[data-abren]").forEach(el => {
    const n = Number(el.dataset.cuenta || 0) + JSON.parse(el.dataset.abren).filter(d => ahora >= Date.parse(d)).length;
    if (n > 0) { el.textContent = n + (n > 1 ? " disponibles" : " disponible"); el.classList.add("listo"); }
  });
})();
