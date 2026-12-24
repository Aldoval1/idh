// ─── PROGRESO DEL SERVIDOR ───
// Cada tarea: { t: 'texto', e: 'hecho' | 'proceso' | 'pendiente' }
// Una categoría puede tener "tareas", o "grupos" (ej. cada facción). Los % se calculan solos.
// Las tareas salen del documento de diseño; los estados son una estimación por confirmar.
// Cuando los hayas revisado, pon borrador: false.
window.PROGRESO = {
  borrador: true,
  actualizado: '',
  categorias: [
    { nombre: 'Facciones', color: '#a86500', grupos: [
      { nombre: 'Gobierno', tareas: [
        { t: 'Panel de gobierno y permisos', e: 'pendiente' },
        { t: 'Tesorería y presupuestos', e: 'pendiente' },
        { t: 'Impuestos y licencias', e: 'pendiente' },
        { t: 'Ciudadanía, pasaportes y migración', e: 'pendiente' },
        { t: 'Diplomacia y tratados', e: 'pendiente' },
      ] },
      { nombre: 'Policía', tareas: [
        { t: 'Servicio, radios y comandos', e: 'proceso' },
        { t: 'Registro policial', e: 'proceso' },
        { t: 'Arsenal y equipamiento real', e: 'pendiente' },
        { t: 'Esposas, custodia y multas', e: 'pendiente' },
        { t: 'Cárcel y depósito de vehículos', e: 'pendiente' },
      ] },
      { nombre: 'Ejército', tareas: [
        { t: 'Servicio, seguridad y gestión', e: 'proceso' },
        { t: 'Bases y arsenales', e: 'pendiente' },
        { t: 'Puestos y cámaras de frontera', e: 'pendiente' },
        { t: 'Radar en cazas', e: 'pendiente' },
      ] },
      { nombre: 'Medicina', tareas: [
        { t: 'Servicio y hospital', e: 'proceso' },
        { t: 'Daño por órganos y síntomas', e: 'pendiente' },
        { t: 'Diagnóstico y tratamiento', e: 'pendiente' },
        { t: 'Sangre y órganos', e: 'pendiente' },
        { t: 'Morgue y muerte permanente', e: 'pendiente' },
      ] },
      { nombre: 'Bomberos', tareas: [
        { t: 'Flota y equipamiento', e: 'pendiente' },
        { t: 'Incendios y propagación', e: 'pendiente' },
        { t: 'Rescate', e: 'pendiente' },
        { t: 'Desastres y reconstrucción', e: 'pendiente' },
      ] },
      { nombre: 'Servicio secreto', tareas: [
        { t: 'Identidades encubiertas', e: 'pendiente' },
        { t: 'Solicitudes de registros', e: 'pendiente' },
        { t: 'Expedientes clasificados', e: 'pendiente' },
        { t: 'Inteligencia compartida', e: 'pendiente' },
      ] },
    ] },
    { nombre: 'Países y fronteras', color: '#b4232f', tareas: [
      { t: 'Territorios en el mapa', e: 'pendiente' },
      { t: 'Fronteras, barreras y cámaras', e: 'pendiente' },
      { t: 'Jurisdicción terrestre, marítima y aérea', e: 'pendiente' },
      { t: 'Cambios de soberanía', e: 'pendiente' },
    ] },
    { nombre: 'Cuenta y personaje', color: '#6d3fbf', tareas: [
      { t: 'Idioma y región de aparición', e: 'pendiente' },
      { t: 'Un personaje por cuenta', e: 'pendiente' },
      { t: 'Documentos y familias', e: 'pendiente' },
      { t: 'Muerte permanente y herencias', e: 'pendiente' },
      { t: 'Habilidades', e: 'pendiente' },
    ] },
    { nombre: 'Economía y bancos', color: '#0f7a4a', tareas: [
      { t: 'Tres monedas y Banco Central', e: 'pendiente' },
      { t: 'Billetera física', e: 'pendiente' },
      { t: 'Bancos, cuentas y tarjetas', e: 'pendiente' },
      { t: 'Préstamos con garantía', e: 'pendiente' },
    ] },
    { nombre: 'Empresas y contratos', color: '#8a5a00', tareas: [
      { t: 'Gasolineras', e: 'proceso' },
      { t: 'Tiendas de ropa', e: 'proceso' },
      { t: 'Talleres mecánicos', e: 'proceso' },
      { t: 'Participaciones compartidas', e: 'pendiente' },
      { t: 'Contratos e impuestos', e: 'pendiente' },
    ] },
    { nombre: 'Producción y logística', color: '#3f7d20', tareas: [
      { t: 'Granjas', e: 'proceso' },
      { t: 'Minas', e: 'proceso' },
      { t: 'Sector forestal', e: 'proceso' },
      { t: 'Industrias y NPC de producción', e: 'pendiente' },
      { t: 'Camiones y fletes', e: 'proceso' },
      { t: 'Almacenes y cajas', e: 'pendiente' },
    ] },
    { nombre: 'Transporte y vehículos', color: '#0b7285', tareas: [
      { t: 'Autobuses', e: 'proceso' },
      { t: 'Vehículos persistentes', e: 'pendiente' },
      { t: 'Llaves y matrículas', e: 'pendiente' },
      { t: 'Aviación y transporte marítimo', e: 'pendiente' },
    ] },
    { nombre: 'Inventario, casas y supervivencia', color: '#a33f7a', tareas: [
      { t: 'Inventario por peso', e: 'pendiente' },
      { t: 'Casas', e: 'proceso' },
      { t: 'Hambre, sed y necesidades', e: 'proceso' },
      { t: 'Sueño y desconexión', e: 'pendiente' },
      { t: 'Residuos y reciclaje', e: 'pendiente' },
    ] },
    { nombre: 'Telefonía y tecnología', color: '#1f5fb8', tareas: [
      { t: 'Teléfono, carga y batería', e: 'proceso' },
      { t: 'Correo', e: 'proceso' },
      { t: 'PC, documentos e impresoras', e: 'hecho' },
      { t: 'eSIM, antenas y cobertura', e: 'pendiente' },
      { t: 'Redes sociales y apps', e: 'pendiente' },
    ] },
    { nombre: 'IA, idiomas y universidades', color: '#4b4fc4', tareas: [
      { t: 'Operadora 911', e: 'pendiente' },
      { t: 'Vendedores y recepcionistas', e: 'pendiente' },
      { t: 'Traducción en el juego', e: 'pendiente' },
      { t: 'Universidades y certificados', e: 'pendiente' },
    ] },
    { nombre: 'Comunidad y lanzamiento', color: '#55555c', tareas: [
      { t: 'Organizaciones criminales', e: 'pendiente' },
      { t: 'Whitelist y administración', e: 'pendiente' },
      { t: 'Launcher para Windows', e: 'proceso' },
      { t: 'Alpha y beta', e: 'pendiente' },
    ] },
  ],
};
