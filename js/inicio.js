(function () {
  const C = window.TRODAIL;
  const raiz = document.documentElement;

  // Video del héroe: archivo propio o YouTube; si no hay, fondo animado.
  const caja = document.getElementById('video');
  if (C.video) caja.parentElement.classList.add('con-video');
  const yt = C.video.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
  if (yt) {
    const f = el('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&mute=1&loop=1&playlist=${yt[1]}&controls=0&playsinline=1&rel=0`;
    f.allow = 'autoplay; encrypted-media';
    f.title = 'Video de Trodail';
    caja.append(f);
  } else if (C.video) {
    const v = el('video');
    Object.assign(v, { src: C.video, autoplay: true, muted: true, loop: true, playsInline: true });
    v.addEventListener('error', () => {
      v.remove();
      caja.classList.add('sin-video');
      caja.parentElement.classList.remove('con-video');
    });
    caja.append(v);
  } else {
    caja.classList.add('sin-video');
  }

  const paises = document.getElementById('lista-paises');
  C.paises.forEach((p) => {
    const t = el('article', 'pais');
    t.style.setProperty('--c', p.color);
    t.append(el('h3', '', p.nombre), el('p', 'lema', p.lema), el('p', '', `Capital: ${p.capital}`),
      el('p', '', `Idioma: ${p.idioma}`), el('p', '', `Moneda: ${p.moneda}`));
    paises.append(t);
  });

  const rejilla = document.getElementById('rejilla');
  const capitulos = document.getElementById('capitulos');
  C.funciones.forEach((f, i) => {
    const t = el('article', 'tarjeta');
    t.style.setProperty('--c', f.color);
    t.append(el('h3', '', f.titulo), el('p', '', f.texto));
    rejilla.append(t);

    const escena = el('div', 'escena capitulo');
    const fija = el('div', 'fija');
    const centro = el('div', 'centro');
    fija.style.setProperty('--c', f.color);
    centro.append(el('span', 'num', String(i + 1).padStart(2, '0')), el('h2', '', f.titulo), el('p', '', f.texto));
    fija.append(centro);
    escena.append(fija);
    capitulos.append(escena);
  });

  // Intro: el scroll de cada escena (0 → 1) mueve su contenido.
  if (!raiz.classList.contains('con-intro')) return;
  history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  const escenas = [...document.querySelectorAll('#intro .escena')];
  const limitar = (n) => Math.min(1, Math.max(0, n));
  let pedido = false;

  function pintar() {
    pedido = false;
    if (!raiz.classList.contains('con-intro')) return;
    escenas.forEach((e, i) => {
      const r = e.getBoundingClientRect();
      const p = limitar(-r.top / (r.height - innerHeight));
      const entra = i === 0 ? 1 : limitar(p / 0.3);
      const sale = i === escenas.length - 1 ? 0 : limitar((p - 0.7) / 0.3);
      const c = e.querySelector('.centro');
      c.style.opacity = entra * (1 - sale);
      c.style.transform = `translateY(${(1 - entra) * 60 - sale * 60}px) scale(${1 + (i === 0 ? p * 0.35 : 0)})`;
      if (i === 0) e.querySelector('.pista').style.opacity = 1 - limitar(p * 5);
    });
    if (document.getElementById('sitio').getBoundingClientRect().top <= innerHeight * 0.4) recordar();
  }
  function recordar() { try { localStorage.setItem('trodail_intro', '1'); } catch (e) {} }
  function terminar() {
    recordar();
    raiz.classList.remove('con-intro');
    history.replaceState(null, '', location.pathname);
    scrollTo(0, 0);
  }
  const alMover = () => { if (!pedido) { pedido = true; requestAnimationFrame(pintar); } };
  addEventListener('scroll', alMover, { passive: true });
  addEventListener('resize', alMover);
  document.getElementById('saltar').addEventListener('click', terminar);
  document.getElementById('entrar').addEventListener('click', terminar);
  // Los enlaces del menú cierran la intro para que la navegación funcione.
  addEventListener('hashchange', () => { if (raiz.classList.contains('con-intro')) { const h = location.hash; terminar(); location.hash = h; } });
  pintar();
})();
