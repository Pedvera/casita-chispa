/* Violeta's World — Arte original dibujado con SVG (sin recursos externos)
   Personajes "Toca-like": piezas modulares con contorno de tinta, volumen en 4 tonos, brillos y poses. */
(function () {
  'use strict';

  const CC = (window.CC = window.CC || {});

  // ---------------------------------------------------------------- utilidades de color
  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgb2hex(r, g, b) {
    const c = v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  }
  function mezcla(a, b, t) {
    const A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  const oscurecer = (h, t) => mezcla(h, '#1a1026', t);
  const aclarar = (h, t) => mezcla(h, '#ffffff', t);

  // ---------------------------------------------------------------- paletas
  const COLORES = {
    tinta: '#2E2545',
    crema: '#FFF7E8',
    cremaOsc: '#EAD9BC',
    blanco: '#FFFDF8',
    coral: '#FF6B57',
    coralOsc: '#DE4F3D',
    rosa: '#FF8FB8',
    rosaOsc: '#E36C98',
    amarillo: '#FFC83D',
    amarilloOsc: '#E0A620',
    turquesa: '#2EC4B6',
    turquesaOsc: '#1FA598',
    cielo: '#7CCBF2',
    azul: '#5AB8F0',
    uva: '#8A6BE0',
    verde: '#74C365',
    verdeOsc: '#57A44A',
    naranja: '#FF9F43',
    durazno: '#FFD9B8',
    menta: '#CDEFE3',
    rojo: '#E8505B',
  };

  // 6 tonos de piel (base, sombra, luz y rubor)
  const PIELES = [
    { base: '#FFE0C4', sombra: '#F2BE9A', luz: '#FFF2E4', rubor: '#FF8FA3' },
    { base: '#F8C79E', sombra: '#E3A377', luz: '#FFE4CC', rubor: '#FF8FA3' },
    { base: '#ECA877', sombra: '#CF8453', luz: '#F8C9A1', rubor: '#F0788C' },
    { base: '#CB8757', sombra: '#A9683D', luz: '#E3A87A', rubor: '#E06A7E' },
    { base: '#9A633F', sombra: '#7B4B2D', luz: '#B77E5A', rubor: '#D45E74' },
    { base: '#6C432E', sombra: '#553020', luz: '#8C5E45', rubor: '#C85268' },
  ];

  // 8 colores de pelo (los 8 originales; se pueden sumar más al final)
  const PELOS = [
    { nombre: 'Negro', clave: 'negro', base: '#352D45', sombra: '#231D30', luz: '#5A4C72', brillo: '#9C8DC4' },
    { nombre: 'Castaño', clave: 'castano', base: '#7B4A28', sombra: '#5C3419', luz: '#A56C42', brillo: '#E0AC78' },
    { nombre: 'Cobrizo', clave: 'cobrizo', base: '#E2622C', sombra: '#B5481A', luz: '#F78D57', brillo: '#FFCEA6' },
    { nombre: 'Rubio', clave: 'rubio', base: '#F7C64A', sombra: '#DBA124', luz: '#FFE390', brillo: '#FFF6D2' },
    { nombre: 'Rosa', clave: 'rosa', base: '#FF7FB4', sombra: '#DE5C93', luz: '#FFABCD', brillo: '#FFE3F1' },
    { nombre: 'Turquesa', clave: 'turquesa', base: '#25BBB1', sombra: '#179188', luz: '#65E1D7', brillo: '#CCFFFB' },
    { nombre: 'Violeta', clave: 'violeta', base: '#8A6BE0', sombra: '#6848C0', luz: '#B49EF5', brillo: '#EBE2FF' },
    { nombre: 'Lila', clave: 'lila', base: '#E5DDF6', sombra: '#C6BAE6', luz: '#FFFFFF', brillo: '#FFFFFF' },
  ];

  // 12 colores de ropa: los 8 originales + fucsia neón, dorado, plateado y negro
  const ROPAS = [
    { nombre: 'Coral', clave: 'coral', base: '#FF6B5E', sombra: '#D84A48', luz: '#FF9A8E', brillo: '#FFD3CD' },
    { nombre: 'Amarillo', clave: 'amarillo', base: '#FFC83D', sombra: '#E09E1C', luz: '#FFE07E', brillo: '#FFF4C9' },
    { nombre: 'Turquesa', clave: 'turquesa', base: '#2EC4B6', sombra: '#1B9A90', luz: '#70E0D5', brillo: '#CBFFFA' },
    { nombre: 'Azul', clave: 'azul', base: '#5AB8F0', sombra: '#3693CE', luz: '#94D6F8', brillo: '#DDF4FF' },
    { nombre: 'Uva', clave: 'uva', base: '#8A6BE0', sombra: '#6647BE', luz: '#B49EF5', brillo: '#EDE5FF' },
    { nombre: 'Rosa', clave: 'rosa', base: '#FF8FB8', sombra: '#DE6694', luz: '#FFB8D2', brillo: '#FFE6F0' },
    { nombre: 'Verde', clave: 'verde', base: '#74C365', sombra: '#519E44', luz: '#A3DD96', brillo: '#DDF6D5' },
    { nombre: 'Naranja', clave: 'naranja', base: '#FF9F43', sombra: '#DD7B20', luz: '#FFC07D', brillo: '#FFE6CC' },
    { nombre: 'Fucsia neón', clave: 'fucsia', base: '#FF2E9A', sombra: '#C4146F', luz: '#FF8ACB', brillo: '#FFD9EE' },
    { nombre: 'Dorado', clave: 'dorado', base: '#F2C230', sombra: '#C08F12', luz: '#FFE485', brillo: '#FFF6CC' },
    { nombre: 'Plateado', clave: 'plateado', base: '#C9D2E0', sombra: '#93A0B8', luz: '#EEF3FA', brillo: '#FFFFFF' },
    { nombre: 'Negro', clave: 'negro', base: '#3A3149', sombra: '#231C2F', luz: '#665A7F', brillo: '#A99BC8' },
  ];

  // Los 8 primeros peinados, estilos, extras y colores de pelo son originales; los agregados al final se canjean.
  const ESTILOS_PELO = ['bob', 'coletas', 'mono', 'rizado', 'corto', 'largo', 'chongos', 'trenzas', 'coletaAlta', 'ondas'];
  const NOMBRES_PELO = ['Bob', 'Coletas', 'Moño', 'Rizos', 'Corto', 'Largo', 'Chongos', 'Trenzas', 'Coleta alta', 'Ondas'];
  const ESTILOS_ROPA = ['camiseta', 'vestido', 'overol', 'pijama', 'superheroe', 'brujita', 'deportivo', 'chaqueta', 'princesa', 'astronauta'];
  const NOMBRES_ROPA = ['Camiseta', 'Vestido', 'Overol', 'Pijama', 'Superhéroe', 'Brujita', 'Deportivo', 'Chaqueta', 'Princesa', 'Astronauta'];
  const EXTRAS = ['ninguno', 'corona', 'lazo', 'flor', 'gafas', 'gafasSol', 'orejasGato', 'estrellas', 'unicornio', 'gorroNavidad', 'gorroBruja', 'antifaz', 'auriculares', 'vincha', 'coronaFlores'];
  const NOMBRES_EXTRAS = ['Ninguno', 'Corona', 'Lazo', 'Flor', 'Gafas', 'Gafas de sol', 'Orejas de gato', 'Estrellas', 'Unicornio', 'Gorro navideño', 'Gorro de bruja', 'Antifaz', 'Auriculares', 'Vincha', 'Corona de flores'];
  const CARAS = ['feliz', 'risa', 'guino', 'sorpresa', 'lengua', 'enamorado'];
  const NOMBRES_CARAS = ['Feliz', 'Risa', 'Guiño', 'Sorpresa', 'Lengua', 'Enamorada'];

  const CREW_INICIAL = [
    { id: 'lia', nombre: 'Lía', piel: 1, pelo: 0, colorPelo: 4, ropa: 0, estiloRopa: 'vestido', extra: 'lazo', cara: 'feliz' },
    { id: 'mateo', nombre: 'Mateo', piel: 3, pelo: 4, colorPelo: 0, ropa: 2, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'risa' },
    { id: 'sofi', nombre: 'Sofi', piel: 0, pelo: 3, colorPelo: 3, ropa: 5, estiloRopa: 'vestido', extra: 'flor', cara: 'feliz' },
    { id: 'teo', nombre: 'Teo', piel: 4, pelo: 6, colorPelo: 1, ropa: 1, estiloRopa: 'overol', extra: 'ninguno', cara: 'guino' },
  ];

  // ================================================================ MOTOR DE PERSONAJES (Toca-like)
  const TINTA = '#33243F', SW = 5.5;
  const sk = i => `url(#avSkin${(i | 0) % PIELES.length})`;
  const rb = i => `url(#avRubor${(i | 0) % PIELES.length})`;
  const cl = k => `url(#avCloth_${k})`;

  function defsPersonajes() {
    let s = `<svg id="av-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>`;
    PIELES.forEach((p, i) => {
      s += `<linearGradient id="avSkin${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.luz}"/><stop offset=".45" stop-color="${p.base}"/><stop offset="1" stop-color="${p.sombra}"/></linearGradient>`;
      s += `<radialGradient id="avRubor${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${p.rubor}" stop-opacity=".75"/><stop offset="1" stop-color="${p.rubor}" stop-opacity="0"/></radialGradient>`;
    });
    PELOS.forEach((h, i) => {
      s += `<linearGradient id="avHair${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h.luz}"/><stop offset=".42" stop-color="${h.base}"/><stop offset="1" stop-color="${h.sombra}"/></linearGradient>`;
    });
    ROPAS.forEach(r => {
      s += `<linearGradient id="avCloth_${r.clave}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r.luz}"/><stop offset=".45" stop-color="${r.base}"/><stop offset="1" stop-color="${r.sombra}"/></linearGradient>`;
    });
    s += `</defs></svg>`;
    if (typeof document !== 'undefined' && document.body && !document.getElementById('av-defs')) {
      const d = document.createElement('div'); d.innerHTML = s; document.body.appendChild(d.firstChild);
    }
  }

  // ---- estrellas y corazones (helpers clásicos, se exportan) ----
  function corazon(x, y, tam, fill, op = 1, extra = '') {
    const s = tam / 31;
    return `<path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z" transform="translate(${x} ${y}) scale(${s}) translate(0 -24)" fill="${fill}" opacity="${op}" ${extra}/>`;
  }
  function estrellaPuntos(cx, cy, R, r = 0.48, rot = -90) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = ((rot + i * 36) * Math.PI) / 180;
      const rad = i % 2 === 0 ? R : R * r;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rad).toFixed(1) + ' ' + (cy + Math.sin(a) * rad).toFixed(1) + ' ';
    }
    return d + 'Z';
  }
  function estrella(cx, cy, R, fill, extra = '', rot = -90) {
    return `<path d="${estrellaPuntos(cx, cy, R, 0.48, rot)}" fill="${fill}" ${extra}/>`;
  }
  const starT = (x, y, R, fill) => `<path d="${estrellaPuntos(x, y, R)}" fill="${fill}" stroke="${TINTA}" stroke-width="4.5" stroke-linejoin="round"/>`;

  // ---- caras (6 expresiones) ----
  function ojoLocal(x, y, tipo, pi) {
    if (tipo === 'risa') return `<path d="M${x - 20} ${y + 4} Q${x} ${y - 20} ${x + 20} ${y + 4}" fill="none" stroke="${TINTA}" stroke-width="8.5" stroke-linecap="round"/>`;
    if (tipo === 'guino' && x > 0) return `<path d="M${x - 20} ${y} Q${x} ${y - 20} ${x + 20} ${y}" fill="none" stroke="${TINTA}" stroke-width="8.5" stroke-linecap="round"/>`;
    if (tipo === 'sorpresa') return `<ellipse cx="${x}" cy="${y}" rx="23" ry="27" fill="#FFFDF8" stroke="${TINTA}" stroke-width="6"/><ellipse cx="${x}" cy="${y + 2}" rx="13" ry="15" fill="#2A1E30"/><circle cx="${x - 5}" cy="${y - 5}" r="5.5" fill="#fff"/><circle cx="${x + 6}" cy="${y + 8}" r="3" fill="#fff" opacity=".85"/>`;
    return `<ellipse cx="${x}" cy="${y}" rx="21" ry="26" fill="#2A1E30"/>
      <ellipse cx="${x}" cy="${y + 5}" rx="15" ry="17" fill="#8B5A44"/>
      <ellipse cx="${x}" cy="${y + 4}" rx="12" ry="13" fill="#5E3A2E"/>
      <circle cx="${x}" cy="${y + 8}" r="8" fill="#1A111E"/>
      <circle cx="${x - 7}" cy="${y - 9}" r="7" fill="#fff"/><circle cx="${x + 8}" cy="${y + 9}" r="3.6" fill="#fff" opacity=".85"/>
      <path d="M${x - 21} ${y - 12} Q${x - 10} ${y - 31} ${x + 8} ${y - 29}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
  }
  function caraLocal(cfg, pi) {
    const cara = cfg.cara || 'feliz';
    const y0 = -424;
    let ojos, boca, cejas, ruborOp = 1;
    if (cara === 'risa') {
      ojos = ojoLocal(-46, y0, 'risa', pi) + ojoLocal(46, y0, 'risa', pi);
      boca = `<path d="M-30 ${y0 + 36} Q0 ${y0 + 52} 30 ${y0 + 36} Q24 ${y0 + 82} 0 ${y0 + 84} Q-24 ${y0 + 82} -30 ${y0 + 36} Z" fill="#6A2238" stroke="${TINTA}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-12 ${y0 + 72} Q0 ${y0 + 58} 12 ${y0 + 72} Q6 ${y0 + 84} 0 ${y0 + 84} Q-6 ${y0 + 84} -12 ${y0 + 72} Z" fill="#FF7E97"/>`;
      cejas = `<path d="M-66 ${y0 - 40} Q-48 ${y0 - 52} -30 ${y0 - 43}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><path d="M30 ${y0 - 43} Q48 ${y0 - 52} 66 ${y0 - 40}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
    } else if (cara === 'guino') {
      ojos = ojoLocal(-46, y0, 'feliz', pi) + ojoLocal(46, y0, 'guino', pi);
      boca = `<path d="M-26 ${y0 + 46} Q0 ${y0 + 80} 28 ${y0 + 42}" fill="none" stroke="${TINTA}" stroke-width="7.5" stroke-linecap="round"/>`;
      cejas = `<path d="M-64 ${y0 - 44} Q-48 ${y0 - 53} -32 ${y0 - 46}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><path d="M32 ${y0 - 50} Q48 ${y0 - 58} 64 ${y0 - 48}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
    } else if (cara === 'sorpresa') {
      ojos = ojoLocal(-46, y0, 'sorpresa', pi) + ojoLocal(46, y0, 'sorpresa', pi);
      boca = `<ellipse cx="0" cy="${y0 + 56}" rx="15" ry="19" fill="#6A2238" stroke="${TINTA}" stroke-width="4.5"/><ellipse cx="0" cy="${y0 + 65}" rx="9" ry="6" fill="#FF7E97"/>`;
      cejas = `<path d="M-64 ${y0 - 54} Q-48 ${y0 - 68} -30 ${y0 - 58}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><path d="M30 ${y0 - 58} Q48 ${y0 - 68} 64 ${y0 - 54}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
    } else if (cara === 'lengua') {
      ojos = ojoLocal(-46, y0, 'feliz', pi) + ojoLocal(46, y0, 'feliz', pi);
      boca = `<path d="M-22 ${y0 + 42} Q0 ${y0 + 56} 22 ${y0 + 42} Q20 ${y0 + 66} 0 ${y0 + 68} Q-20 ${y0 + 66} -22 ${y0 + 42} Z" fill="#6A2238" stroke="${TINTA}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-13 ${y0 + 62} Q-15 ${y0 + 98} 0 ${y0 + 100} Q15 ${y0 + 98} 13 ${y0 + 62} Q0 ${y0 + 58} -13 ${y0 + 62} Z" fill="#FF7E97" stroke="${TINTA}" stroke-width="4.5" stroke-linejoin="round"/><path d="M0 ${y0 + 70} V${y0 + 90}" fill="none" stroke="#E8507E" stroke-width="4" stroke-linecap="round"/>`;
      cejas = `<path d="M-64 ${y0 - 44} Q-48 ${y0 - 53} -32 ${y0 - 46}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><path d="M32 ${y0 - 46} Q48 ${y0 - 53} 64 ${y0 - 44}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
    } else if (cara === 'enamorado') {
      const h = (x) => `<g transform="translate(${x} ${y0 - 2}) scale(1.12) translate(0 -24)"><path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z" fill="#FF4F78" stroke="${TINTA}" stroke-width="5" stroke-linejoin="round"/><path d="M-18 12 Q-10 6 -2 8" fill="none" stroke="#FFD3DD" stroke-width="5" stroke-linecap="round"/></g>`;
      ojos = h(-46) + h(46);
      boca = `<path d="M-28 ${y0 + 44} Q0 ${y0 + 80} 28 ${y0 + 44}" fill="none" stroke="${TINTA}" stroke-width="7.5" stroke-linecap="round"/>`;
      cejas = `<path d="M-62 ${y0 - 52} Q-46 ${y0 - 62} -28 ${y0 - 54}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><path d="M28 ${y0 - 54} Q46 ${y0 - 62} 62 ${y0 - 52}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
      ruborOp = 1.25;
    } else {
      ojos = ojoLocal(-46, y0, 'feliz', pi) + ojoLocal(46, y0, 'feliz', pi);
      boca = `<path d="M-28 ${y0 + 42} Q0 ${y0 + 76} 28 ${y0 + 42}" fill="none" stroke="${TINTA}" stroke-width="7.5" stroke-linecap="round"/>`;
      cejas = `<path d="M-64 ${y0 - 44} Q-48 ${y0 - 53} -32 ${y0 - 46}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><path d="M32 ${y0 - 46} Q48 ${y0 - 53} 64 ${y0 - 44}" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return `<g opacity="${ruborOp}"><ellipse cx="-84" cy="${y0 + 26}" rx="28" ry="17" fill="${rb(pi)}"/><ellipse cx="84" cy="${y0 + 26}" rx="28" ry="17" fill="${rb(pi)}"/></g>
      ${cejas}${ojos}
      <path d="M-7 ${y0 + 18} Q0 ${y0 + 25} 7 ${y0 + 18}" fill="none" stroke="${PIELES[(pi | 0) % 6].sombra}" stroke-width="5" stroke-linecap="round"/>
      ${boca}`;
  }

  // ---- peinados (10): atrás y frente ----
  const HAIR = {
    bob: {
      atras: h => `<path d="M-136 -440 C-150 -560 -60 -600 0 -600 C60 -600 150 -560 136 -440 C150 -390 152 -348 138 -318 C128 -300 112 -296 104 -312 L-104 -312 C-112 -296 -128 -300 -138 -318 C-152 -348 -150 -390 -136 -440 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C110 -492 96 -500 82 -502 C72 -476 54 -462 36 -466 C24 -476 18 -486 16 -494 C4 -472 -16 -458 -36 -460 C-50 -462 -60 -474 -64 -486 C-78 -466 -100 -460 -126 -470 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-74 -540 Q-40 -572 8 -574" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="12" stroke-linecap="round" opacity=".8"/>
        <path d="M-96 -508 Q-70 -500 -50 -510 M50 -512 Q76 -506 100 -518" fill="none" stroke="${PELOS[h % 8].sombra}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
    },
    largo: {
      atras: h => `<path d="M-140 -440 C-156 -566 -60 -604 0 -604 C60 -604 156 -566 140 -440 C160 -360 176 -270 158 -196 C150 -160 132 -140 118 -150 C112 -176 108 -196 104 -214 L-104 -214 C-108 -196 -112 -176 -118 -150 C-132 -140 -150 -160 -158 -196 C-176 -270 -160 -360 -140 -440 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-136 -330 Q-150 -260 -140 -190 M136 -330 Q150 -260 140 -190" fill="none" stroke="${PELOS[h % 8].luz}" stroke-width="9" stroke-linecap="round" opacity=".55"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C112 -506 92 -524 68 -532 C44 -544 14 -538 -4 -514 C-26 -540 -60 -544 -86 -524 C-104 -512 -116 -494 -126 -470 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-84 -540 Q-40 -578 20 -572" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="12" stroke-linecap="round" opacity=".85"/>
        <path d="M-104 -498 Q-86 -520 -58 -522 M40 -524 Q66 -526 90 -506" fill="none" stroke="${PELOS[h % 8].sombra}" stroke-width="7" stroke-linecap="round" opacity=".6"/>`,
    },
    coletas: {
      atras: h => `
        <g transform="rotate(-18 -120 -470)"><path d="M-172 -488 C-224 -470 -236 -392 -206 -336 C-192 -310 -160 -314 -156 -344 C-150 -380 -158 -420 -128 -444 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-196 -440 Q-214 -396 -196 -356" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>
        <g transform="rotate(18 120 -470)"><path d="M172 -488 C224 -470 236 -392 206 -336 C192 -310 160 -314 156 -344 C150 -380 158 -420 128 -444 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M196 -440 Q214 -396 196 -356" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>
        <path d="M-140 -440 C-156 -560 -60 -600 0 -600 C60 -600 156 -560 140 -440 C118 -400 102 -360 100 -318 L-100 -318 C-102 -360 -118 -400 -140 -440 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C112 -506 92 -524 70 -532 C56 -548 30 -552 14 -540 C-8 -554 -46 -552 -72 -534 C-96 -520 -114 -498 -126 -470 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-56 -546 Q-12 -574 36 -562" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="11" stroke-linecap="round" opacity=".85"/>
        <ellipse cx="-140" cy="-474" rx="16" ry="22" fill="#FFC83D" stroke="${TINTA}" stroke-width="4.5" transform="rotate(-18 -140 -474)"/><ellipse cx="140" cy="-474" rx="16" ry="22" fill="#FFC83D" stroke="${TINTA}" stroke-width="4.5" transform="rotate(18 140 -474)"/>`,
    },
    trenzas: {
      atras: h => {
        const lado = dir => {
          let s = '';
          const seg = [[-150, -300, 26, 30], [-160, -250, 25, 29], [-154, -200, 24, 28], [-162, -152, 22, 26], [-156, -108, 20, 24]];
          seg.forEach((c, i) => { const x = dir < 0 ? c[0] : -c[0]; s += `<ellipse cx="${x}" cy="${c[1]}" rx="${c[2]}" ry="${c[3]}" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" transform="rotate(${i % 2 ? 14 : -14} ${x} ${c[1]})"/><path d="M${x - 10} ${c[1] - 6} q8 12 18 6" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`; });
          const xb = dir < 0 ? -156 : 156;
          s += `<path d="M${xb} -86 Q${xb + 4 * -dir} -60 ${xb} -44" fill="none" stroke="${TINTA}" stroke-width="16" stroke-linecap="round"/><path d="M${xb} -86 Q${xb + 4 * -dir} -60 ${xb} -44" fill="none" stroke="#FFC83D" stroke-width="9" stroke-linecap="round"/>`;
          return s;
        };
        return lado(-1) + lado(1) + `<path d="M-138 -450 C-152 -562 -60 -600 0 -600 C60 -600 152 -562 138 -450 C130 -400 116 -360 104 -330 L-104 -330 C-116 -360 -130 -400 -138 -450 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`;
      },
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 L108 -474 C96 -462 82 -462 70 -474 C58 -462 42 -462 30 -474 C16 -460 0 -460 -12 -474 C-26 -462 -42 -462 -54 -474 C-68 -462 -84 -462 -96 -474 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-70 -538 Q-30 -572 22 -568" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="11" stroke-linecap="round" opacity=".85"/>`,
    },
    chongos: {
      atras: h => `<circle cx="-116" cy="-560" r="50" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}"/><circle cx="116" cy="-560" r="50" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}"/>
        <path d="M-138 -572 Q-124 -596 -100 -592 M94 -592 Q118 -596 134 -572" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="10" stroke-linecap="round" opacity=".8"/>
        <path d="M-134 -442 C-148 -556 -60 -596 0 -596 C60 -596 148 -556 134 -442 C122 -404 110 -368 104 -330 L-104 -330 C-110 -368 -122 -404 -134 -442 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-124 -466 C-122 -564 -56 -592 0 -592 C56 -592 122 -564 124 -466 L106 -472 C94 -460 80 -460 68 -472 C56 -460 40 -460 28 -472 C16 -458 0 -458 -12 -472 C-26 -460 -42 -460 -54 -472 C-68 -460 -84 -460 -96 -472 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-68 -536 Q-28 -570 24 -566" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="11" stroke-linecap="round" opacity=".85"/>`,
    },
    corto: {
      atras: h => `<path d="M-134 -446 C-150 -560 -60 -604 0 -604 C60 -604 150 -560 134 -446 C128 -420 118 -400 108 -388 L-108 -388 C-118 -400 -128 -420 -134 -446 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-128 -464 C-126 -566 -54 -600 4 -600 C22 -600 34 -590 44 -576 C60 -592 92 -590 110 -566 C124 -546 128 -504 126 -464 C116 -494 100 -508 80 -512 C60 -516 42 -506 28 -490 C20 -504 6 -514 -10 -514 C-28 -514 -44 -500 -56 -484 C-74 -496 -100 -488 -128 -464 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-78 -548 Q-36 -580 26 -574" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="12" stroke-linecap="round" opacity=".85"/>
        <path d="M-92 -502 Q-70 -510 -50 -500 M52 -500 Q76 -496 96 -508" fill="none" stroke="${PELOS[h % 8].sombra}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
    },
    mono: {
      atras: h => `<circle cx="0" cy="-608" r="54" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}"/>
        <path d="M-32 -634 Q-8 -656 26 -642" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="12" stroke-linecap="round" opacity=".8"/>
        <path d="M-140 -446 C-154 -560 -60 -600 0 -600 C60 -600 154 -560 140 -446 C130 -400 114 -360 104 -326 L-104 -326 C-114 -360 -130 -400 -140 -446 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<rect x="-36" y="-586" width="72" height="20" rx="10" fill="${PELOS[h % 8].sombra}" stroke="${TINTA}" stroke-width="5"/>
        <path d="M-126 -466 C-122 -564 -56 -594 0 -594 C56 -594 122 -564 126 -466 L106 -474 C94 -462 80 -462 68 -474 C56 -462 40 -462 28 -474 C16 -460 0 -460 -12 -474 C-26 -462 -42 -462 -54 -474 C-68 -462 -84 -462 -96 -474 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-68 -536 Q-28 -570 24 -566" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="11" stroke-linecap="round" opacity=".85"/>`,
    },
    rizado: {
      atras: h => {
        const cs = [[-120, -514, 58], [-140, -446, 54], [-126, -378, 50], [-80, -330, 44], [80, -330, 44], [126, -378, 50], [140, -446, 54], [120, -514, 58], [-64, -566, 58], [0, -594, 64], [64, -566, 58]];
        return cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}"/>`).join('') +
          `<path d="M-100 -560 q10 -16 26 -14 M100 -560 q-10 -16 -26 -14 M-150 -460 q-4 -18 10 -26 M150 -460 q4 -18 -10 -26 M-126 -380 q-10 -12 -2 -24 M126 -380 q10 -12 2 -24" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="9" stroke-linecap="round" opacity=".6"/>`;
      },
      frente: h => {
        const cs = [[-86, -498, 36], [-44, -524, 36], [0, -534, 38], [44, -524, 36], [86, -498, 36]];
        return cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}"/>`).join('') +
          `<path d="M-98 -508 q6 -14 22 -16 M-56 -534 q8 -14 24 -12 M-12 -544 q10 -12 26 -8 M44 -534 q12 -6 22 4 M86 -508 q12 0 16 12" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="9" stroke-linecap="round" opacity=".65"/>`;
      },
    },
    coletaAlta: {
      atras: h => `<path d="M56 -594 C150 -662 252 -612 248 -520 C244 -450 216 -396 178 -356 C192 -420 192 -476 172 -520 C150 -560 114 -580 60 -578 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M160 -604 Q216 -562 220 -494 M196 -580 Q232 -534 226 -470" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="11" stroke-linecap="round" opacity=".75"/>
        <path d="M-136 -446 C-152 -560 -60 -600 0 -600 C60 -600 150 -560 134 -446 C124 -400 112 -360 104 -326 L-104 -326 C-112 -360 -124 -400 -136 -446 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C108 -506 84 -522 52 -526 C22 -530 -12 -520 -44 -500 C-74 -482 -104 -478 -126 -470 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-84 -530 Q-44 -570 12 -574" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="12" stroke-linecap="round" opacity=".85"/>
        <g transform="rotate(-32 92 -588)"><ellipse cx="92" cy="-588" rx="26" ry="15" fill="#FF6FA5" stroke="${TINTA}" stroke-width="5"/><path d="M76 -592 q16 -8 32 0" fill="none" stroke="#FFC3DA" stroke-width="6" stroke-linecap="round"/></g>`,
    },
    ondas: {
      atras: h => `<path d="M-138 -446 C-154 -566 -60 -604 0 -604 C60 -604 154 -566 138 -446 C158 -360 184 -280 166 -196 C156 -156 128 -146 112 -166 C102 -140 74 -126 56 -146 C44 -118 16 -118 6 -142 C-6 -118 -36 -116 -50 -140 C-68 -122 -98 -132 -108 -160 C-122 -142 -156 -150 -166 -190 C-184 -272 -158 -360 -138 -446 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-146 -330 Q-166 -260 -150 -190 M146 -330 Q166 -260 150 -190 M-86 -260 Q-100 -210 -78 -178 M86 -260 Q100 -210 78 -178 M-30 -240 Q-40 -196 -22 -170 M30 -240 Q40 -196 22 -170" fill="none" stroke="${PELOS[h % 8].luz}" stroke-width="9" stroke-linecap="round" opacity=".55"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C118 -512 100 -532 76 -540 C56 -546 36 -540 20 -520 C10 -536 -8 -544 -28 -540 C-56 -536 -86 -524 -104 -504 C-114 -494 -122 -484 -126 -470 Z" fill="url(#avHair${h})" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-80 -540 Q-40 -574 14 -576 M48 -560 Q84 -548 104 -510" fill="none" stroke="${PELOS[h % 8].brillo}" stroke-width="11" stroke-linecap="round" opacity=".8"/>`,
    },
  };

  // ---- accesorios (15) ----
  function extraLocal(ex) {
    const E = ex || 'ninguno';
    if (E === 'corona') return `<g transform="translate(0 -604)"><path d="M-74 22 L-86 -26 L-46 -2 L0 -42 L46 -2 L86 -26 L74 22 Z" fill="#FFC83D" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><rect x="-76" y="12" width="152" height="20" rx="9" fill="#FFDB6E" stroke="${TINTA}" stroke-width="${SW}"/><circle cx="-44" cy="4" r="7" fill="#FF6B8B"/><circle cx="0" cy="4" r="8" fill="#2EC4B6"/><circle cx="44" cy="4" r="7" fill="#8A6BE0"/></g>`;
    if (E === 'lazo') return `<g transform="translate(104 -562) rotate(16)">
      <path d="M-4 8 C-24 -30 -66 -36 -62 0 C-58 32 -24 32 -4 8 Z" fill="#FF6B8B" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M4 8 C24 -30 66 -36 62 0 C58 32 24 32 4 8 Z" fill="#FF6B8B" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-44 -6 Q-30 -16 -16 -4 M44 -6 Q30 -16 16 -4" fill="none" stroke="#FFC3D6" stroke-width="7" stroke-linecap="round"/>
      <rect x="-13" y="-10" width="26" height="36" rx="12" fill="#E8507E" stroke="${TINTA}" stroke-width="${SW}"/><circle cy="8" r="6" fill="#FFC3D6" opacity=".8"/></g>`;
    if (E === 'flor') return `<g transform="translate(-104 -548)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-22" rx="15" ry="22" fill="#FF8FB8" stroke="${TINTA}" stroke-width="4.5" transform="rotate(${a})"/>`).join('')}<circle r="13" fill="#FFC83D" stroke="${TINTA}" stroke-width="4.5"/><circle r="5" fill="#FFE9A8"/></g>`;
    if (E === 'gafas') return `<g><circle cx="-46" cy="-424" r="40" fill="rgba(255,255,255,.28)" stroke="${TINTA}" stroke-width="7"/><circle cx="46" cy="-424" r="40" fill="rgba(255,255,255,.28)" stroke="${TINTA}" stroke-width="7"/><path d="M-6 -428 Q0 -437 6 -428" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/><path d="M-86 -430 L-132 -442 M86 -430 L132 -442" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/><path d="M-66 -438 Q-58 -452 -42 -454 M26 -438 Q34 -452 50 -454" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/></g>`;
    if (E === 'gafasSol') return `<g><path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z" transform="translate(-46 -424) scale(1.35) translate(0 -24)" fill="#FF4F78" stroke="${TINTA}" stroke-width="5" stroke-linejoin="round"/><path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z" transform="translate(46 -424) scale(1.35) translate(0 -24)" fill="#FF4F78" stroke="${TINTA}" stroke-width="5" stroke-linejoin="round"/><path d="M-12 -430 Q0 -444 12 -430" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/><path d="M-84 -432 L-132 -444 M84 -432 L132 -444" fill="none" stroke="${TINTA}" stroke-width="7" stroke-linecap="round"/><path d="M-64 -438 Q-56 -450 -42 -450 M28 -438 Q36 -450 50 -450" fill="none" stroke="#FFD3DD" stroke-width="6" stroke-linecap="round" opacity=".9"/></g>`;
    if (E === 'orejasGato') return `<g><path d="M-118 -496 Q0 -640 118 -496" fill="none" stroke="${TINTA}" stroke-width="34" stroke-linecap="round"/><path d="M-118 -496 Q0 -640 118 -496" fill="none" stroke="#FF8FB8" stroke-width="22" stroke-linecap="round"/><path d="M-112 -560 L-130 -664 L-50 -614 Z" fill="#FF8FB8" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-104 -580 L-116 -636 L-72 -608 Z" fill="#FFD3E3"/><path d="M112 -560 L130 -664 L50 -614 Z" fill="#FF8FB8" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M104 -580 L116 -636 L72 -608 Z" fill="#FFD3E3"/></g>`;
    if (E === 'estrellas') return `<g>${starT(-122, -566, 28, '#FFC83D')}${starT(130, -546, 23, '#2EC4B6')}${starT(-58, -640, 19, '#FF8FB8')}${starT(86, -620, 14, '#FFF7E8')}</g>`;
    if (E === 'unicornio') return `<g><path d="M-124 -560 Q-144 -604 -126 -636 Q-100 -626 -84 -596 Z" fill="${sk(0)}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-112 -580 Q-122 -602 -114 -618 Q-102 -610 -94 -594 Z" fill="#FFC3D4"/><path d="M124 -560 Q144 -604 126 -636 Q100 -626 84 -596 Z" fill="${sk(0)}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M112 -580 Q122 -602 114 -618 Q102 -610 94 -594 Z" fill="#FFC3D4"/><path d="M-10 -600 L0 -692 L16 -598 Z" fill="#FFC83D" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-2 -624 L10 -618 M0 -650 L10 -644" fill="none" stroke="#E0A31C" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-696" r="8" fill="#FFE9A8" stroke="${TINTA}" stroke-width="4.5"/></g>`;
    if (E === 'gorroNavidad') return `<g><path d="M-116 -548 C-112 -628 -44 -680 26 -692 C74 -656 102 -606 118 -548 Z" fill="#E8505B" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-66 -580 Q-42 -634 4 -660" fill="none" stroke="#FF9A8E" stroke-width="10" stroke-linecap="round" opacity=".7"/><rect x="-128" y="-562" width="256" height="36" rx="18" fill="#FFFDF8" stroke="${TINTA}" stroke-width="${SW}"/><circle cx="44" cy="-692" r="27" fill="#FFFDF8" stroke="${TINTA}" stroke-width="${SW}"/><circle cx="35" cy="-700" r="8" fill="#fff"/></g>`;
    if (E === 'gorroBruja') return `<g><path d="M-66 -566 C-40 -612 4 -670 46 -714 C62 -670 80 -616 96 -566 Z" fill="#6C4CE0" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-30 -584 Q2 -626 30 -666" fill="none" stroke="#A78BFA" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M-72 -570 Q10 -546 102 -570 L104 -552 Q10 -528 -74 -552 Z" fill="#FFC83D" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><ellipse cx="12" cy="-556" rx="128" ry="30" fill="#6C4CE0" stroke="${TINTA}" stroke-width="${SW}"/><path d="M-92 -564 Q6 -540 110 -562" fill="none" stroke="#A78BFA" stroke-width="7" stroke-linecap="round" opacity=".6"/><rect x="-14" y="-582" width="34" height="32" rx="7" fill="#FFF7E8" stroke="${TINTA}" stroke-width="5"/>${starT(3, -566, 11, '#FFC83D')}</g>`;
    if (E === 'antifaz') return `<g><path fill-rule="evenodd" d="M-114 -430 Q-82 -480 -40 -460 Q0 -472 40 -460 Q82 -480 114 -430 Q98 -378 52 -386 Q24 -392 0 -418 Q-24 -392 -52 -386 Q-98 -378 -114 -430 Z M-78 -424 a32 34 0 1 0 64 0 a32 34 0 1 0 -64 0 Z M14 -424 a32 34 0 1 0 64 0 a32 34 0 1 0 -64 0 Z" fill="#6C4CE0" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-100 -436 Q-80 -462 -52 -456 M100 -436 Q80 -462 52 -456" fill="none" stroke="#A78BFA" stroke-width="6" stroke-linecap="round"/><path d="M0 -442 l5 10 11 1 -8 8 2 11 -10 -6 -10 6 2 -11 -8 -8 11 -1 Z" fill="#FFE08A" stroke="${TINTA}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
    if (E === 'auriculares') return `<g><path d="M-132 -436 Q-136 -616 0 -620 Q136 -616 132 -436" fill="none" stroke="${TINTA}" stroke-width="32" stroke-linecap="round"/><path d="M-132 -436 Q-136 -616 0 -620 Q136 -616 132 -436" fill="none" stroke="#8A6BE0" stroke-width="20" stroke-linecap="round"/><path d="M-100 -556 Q-70 -598 -20 -606" fill="none" stroke="#C9B6FF" stroke-width="6" stroke-linecap="round" opacity=".9"/><rect x="-166" y="-470" width="56" height="88" rx="27" fill="#FF8FB8" stroke="${TINTA}" stroke-width="${SW}"/><rect x="110" y="-470" width="56" height="88" rx="27" fill="#FF8FB8" stroke="${TINTA}" stroke-width="${SW}"/><rect x="-148" y="-450" width="16" height="46" rx="8" fill="#FFD3E3"/><rect x="132" y="-450" width="16" height="46" rx="8" fill="#FFD3E3"/></g>`;
    if (E === 'vincha') return `<g><path d="M-116 -486 Q0 -592 116 -486" fill="none" stroke="${TINTA}" stroke-width="28" stroke-linecap="round"/><path d="M-116 -486 Q0 -592 116 -486" fill="none" stroke="#FF6FA5" stroke-width="17" stroke-linecap="round" stroke-dasharray="18 9"/><path d="M0 -568 L9 -546 L32 -544 L15 -530 L20 -508 L0 -520 L-20 -508 L-15 -530 L-32 -544 L-9 -546 Z" fill="#FFC83D" stroke="${TINTA}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
    if (E === 'coronaFlores') {
      const fl = (x, y, r, col, cen) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${(y - r * 0.72).toFixed(1)}" rx="${(r * 0.5).toFixed(1)}" ry="${(r * 0.72).toFixed(1)}" fill="${col}" stroke="${TINTA}" stroke-width="4.5" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${(r * 0.36).toFixed(1)}" fill="${cen}"/>`;
      return `<g><path d="M-128 -510 Q0 -626 128 -510" fill="none" stroke="#57A44A" stroke-width="18" stroke-linecap="round"/><path d="M-128 -510 Q0 -626 128 -510" fill="none" stroke="#74C365" stroke-width="10" stroke-linecap="round"/><ellipse cx="-100" cy="-548" rx="14" ry="8" fill="#9FDB92" transform="rotate(-44 -100 -548)"/><ellipse cx="100" cy="-548" rx="14" ry="8" fill="#9FDB92" transform="rotate(44 100 -548)"/>${fl(-112, -524, 19, '#FF8FB8', '#FFC83D')}${fl(-60, -580, 21, '#FFF7E8', '#FFC83D')}${fl(0, -604, 24, '#FF9F43', '#FFE08A')}${fl(60, -580, 21, '#FF8FB8', '#FFC83D')}${fl(112, -524, 19, '#FFF1B8', '#FFC83D')}</g>`;
    }
    return '';
  }

  // ---- cabeza completa en coordenadas locales (centro x=0, ojos en y=-424) ----
  function cabezaLocal(cfg, op) {
    op = op || {};
    const pi = (cfg.piel | 0) % PIELES.length;
    const hc = (cfg.colorPelo | 0) % PELOS.length;
    const hair = HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob;
    const extra = op.extra !== undefined ? op.extra : cfg.extra;
    const cfgCara = Object.assign({}, cfg, op.cara !== undefined ? { cara: op.cara } : {});
    return `<g class="pelo-atras">${hair.atras(hc)}</g>
      <ellipse cx="-132" cy="-420" rx="26" ry="32" fill="${sk(pi)}" stroke="${TINTA}" stroke-width="${SW}"/><ellipse cx="132" cy="-420" rx="26" ry="32" fill="${sk(pi)}" stroke="${TINTA}" stroke-width="${SW}"/>
      <path d="M-132 -424 q6 8 14 2 M132 -424 q-6 8 -14 2" fill="none" stroke="${PIELES[pi].sombra}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="0" cy="-428" rx="130" ry="124" fill="${sk(pi)}" stroke="${TINTA}" stroke-width="${SW}"/>
      ${caraLocal(cfgCara, pi)}
      <g class="pelo-frente">${hair.frente(hc)}</g>
      ${extraLocal(extra)}`;
  }

  // ---- brazos: hombro -> codo -> mano ----
  function brazo(x1, y1, x2, y2, x3, y3, pi, manga, fill) {
    let s = `<path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" fill="none" stroke="${TINTA}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" fill="none" stroke="${sk(pi)}" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (manga === 1) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      s += `<path d="M${x1} ${y1} L${mx} ${my}" fill="none" stroke="${TINTA}" stroke-width="68" stroke-linecap="round"/><path d="M${x1} ${y1} L${mx} ${my}" fill="none" stroke="${fill}" stroke-width="56" stroke-linecap="round"/>`;
    } else if (manga === 2) {
      const ex = x3 - (x3 - x2) * 0.16, ey = y3 - (y3 - y2) * 0.16;
      const d = `M${x1} ${y1} L${x2} ${y2} L${ex.toFixed(1)} ${ey.toFixed(1)}`;
      s += `<path d="${d}" fill="none" stroke="${TINTA}" stroke-width="68" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    return s;
  }
  function mano(x, y, pi, dir) {
    return `<circle cx="${x}" cy="${y}" r="27" fill="${sk(pi)}" stroke="${TINTA}" stroke-width="${SW}"/><circle cx="${(x + dir * 20).toFixed(1)}" cy="${(y + 6).toFixed(1)}" r="11" fill="${PIELES[(pi | 0) % 6].base}" stroke="${TINTA}" stroke-width="${SW}"/>`;
  }
  function calzado(accent) {
    return `<g transform="translate(0 -18)">
      <path d="M-44 2 C-48 -22 -34 -36 -12 -38 C8 -40 20 -28 34 -18 C50 -12 58 -2 56 12 L-40 12 C-46 12 -46 8 -44 2 Z" fill="#FFFDF8" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-24 -22 Q-4 -14 14 -16" fill="none" stroke="#E4DCEF" stroke-width="6" stroke-linecap="round"/>
      <path d="M-46 8 H58 Q58 30 38 30 H-32 Q-48 30 -46 8 Z" fill="${accent}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-24 -8 Q-8 -2 10 -4" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="-8" cy="-22" rx="12" ry="6" fill="#fff" opacity=".9"/></g>`;
  }

  // piernas: devuelve { izq, der } en coordenadas locales (incluye zapatilla)
  function piernasPara(estilo, pi, RS, rk, accent) {
    const shoe = s => calzado(accent || RS.sombra);
    const desnuda = side => {
      const x = side < 0 ? -46 : 46, x2 = side < 0 ? -48 : 48;
      return `<path d="M${x} -150 L${x2} -44" fill="none" stroke="${TINTA}" stroke-width="68" stroke-linecap="round"/><path d="M${x} -150 L${x2} -44" fill="none" stroke="${sk(pi)}" stroke-width="56" stroke-linecap="round"/><rect x="${x - 29}" y="-64" width="58" height="24" rx="12" fill="#FFFDF8" stroke="${TINTA}" stroke-width="5"/><g transform="translate(${side < 0 ? -52 : 52} 0)${side > 0 ? ' scale(-1 1)' : ''}">${shoe()}</g>`;
    };
    const pantalon = (side, fill, opts) => {
      const x = side < 0 ? -46 : 46, xs = side < 0 ? -48 : 48;
      let s = `<path d="M${x} -160 L${xs} -40" fill="none" stroke="${TINTA}" stroke-width="70" stroke-linecap="round"/><path d="M${x} -160 L${xs} -40" fill="none" stroke="${fill}" stroke-width="58" stroke-linecap="round"/>`;
      if (opts && opts.stripe) s += `<path d="M${x + (side < 0 ? -20 : 20)} -150 L${xs + (side < 0 ? -20 : 20)} -58" fill="none" stroke="${opts.stripe}" stroke-width="9" stroke-linecap="round" opacity=".9"/>`;
      if (opts && opts.cuff) {
        s += `<path d="M${xs - 6} -52 H${xs + 6}" fill="none" stroke="${TINTA}" stroke-width="74" stroke-linecap="round"/><path d="M${xs - 6} -52 H${xs + 6}" fill="none" stroke="${opts.cuff}" stroke-width="62" stroke-linecap="round"/>`;
        if (opts.dot) s += `<circle cx="${xs + (side < 0 ? -9 : 9)}" cy="-52" r="6" fill="${opts.dot}" stroke="${TINTA}" stroke-width="3.5"/>`;
      }
      s += `<g transform="translate(${side < 0 ? -52 : 52} 0)${side > 0 ? ' scale(-1 1)' : ''}">${shoe()}</g>`;
      return s;
    };
    if (estilo === 'overol') return { izq: pantalon(-1, cl(rk), { cuff: RS.luz }), der: pantalon(1, cl(rk), { cuff: RS.luz }) };
    if (estilo === 'pijama') return { izq: pantalon(-1, cl(rk), { cuff: RS.luz }), der: pantalon(1, cl(rk), { cuff: RS.luz }) };
    if (estilo === 'deportivo') return { izq: pantalon(-1, cl(rk), { stripe: RS.luz }), der: pantalon(1, cl(rk), { stripe: RS.luz }) };
    if (estilo === 'superheroe') return { izq: pantalon(-1, cl(rk), { cuff: RS.luz }), der: pantalon(1, cl(rk), { cuff: RS.luz }) };
    if (estilo === 'astronauta') return { izq: pantalon(-1, '#F4F7FB', { cuff: cl(rk), dot: '#FFC83D' }), der: pantalon(1, '#F4F7FB', { cuff: cl(rk), dot: '#FFC83D' }) };
    return { izq: desnuda(-1), der: desnuda(1) };
  }

  // ---- torso y prendas (coordenadas locales; sin brazos, piernas, cuello ni cabeza) ----
  function torsoPara(estilo, pi, RS, rk, O) {
    // O: { esVerano, relleno }
    const C = cl(rk);
    let s = '';
    if (estilo === 'vestido' || estilo === 'princesa') {
      s += `<path d="M-74 -206 C-112 -160 -140 -104 -132 -78 C-92 -56 92 -56 132 -78 C140 -104 112 -160 74 -206 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-98 -126 C-60 -138 60 -138 98 -126" fill="none" stroke="${RS.luz}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <path d="M-44 -196 C-58 -150 -68 -110 -66 -88 M0 -200 V-76 M44 -196 C58 -150 68 -110 66 -88" fill="none" stroke="${RS.sombra}" stroke-width="7" stroke-linecap="round" opacity=".55"/>
        <path d="M-132 -78 C-92 -58 92 -58 132 -78 L137 -62 C94 -42 -94 -42 -137 -62 Z" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-96 -92 q12 10 24 4 M-46 -84 q12 10 24 4 M10 -82 q12 10 24 4 M66 -90 q12 10 24 4" fill="none" stroke="#FFF6E6" stroke-width="6" stroke-linecap="round" opacity=".85"/>`;
      if (estilo === 'princesa') {
        s += `<path d="M-80 -190 C-94 -150 -104 -122 -100 -102 C-70 -90 70 -90 100 -102 C104 -122 94 -150 80 -190 Z" fill="${RS.luz}" opacity=".55"/>
          ${starT(-72, -170, 13, '#FFF7E8')}${starT(0, -158, 15, '#FFE08A')}${starT(72, -170, 13, '#FFF7E8')}${starT(-44, -112, 11, '#FFE08A')}${starT(44, -112, 11, '#FFE08A')}${starT(0, -122, 10, '#FFF7E8')}`;
      }
      s += `<path d="M-76 -304 C-92 -300 -96 -282 -94 -262 L-80 -200 H80 L94 -262 C96 -282 92 -300 76 -304 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-60 -294 Q0 -272 60 -294" fill="none" stroke="#FFF6E6" stroke-width="10" stroke-linecap="round" opacity=".9"/>
        <path d="M-70 -292 Q0 -266 70 -292" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".6"/>
        <rect x="-86" y="-216" width="172" height="26" rx="13" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}"/>
        <path d="M-18 -190 L0 -168 L18 -190 L9 -208 H-9 Z" fill="${RS.luz}" stroke="${TINTA}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-197" r="9" fill="${RS.base}" stroke="${TINTA}" stroke-width="4"/>
        <circle cx="-100" cy="-272" r="40" fill="${C}" stroke="${TINTA}" stroke-width="${SW}"/><circle cx="100" cy="-272" r="40" fill="${C}" stroke="${TINTA}" stroke-width="${SW}"/>
        <path d="M-122 -290 Q-106 -306 -86 -300 M86 -300 Q106 -306 122 -290" fill="none" stroke="${RS.luz}" stroke-width="7" stroke-linecap="round" opacity=".85"/>
        <path d="M-112 -252 Q-100 -246 -88 -254 M88 -254 Q100 -246 112 -252" fill="none" stroke="${RS.sombra}" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;
      return s;
    }
    if (estilo === 'brujita') {
      s += `<path d="M-74 -206 C-112 -160 -140 -104 -132 -78 C-92 -56 92 -56 132 -78 C140 -104 112 -160 74 -206 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-70 -190 C-94 -150 -110 -120 -108 -98 C-74 -84 74 -84 108 -98 C110 -120 94 -150 70 -190 Z" fill="${RS.sombra}" opacity=".55"/>
        <path d="M-132 -78 C-92 -58 92 -58 132 -78 L137 -62 C94 -42 -94 -42 -137 -62 Z" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-76 -304 C-92 -300 -96 -282 -94 -262 L-80 -200 H80 L94 -262 C96 -282 92 -300 76 -304 Z" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-60 -294 Q0 -272 60 -294" fill="none" stroke="#FFE08A" stroke-width="10" stroke-linecap="round" opacity=".95"/>
        <rect x="-86" y="-216" width="172" height="26" rx="13" fill="#FFC83D" stroke="${TINTA}" stroke-width="${SW}"/>
        <rect x="-16" y="-224" width="32" height="40" rx="8" fill="#FFF7E8" stroke="${TINTA}" stroke-width="4.5"/>
        ${starT(-88, -170, 15, '#FFE08A')}${starT(0, -148, 19, '#FFE08A')}${starT(88, -170, 15, '#FFE08A')}${starT(-52, -102, 12, '#FFE08A')}${starT(52, -100, 12, '#FFE08A')}${starT(0, -100, 10, '#FFF7E8')}
        <circle cx="-100" cy="-272" r="38" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}"/><circle cx="100" cy="-272" r="38" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}"/>`;
      return s;
    }
    if (estilo === 'overol') {
      s += `<path d="M-86 -300 C-98 -292 -100 -270 -96 -246 L-92 -186 H92 L96 -246 C100 -270 98 -292 86 -300 Z" fill="${RS.luz}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-50 -298 Q0 -274 50 -298" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round" opacity=".7"/>
        <path d="M-88 -216 H88 L92 -140 Q92 -124 74 -124 H-74 Q-92 -124 -92 -140 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-52 -300 H52 L58 -212 H-58 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-46 -300 L-76 -292 M46 -300 L76 -292" fill="none" stroke="${TINTA}" stroke-width="26" stroke-linecap="round"/><path d="M-46 -300 L-76 -292 M46 -300 L76 -292" fill="none" stroke="${RS.base}" stroke-width="16" stroke-linecap="round"/>
        <circle cx="-46" cy="-286" r="10" fill="#FFC83D" stroke="${TINTA}" stroke-width="4.5"/><circle cx="46" cy="-286" r="10" fill="#FFC83D" stroke="${TINTA}" stroke-width="4.5"/>
        <rect x="-26" y="-268" width="52" height="36" rx="10" fill="${RS.luz}" stroke="${TINTA}" stroke-width="5"/>${starT(0, -250, 11, RS.base)}
        <path d="M-92 -146 H92" stroke="${RS.sombra}" stroke-width="9" opacity=".65"/>`;
      return s;
    }
    if (estilo === 'pijama') {
      s += `<path d="M-86 -300 C-98 -292 -100 -270 -96 -246 L-84 -162 C-60 -150 60 -150 84 -162 L96 -246 C100 -270 98 -292 86 -300 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-50 -298 Q0 -274 50 -298" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round"/>
        <path d="M0 -268 V-158" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".85"/>
        <circle cx="0" cy="-240" r="7" fill="#FFF7E8" stroke="${TINTA}" stroke-width="4"/><circle cx="0" cy="-206" r="7" fill="#FFF7E8" stroke="${TINTA}" stroke-width="4"/><circle cx="0" cy="-172" r="7" fill="#FFF7E8" stroke="${TINTA}" stroke-width="4"/>
        ${starT(-52, -232, 13, RS.luz)}${starT(52, -214, 11, RS.luz)}${starT(46, -176, 9, RS.luz)}
        <path d="M-84 -168 C-56 -156 56 -156 84 -168" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".85"/>
        <path d="M-88 -216 H88 L92 -140 Q92 -124 74 -124 H-74 Q-92 -124 -92 -140 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`;
      return s;
    }
    if (estilo === 'superheroe') {
      s += `<path d="M-86 -300 C-98 -292 -100 -270 -96 -246 L-84 -162 C-60 -150 60 -150 84 -162 L96 -246 C100 -270 98 -292 86 -300 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-50 -298 Q0 -274 50 -298" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round"/>
        <path d="M-88 -212 H88 L90 -186 H-90 Z" fill="#FFC83D" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <rect x="-20" y="-222" width="40" height="48" rx="10" fill="#FFF7E8" stroke="${TINTA}" stroke-width="4.5"/>${starT(0, -200, 15, '#FFC83D')}
        <circle cx="0" cy="-258" r="30" fill="${RS.luz}" stroke="${TINTA}" stroke-width="5"/>${starT(0, -258, 21, '#FFC83D')}
        <path d="M-84 -168 C-56 -156 56 -156 84 -168" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".85"/>
        <path d="M-88 -216 H88 L92 -140 Q92 -124 74 -124 H-74 Q-92 -124 -92 -140 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>`;
      return s;
    }
    if (estilo === 'astronauta') {
      s += `<path d="M-86 -300 C-98 -292 -100 -270 -96 -246 L-84 -162 C-60 -150 60 -150 84 -162 L96 -246 C100 -270 98 -292 86 -300 Z" fill="#F8FAFD" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-84 -172 C-56 -160 56 -160 84 -172" fill="none" stroke="#DCE3EE" stroke-width="10" stroke-linecap="round"/>
        <rect x="-42" y="-288" width="84" height="56" rx="14" fill="${C}" stroke="${TINTA}" stroke-width="${SW}"/>
        <rect x="-30" y="-278" width="28" height="14" rx="6" fill="${RS.luz}"/><rect x="-30" y="-256" width="38" height="10" rx="5" fill="${RS.sombra}" opacity=".7"/>
        <circle cx="24" cy="-272" r="7" fill="#FF6B57" stroke="${TINTA}" stroke-width="3.5"/><circle cx="24" cy="-252" r="7" fill="#FFC83D" stroke="${TINTA}" stroke-width="3.5"/>
        <path d="M-88 -210 H88 L90 -176 H-90 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <rect x="-20" y="-226" width="40" height="60" rx="11" fill="#FFC83D" stroke="${TINTA}" stroke-width="${SW}"/><rect x="-8" y="-214" width="16" height="36" rx="5" fill="${RS.luz}"/>
        ${starT(62, -262, 12, '#FFC83D')}
        <path d="M-88 -216 H88 L92 -140 Q92 -124 74 -124 H-74 Q-92 -124 -92 -140 Z" fill="#F8FAFD" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-70 -140 H-28 M28 -140 H70" stroke="#DCE3EE" stroke-width="8" stroke-linecap="round"/>`;
      return s;
    }
    // camiseta / chaqueta / deportivo (short + remera)
    const shortCol = estilo === 'deportivo' ? rk : 'azul';
    s += `<path d="M-88 -176 C-60 -166 60 -166 88 -176 L94 -104 C78 -96 60 -96 44 -100 L34 -136 L-34 -136 L-44 -100 C-60 -96 -78 -96 -94 -104 Z" fill="${cl(shortCol)}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-60 -170 Q-58 -140 -66 -102 M60 -170 Q58 -140 66 -102" fill="none" stroke="${estilo === 'deportivo' ? RS.sombra : ROPAS[3].sombra}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
      <path d="M-86 -300 C-98 -292 -100 -270 -96 -246 L-84 -162 C-60 -150 60 -150 84 -162 L96 -246 C100 -270 98 -292 86 -300 Z" fill="${C}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-78 -286 Q0 -260 78 -286" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".65"/>
      <path d="M-84 -170 C-56 -158 56 -158 84 -170" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round" opacity=".85"/>
      <path d="M-50 -298 Q0 -274 50 -298" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round"/>`;
    if (estilo === 'camiseta') s += starT(0, -238, 27, '#FFF6E6');
    else if (estilo === 'chaqueta') {
      s += `<path d="M-10 -300 L-16 -160 M10 -300 L16 -160" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round"/>
        <path d="M0 -292 V-164" fill="none" stroke="#FFF7E8" stroke-width="6" stroke-dasharray="10 12" stroke-linecap="round"/>
        ${starT(-64, -252, 16, '#FFE08A')}<circle cx="0" cy="-232" r="7" fill="#FFE08A" stroke="${TINTA}" stroke-width="4"/><circle cx="0" cy="-198" r="7" fill="#FFE08A" stroke="${TINTA}" stroke-width="4"/>`;
    } else if (estilo === 'deportivo') {
      s += `<path d="M-90 -206 H90" fill="none" stroke="${RS.sombra}" stroke-width="15" opacity=".9"/><rect x="-18" y="-216" width="36" height="22" rx="9" fill="${RS.luz}" stroke="${TINTA}" stroke-width="4.5"/>
        <path d="M-56 -256 H56" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".9"/>
        ${starT(0, -182, 20, '#FFF6E6')}`;
    }
    return s;
  }

  // ---- personaje completo en coordenadas locales del motor (pies en 0, alto ~620) ----
  function figuraSVG(cfg, op) {
    op = op || {};
    const pi = (cfg.piel | 0) % PIELES.length;
    const estilo = ESTILOS_ROPA.includes(cfg.estiloRopa) ? cfg.estiloRopa : 'camiseta';
    const rk = (ROPAS[(cfg.ropa | 0) % ROPAS.length] || ROPAS[0]).clave;
    const RS = ROPAS.find(r => r.clave === rk) || ROPAS[0];
    const pose = op.pose || 'parado';
    const esVestido = estilo === 'vestido' || estilo === 'princesa';
    const cabeza = `<g class="cabeza">${cabezaLocal(cfg)}</g>`;
    const cuello = `<rect x="-26" y="-326" width="52" height="42" rx="16" fill="${PIELES[pi].sombra}" stroke="${TINTA}" stroke-width="${SW}"/>`;

    if (pose === 'sentado') {
      // Peinado de salón: capa con lunares y zapatos asomando
      const puntos = [[-70, -270, 12], [0, -282, 10], [70, -268, 13], [-84, -206, 12], [86, -204, 12], [0, -220, 10], [-40, -150, 10], [40, -148, 10], [-20, -96, 9], [30, -70, 8], [-64, -102, 8]];
      return `<g class="pelo-atras">${(HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob).atras((cfg.colorPelo | 0) % PELOS.length)}</g>
        <g transform="translate(-50 -4) scale(0.86)">${calzado(RS.sombra)}</g><g transform="translate(50 -4) scale(-0.86 0.86)">${calzado(RS.sombra)}</g>
        <path d="M-78 -304 C-116 -292 -132 -250 -140 -196 C-160 -130 -176 -60 -170 -14 C-110 10 110 10 170 -14 C176 -60 160 -130 140 -196 C132 -250 116 -292 78 -304 Z" fill="#FFF9EC" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/>
        ${puntos.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${RS.base}"/>`).join('')}
        <path d="M-170 -14 C-110 10 110 10 170 -14 L172 -30 C110 -6 -110 -6 -172 -30 Z" fill="${RS.base}" opacity=".85"/>
        <g class="brazo-izq">${brazo(-100, -268, -128, -228, -104, -190, pi, esVestido || estilo === 'brujita' ? 0 : (estilo === 'camiseta' || estilo === 'overol' ? 1 : 2), estilo === 'overol' ? RS.luz : (estilo === 'astronauta' ? '#F8FAFD' : cl(rk)))}</g>
        <g class="brazo-der">${brazo(100, -268, 128, -228, 104, -190, pi, esVestido || estilo === 'brujita' ? 0 : (estilo === 'camiseta' || estilo === 'overol' ? 1 : 2), estilo === 'overol' ? RS.luz : (estilo === 'astronauta' ? '#F8FAFD' : cl(rk)))}</g>
        <path d="M-70 -306 Q0 -270 70 -306" fill="none" stroke="${RS.base}" stroke-width="16" stroke-linecap="round"/>
        ${cuello}${cabeza}
        ${mano(-104, -188, pi, 1)}${mano(104, -188, pi, -1)}`;
    }

    // puntos de brazo [hombro, codo, mano] según pose
    const bI = [-98, -258, -124, -212, -128, -162];
    const bD = [98, -258, 124, -212, 128, -162];
    if (pose === 'saludando') { bD[0] = 100; bD[1] = -256; bD[2] = 176; bD[3] = -320; bD[4] = 216; bD[5] = -378; }
    else if (pose === 'cadera') { bI[2] = -138; bI[3] = -226; bI[4] = -104; bI[5] = -184; }
    else if (pose === 'bailando') { bI[2] = -168; bI[3] = -316; bI[4] = -202; bI[5] = -376; bD[2] = 168; bD[3] = -316; bD[4] = 202; bD[5] = -376; }
    else if (pose === 'sosteniendo') { bI[2] = -116; bI[3] = -208; bI[4] = -78; bI[5] = -192; bD[2] = 116; bD[3] = -208; bD[4] = 78; bD[5] = -192; }
    const sinManga = esVestido || estilo === 'brujita';
    const mangaCorta = (estilo === 'camiseta' || estilo === 'overol');
    const sh = sinManga ? 0 : (mangaCorta ? 1 : 2);
    const sleeveFill = estilo === 'overol' ? RS.luz : (estilo === 'astronauta' ? '#F8FAFD' : cl(rk));
    const armas = `<g class="brazo-izq">${brazo(bI[0], bI[1], bI[2], bI[3], bI[4], bI[5], pi, sh, sleeveFill)}</g><g class="brazo-der">${brazo(bD[0], bD[1], bD[2], bD[3], bD[4], bD[5], pi, sh, sleeveFill)}</g>`;

    // capas extra detrás (capas de héroe/brujita, mochila de astronauta)
    let detras = '';
    if (estilo === 'superheroe' || estilo === 'brujita') {
      detras = `<g class="capa-extra"><path d="M-84 -300 C-152 -270 -184 -180 -176 -140 C-140 -136 -108 -160 -90 -208 Z" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M84 -300 C152 -270 184 -180 176 -140 C140 -136 108 -160 90 -208 Z" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}" stroke-linejoin="round"/></g>`;
    } else if (estilo === 'astronauta') {
      detras = `<g class="capa-extra"><rect x="-114" y="-300" width="228" height="116" rx="30" fill="${RS.sombra}" stroke="${TINTA}" stroke-width="${SW}"/><rect x="-96" y="-290" width="192" height="26" rx="12" fill="${cl(rk)}"/><circle cx="-86" cy="-214" r="10" fill="${RS.luz}" stroke="${TINTA}" stroke-width="4"/><circle cx="86" cy="-214" r="10" fill="${RS.luz}" stroke="${TINTA}" stroke-width="4"/></g>`;
    }
    const P = piernasPara(estilo, pi, RS, rk);
    const tronco = torsoPara(estilo, pi, RS, rk, {});
    const manos = mano(bI[4], bI[5], pi, pose === 'cadera' ? 1 : (pose === 'sosteniendo' ? 1 : -1)) + mano(bD[4], bD[5], pi, pose === 'sosteniendo' ? -1 : 1);
    return `${detras}${armas}
      <g class="pierna-izq">${P.izq}</g><g class="pierna-der">${P.der}</g>
      ${tronco}${cuello}${cabeza}${manos}`;
  }

  // ---- API compatible con el juego (coordenadas 0..240 x 0..414, pies en y=414) ----
  function personaje(cfg, op = {}) {
    const pose = op.pose || 'parado';
    const s = op.escala !== undefined ? op.escala : 1;
    const x = op.x || 0, y = op.y || 0;
    const clases = ['personaje', 'pose-' + pose];
    if (op.clase) clases.push(op.clase);
    const cfgD = Object.assign({}, cfg);
    if (op.extra !== undefined) cfgD.extra = op.extra;
    if (op.pelo !== undefined) cfgD.pelo = op.pelo;
    if (op.cara !== undefined) cfgD.cara = op.cara;
    const sombra = (op.sombra === false || pose === 'sentado') ? '' : `<ellipse cx="120" cy="411" rx="86" ry="15" fill="#1E1830" opacity=".16"/>`;
    return `<g class="${clases.join(' ')}" transform="translate(${x} ${y}) scale(${s})" ${op.attrs || ''}>${sombra}<g class="cuerpo"><g transform="translate(120 414) scale(0.66)">${figuraSVG(cfgD, { pose })}</g></g></g>`;
  }

  function cabezaSVG(cfg, op = {}) {
    return `<g class="cabeza-svg"><g transform="translate(120 130)">${cabezaLocal(cfg, op)}</g></g>`;
  }

  function mini(cfg, op = {}) {
    const ancho = op.ancho || 96, alto = op.alto || 96;
    const x = op.x || 0, y = op.y || 0;
    const cfg2 = Object.assign({}, cfg);
    if (op.pelo !== undefined) cfg2.pelo = op.pelo;
    if (op.extra !== undefined) cfg2.extra = op.extra;
    if (op.cara !== undefined) cfg2.cara = op.cara;
    return `<svg class="mini-cabeza" x="${x}" y="${y}" width="${ancho}" height="${alto}" viewBox="0 -28 240 246" aria-hidden="true"><g transform="translate(120 334) scale(0.52)">${cabezaLocal(cfg2, op)}</g></svg>`;
  }

  // ---- piezas sueltas (compatibilidad) ----
  function peloAtras(cfg) { const hair = HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob; return hair.atras((cfg.colorPelo | 0) % PELOS.length); }
  function peloFrente(cfg) { const hair = HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob; return hair.frente((cfg.colorPelo | 0) % PELOS.length); }
  function extraSVG(cfg, extra) { return extraLocal(extra !== undefined ? extra : cfg.extra); }
  function caraSVG(piel, cara) { const i = Math.max(0, PIELES.indexOf(piel)); return `<g transform="translate(0 428)">${caraLocal({ cara: cara || 'feliz', piel: i }, i)}</g>`; }
  function baseCabeza(piel) {
    const i = Math.max(0, PIELES.indexOf(piel));
    return `<g transform="translate(0 428)"><ellipse cx="-132" cy="8" rx="26" ry="32" fill="${sk(i)}" stroke="${TINTA}" stroke-width="${SW}"/><ellipse cx="132" cy="8" rx="26" ry="32" fill="${sk(i)}" stroke="${TINTA}" stroke-width="${SW}"/><ellipse cx="0" cy="0" rx="130" ry="124" fill="${sk(i)}" stroke="${TINTA}" stroke-width="${SW}"/></g>`;
  }

  defsPersonajes();

  // ---------------------------------------------------------------- props reutilizables
  function nube(x, y, s = 1, fill = '#FFFFFF', op = 0.95) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${op}">
      <ellipse cx="0" cy="0" rx="56" ry="28"/><circle cx="-30" cy="-12" r="27"/><circle cx="6" cy="-24" r="34"/><circle cx="40" cy="-8" r="24"/>
    </g>`;
  }

  function planta(x, y, s = 1, maceta = '#FF8B6B', hojas = '#57B85C') {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="4" rx="46" ry="10" fill="#1E1830" opacity=".12"/>
      <path d="M0 -84 C-6 -130 -40 -150 -62 -150 C-58 -118 -34 -92 0 -84 Z" fill="${hojas}"/>
      <path d="M0 -84 C6 -136 40 -162 66 -160 C60 -122 36 -94 0 -84 Z" fill="${oscurecer(hojas, 0.12)}"/>
      <path d="M0 -92 C-2 -146 -10 -178 -22 -202 C2 -190 14 -154 0 -92 Z" fill="${aclarar(hojas, 0.1)}"/>
      <path d="M0 -92 C10 -140 34 -176 56 -192 C46 -158 28 -118 0 -92 Z" fill="${hojas}"/>
      <path d="M-42 -54 L42 -54 L32 0 C30 8 22 10 14 10 L-14 10 C-22 10 -30 8 -32 0 Z" fill="${maceta}"/>
      <rect x="-48" y="-64" width="96" height="20" rx="10" fill="${aclarar(maceta, 0.15)}"/>
      <circle cx="-12" cy="-20" r="6" fill="#fff" opacity=".35"/><circle cx="10" cy="-8" r="4" fill="#fff" opacity=".35"/>
    </g>`;
  }

  function gatito(x, y, s = 1) {
    const naranja = '#FF9F43', osc = '#E07C22', crema = '#FFE9CF';
    return `<g class="gato-zona" role="button" tabindex="0" aria-label="Acariciar al gatito" transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="4" rx="52" ry="11" fill="#1E1830" opacity=".12"/>
      <path class="cola-gato" d="M36 -6 Q94 10 88 -42 Q84 -66 66 -64" stroke="${naranja}" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M-36 4 Q-50 -38 -26 -66 Q0 -86 26 -66 Q50 -38 36 4 Z" fill="${naranja}"/>
      <path d="M-16 -10 Q0 6 16 -10" stroke="${osc}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>
      <g class="anim-vaiven-suave" style="transform-origin: 50% 100%">
        <path d="M-36 -84 L-40 -128 L-10 -106 Z" fill="${naranja}" stroke="${naranja}" stroke-width="10" stroke-linejoin="round"/>
        <path d="M36 -84 L40 -128 L10 -106 Z" fill="${naranja}" stroke="${naranja}" stroke-width="10" stroke-linejoin="round"/>
        <path d="M-32 -96 L-34 -116 L-18 -104 Z" fill="#FFC3D4"/><path d="M32 -96 L34 -116 L18 -104 Z" fill="#FFC3D4"/>
        <ellipse cx="0" cy="-84" rx="44" ry="38" fill="${naranja}"/>
        <ellipse cx="0" cy="-66" rx="20" ry="15" fill="${crema}"/>
        <g class="ojos-gato">
          <ellipse cx="-17" cy="-90" rx="6" ry="8" fill="#2B2233"/><circle cx="-19" cy="-93" r="2.2" fill="#fff"/>
          <ellipse cx="17" cy="-90" rx="6" ry="8" fill="#2B2233"/><circle cx="15" cy="-93" r="2.2" fill="#fff"/>
        </g>
        <path d="M-6 -78 Q0 -73 6 -78" stroke="#7A3B3B" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M0 -77 L0 -71 M0 -71 Q-7 -66 -12 -70 M0 -71 Q7 -66 12 -70" stroke="#7A3B3B" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M-28 -72 L-52 -76 M-28 -65 L-52 -61 M28 -72 L52 -76 M28 -65 L52 -61" stroke="${osc}" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
        <path d="M-8 -112 L-2 -120 M0 -114 L2 -123 M8 -112 L10 -121" stroke="${osc}" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>`;
  }

  // ---------------------------------------------------------------- iconos de interfaz (24x24)
  const ICONOS = {
    casa: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    flecha: '<path d="M14.5 5 7.5 12l7 7"/>',
    nota: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="16.5" cy="16" r="2.8"/>',
    silencio: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="16.5" cy="16" r="2.8"/><path d="M4 4l16 16"/>',
    pantalla: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    tijeras: '<circle cx="6" cy="7" r="2.6"/><circle cx="6" cy="17" r="2.6"/><path d="M8.2 8.5 20 17M8.2 15.5 20 7"/>',
    paleta: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.6-1.6-1.8-1.6-3.2 0-1 .8-1.7 2-1.7h2.2a4 4 0 0 0 3.9-4C20.5 6 16.7 3.5 12 3.5Z"/><circle cx="7.8" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="10.2" cy="7.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.6" cy="7.3" r="1.1" fill="currentColor" stroke="none"/>',
    sonrisa: '<circle cx="12" cy="12" r="8.5"/><path d="M8.2 13.6c1 2 2.3 2.9 3.8 2.9s2.8-.9 3.8-2.9"/><circle cx="9" cy="9.8" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.8" r="1" fill="currentColor" stroke="none"/>',
    corona: '<path d="M4 17.5 3 7l5 4 4-6 4 6 5-4-1 10.5Z"/><path d="M5 20h14"/>',
    gancho: '<path d="M12 7.5a2.5 2.5 0 1 1 2.5-2.5"/><path d="M12 7.5V12l8.5 6.5a1 1 0 0 1-.6 1.8H4.1a1 1 0 0 1-.6-1.8L12 12"/>',
    gota: '<path d="M12 3.5c3 4.2 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.8 6-11Z"/>',
    estrella: '<path d="m12 3.5 2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.8l6-.7Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    basura: '<path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7M10.5 10.5v5.5M13.5 10.5v5.5"/>',
    varita: '<path d="M4.5 19.5 15 9M17 3.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9ZM6 5.5l.6 1.6 1.6.6-1.6.6L6 10l-.6-1.7-1.6-.6 1.6-.6Z"/>',
    secador: '<path d="M3.5 7.5h9.5a4.5 4.5 0 0 1 0 9H9.5l-1 4h-3l1-4H3.5Z"/><circle cx="15" cy="8.2" r=".8" fill="currentColor" stroke="none"/><circle cx="16.5" cy="10.5" r=".8" fill="currentColor" stroke="none"/>',
    camara: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z"/><circle cx="12" cy="13.3" r="3.4"/>',
    cuchara: '<ellipse cx="15.4" cy="8.4" rx="5.2" ry="8.8" transform="rotate(45 15.4 8.4)"/><path d="M10.6 14 5 19.6" stroke-width="3"/>',
    cono: '<path d="M7.5 9.5h9L13 21.5h-2Z"/><circle cx="8.5" cy="7.5" r="3"/><circle cx="12" cy="5.5" r="3.2"/><circle cx="15.5" cy="7.5" r="3"/>',
    vaso: '<path d="M6 5h12l-1.5 14.5h-9Z"/><path d="M7 10h10"/>',
    copa: '<path d="M6 4h12c0 4.5-2.2 7.5-6 8-3.8-.5-6-3.5-6-8ZM12 12v6M7.5 20.5h9"/>',
    dado: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    corazon: '<path d="M12 20s-7.5-4.6-7.5-9.7A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9C19.5 15.4 12 20 12 20Z"/>',
    radio: '<rect x="3.5" y="8" width="17" height="12" rx="3"/><circle cx="8.5" cy="14" r="2.6"/><path d="M13.5 12h4M13.5 15.5h4M15 8 18.5 4"/>',
    tv: '<rect x="3" y="5.5" width="18" height="12.5" rx="3"/><path d="M8.5 21h7M12 18v3"/>',
    lampara: '<path d="M7 10.5 10 4h4l3 6.5ZM12 10.5V19M8 20.5h8"/>',
    ventana: '<rect x="4.5" y="4.5" width="15" height="15" rx="2.5"/><path d="M12 4.5v15M4.5 12h15"/>',
    galleta: '<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="9.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="10.5" cy="15" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="15.5" r="1.1" fill="currentColor" stroke="none"/>',
    gato: '<path d="M5 10 4 4l5 3.2h6L20 4l-1 6v5a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><circle cx="9.3" cy="12.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.7" cy="12.5" r="1" fill="currentColor" stroke="none"/><path d="M10.5 15.5q1.5 1.3 3 0"/>',
    salon: '<circle cx="12" cy="8" r="4.5"/><path d="M5 21c.6-4.2 3.2-6.5 7-6.5s6.4 2.3 7 6.5"/>',
    helado: '<path d="M7.5 10h9l-3.5 10h-2Z"/><circle cx="9" cy="7.5" r="3.2"/><circle cx="15" cy="7.5" r="3.2"/><circle cx="12" cy="5" r="3"/>',
    foto: '<rect x="3.5" y="6" width="17" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.2"/><path d="M8 6l1.3-2h5.4L16 6"/>',
    lapiz: '<path d="M4 20l1.2-4.2L16.6 4.4a2.1 2.1 0 0 1 3 3L8.2 18.8Z"/><path d="M14.6 6.4l3 3"/>',
    altavoz: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5Z"/><path d="M16.5 9a4.2 4.2 0 0 1 0 6M19 6.5a7.8 7.8 0 0 1 0 11"/>',
    copiar: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h2"/>',
    voltear: '<path d="M12 3v18" stroke-dasharray="3 3"/><path d="M9 7 4 12l5 5ZM15 7l5 5-5 5Z"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
    pincel: '<rect x="3.5" y="4" width="13" height="7" rx="2.5"/><path d="M16.5 6.5H20V11h-7.5v3"/><rect x="10.5" y="14" width="4" height="7" rx="2"/>',
    sol: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
    luna: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8.2 8.2 0 1 0 10 10Z"/>',
    play: '<path d="M7 4.5v15l12-7.5Z"/>',
    regalo: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M3.5 6.5h17V10h-17ZM12 6.5v13.5M12 6.5C10 2 5.5 3 6.4 5.5 7 7 10 6.5 12 6.5Zm0 0c2-4.5 6.5-3.5 5.6-1C17 7 14 6.5 12 6.5Z"/>',
    fiesta: '<path d="M4.5 19.5l4.5-11 6.5 6.5Z"/><path d="M13 4.5c1.8 0 3 1.2 3 3M16.5 2.5c2.6 0 4.8 2 5 4.8M14.5 9.5l1.5-1.5M17.5 11.5l2-2"/>',
    nota2: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="16.5" cy="16" r="2.8"/>',
    camara2: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z"/><circle cx="12" cy="13.3" r="3.4"/>',
    piso: '<path d="M4 20V8l8-5 8 5v12"/><path d="M4 12h16M4 16h16M9 3.6V20M15 3.6V20"/>',
    lluvia: '<path d="M7 15a4.5 4.5 0 0 1-.6-8.96A5.5 5.5 0 0 1 17.2 7.5 3.8 3.8 0 0 1 17 15Z"/><path d="M8.5 18l-1 3M12.5 18l-1 3M16.5 18l-1 3"/>',
    nieve: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
    equis: '<path d="M6 6l12 12M18 6 6 18"/>',
    libro: '<path d="M4 5.5c3-1.2 5.5-1.2 8 .8 2.5-2 5-2 8-.8V19c-3-1.2-5.5-1.2-8 .8-2.5-2-5-2-8-.8Z"/><path d="M12 6.3v13.5"/>',
    escudo: '<path d="M12 3 19 6v5.5c0 4.4-3 7.6-7 9.5-4-1.9-7-5.1-7-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
    billete: '<rect x="3" y="6.5" width="18" height="11" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.4 9.6v.01M17.6 14.4v.01"/>',
    surtidor: '<rect x="4" y="4" width="10" height="16" rx="2"/><path d="M7 8h4M7 11h4"/><path d="M14 10h2.2a1.6 1.6 0 0 1 1.6 1.6v5.2a1.6 1.6 0 0 0 3.2 0V9.4l-2.4-2.9"/><path d="M4 20h10"/>',
    almacen: '<path d="M4 8 12 4l8 4v8l-8 4-8-4Z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    bolsa: '<path d="M5.5 8h13l1.2 12H4.3Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    centro: '<path d="M4 20V9h16v11"/><path d="M3 9l1.6-4h14.8L21 9M9 20v-4h6v4"/><path d="M8 12h.01M15.5 12h.01"/>',
    camiseta: '<path d="M8 4 4 6.5 6 10l2-1v11h8V9l2 1 2-3.5L16 4a4 4 0 0 1-8 0Z"/>',
    comida: '<path d="M4 10a8 8 0 0 1 16 0Z"/><path d="M4 13h16M4 15.5h16a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 15.5Z"/>',
    mapa: '<path d="M3 6.5 9 4l6 2.5 6-2.5v13L15 19.5 9 17l-6 2.5Z"/><path d="M9 4v13M15 6.5v13"/>',
  };
  function icono(nombre, tam = 28, color = 'currentColor', extra = '') {
    return `<svg class="icono" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONOS[nombre] || ''}</svg>`;
  }
  // versión SVG anidado con tamaño y posición (para usar dentro del escenario SVG)
  function iconoSVG(nombre, x, y, tam, color, extra = '') {
    return `<svg x="${x}" y="${y}" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONOS[nombre] || ''}</svg>`;
  }

  // ---------------------------------------------------------------- exportar
  CC.Arte = {
    COLORES, PIELES, PELOS, ROPAS, ESTILOS_PELO, NOMBRES_PELO, ESTILOS_ROPA, NOMBRES_ROPA, EXTRAS, NOMBRES_EXTRAS, CARAS, NOMBRES_CARAS, CREW_INICIAL,
    mezcla, oscurecer, aclarar, corazon, estrella, estrellaPuntos,
    cabezaSVG, mini, personaje, nube, planta, gatito, icono, iconoSVG, ICONOS,
    peloAtras, peloFrente, extraSVG, caraSVG, baseCabeza,
  };
})();
