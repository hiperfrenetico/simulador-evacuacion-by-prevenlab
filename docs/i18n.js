/* ============================================================
 * Simulador de Evacuación 3D — Idiomas (español / inglés)
 * ------------------------------------------------------------
 * - Textos fijos del HTML: cada elemento lleva `data-i18n="clave"`
 *   (contenido) y/o `data-i18n-title="clave"` (tooltip). El texto en
 *   español es el que ya está escrito en index.html: se toma de ahí la
 *   primera vez, así que solo hace falta la traducción al inglés.
 * - Textos generados por app.js / dxf.js: función t(clave, params).
 * - Idioma inicial: ?lang=en|es en la URL > última elección guardada >
 *   idioma del navegador (todo lo que no sea español arranca en inglés).
 * ============================================================ */

const IDIOMAS = ['es', 'en'];
const CLAVE_GUARDADA = 'evac3d-idioma';

/** URL de la guía de uso en cada idioma (entrada del blog). */
export const URL_GUIA = {
  es: 'https://prevenlab-hys.blogspot.com/2026/11/simulador-de-evacuacion-3d-proba-como.html',
  en: 'https://prevenlab-hys.blogspot.com/2026/11/simulador-de-evacuacion-3d-proba-como.html',
};

/** Textos fijos del HTML, solo en inglés (el español sale del propio HTML). */
const HTML_EN = {
  tituloDoc: '3D Evacuation Simulator — Means of egress (Argentine Law 19,587 / Decree 351/79)',
  titulo: '3D Evacuation Simulator',
  subtitulo: 'Means of egress — Argentine Law 19,587 · Decree 351/79 (Ch. 18)',
  guia: '📖 User guide',
  avisoBeta: '🧪 <strong>Open beta.</strong> Guidance tool under testing: it may contain errors. Your feedback helps us improve it.',
  b1: '1 · Fire sector',
  superficie: 'Sector floor area (m²)',
  ancho: 'Width (m)',
  profundidad: 'Depth (m)',
  ayudaDimensiones: 'The generic room is a rectangle: changing the width/depth updates the floor area (and vice versa, keeping the shape). For example, for a 10 × 20 m shop, enter those values here.',
  entrenamiento: 'Occupant training level',
  entrenamientoTitle: 'Changes how occupants behave during the evacuation',
  optNinguno: 'No training (panic: they run and crowd together)',
  optBasico: 'Trained — basic level',
  optAvanzado: 'Trained — advanced level',
  ayudaEntrenamiento: '<strong>No training:</strong> people run, hardly ever give way and almost all head for the nearest exit regardless of the queue — they crowd together and the actual flow drops (the "faster is slower" effect). <strong>Basic:</strong> default calibrated behaviour. <strong>Advanced:</strong> more orderly, they respect other people\'s space more and spread out better between exits according to the queue. SEGU always behaves as advanced.',
  factor: 'Occupant load factor (m²/person)',
  factorTitle: 'Values from the occupant load factor table — Decree 351/79',
  fx1: 'x = 1 — Dance halls / assembly halls / auditoriums',
  fx2: 'x = 2 — Educational buildings / places of worship',
  fx3: 'x = 3 — Retail / workplaces / restaurants / fairs',
  fx5: 'x = 5 — Gyms / billiard halls / skating rinks',
  fx8: 'x = 8 — Offices / banks / libraries / clinics',
  fx12: 'x = 12 — Private and multi-family housing',
  fx16: 'x = 16 — Industrial buildings',
  fxOtro: 'Other value…',
  factorCustomTitle: 'Custom occupant load factor (m²/person)',
  ocupantes: 'Max. occupants (N = Area / x):',
  b2: '2 · Means of egress',
  uas: 'Exit width units (U.A.S.) provided (1 U.A.S. = 0.55 m)',
  ayudaUas: 'With a plan from a file (DXF or a loaded scenario) the U.A.S. provided come from the exits in the plan. The floor area entered above no longer changes the size of the plan (it is fixed, from the file) — only the number of occupants to simulate.',
  anchoSalida: 'Clear exit width:',
  uasReq: 'Required U.A.S. (n = N/100, min. 2):',
  b3: '3 · Floor plan',
  ayudaPlano: 'By default a <strong>generic square room</strong> is used. It is editable (see below) and adjusts itself to the floor area entered. You can load a real floor plan in <strong>DXF</strong> or a saved scenario (<code>.json</code>). Layers detected automatically: <code>SALIDAS</code> (exits) and <code>MOBILIARIO</code> / <code>ESTANTERIAS</code> / <code>EQUIPOS</code> / <code>OBSTACULOS</code> (furniture, shelving, equipment and obstacles to walk around).',
  btnEjemplo: 'Load sample plan',
  btnDemo: 'Back to the generic room',
  dwgResumen: '🧪 Import DWG (beta test)',
  dwgAyuda: 'Not reliable yet: it depends on a converter installed on this PC and may fail depending on the DWG version. If you have the plan in your CAD software, export it as <strong>DXF</strong> (section above) — it works better. We will improve this part later, perhaps with PDF support.',
  editar: 'Edit the plan',
  hSalida: '🚪 Add exit',
  hSalidaTitle: 'Click on a wall to open an exit',
  hObstaculo: '📦 Obstacle',
  hObstaculoTitle: 'Drag on the floor to draw an obstacle',
  hBorrar: '✕ Delete',
  hBorrarTitle: 'Click on an exit or obstacle to remove it',
  uasNueva: 'Width of each new exit (U.A.S.)',
  deshacer: '↶ Undo',
  restaurar: '⟲ Original plan',
  restaurarTitle: 'Goes back to the plan as it was loaded',
  guardar: '💾 Save scenario',
  guardarTitle: 'Downloads the edited plan and parameters (.json)',
  b4: '4 · Simulation',
  reiniciar: '↺ Reset',
  comentarios: '💬 Feedback and suggestions',
  pie: '3D Evacuation Simulator · Version 0.7.0 · Last update: Dec 9, 2026<br>Simplified ABM (social force model). For guidance only: it does not replace a professional means-of-egress calculation.<br>',
  hudTiempo: 'Time',
  hudEvacuados: 'Evacuated',
  hudRestantes: 'Remaining',
  hudEstado: 'Status',
  hudCongestion: 'Congested',
  idiomaTitle: 'Idioma / Language',
};

/** Textos generados por código, en los dos idiomas. Admiten {parametros}. */
const JS = {
  es: {
    personas: '{n} personas',
    uasReqValor: '{n} U.A.S. ({m} m)',
    anchoPlano: '{m} m en {n} salida(s) del plano',
    cumple: '✔ Cumple: {p} U.A.S. provistas ≥ {r} requeridas.',
    noCumple: '✘ NO cumple: {p} U.A.S. provistas < {r} requeridas.',
    restantesAtrapados: '{n} ({a} sin salida)',
    estListo: 'Listo',
    estCorriendo: 'Evacuando…',
    estPausado: 'Pausado',
    estTerminadoAtrapados: '⚠ Terminado: {a} sin salida',
    estCompletado: '✔ Completado',
    btnPausar: '⏸ Pausar',
    btnReanudar: '▶ Reanudar',
    btnIniciar: '▶ Iniciar evacuación',
    seguAtrapado: '👷 SEGU — ⚠ sin salida',
    seguAtrapadoMsg: 'No hay ningún recorrido posible hasta una salida desde su posición.',
    seguEvacuado: '👷 SEGU — ✔ evacuado (el último)',
    seguEvacuadoMsg: 'Salió a los {t} s, después de que salió (o quedó sin salida) todo el resto.',
    seguDirigiendo: '👷 SEGU — dirigiendo la evacuación',
    seguSaliendo: '👷 SEGU — evacuando (fue el último en salir)',
    seguSaliendoMsg: '💬 "Ya está todo el mundo afuera. Ahora salgo yo."',
    consejos: [
      'Caminen, no corran: así se evitan caídas y tapones en la puerta.',
      'Dejen sus cosas. Nada vale más que ustedes.',
      'No usen el ascensor: vayan por la salida marcada.',
      'Si alguien queda trabado cerca tuyo, ayudalo a salir.',
      'Una vez afuera, aléjense del edificio: no vuelvan a entrar.',
      'Si hay humo, agáchense: el aire limpio queda abajo.',
      'Sigan el camino más corto: no se desvíen a buscar otra salida.',
    ],
    planoNombre: 'Plano: {nombre}',
    editado: ' (editado)',
    dimensiones: 'Dimensiones: {a} × {b} m',
    conteo: 'Muros: {m} · Salidas: {s} · Obstáculos: {o}',
    salidaN: '  Salida {i}: {m} m ≈ {u} U.A.S.',
    atrapadosPlano: '⚠ {a} ocupante(s) (en rojo) no tienen ningún recorrido hasta una salida: falta una salida o un obstáculo les cierra el paso.',
    planoGrande: '⚠ Plano muy grande: recorridos calculados con celdas de {c} m (aproximados en pasos angostos).',
    recintoGenerico: 'Recinto genérico {a} × {b} m',
    oficinaEjemplo: 'Oficina de ejemplo (DXF)',
    ayudaSalida: 'Clic sobre un muro, donde va la puerta. Ancho: el de "Ancho de cada salida nueva".',
    ayudaObstaculo: 'Arrastrá sobre el piso para dibujar el obstáculo. Para girar la vista: botón derecho.',
    ayudaBorrar: 'Clic sobre una salida (se cierra con muro) o sobre un obstáculo (se quita).',
    escParaSalir: ' (Esc para salir)',
    elegiHerramienta: 'Elegí una herramienta para editar el plano.',
    clicCercaMuro: 'Hacé clic más cerca de un muro: la salida se abre en el muro más próximo.',
    tramoCorto: 'Ese tramo de muro mide {l} m: la salida quedó de {a} m.',
    nadaCerca: 'No hay ninguna salida ni obstáculo cerca de ese punto.',
    obstaculoMedida: 'Obstáculo: {w} × {h} m',
    obstaculoChico: 'Arrastrá sobre el piso para dibujar el obstáculo (mínimo 0,20 × 0,20 m).',
    obstaculoAgregado: 'Obstáculo agregado: {w} × {h} m.',
    planoSinSalidas: 'El plano no trae salidas: elegí "🚪 Agregar salida" y hacé clic sobre el muro donde está cada puerta.',
    noHaySalidas: 'No hay salidas: agregá al menos una con "🚪 Agregar salida".',
    noEsEscenario: 'el archivo no es un escenario de este simulador',
    errorEscenario: 'No se pudo abrir el escenario: {e}',
    errorPlano: 'No se pudo procesar el plano: {e}',
    dwgOk: '✔ Hay un conversor instalado ({c}), pero la conversión puede fallar según el DWG.',
    dwgNo: '✘ No hay conversor DWG instalado en esta PC: esta opción no va a funcionar.',
    dxfUnidad: 'Unidad DXF desconocida ($INSUNITS={u}); se asumen metros.',
    dxfSinMuros: 'El DXF no contiene líneas de muros (LINE/LWPOLYLINE/POLYLINE).',
    dxfIgnoradas: 'Se ignoraron {n} entidades no soportadas (arcos, textos, etc.).',
    dxfSinSalidas: 'No se detectaron salidas: dibujá los vanos como líneas en una capa llamada SALIDAS.',
    dxfIlegible: 'No se pudo interpretar el DXF: {e}',
  },
  en: {
    personas: '{n} people',
    uasReqValor: '{n} U.A.S. ({m} m)',
    anchoPlano: '{m} m across {n} exit(s) in the plan',
    cumple: '✔ Complies: {p} U.A.S. provided ≥ {r} required.',
    noCumple: '✘ Does NOT comply: {p} U.A.S. provided < {r} required.',
    restantesAtrapados: '{n} ({a} with no way out)',
    estListo: 'Ready',
    estCorriendo: 'Evacuating…',
    estPausado: 'Paused',
    estTerminadoAtrapados: '⚠ Finished: {a} with no way out',
    estCompletado: '✔ Completed',
    btnPausar: '⏸ Pause',
    btnReanudar: '▶ Resume',
    btnIniciar: '▶ Start evacuation',
    seguAtrapado: '👷 SEGU — ⚠ no way out',
    seguAtrapadoMsg: 'There is no possible route to an exit from where SEGU is.',
    seguEvacuado: '👷 SEGU — ✔ evacuated (last one out)',
    seguEvacuadoMsg: 'Left at {t} s, after everyone else got out (or was left with no way out).',
    seguDirigiendo: '👷 SEGU — directing the evacuation',
    seguSaliendo: '👷 SEGU — evacuating (last one out)',
    seguSaliendoMsg: '💬 "Everyone is out. Now it\'s my turn."',
    consejos: [
      'Walk, don\'t run: it prevents falls and blockages at the door.',
      'Leave your belongings behind. Nothing is worth more than you.',
      'Don\'t use the lift: go to the marked exit.',
      'If someone near you gets stuck, help them get out.',
      'Once outside, move away from the building: don\'t go back in.',
      'If there is smoke, stay low: the clean air is near the floor.',
      'Take the shortest route: don\'t wander off looking for another exit.',
    ],
    planoNombre: 'Plan: {nombre}',
    editado: ' (edited)',
    dimensiones: 'Dimensions: {a} × {b} m',
    conteo: 'Walls: {m} · Exits: {s} · Obstacles: {o}',
    salidaN: '  Exit {i}: {m} m ≈ {u} U.A.S.',
    atrapadosPlano: '⚠ {a} occupant(s) (in red) have no route to any exit: an exit is missing or an obstacle blocks their way.',
    planoGrande: '⚠ Very large plan: routes calculated with {c} m cells (approximate in narrow passages).',
    recintoGenerico: 'Generic room {a} × {b} m',
    oficinaEjemplo: 'Sample office (DXF)',
    ayudaSalida: 'Click on a wall where the door goes. Width: the one set in "Width of each new exit".',
    ayudaObstaculo: 'Drag on the floor to draw the obstacle. To rotate the view: right mouse button.',
    ayudaBorrar: 'Click on an exit (it is closed with a wall) or on an obstacle (it is removed).',
    escParaSalir: ' (Esc to exit)',
    elegiHerramienta: 'Choose a tool to edit the plan.',
    clicCercaMuro: 'Click closer to a wall: the exit opens in the nearest wall.',
    tramoCorto: 'That wall section is {l} m long: the exit was set to {a} m.',
    nadaCerca: 'There is no exit or obstacle near that point.',
    obstaculoMedida: 'Obstacle: {w} × {h} m',
    obstaculoChico: 'Drag on the floor to draw the obstacle (minimum 0.20 × 0.20 m).',
    obstaculoAgregado: 'Obstacle added: {w} × {h} m.',
    planoSinSalidas: 'The plan has no exits: choose "🚪 Add exit" and click on the wall where each door is.',
    noHaySalidas: 'There are no exits: add at least one with "🚪 Add exit".',
    noEsEscenario: 'the file is not a scenario from this simulator',
    errorEscenario: 'The scenario could not be opened: {e}',
    errorPlano: 'The plan could not be processed: {e}',
    dwgOk: '✔ A converter is installed ({c}), but the conversion may fail depending on the DWG.',
    dwgNo: '✘ No DWG converter is installed on this PC: this option will not work.',
    dxfUnidad: 'Unknown DXF unit ($INSUNITS={u}); metres assumed.',
    dxfSinMuros: 'The DXF contains no wall lines (LINE/LWPOLYLINE/POLYLINE).',
    dxfIgnoradas: '{n} unsupported entities were ignored (arcs, text, etc.).',
    dxfSinSalidas: 'No exits detected: draw the door openings as lines on a layer named SALIDAS.',
    dxfIlegible: 'The DXF could not be read: {e}',
  },
};

/** @returns {'es'|'en'} Idioma inicial según URL, elección guardada o navegador. */
function idiomaInicial() {
  const deUrl = new URLSearchParams(location.search).get('lang')?.toLowerCase();
  if (IDIOMAS.includes(deUrl)) return deUrl;
  try {
    const guardado = localStorage.getItem(CLAVE_GUARDADA);
    if (IDIOMAS.includes(guardado)) return guardado;
  } catch { /* almacenamiento bloqueado (p. ej. iframe de terceros) */ }
  const nav = (navigator.languages?.[0] ?? navigator.language ?? 'es').toLowerCase();
  return nav.startsWith('es') ? 'es' : 'en';
}

/** @type {'es'|'en'} Idioma vigente. */
export let idioma = idiomaInicial();

/** Copia del HTML original en español, por clave (se toma la primera vez). */
const HTML_ES = {};

/**
 * Texto traducido. @param {string} clave @param {Object} [params] valores para {x}.
 * @returns {string}
 */
export function t(clave, params = {}) {
  const texto = JS[idioma][clave] ?? JS.es[clave] ?? clave;
  return String(texto).replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));
}

/** @returns {string[]} Consejos de SEGU en el idioma vigente. */
export function consejosSegu() {
  return JS[idioma].consejos;
}

/** Número con decimales fijos y la coma o el punto según el idioma. */
export function num(x, decimales = 1) {
  const s = Number(x).toFixed(decimales);
  return idioma === 'es' ? s.replace('.', ',') : s;
}

/** Aplica el idioma vigente a todos los textos fijos del HTML. */
export function aplicarHTML() {
  document.documentElement.lang = idioma;
  if (!('tituloDoc' in HTML_ES)) HTML_ES.tituloDoc = document.title;
  document.title = idioma === 'en' ? HTML_EN.tituloDoc : HTML_ES.tituloDoc;

  for (const el of document.querySelectorAll('[data-i18n]')) {
    const k = el.dataset.i18n;
    if (!(k in HTML_ES)) HTML_ES[k] = el.innerHTML;
    el.innerHTML = idioma === 'en' ? (HTML_EN[k] ?? HTML_ES[k]) : HTML_ES[k];
  }
  for (const el of document.querySelectorAll('[data-i18n-title]')) {
    const k = el.dataset.i18nTitle;
    const kEs = 'title:' + k;
    if (!(kEs in HTML_ES)) HTML_ES[kEs] = el.title;
    el.title = idioma === 'en' ? (HTML_EN[k] ?? HTML_ES[kEs]) : HTML_ES[kEs];
  }
  for (const a of document.querySelectorAll('[data-enlace-guia]')) a.href = URL_GUIA[idioma];
  for (const b of document.querySelectorAll('[data-idioma]')) {
    const activo = b.dataset.idioma === idioma;
    b.classList.toggle('activo', activo);
    b.setAttribute('aria-pressed', String(activo));
  }
}

/** Cambia el idioma, lo recuerda y avisa con el evento `cambioidioma`. */
export function cambiarIdioma(nuevo) {
  if (!IDIOMAS.includes(nuevo) || nuevo === idioma) return;
  idioma = nuevo;
  try { localStorage.setItem(CLAVE_GUARDADA, nuevo); } catch { /* sin almacenamiento */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', nuevo);
  history.replaceState(null, '', url);
  aplicarHTML();
  window.dispatchEvent(new Event('cambioidioma'));
}
