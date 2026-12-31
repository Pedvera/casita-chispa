/* Violeta's World — Modo Cuentos (Etapa 2): 4 cuentos, MAYÚSCULA/minúscula y aventura con decisiones */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos, M = CC.Muebles;
  const C = A.COLORES;
  const esperar = CC.util.esperar;

  // ---------------------------------------------------------------- cuentos
  const CUENTOS = [
    {
      id: 'helado', titulo: 'El helado perdido', color: '#FF8FB8', color2: '#E36C98', resumen: 'Sofi busca su helado de fresa.',
      paginas: [
        { fondo: '#D4F1E4', props: [{ t: 'heladeraBebidas', x: 280, y: 730, esc: 1.25 }], pj: [{ idx: 2, x: 610, feet: 742, esc: 1.08, cara: 'sorpresa' }], lineas: ['Sofi quiere un helado', 'de fresa. Pero mira', 'la heladería…', '¡Está vacía!'] },
        { fondo: '#FFF1DC', props: [{ t: 'gatito', x: 320, y: 700, esc: 1.35 }], pj: [{ idx: 2, x: 600, feet: 748, esc: 1.08, cara: 'guino' }], lineas: ['¿Quién se comió', 'el helado?', 'Sofi ve huellas', 'muy pequeñas', 'en el piso.'] },
        { fondo: '#FFF0D2', props: [{ t: 'pileta', x: 310, y: 726, esc: 1.1 }], pj: [{ idx: 2, x: 590, feet: 748, esc: 1.05, cara: 'feliz' }, { idx: 1, x: 740, feet: 752, esc: 1.0, cara: 'risa' }], lineas: ['Las huellas van', 'hacia el patio.', 'Allí está Mateo', 'con una canasta.'] },
        { fondo: '#FFF3D6', props: [{ t: 'canasta', x: 330, y: 742, esc: 1.5 }], pj: [{ idx: 2, x: 560, feet: 748, esc: 1.05, cara: 'sorpresa' }, { idx: 1, x: 740, feet: 752, esc: 1.0, cara: 'risa' }], lineas: ['Mateo abre la canasta.', '¡El helado de fresa', 'está allí! También', 'hay dos cucharitas.'] },
        { fondo: '#FFE9F0', props: [{ t: 'globos', x: 800, y: 720, esc: 1.0 }, { t: 'torta', x: 250, y: 740, esc: 1.0 }], pj: [{ idx: 2, x: 500, feet: 748, esc: 1.05, cara: 'risa' }, { idx: 1, x: 660, feet: 752, esc: 1.0, cara: 'risa' }], lineas: ['Mateo guardó el helado', 'para compartir.', 'Los dos comen juntos', 'en el patio.', '¡Qué rico es compartir!'] },
      ],
      pregunta: '¿Dónde estaba el helado de Sofi?', opciones: ['En la canasta azul', 'En la biblioteca', 'En el ascensor'], correcta: 0,
      nuevas: [['huella', 'Marca que deja un pie al pisar.'], ['compartir', 'Dar un poco de lo tuyo a otra persona.']],
    },
    {
      id: 'ascensor', titulo: 'El ascensor misterioso', color: '#5AB8F0', color2: '#3694CF', resumen: 'Lía y Teo encuentran una sorpresa.',
      paginas: [
        { fondo: '#FFEFD9', props: [{ t: 'ascensor', x: 300, y: 750, esc: 1.25 }], pj: [{ idx: 0, x: 600, feet: 748, esc: 1.05, cara: 'sorpresa' }, { idx: 3, x: 750, feet: 752, esc: 1.0, cara: 'feliz' }], lineas: ['Lía y Teo ven una luz', 'en el ascensor.', 'La puerta está abierta.', '¿Qué habrá arriba?'] },
        { fondo: '#ECE4FA', props: [], pj: [{ idx: 0, x: 560, feet: 748, esc: 1.08, cara: 'guino' }, { idx: 3, x: 730, feet: 752, esc: 1.05, cara: 'risa' }], lineas: ['Los dos entran', 'sin hacer ruido.', 'Teo toca el botón', 'del piso dos.'] },
        { fondo: '#DDF3E9', props: [{ t: 'globos', x: 300, y: 740, esc: 1.15 }, { t: 'regalos', x: 800, y: 738, esc: 1.15 }], pj: [{ idx: 0, x: 560, feet: 752, esc: 1.05, cara: 'sorpresa' }, { idx: 3, x: 720, feet: 756, esc: 1.0, cara: 'risa' }], lineas: ['¡Ding! El ascensor', 'para en el piso dos.', 'Hay globos de colores', 'por todas partes.'] },
        { fondo: '#FFF3D6', props: [{ t: 'torta', x: 320, y: 744, esc: 1.2 }], pj: [{ idx: 0, x: 600, feet: 752, esc: 1.05, cara: 'enamorado' }, { idx: 3, x: 750, feet: 756, esc: 1.0, cara: 'risa' }], lineas: ['En la mesa hay', 'una torta muy grande.', 'Teo lee la tarjeta', 'en voz alta:', 'Feliz cumpleaños, Lía.'] },
        { fondo: '#DDF3E9', props: [{ t: 'regalo', x: 800, y: 748, esc: 1.2 }, { t: 'gatito', x: 250, y: 742, esc: 1.3 }], pj: [{ idx: 0, x: 560, feet: 752, esc: 1.05, cara: 'risa' }, { idx: 3, x: 710, feet: 756, esc: 1.0, cara: 'risa' }], lineas: ['Lía sopla las velas', 'y pide un deseo.', 'Todos bailan felices.', '¡El ascensor guarda', 'un secreto en cada piso!'] },
      ],
      pregunta: '¿Qué había en el piso dos?', opciones: ['Una fiesta de cumpleaños', 'Una biblioteca', 'Una pileta de agua'], correcta: 0,
      nuevas: [['misterio', 'Algo que no se sabe y da curiosidad.'], ['deseo', 'Algo que quieres mucho que pase.']],
    },
    {
      id: 'lluvia', titulo: 'Noche de lluvia', color: '#8A6BE0', color2: '#6648BF', resumen: 'Una noche de lluvia en casa.',
      paginas: [
        { fondo: '#5B6B8C', props: [{ t: 'farol', x: 780, y: 730, esc: 1.15 }], pj: [{ idx: 0, x: 560, feet: 748, esc: 1.08, cara: 'sorpresa' }], lineas: ['Es de noche y llueve', 'muy fuerte.', 'Lía mira la lluvia', 'por la ventana.'] },
        { fondo: '#ECE4FA', props: [{ t: 'gatito', x: 310, y: 720, esc: 1.35 }], pj: [{ idx: 0, x: 600, feet: 748, esc: 1.05, cara: 'sorpresa' }], lineas: ['De pronto, algo hace', '¡miau! detrás', 'del sillón.', 'Es el gatito, que', 'tiene miedo.'] },
        { fondo: '#FFF1DC', props: [{ t: 'gatito', x: 300, y: 730, esc: 1.25 }, { t: 'libros', x: 810, y: 756, esc: 1.1 }], pj: [{ idx: 0, x: 570, feet: 748, esc: 1.05, cara: 'feliz' }], lineas: ['Lía lo envuelve', 'en una manta suave.', 'Le da leche tibia', 'en un platito.'] },
        { fondo: '#FFF3D6', props: [{ t: 'libros', x: 290, y: 750, esc: 1.25 }], pj: [{ idx: 0, x: 560, feet: 748, esc: 1.05, cara: 'feliz' }, { idx: 3, x: 720, feet: 752, esc: 1.0, cara: 'risa' }, { idx: 2, x: 840, feet: 750, esc: 0.95, cara: 'feliz' }], lineas: ['Teo trae su libro', 'favorito de cuentos.', 'Los tres leen juntos', 'hasta que la lluvia', 'se va.'] },
        { fondo: '#DDF3E9', props: [{ t: 'gatito', x: 300, y: 740, esc: 1.2 }, { t: 'globos', x: 820, y: 730, esc: 0.9 }], pj: [{ idx: 0, x: 560, feet: 748, esc: 1.05, cara: 'risa' }, { idx: 3, x: 710, feet: 752, esc: 1.0, cara: 'risa' }], lineas: ['Al fin sale la luna.', 'El gatito duerme', 'tranquilo y calentito.', 'Lía sonríe:', '¡la lluvia ya pasó!'] },
      ],
      pregunta: '¿A quién ayudó Lía?', opciones: ['Al gatito', 'A la heladera', 'A la tele'], correcta: 0,
      nuevas: [['manta', 'Prenda de tela que abriga.'], ['tranquilo', 'Que está en calma, sin miedo.']],
    },
    {
      id: 'aventura', titulo: '¿Qué hace Lía?', tipo: 'aventura', color: '#FFC83D', color2: '#D69C14', resumen: 'Lía elige su propia aventura.',
      paginas: [
        { fondo: '#FFEFD9', props: [{ t: 'puerta', x: 800, y: 744, esc: 1.15 }], pj: [{ idx: 0, x: 560, feet: 750, esc: 1.08, cara: 'feliz' }, { idx: 3, x: 720, feet: 756, esc: 1.0, cara: 'risa' }], lineas: ['Lía tiene un día libre.', '¿Qué quiere hacer?'], opciones: [{ t: 'Ir a la heladería', ir: 1 }, { t: 'Subir al ascensor', ir: 2 }] },
        { fondo: '#D4F1E4', props: [{ t: 'heladeraBebidas', x: 280, y: 730, esc: 1.2 }], pj: [{ idx: 0, x: 590, feet: 750, esc: 1.05, cara: 'risa' }, { idx: 2, x: 740, feet: 752, esc: 1.0, cara: 'risa' }], lineas: ['Van a la heladería', 'y piden un helado', 'gigante de tres sabores.', '¡Mmm, qué rico!'], ir: 3 },
        { fondo: '#ECE4FA', props: [{ t: 'ascensor', x: 300, y: 752, esc: 1.2 }, { t: 'globos', x: 800, y: 736, esc: 0.9 }], pj: [{ idx: 0, x: 590, feet: 750, esc: 1.05, cara: 'sorpresa' }, { idx: 3, x: 740, feet: 756, esc: 1.0, cara: 'risa' }], lineas: ['Suben al ascensor', 'y encuentran globos', 'y una torta sorpresa.', '¡Qué sorpresa!'], ir: 3 },
        { fondo: '#FFF0D2', props: [{ t: 'pileta', x: 330, y: 742, esc: 1.05 }], pj: [{ idx: 0, x: 600, feet: 750, esc: 1.05, cara: 'feliz' }, { idx: 3, x: 740, feet: 756, esc: 1.0, cara: 'feliz' }], lineas: ['Después, todos', 'van al patio.', '¿Qué hacen ahora?'], opciones: [{ t: 'Jugar en la pileta', ir: 4 }, { t: 'Mirar las estrellas', ir: 5 }] },
        { fondo: '#DDF3E9', props: [{ t: 'pileta', x: 310, y: 742, esc: 1.1 }, { t: 'globos', x: 800, y: 730, esc: 0.9 }], pj: [{ idx: 0, x: 580, feet: 752, esc: 1.05, cara: 'risa' }, { idx: 3, x: 730, feet: 756, esc: 1.0, cara: 'risa' }], lineas: ['Se mojan, ríen', 'y comen sandía.', '¡Qué día divertido!'], fin: true },
        { fondo: '#27356A', props: [{ t: 'farol', x: 300, y: 744, esc: 1.1 }], pj: [{ idx: 0, x: 600, feet: 750, esc: 1.05, cara: 'enamorado' }, { idx: 3, x: 750, feet: 756, esc: 1.0, cara: 'feliz' }], lineas: ['La noche llega', 'y el cielo se llena', 'de estrellas.', 'Lía pide un deseo', 'muy bajito.'], fin: true },
      ],
      pregunta: '¿Qué lugares aparecen en la aventura?', opciones: ['La heladería, el ascensor y el patio', 'La escuela y la biblioteca', 'El hospital y el supermercado'], correcta: 0,
      nuevas: [['elegir', 'Escoger una opción entre varias.'], ['aventura', 'Una historia con sorpresas y emociones.']],
    },
  ];

  // ---------------------------------------------------------------- voz
  let voces = [];
  function cargarVoces() { try { voces = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voces = []; } }
  if (window.speechSynthesis) { cargarVoces(); try { speechSynthesis.onvoiceschanged = cargarVoces; } catch (e) {} }
  function vozEs() {
    if (!voces.length) cargarVoces();
    return voces.find(v => /^es/i.test(v.lang)) || null;
  }
  function hablar(texto, op = {}) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
    try {
      const u = new SpeechSynthesisUtterance(texto);
      const v = vozEs();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'es-ES'; u.rate = op.rate || 0.86; u.pitch = op.pitch || 1.1;
      if (op.onstart) u.onstart = op.onstart;
      if (op.onend) u.onend = op.onend;
      speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  }
  function callar() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }

  // ---------------------------------------------------------------- estado de la escena
  let raizRef = null, modo = 'biblioteca', idxCuento = 0, pagina = 0, hablando = false;

  const lector = () => CC.estado.lector || (CC.estado.lector = { nombre: '', leidos: [], mayus: false, medallas: [], pintadas: {} });
  const medallas = () => lector().medallas || (lector().medallas = []);
  const enMayus = () => !!lector().mayus;
  const nombre = () => (lector().nombre || '').trim() || 'campeona';
  const estrellas = () => (lector().leidos || []).length + medallas().length + ((CC.Colorear && CC.Colorear.estrellasPintadas) ? CC.Colorear.estrellasPintadas() : 0);
  const mostrar = ln => enMayus() ? ln.toUpperCase() : ln;
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // ---------------------------------------------------------------- ilustración
  function ilustracion(p) {
    let s = `<g clip-path="url(#clip-cuento)"><rect x="96" y="140" width="840" height="630" fill="${p.fondo || '#FFF1DC'}"/>`;
    s += `<ellipse cx="516" cy="742" rx="360" ry="44" fill="#1E1830" opacity=".07"/>`;
    (p.props || []).forEach(pr => {
      const def = M.ITEMS[pr.t];
      const arte = def ? def.arte({}) : (M.ARTE[pr.t] ? M.ARTE[pr.t]({}) : '');
      const esc = pr.esc || 1, fl = pr.flip ? -1 : 1;
      s += `<g transform="translate(${pr.x} ${pr.y}) scale(${(esc * fl).toFixed(3)} ${esc.toFixed(3)})">${arte}</g>`;
    });
    (p.pj || []).forEach(c => {
      const cfg = CC.estado.crew[c.idx] || A.CREW_INICIAL[0];
      const esc = c.esc || 1;
      s += A.personaje(cfg, { x: c.x - 120 * esc, y: c.feet - 414 * esc, escala: esc, pose: c.pose || 'parado', cara: c.cara || 'feliz', clase: 'respira', sombra: true });
    });
    return s + '</g>';
  }
  function mini(cu) {
    const p = cu.paginas[0];
    let s = `<g clip-path="url(#clip-cuento-mini)"><rect x="-150" y="-105" width="300" height="210" fill="${cu.color}"/><rect x="-150" y="-105" width="300" height="210" fill="${p.fondo}" opacity=".92"/><ellipse cx="0" cy="82" rx="126" ry="17" fill="#8CD47F" opacity=".5"/></g>`;
    let s2 = `<g clip-path="url(#clip-cuento-mini)"><rect x="-150" y="-105" width="300" height="210" fill="${p.fondo}"/><ellipse cx="0" cy="82" rx="126" ry="17" fill="#1E1830" opacity=".12"/>`;
    const pr = (p.props || [])[0];
    if (pr && M.ARTE[pr.t]) { const e = Math.min(1.2, pr.esc || 1) * 0.45; s2 += `<g transform="translate(-66 76) scale(${e.toFixed(3)})">${M.ARTE[pr.t]({})}</g>`; }
    const c = (p.pj || [])[0];
    if (c) { const cfg = CC.estado.crew[c.idx] || A.CREW_INICIAL[0], esc = 0.44; s2 += A.personaje(cfg, { x: 38 - 120 * esc, y: 94 - 414 * esc, escala: esc, pose: 'parado', cara: c.cara || 'feliz', clase: 'respira', sombra: true }); }
    return s2 + '</g>';
  }

  function botonMayus(y) {
    const act = enMayus();
    return `<g data-accion="mayus" role="button" tabindex="0" aria-label="Cambiar entre mayúsculas y minúsculas" transform="translate(170 ${y})"><g class="btn-cuerpo">
      <circle cy="5" r="34" fill="${act ? '#D69C14' : '#D9C4A3'}"/><circle r="34" fill="${act ? '#FFC83D' : '#FFF7E8'}" stroke="#FFFDF8" stroke-width="5"/>
      <text x="0" y="10" text-anchor="middle" font-size="27" font-weight="700" fill="${C.tinta}">${act ? 'AA' : 'Aa'}</text></g></g>`;
  }

  // ---------------------------------------------------------------- vistas
  function vistaBiblioteca() {
    const L = lector();
    let s = `<rect width="1600" height="900" fill="#FFF3DC"/>
      <g opacity=".55">${Array.from({ length: 16 }, (_, k) => { const a = (k * 22.5 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#FFE6B6"/>`; }).join('')}</g>
      <text x="820" y="104" text-anchor="middle" font-size="50" font-weight="700" fill="#FF6B57" stroke="#FFF7E8" stroke-width="12" stroke-linejoin="round" paint-order="stroke">Cuentos de Violeta's World</text>
      <text x="820" y="138" text-anchor="middle" font-size="23" font-weight="500" fill="${C.tinta}" opacity=".7">Leé, escuchá, jugá y ganá estrellas plateadas y doradas</text>
      <g data-accion="nombre" role="button" tabindex="0" aria-label="Cambiar tu nombre" transform="translate(338 80)">
        <rect x="-120" y="-30" width="240" height="58" rx="29" fill="#D9C4A3" transform="translate(0 5)"/><rect x="-120" y="-34" width="240" height="58" rx="29" fill="#FFF7E8"/>
        ${A.iconoSVG('lapiz', -102, -18, 26, C.tinta)}<text x="16" y="5" text-anchor="middle" font-size="26" font-weight="600" fill="${C.tinta}">${(L.nombre || 'Poné tu nombre').slice(0, 15)}</text>
      </g>
      ${botonMayus(80)}
      ${CC.Estrellas.pildora(800, 816, { fondo: '#FFF7E8' })}
      <g data-accion="tienda" role="button" tabindex="0" aria-label="Tienda de Estrellas" transform="translate(600 730)"><g class="btn-cuerpo"><rect x="-132" y="-22" width="264" height="60" rx="30" fill="#D69C14"/><rect x="-132" y="-28" width="264" height="58" rx="29" fill="#FFC83D" stroke="#FFFDF8" stroke-width="5"/><circle cx="-92" cy="1" r="19" fill="#FFF7E8"/>${A.iconoSVG('bolsa', -106, -13, 28, '#D69C14')}<text x="8" y="-1" text-anchor="middle" font-size="28" font-weight="600" fill="${C.tinta}">Tienda</text></g></g>
      <g data-accion="juegos" role="button" tabindex="0" aria-label="Minijuegos de lectura" transform="translate(896 730)"><g class="btn-cuerpo"><rect x="-142" y="-22" width="284" height="60" rx="30" fill="#6648BF"/><rect x="-142" y="-28" width="284" height="58" rx="29" fill="#8A6BE0" stroke="#FFFDF8" stroke-width="5"/><circle cx="-100" cy="1" r="19" fill="#FFF7E8"/><text x="-100" y="9" text-anchor="middle" font-size="23" font-weight="700" fill="#6648BF">A</text><text x="0" y="-1" text-anchor="middle" font-size="28" font-weight="600" fill="#FFFDF8">Minijuegos</text></g></g>
      <g data-accion="colorear" role="button" tabindex="0" aria-label="Rincón de colorear" transform="translate(1212 730)"><g class="btn-cuerpo"><rect x="-132" y="-22" width="264" height="60" rx="30" fill="#E36C98"/><rect x="-132" y="-28" width="264" height="58" rx="29" fill="#FF8FB8" stroke="#FFFDF8" stroke-width="5"/><circle cx="-92" cy="1" r="19" fill="#FFF7E8"/>${A.iconoSVG('paleta', -106, -13, 28, '#E36C98')}<text x="8" y="-1" text-anchor="middle" font-size="28" font-weight="600" fill="#FFFDF8">Colorear</text></g></g>`;
    CUENTOS.forEach((cu, i) => {
      const cx = [255, 618, 982, 1345][i], leido = (L.leidos || []).indexOf(cu.id) >= 0;
      s += `<g class="cuento-card" data-accion="abrir" data-val="${i}" role="button" tabindex="0" aria-label="Leer ${cu.titulo}" transform="translate(${cx} 186)">
        <rect x="-173" y="-4" width="346" height="482" rx="36" fill="${cu.color2}" opacity=".55"/>
        <rect x="-173" y="-10" width="346" height="478" rx="36" fill="#FFFDF8"/>
        <rect x="-173" y="-10" width="346" height="88" rx="36" fill="${cu.color}"/><rect x="-173" y="40" width="346" height="38" fill="${cu.color}"/>
        <text x="0" y="44" text-anchor="middle" font-size="25" font-weight="700" fill="#FFFDF8">${cu.titulo}</text>
        ${cu.tipo === 'aventura' ? `<g transform="translate(-112 122) rotate(-6)"><rect x="-33" y="-15" width="66" height="28" rx="14" fill="#8A6BE0" stroke="#FFFDF8" stroke-width="3"/><text x="0" y="6" text-anchor="middle" font-size="15" font-weight="700" fill="#FFFDF8">AVENTURA</text></g>` : ''}
        <g transform="translate(0 212)">${mini(cu)}</g>
        <text x="0" y="352" text-anchor="middle" font-size="19" font-weight="500" fill="${C.tinta}" opacity=".8">${cu.resumen}</text>
        <g transform="translate(0 424)"><rect x="-98" y="-22" width="196" height="52" rx="26" fill="${leido ? '#57A44A' : '#8A6BE0'}"/><text x="0" y="11" text-anchor="middle" font-size="26" font-weight="600" fill="#FFFDF8">${leido ? 'Leer otra vez' : 'Leer cuento'}</text></g>
        <g transform="translate(138 434)"><circle r="21" fill="#FFF7E8" stroke="#FFC83D" stroke-width="5"/>${A.estrella(0, 0, 13, leido ? '#FFC83D' : '#E9E1D2')}</g>
      </g>`;
    });
    s += `<g data-accion="atras-inicio" role="button" tabindex="0" aria-label="Volver al menú" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="44" fill="#C8432F"/><circle r="44" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -25, -25, 50, '#FFFDF8')}</g></g>`;
    return s;
  }

  function vistaLeer() {
    const cu = CUENTOS[idxCuento], p = cu.paginas[pagina], total = cu.paginas.length, esAv = cu.tipo === 'aventura';
    const conOpc = !!(p.opciones && p.opciones.length);
    let s = `<rect width="1600" height="900" fill="#FFF3DC"/>
      ${ilustracion(p)}
      <rect x="972" y="150" width="520" height="520" rx="44" fill="#E9D9BC"/><rect x="972" y="140" width="520" height="520" rx="44" fill="#FFFDF8"/>
      <rect x="1020" y="170" width="404" height="44" rx="22" fill="#FFF1D9"/><text x="1222" y="201" text-anchor="middle" font-size="23" font-weight="600" fill="#9A7B55">${cu.titulo} · ${esAv ? 'Aventura' : 'Página ' + (pagina + 1) + ' de ' + total}</text>`;
    const n = p.lineas.length, fs = enMayus() ? (conOpc ? 30 : 33) : (conOpc ? 36 : 40);
    const y0 = (conOpc ? 262 : 286) + (5 - n) * (conOpc ? 22 : 26);
    p.lineas.forEach((ln, i) => {
      const txt = mostrar(ln);
      s += `<g class="linea-cuento" data-linea="${i}" role="button" tabindex="0" aria-label="Escuchar línea ${i + 1}" transform="translate(1232 ${y0 + i * (conOpc ? 56 : 64)})">
        <rect x="-236" y="-40" width="472" height="56" rx="20" fill="#FFF1D9" opacity="0"/>
        <text x="0" y="0" text-anchor="middle" font-size="${fs}" font-weight="500" fill="${C.tinta}">${txt}</text></g>`;
    });
    if (conOpc) {
      p.opciones.forEach((op, i) => {
        const col = i === 0 ? ['#E36C98', '#FF8FB8'] : ['#3694CF', '#5AB8F0'];
        s += `<g data-accion="opcion" data-val="${i}" role="button" tabindex="0" aria-label="Elegir: ${op.t}" transform="translate(1232 ${574 + i * 66})">
          <g class="btn-cuerpo"><rect x="-226" y="-22" width="452" height="56" rx="28" fill="${col[0]}"/><rect x="-226" y="-28" width="452" height="54" rx="27" fill="${col[1]}" stroke="#FFFDF8" stroke-width="5"/>
          <text x="0" y="-2" text-anchor="middle" font-size="25" font-weight="600" fill="#FFFDF8">${mostrar(op.t)}</text></g></g>`;
      });
    }
    s += `<g data-accion="leer" role="button" tabindex="0" aria-label="Escuchar la página" transform="translate(1060 712)"><g class="btn-cuerpo"><rect x="-64" y="-8" width="128" height="64" rx="32" fill="#D69C14"/><rect x="-64" y="-14" width="128" height="62" rx="31" fill="#FFC83D" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('altavoz', -46, -2, 34, C.tinta)}<text x="22" y="12" text-anchor="middle" font-size="25" font-weight="600" fill="${C.tinta}">Leer</text></g></g>`;
    if (!esAv) {
      if (pagina > 0) s += `<g data-accion="anterior" role="button" tabindex="0" aria-label="Página anterior" transform="translate(1212 712)"><g class="btn-cuerpo"><circle cy="6" r="38" fill="#D9C4A3"/><circle r="38" fill="#FFF7E8" stroke="#FFFDF8" stroke-width="5"/><g transform="rotate(180)">${A.iconoSVG('flecha', -16, -16, 32, C.tinta)}</g></g></g>`;
      if (!conOpc) {
        const ultima = pagina + 1 >= total;
        s += `<g data-accion="siguiente" role="button" tabindex="0" aria-label="${ultima ? 'Ir a la pregunta' : 'Página siguiente'}" transform="translate(1380 712)"><g class="btn-cuerpo"><rect x="-92" y="-8" width="184" height="64" rx="32" fill="${ultima ? '#D69C14' : '#57A44A'}"/><rect x="-92" y="-14" width="184" height="62" rx="31" fill="${ultima ? '#FFC83D' : '#74C365'}" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="25" text-anchor="middle" font-size="27" font-weight="600" fill="${ultima ? C.tinta : '#FFFDF8'}">${ultima ? 'Pregunta' : 'Siguiente'}</text></g></g>`;
      }
    } else if (!conOpc) {
      const fin = !!p.fin;
      s += `<g data-accion="siguiente" role="button" tabindex="0" aria-label="${fin ? 'Ir a la pregunta' : 'Continuar'}" transform="translate(1380 712)"><g class="btn-cuerpo"><rect x="-92" y="-8" width="184" height="64" rx="32" fill="${fin ? '#D69C14' : '#57A44A'}"/><rect x="-92" y="-14" width="184" height="62" rx="31" fill="${fin ? '#FFC83D' : '#74C365'}" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="25" text-anchor="middle" font-size="27" font-weight="600" fill="${fin ? C.tinta : '#FFFDF8'}">${fin ? 'Pregunta' : 'Seguir'}</text></g></g>`;
    }
    s += botonMayus(78);
    s += `<g data-accion="biblioteca" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="44" fill="#C8432F"/><circle r="44" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -25, -25, 50, '#FFFDF8')}</g></g>`;
    return s;
  }

  function vistaPregunta() {
    const cu = CUENTOS[idxCuento];
    let s = `<rect width="1600" height="900" fill="#FFF3DC"/>
      <g opacity=".5">${Array.from({ length: 14 }, (_, k) => { const a = (k * 360 / 14 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#FFE6B6"/>`; }).join('')}</g>
      <rect x="220" y="140" width="1160" height="110" rx="55" fill="#FFFDF8"/>
      <text x="800" y="208" text-anchor="middle" font-size="38" font-weight="600" fill="${C.tinta}">${cu.pregunta}</text>`;
    cu.opciones.forEach((op, i) => {
      const col = ['#FF8FB8', '#5AB8F0', '#74C365'][i];
      s += `<g data-accion="respuesta" data-val="${i}" role="button" tabindex="0" aria-label="${op.replace(/"/g, '')}" transform="translate(800 ${318 + i * 120})">
        <g class="btn-cuerpo"><rect x="-400" y="-36" width="800" height="84" rx="42" fill="#1E1830" opacity=".10" transform="translate(0 7)"/>
          <rect x="-400" y="-42" width="800" height="84" rx="42" fill="#FFFDF8" stroke="${col}" stroke-width="6"/>
          <circle cx="-352" cy="0" r="28" fill="${col}"/><text x="-352" y="11" text-anchor="middle" font-size="30" font-weight="700" fill="#FFFDF8">${['A', 'B', 'C'][i]}</text>
          <text x="20" y="13" text-anchor="middle" font-size="${mostrar(op).length > 34 ? 28 : 35}" font-weight="600" fill="${C.tinta}">${mostrar(op)}</text></g></g>`;
    });
    s += botonMayus(74) + `<g data-accion="biblioteca" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(78 74)"><g class="btn-cuerpo"><circle cy="6" r="40" fill="#C8432F"/><circle r="40" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -22, -22, 44, '#FFFDF8')}</g></g>`;
    return s;
  }

  function vistaFin() {
    const cu = CUENTOS[idxCuentroSafe()], L = lector(), ya = (L.leidos || []).indexOf(cu.id) >= 0;
    let s = `<rect width="1600" height="900" fill="#FFF3DC"/>
      <rect x="280" y="150" width="1040" height="640" rx="60" fill="#E9D9BC" transform="translate(0 8)"/><rect x="280" y="140" width="1040" height="640" rx="60" fill="#FFFDF8"/>
      ${A.estrella(800, 240, 56, '#FFC83D', 'stroke="#E0A31C" stroke-width="6" stroke-linejoin="round" class="anim-latir"')}
      <text x="800" y="360" text-anchor="middle" font-size="58" font-weight="700" fill="#FF6B57">¡Muy bien, ${nombre()}!</text>
      <text x="800" y="414" text-anchor="middle" font-size="31" font-weight="500" fill="${C.tinta}" opacity=".8">Terminaste “${cu.titulo}”${ya ? '' : ' y ganaste una estrella'}</text>
      <text x="360" y="486" font-size="28" font-weight="600" fill="#9A7B55">PALABRAS NUEVAS</text>`;
    cu.nuevas.forEach((nw, i) => {
      s += `<text x="360" y="${536 + i * 52}" font-size="${mostrar(nw[0]).length > 10 ? 24 : 29}" font-weight="600" fill="${C.tinta}">${mostrar(nw[0])}: <tspan font-weight="400" fill="#4A4166">${nw[1]}</tspan></text>`;
    });
    s += `<g data-accion="biblioteca" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(560 716)"><g class="btn-cuerpo"><rect x="-170" y="-8" width="340" height="66" rx="33" fill="#6648BF"/><rect x="-170" y="-14" width="340" height="64" rx="32" fill="#8A6BE0" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="26" text-anchor="middle" font-size="28" font-weight="600" fill="#FFFDF8">Más cuentos</text></g></g>
      <g data-accion="inicio" role="button" tabindex="0" aria-label="Ir al menú principal" transform="translate(1040 716)"><g class="btn-cuerpo"><rect x="-170" y="-8" width="340" height="66" rx="33" fill="#57A44A"/><rect x="-170" y="-14" width="340" height="64" rx="32" fill="#74C365" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="26" text-anchor="middle" font-size="28" font-weight="600" fill="#FFFDF8">Menú principal</text></g></g>`;
    return s;
  }
  function idxCuentroSafe() { return idxCuento; }

  function vista() {
    if (modo === 'biblioteca') return vistaBiblioteca();
    if (modo === 'leer') return vistaLeer();
    if (modo === 'pregunta') return vistaPregunta();
    return vistaFin();
  }
  function pintar() {
    const v = raizRef && raizRef.querySelector('#cuentos-vista');
    if (v) v.innerHTML = vista();
  }

  // ---------------------------------------------------------------- acciones
  function detenerVoz() { callar(); hablando = false; }
  function resaltar(i) {
    if (!raizRef) return;
    raizRef.querySelectorAll('.linea-cuento').forEach((g, k) => {
      g.classList.toggle('activa', k === i);
      const r = g.querySelector('rect'); if (r) r.setAttribute('opacity', k === i ? '1' : '0');
    });
  }
  function leerPagina() {
    const p = CUENTOS[idxCuento].paginas[pagina];
    detenerVoz();
    if (!window.speechSynthesis) { S.tap(); return; }
    hablando = true;
    p.lineas.forEach((ln, i) => {
      hablar(ln, {
        onstart: () => { if (hablando) resaltar(i); },
        onend: () => { if (hablando && i === p.lineas.length - 1) { resaltar(-1); hablando = false; } },
      });
    });
    CC.util.esperar(400, () => { if (hablando && p.lineas.length && !window.speechSynthesis.speaking) { resaltar(-1); hablando = false; } });
  }
  function leerLinea(i) {
    const p = CUENTOS[idxCuento].paginas[pagina];
    if (!p.lineas[i]) return;
    detenerVoz();
    if (!window.speechSynthesis) { S.tap(); return; }
    hablando = true;
    hablar(p.lineas[i], { onstart: () => { if (hablando) resaltar(i); }, onend: () => { if (hablando) { resaltar(-1); hablando = false; } } });
  }
  function abrirCuento(i) {
    idxCuento = clamp(i, 0, CUENTOS.length - 1); pagina = 0; modo = 'leer'; detenerVoz();
    S.pop(1.1); pintar();
    esperar(350, () => { if (modo === 'leer' && raizRef) leerPagina(); });
  }
  function irPagina(d) {
    const cu = CUENTOS[idxCuento], p = cu.paginas[pagina], total = cu.paginas.length;
    detenerVoz();
    if (d > 0) {
      if (p.opciones && p.opciones.length) return;
      const destino = (p.ir !== undefined) ? p.ir : pagina + 1;
      if (destino >= total || p.fin) { modo = 'pregunta'; S.tap(); pintar(); return; }
      pagina = clamp(destino, 0, total - 1); S.tap(); pintar(); return;
    }
    pagina = clamp(pagina + d, 0, total - 1); S.tap(); pintar();
  }
  function elegir(i) {
    const p = CUENTOS[idxCuento].paginas[pagina];
    if (!p.opciones || !p.opciones[i]) return;
    detenerVoz(); pagina = clamp(p.opciones[i].ir, 0, CUENTOS[idxCuento].paginas.length - 1); S.pop(1.15); pintar();
    esperar(350, () => { if (modo === 'leer' && raizRef) leerPagina(); });
  }
  function responder(i) {
    const cu = CUENTOS[idxCuento];
    if (i === cu.correcta) {
      const L = lector();
      if ((L.leidos || []).indexOf(cu.id) < 0) { L.leidos = (L.leidos || []).concat([cu.id]); CC.guardar(); }
      detenerVoz(); modo = 'fin'; S.exito(); S.yupi(); pintar();
      Fx.confeti(800, 300, 70); Fx.estrellitas(800, 260, 16); Fx.corazones(800, 420, 6);
    } else {
      S.nada();
      Fx.burbuja(800, 470, 'Casi… ¡probá otra vez!', { fs: 30, dur: 1300 });
      const g = raizRef && raizRef.querySelector(`[data-accion="respuesta"][data-val="${i}"] .btn-cuerpo`);
      if (g) CC.util.anim(g, [{ transform: 'translateX(0)' }, { transform: 'translateX(-9px)' }, { transform: 'translateX(9px)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(0)' }], { duration: 320, easing: 'ease-in-out' });
    }
  }

  // ---------------------------------------------------------------- montaje
  CC.registrar('cuentos', {
    montar(raiz) {
      raizRef = raiz; modo = 'biblioteca'; idxCuento = 0; pagina = 0; hablando = false;
      CC.fondo('#FFF3DC');
      raiz.innerHTML = `
      <g class="escena-cuentos">
        <defs>
          <clipPath id="clip-cuento"><rect x="96" y="140" width="840" height="630" rx="44"/></clipPath>
          <clipPath id="clip-cuento-mini"><rect x="-150" y="-105" width="300" height="210" rx="24"/></clipPath>
        </defs>
        <g id="cuentos-vista"></g>
        ${CC.htmlGrano(0.45)}
        ${CC.htmlControles({ menu: false })}
      </g>`;
      pintar();
      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        const ln = CC.cerca(e, '.linea-cuento');
        if (ln && modo === 'leer') { leerLinea(Number(ln.getAttribute('data-linea'))); return; }
        const acc = CC.cerca(e, '[data-accion]');
        if (!acc) return;
        const a = acc.getAttribute('data-accion'), val = acc.getAttribute('data-val');
        if (a === 'abrir') abrirCuento(Number(val));
        else if (a === 'leer') leerPagina();
        else if (a === 'siguiente') irPagina(1);
        else if (a === 'anterior') irPagina(-1);
        else if (a === 'opcion') elegir(Number(val));
        else if (a === 'respuesta') responder(Number(val));
        else if (a === 'mayus') { lector().mayus = !lector().mayus; CC.guardar(); S.tap(); pintar(); }
        else if (a === 'biblioteca') { detenerVoz(); modo = 'biblioteca'; S.tap(); pintar(); }
        else if (a === 'inicio') { detenerVoz(); S.tap(); CC.ir('inicio', { x: 1040, y: 716 }); }
        else if (a === 'atras-inicio') { S.tap(); CC.ir('inicio', { x: 78, y: 78 }); }
        else if (a === 'juegos') { detenerVoz(); S.chispa(); CC.ir('minijuegos', { x: 896, y: 730, color: '#EAF6FF' }); }
        else if (a === 'tienda') { detenerVoz(); S.chispa(); CC.ir('tienda', { x: 600, y: 730, color: '#FFF6E3' }); }
        else if (a === 'colorear') { detenerVoz(); S.chispa(); CC.ir('colorear', { x: 1212, y: 730, color: '#FFF3F8' }); }
        else if (a === 'nombre') {
          let n = '';
          try { n = window.prompt('¿Cómo te llamás?', lector().nombre || '') || ''; } catch (err) {}
          n = n.trim().slice(0, 15);
          if (n) { lector().nombre = n; CC.guardar(); S.chispa(); pintar(); }
        }
      });
      S.musica('cajita');
    },
    desmontar() { detenerVoz(); raizRef = null; modo = 'biblioteca'; },
  });
})();
