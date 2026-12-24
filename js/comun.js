(function () {
  const C = window.TRODAIL;
  document.querySelectorAll('[data-logo]').forEach((i) => { i.src = C.logo; });
  document.querySelectorAll('[data-discord]').forEach((a) => {
    if (C.discord) { a.href = C.discord; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.setAttribute('aria-disabled', 'true'); a.title = 'Enlace de Discord pendiente'; }
  });
  // Crea un elemento con clase y texto (nunca HTML).
  window.el = (tag, clase, texto) => {
    const n = document.createElement(tag);
    if (clase) n.className = clase;
    if (texto !== undefined) n.textContent = texto;
    return n;
  };
})();
