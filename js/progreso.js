(function () {
  const P = window.PROGRESO;
  const NOMBRES = { hecho: 'Hecho', proceso: 'En proceso', pendiente: 'Pendiente' };
  document.querySelectorAll('[data-ejemplo]').forEach((n) => { n.hidden = !P.borrador; });

  function barra(r) {
    const b = el('span', 'barra');
    b.setAttribute('role', 'progressbar');
    b.setAttribute('aria-valuenow', r.pct);
    b.setAttribute('aria-valuemin', 0);
    b.setAttribute('aria-valuemax', 100);
    const i = el('i');
    i.style.width = r.pct + '%';
    b.append(i);
    return b;
  }

  function nodo(n, color) {
    const r = resumen(n);
    const d = el('details', 'nodo');
    d.style.setProperty('--c', n.color || color);
    const s = el('summary');
    const fila = el('span', 'fila');
    fila.append(el('strong', '', n.nombre), el('span', 'cuenta', `${r.hecho}/${r.total}`), el('span', 'pct', r.pct + '%'));
    s.append(fila, barra(r));
    d.append(s);
    if (n.grupos) n.grupos.forEach((g) => d.append(nodo(g, n.color || color)));
    if (n.tareas) {
      const ul = el('ul', 'linea');
      n.tareas.forEach((t) => {
        const e = NOMBRES[t.e] ? t.e : 'pendiente';
        const li = el('li', e);
        li.append(el('span', '', t.t), el('small', '', NOMBRES[e]));
        ul.append(li);
      });
      d.append(ul);
    }
    return d;
  }

  const lista = document.getElementById('lista');
  P.categorias.forEach((c) => lista.append(nodo(c, '#a86500')));

  const total = resumen({ grupos: P.categorias });
  const g = document.getElementById('global');
  g.append(el('div', 'grande', total.pct + '%'),
    el('p', '', `${total.hecho} de ${total.total} tareas completadas · ${total.proceso} en proceso` + (P.actualizado ? ` · Actualizado ${P.actualizado}` : '')),
    barra(total));

  const boton = document.getElementById('todo');
  const todos = () => [...lista.querySelectorAll('details')];
  const etiqueta = () => { boton.textContent = todos().every((d) => d.open) ? 'Contraer todo' : 'Expandir todo'; };
  boton.addEventListener('click', () => {
    const abrir = !todos().every((d) => d.open);
    todos().forEach((d) => { d.open = abrir; });
    etiqueta();
  });
  lista.addEventListener('toggle', etiqueta, true);
})();
