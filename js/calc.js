// Cuenta las tareas de una categoría, incluyendo sus subgrupos.
(function (global) {
  function resumen(nodo) {
    const r = { hecho: 0, proceso: 0, pendiente: 0, total: 0, pct: 0 };
    (function contar(n) {
      for (const t of n.tareas || []) {
        r[t.e === 'hecho' || t.e === 'proceso' ? t.e : 'pendiente']++;
        r.total++;
      }
      (n.grupos || []).forEach(contar);
    })(nodo);
    r.pct = r.total ? Math.round((r.hecho / r.total) * 100) : 0;
    return r;
  }
  if (typeof module !== 'undefined') module.exports = { resumen };
  else global.resumen = resumen;
})(this);
