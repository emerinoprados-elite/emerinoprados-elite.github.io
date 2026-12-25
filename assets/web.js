/* Web de Eduardo Merino. El contenido ya viene escrito en cada página (lo genera herramientas/generar.py);
   este script registra la app instalable para usarla sin conexión y abre o cierra el menú en el móvil. */
(function () {
  const RAIZ = document.documentElement.dataset.raiz || "";
  if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
    navigator.serviceWorker.register(RAIZ + "sw.js").catch(() => {});

  // Menú del móvil (botón de tres rayas). Sin JavaScript el menú se queda como fila deslizable.
  const boton = document.querySelector(".cab .menu-btn");
  const menu = document.getElementById("menu-principal");
  if (!boton || !menu) return;
  document.documentElement.classList.add("con-menu");
  const poner = abierto => {
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    boton.setAttribute("aria-label", abierto ? "Cerrar el menú" : "Abrir el menú");
    menu.classList.toggle("abierto", abierto);
  };
  boton.addEventListener("click", () => poner(boton.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") poner(false); });
  document.addEventListener("click", ev => { if (!ev.target.closest(".cab")) poner(false); });
})();
