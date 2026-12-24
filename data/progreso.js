// ─── PROGRESO DEL SERVIDOR ───
// Cada tarea: { t: 'texto', e: 'hecho' | 'proceso' | 'pendiente' }
// Una categoría puede tener "tareas", o "grupos" (ej. cada facción). Los % se calculan solos.
// BORRADOR: los estados son una estimación. Corrígelos y pon borrador: false.
window.PROGRESO = {
  borrador: true,
  actualizado: '',
  categorias: [
    { nombre: 'Facciones', color: '#f4bd45', grupos: [
      { nombre: 'Policía de Montelara', tareas: [
        { t: 'Registro policial', e: 'proceso' },
        { t: 'Emergencias', e: 'proceso' },
        { t: 'Radios y comandos /r /dep /f', e: 'proceso' },
      ] },
      { nombre: 'Médicos', tareas: [
        { t: 'Hospital: baños y ordenadores', e: 'hecho' },
        { t: 'Radios y comandos', e: 'proceso' },
      ] },
      { nombre: 'Militares', tareas: [
        { t: 'Seguridad y gestión', e: 'proceso' },
        { t: 'Radios y comandos', e: 'proceso' },
      ] },
    ] },
    { nombre: 'Trabajos', color: '#5fd08a', tareas: [
        { t: 'Granjas', e: 'proceso' },
        { t: 'Minas', e: 'proceso' },
        { t: 'Explotación forestal', e: 'proceso' },
        { t: 'Transporte y fletes', e: 'proceso' },
        { t: 'Autobuses', e: 'proceso' },
    ] },
    { nombre: 'Negocios', color: '#ff8a65', tareas: [
        { t: 'Gasolineras', e: 'proceso' },
        { t: 'Tiendas de ropa', e: 'proceso' },
        { t: 'Talleres mecánicos', e: 'proceso' },
    ] },
    { nombre: 'Personaje y mundo', color: '#c59bff', tareas: [
        { t: 'Casas', e: 'proceso' },
        { t: 'Necesidades y baños', e: 'hecho' },
        { t: 'NPCs en la ciudad', e: 'pendiente' },
    ] },
    { nombre: 'Tecnología', color: '#6fb1ff', tareas: [
        { t: 'Móvil: carga y batería', e: 'proceso' },
        { t: 'Correo', e: 'proceso' },
        { t: 'PC, documentos e impresoras', e: 'hecho' },
        { t: 'Launcher para Windows', e: 'proceso' },
        { t: 'App para móviles', e: 'pendiente' },
    ] },
  ],
};
