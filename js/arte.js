/* Violeta's World — Arte original dibujado con SVG (sin recursos externos)
   Personajes chibi "Toca-like" sin contorno: volumen suave en 4 tonos, brillos, caritas tiernas y poses. */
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

  // ---------------------------------------------------------------- paleta general y personajes
  const COLORES = {
    tinta: '#2E2545', crema: '#FFF7E8', cremaOsc: '#EAD9BC', blanco: '#FFFDF8',
    coral: '#FF6B57', coralOsc: '#DE4F3D', rosa: '#FF8FB8', rosaOsc: '#E36C98',
    amarillo: '#FFC83D', amarilloOsc: '#E0A620', turquesa: '#2EC4B6', turquesaOsc: '#1FA598',
    cielo: '#7CCBF2', azul: '#5AB8F0', uva: '#8A6BE0', verde: '#74C365', verdeOsc: '#57A44A',
    naranja: '#FF9F43', durazno: '#FFD9B8', menta: '#CDEFE3', rojo: '#E8505B',
  };

  const PIELES = [
    { base: '#FFE0C6', sombra: '#F4BE9E', luz: '#FFF3E6', rubor: '#FF8FA3' },
    { base: '#F9C9A0', sombra: '#E5A57A', luz: '#FFE6CF', rubor: '#FF8FA3' },
    { base: '#EDAA7A', sombra: '#D08657', luz: '#F9CBA4', rubor: '#F0788C' },
    { base: '#CD8A5A', sombra: '#AB6A3F', luz: '#E5AB7E', rubor: '#E06A7E' },
    { base: '#9C6541', sombra: '#7D4D2F', luz: '#B9805C', rubor: '#D45E74' },
    { base: '#6E4530', sombra: '#563222', luz: '#8E6047', rubor: '#C85268' },
  ];
  const PELOS = [
    { nombre: 'Negro', clave: 'negro', base: '#3A3148', sombra: '#261F33', luz: '#65567F', brillo: '#B7A8DC' },
    { nombre: 'Castaño', clave: 'castano', base: '#7E4C2A', sombra: '#5D361B', luz: '#A97046', brillo: '#E7B585' },
    { nombre: 'Cobrizo', clave: 'cobrizo', base: '#E2622C', sombra: '#B5481A', luz: '#F78D57', brillo: '#FFD0AA' },
    { nombre: 'Rubio', clave: 'rubio', base: '#F7C64A', sombra: '#DBA124', luz: '#FFE390', brillo: '#FFF7D6' },
    { nombre: 'Rosa', clave: 'rosa', base: '#FF7FB4', sombra: '#DE5C93', luz: '#FFABCD', brillo: '#FFE6F2' },
    { nombre: 'Turquesa', clave: 'turquesa', base: '#25BBB1', sombra: '#179188', luz: '#65E1D7', brillo: '#D1FFFB' },
    { nombre: 'Violeta', clave: 'violeta', base: '#8A6BE0', sombra: '#6848C0', luz: '#B49EF5', brillo: '#EFE7FF' },
    { nombre: 'Lila', clave: 'lila', base: '#E7E0F8', sombra: '#C8BCE9', luz: '#FFFFFF', brillo: '#FFFFFF' },
    { nombre: 'Azul', clave: 'azul', base: '#3F7EE6', sombra: '#2A5BB5', luz: '#7FAEF7', brillo: '#D6E6FF' },
    { nombre: 'Rojo', clave: 'rojo', base: '#D8454F', sombra: '#A82D38', luz: '#F58088', brillo: '#FFD3D6' },
    { nombre: 'Gris', clave: 'gris', base: '#98A1B3', sombra: '#737D91', luz: '#C4CBD8', brillo: '#F1F4F9' },
  ];
  const ROPAS_CL = {
    coral:  { base: '#FF6B5E', sombra: '#DE4E4A', luz: '#FF9C91', brillo: '#FFD8D3' },
    amarillo: { base: '#FFC83D', sombra: '#E2A31E', luz: '#FFE180', brillo: '#FFF6D1' },
    turquesa: { base: '#2EC4B6', sombra: '#1E9E95', luz: '#72E1D6', brillo: '#D0FFFB' },
    azul:   { base: '#5AB8F0', sombra: '#3B96D0', luz: '#97D8F9', brillo: '#E2F5FF' },
    uva:    { base: '#8A6BE0', sombra: '#6A4AC2', luz: '#B6A0F6', brillo: '#EFE9FF' },
    rosa:   { base: '#FF8FB8', sombra: '#E06C99', luz: '#FFB9D3', brillo: '#FFE9F2' },
    verde:  { base: '#74C365', sombra: '#55A048', luz: '#A5DE98', brillo: '#E0F7D9' },
    naranja: { base: '#FF9F43', sombra: '#DF7F26', luz: '#FFC17F', brillo: '#FFE9D1' },
    fucsia: { base: '#FF2E9A', sombra: '#CE1A76', luz: '#FF8CCB', brillo: '#FFDCEE' },
    dorado: { base: '#F2C230', sombra: '#C49216', luz: '#FFE585', brillo: '#FFF7D0' },
    plateado: { base: '#C9D2E0', sombra: '#99A5BB', luz: '#EEF3FA', brillo: '#FFFFFF' },
    negro:  { base: '#3A3149', sombra: '#241D31', luz: '#665A80', brillo: '#AFA2CC' },
  };
  const ESTILOS_PELO = ['bob', 'coletas', 'mono', 'rizado', 'corto', 'largo', 'chongos', 'trenzas', 'coletaAlta', 'ondas'];
  const ESTILOS_ROPA = ['camiseta', 'vestido', 'overol', 'pijama', 'superheroe', 'brujita', 'deportivo', 'chaqueta', 'princesa', 'astronauta'];
  const EXTRAS = ['ninguno', 'corona', 'lazo', 'flor', 'gafas', 'gafasSol', 'orejasGato', 'estrellas', 'unicornio', 'gorroNavidad', 'gorroBruja', 'antifaz', 'auriculares', 'vincha', 'coronaFlores'];
  const CARAS = ['feliz', 'risa', 'guino', 'sorpresa', 'lengua', 'enamorado'];
  const ROPAS = [['Coral','coral'],['Amarillo','amarillo'],['Turquesa','turquesa'],['Azul','azul'],['Uva','uva'],['Rosa','rosa'],['Verde','verde'],['Naranja','naranja'],['Fucsia neón','fucsia'],['Dorado','dorado'],['Plateado','plateado'],['Negro','negro']].map(p => Object.assign({ nombre: p[0], clave: p[1] }, ROPAS_CL[p[1]]));

  // ---- gradientes globales ----
  function defsPersonajes() {
    let s = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>`;
    PIELES.forEach((p, i) => {
      s += `<linearGradient id="v2Skin${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.luz}"/><stop offset=".5" stop-color="${p.base}"/><stop offset="1" stop-color="${p.sombra}"/></linearGradient>`;
      s += `<radialGradient id="v2Rubor${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${p.rubor}" stop-opacity=".7"/><stop offset="1" stop-color="${p.rubor}" stop-opacity="0"/></radialGradient>`;
    });
    PELOS.forEach((h, i) => s += `<linearGradient id="v2Hair${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h.luz}"/><stop offset=".45" stop-color="${h.base}"/><stop offset="1" stop-color="${h.sombra}"/></linearGradient>`);
    Object.keys(ROPAS_CL).forEach(k => { const r = ROPAS_CL[k]; s += `<linearGradient id="v2Cl_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r.luz}"/><stop offset=".5" stop-color="${r.base}"/><stop offset="1" stop-color="${r.sombra}"/></linearGradient>`; });
    s += `<linearGradient id="v2Shoe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9E4F0"/></linearGradient>`;
    s += `</defs></svg>`;
    return s;
  }
  const sk = i => `url(#v2Skin${(i | 0) % 6})`;
  const rb = i => `url(#v2Rubor${(i | 0) % 6})`;
  const cl = k => `url(#v2Cl_${k})`;

  function starPath(cx, cy, R) {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = ((-90 + i * 36) * Math.PI) / 180, rr = i % 2 === 0 ? R : R * 0.5; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1) + ' '; }
    return d + 'Z';
  }
  const star = (x, y, R, fill, op = 1) => `<path d="${starPath(x, y, R)}" fill="${fill}" opacity="${op}" stroke="${fill}" stroke-width="${(R * 0.22).toFixed(1)}" stroke-linejoin="round"/>`;
  function heartPath(cx, cy, s) {
    const k = s / 31;
    return `<path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z" transform="translate(${cx} ${cy}) scale(${k.toFixed(3)}) translate(0 -24)"`;
  }
  const heart = (x, y, s, fill, op = 1) => `${heartPath(x, y, s)} fill="${fill}" opacity="${op}"/>`;

  // ---- caras (6) ----
  function ojo(x, y, tipo, pi, brows) {
    const y0 = -424;
    if (tipo === 'cerrado') return `<path d="M${x - 19} ${y + 6} Q${x} ${y - 16} ${x + 19} ${y + 6}" fill="none" stroke="#45324E" stroke-width="9" stroke-linecap="round"/>`;
    if (tipo === 'guino') return `<path d="M${x - 19} ${y + 2} Q${x} ${y - 16} ${x + 19} ${y + 2}" fill="none" stroke="#45324E" stroke-width="9" stroke-linecap="round"/>`;
    if (tipo === 'corazon') return `<g transform="translate(${x} ${y - 2}) scale(1.05) translate(0 -24)"><path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z" fill="#FF4F7C"/><path d="M-18 12 Q-10 6 -2 8" fill="none" stroke="#FFD6E1" stroke-width="5" stroke-linecap="round"/></g>`;
    const rr = tipo === 'sorpresa' ? 1.06 : 1;
    return `<g transform="translate(${x} ${y}) scale(${rr})">
      <ellipse rx="19" ry="24" fill="#33253F"/>
      <ellipse cy="6" rx="14.5" ry="15.5" fill="#7A513C"/>
      <ellipse cy="8.5" rx="10.5" ry="11.5" fill="#3C2624"/>
      <circle cx="-7" cy="-9" r="7.6" fill="#FFFFFF"/>
      <circle cx="7.5" cy="8.5" r="3.8" fill="#FFFFFF" opacity=".92"/>
    </g>`;
  }
  function caraLocal(cfg, pi, hc, op = {}) {
    const cara = op.dormido ? 'dormido' : (cfg.cara || 'feliz');
    const y0 = -424;
    const browCol = PELOS[hc].sombra;
    const brow = (dy = 0, wide = 0) => `<path d="M${-60 - wide} ${y0 - 36 + dy} Q-46 ${y0 - 47 + dy} ${-32 - wide} ${y0 - 39 + dy}" fill="none" stroke="${browCol}" stroke-width="6.5" stroke-linecap="round" opacity=".75"/><path d="M${32 + wide} ${y0 - 39 + dy} Q46 ${y0 - 47 + dy} ${60 + wide} ${y0 - 36 + dy}" fill="none" stroke="${browCol}" stroke-width="6.5" stroke-linecap="round" opacity=".75"/>`;
    let ojos, boca, cejas = brow(), rubor = 1;
    if (cara === 'dormido') {
      ojos = ojo(-44, y0 + 4, 'cerrado', pi) + ojo(44, y0 + 4, 'cerrado', pi);
      boca = `<path d="M-13 ${y0 + 46} Q0 ${y0 + 60} 13 ${y0 + 46}" fill="none" stroke="#7A3F52" stroke-width="7" stroke-linecap="round"/>`;
      cejas = brow(-10, 2);
    } else if (cara === 'risa') {
      ojos = ojo(-44, y0, 'cerrado', pi) + ojo(44, y0, 'cerrado', pi);
      boca = `<path d="M-27 ${y0 + 36} Q0 ${y0 + 48} 27 ${y0 + 36} Q22 ${y0 + 78} 0 ${y0 + 80} Q-22 ${y0 + 78} -27 ${y0 + 36} Z" fill="#6C2A40"/><path d="M-12 ${y0 + 68} Q0 ${y0 + 54} 12 ${y0 + 68} Q6 ${y0 + 79} 0 ${y0 + 80} Q-6 ${y0 + 79} -12 ${y0 + 68} Z" fill="#FF8A9E"/>`;
      cejas = brow(-8, 2);
    } else if (cara === 'guino') {
      ojos = ojo(-44, y0, 'abierto', pi) + ojo(44, y0, 'guino', pi);
      boca = `<path d="M-24 ${y0 + 46} Q0 ${y0 + 78} 26 ${y0 + 42}" fill="none" stroke="#7A3F52" stroke-width="7.5" stroke-linecap="round"/>`;
      cejas = brow(-6, 1);
    } else if (cara === 'sorpresa') {
      ojos = ojo(-44, y0, 'sorpresa', pi) + ojo(44, y0, 'sorpresa', pi);
      boca = `<ellipse cx="0" cy="${y0 + 52}" rx="13" ry="16" fill="#6C2A40"/><ellipse cx="0" cy="${y0 + 60}" rx="8" ry="5" fill="#FF8A9E"/>`;
      cejas = brow(-14, 3);
    } else if (cara === 'lengua') {
      ojos = ojo(-44, y0, 'abierto', pi) + ojo(44, y0, 'abierto', pi);
      boca = `<path d="M-20 ${y0 + 42} Q0 ${y0 + 54} 20 ${y0 + 42} Q18 ${y0 + 64} 0 ${y0 + 66} Q-18 ${y0 + 64} -20 ${y0 + 42} Z" fill="#6C2A40"/><path d="M-12 ${y0 + 60} Q-14 ${y0 + 94} 0 ${y0 + 96} Q14 ${y0 + 94} 12 ${y0 + 60} Q0 ${y0 + 56} -12 ${y0 + 60} Z" fill="#FF8A9E"/><path d="M0 ${y0 + 68} V${y0 + 88}" fill="none" stroke="#E8507E" stroke-width="3.6" stroke-linecap="round"/>`;
    } else if (cara === 'enamorado') {
      ojos = ojo(-46, y0, 'corazon', pi) + ojo(46, y0, 'corazon', pi);
      boca = `<path d="M-25 ${y0 + 42} Q0 ${y0 + 76} 25 ${y0 + 42}" fill="none" stroke="#7A3F52" stroke-width="7.5" stroke-linecap="round"/>`;
      cejas = brow(-8, 1); rubor = 1.3;
    } else {
      ojos = ojo(-44, y0, 'abierto', pi) + ojo(44, y0, 'abierto', pi);
      boca = `<path d="M-26 ${y0 + 42} Q0 ${y0 + 74} 26 ${y0 + 42}" fill="none" stroke="#7A3F52" stroke-width="7.5" stroke-linecap="round"/>`;
    }
    return `<g opacity="${rubor}"><ellipse cx="-80" cy="${y0 + 28}" rx="28" ry="17" fill="${rb(pi)}"/><ellipse cx="80" cy="${y0 + 28}" rx="28" ry="17" fill="${rb(pi)}"/></g>
      ${cejas}${ojos}
      <ellipse cx="0" cy="${y0 + 17}" rx="6" ry="4.4" fill="${PIELES[pi].sombra}" opacity=".85"/>
      ${boca}`;
  }

  // ---- peinados (10) sin contorno: volumen suave + brillo ----
  const shine = (d, h, w = 13, op = .65) => `<path d="${d}" fill="none" stroke="${PELOS[h].brillo}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  const shade = (d, h, w = 8, op = .35) => `<path d="${d}" fill="none" stroke="${PELOS[h].sombra}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  const HF = h => `url(#v2Hair${h})`;
  const HAIR = {
    bob: {
      atras: h => `<path d="M-136 -440 C-150 -560 -60 -600 0 -600 C60 -600 150 -560 136 -440 C150 -390 152 -348 138 -318 C128 -300 112 -296 104 -312 L-104 -312 C-112 -296 -128 -300 -138 -318 C-152 -348 -150 -390 -136 -440 Z" fill="${HF(h)}"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C110 -492 96 -500 82 -502 C72 -476 54 -462 36 -466 C24 -476 18 -486 16 -494 C4 -472 -16 -458 -36 -460 C-50 -462 -60 -474 -64 -486 C-78 -466 -100 -460 -126 -470 Z" fill="${HF(h)}"/>
        ${shine('M-76 -538 Q-40 -572 10 -574', h)}${shade('M-98 -506 Q-70 -498 -50 -510 M50 -512 Q76 -506 100 -518', h, 7, .3)}`,
    },
    largo: {
      atras: h => `<path d="M-140 -440 C-156 -566 -60 -604 0 -604 C60 -604 156 -566 140 -440 C160 -360 176 -270 158 -196 C150 -160 132 -140 118 -150 C112 -176 108 -196 104 -214 L-104 -214 C-108 -196 -112 -176 -118 -150 C-132 -140 -150 -160 -158 -196 C-176 -270 -160 -360 -140 -440 Z" fill="${HF(h)}"/>
        ${shine('M-136 -330 Q-150 -260 -140 -190 M136 -330 Q150 -260 140 -190', h, 9, .45)}`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C112 -506 92 -524 68 -532 C44 -544 14 -538 -4 -514 C-26 -540 -60 -544 -86 -524 C-104 -512 -116 -494 -126 -470 Z" fill="${HF(h)}"/>
        ${shine('M-86 -540 Q-40 -576 20 -572', h)}${shade('M-104 -498 Q-86 -520 -58 -522 M40 -524 Q66 -526 90 -506', h, 7, .3)}`,
    },
    coletas: {
      atras: h => `
        <g transform="rotate(-18 -120 -470)"><path d="M-172 -488 C-224 -470 -236 -392 -206 -336 C-192 -310 -160 -314 -156 -344 C-150 -380 -158 -420 -128 -444 Z" fill="${HF(h)}"/>${shine('M-196 -440 Q-214 -396 -196 -356', h, 9, .5)}</g>
        <g transform="rotate(18 120 -470)"><path d="M172 -488 C224 -470 236 -392 206 -336 C192 -310 160 -314 156 -344 C150 -380 158 -420 128 -444 Z" fill="${HF(h)}"/>${shine('M196 -440 Q214 -396 196 -356', h, 9, .5)}</g>
        <path d="M-140 -440 C-156 -560 -60 -600 0 -600 C60 -600 156 -560 140 -440 C118 -400 102 -360 100 -318 L-100 -318 C-102 -360 -118 -400 -140 -440 Z" fill="${HF(h)}"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C110 -492 96 -500 82 -502 C72 -476 54 -462 36 -466 C24 -476 18 -486 16 -494 C4 -472 -16 -458 -36 -460 C-50 -462 -60 -474 -64 -486 C-78 -466 -100 -460 -126 -470 Z" fill="${HF(h)}"/>
        ${shine('M-76 -538 Q-40 -572 10 -574', h)}
        <ellipse cx="-138" cy="-472" rx="15" ry="21" fill="#FFD45C"/><ellipse cx="138" cy="-472" rx="15" ry="21" fill="#FFD45C"/><ellipse cx="-141" cy="-478" rx="6" ry="9" fill="#FFF1B8" opacity=".8"/><ellipse cx="135" cy="-478" rx="6" ry="9" fill="#FFF1B8" opacity=".8"/>`,
    },
    trenzas: {
      atras: h => {
        const lado = dir => {
          let s = '';
          const seg = [[-150, -300, 26, 30], [-160, -250, 25, 29], [-154, -200, 24, 28], [-162, -152, 22, 26], [-156, -108, 20, 24]];
          seg.forEach((c, i) => { const x = dir < 0 ? c[0] : -c[0]; s += `<ellipse cx="${x}" cy="${c[1]}" rx="${c[2]}" ry="${c[3]}" fill="${HF(h)}" transform="rotate(${i % 2 ? 14 : -14} ${x} ${c[1]})"/><ellipse cx="${x}" cy="${c[1]}" rx="${c[2]}" ry="${c[3]}" fill="${i % 2 ? PELOS[h].sombra : PELOS[h].luz}" opacity="${i % 2 ? 0.25 : 0.22}" transform="rotate(${i % 2 ? 14 : -14} ${x} ${c[1]})"/>`; });
          const xb = dir < 0 ? -156 : 156;
          s += `<ellipse cx="${xb - 2 * dir}" cy="-72" rx="15" ry="10" fill="#FFD45C"/><path d="M${xb} -62 Q${xb + 3 * -dir} -36 ${xb + 6 * dir} -28" fill="none" stroke="${HF(h)}" stroke-width="22" stroke-linecap="round"/>`;
          return s;
        };
        return lado(-1) + lado(1) + `<path d="M-138 -450 C-152 -562 -60 -600 0 -600 C60 -600 152 -562 138 -450 C130 -400 116 -360 104 -330 L-104 -330 C-116 -360 -130 -400 -138 -450 Z" fill="${HF(h)}"/>`;
      },
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 L108 -474 C96 -462 82 -462 70 -474 C58 -462 42 -462 30 -474 C16 -460 0 -460 -12 -474 C-26 -462 -42 -462 -54 -474 C-68 -462 -84 -462 -96 -474 Z" fill="${HF(h)}"/>${shine('M-70 -538 Q-30 -572 22 -568', h)}`,
    },
    chongos: {
      atras: h => `<circle cx="-114" cy="-560" r="48" fill="${HF(h)}"/><circle cx="114" cy="-560" r="48" fill="${HF(h)}"/>
        ${shine('M-136 -572 Q-122 -594 -100 -590 M96 -590 Q118 -594 134 -572', h, 10, .6)}
        <path d="M-134 -442 C-148 -556 -60 -596 0 -596 C60 -596 148 -556 134 -442 C122 -404 110 -368 104 -330 L-104 -330 C-110 -368 -122 -404 -134 -442 Z" fill="${HF(h)}"/>`,
      frente: h => `<path d="M-124 -466 C-122 -564 -56 -592 0 -592 C56 -592 122 -564 124 -466 L106 -472 C94 -460 80 -460 68 -472 C56 -460 40 -460 28 -472 C16 -458 0 -458 -12 -472 C-26 -460 -42 -460 -54 -472 C-68 -460 -84 -460 -96 -472 Z" fill="${HF(h)}"/>${shine('M-68 -536 Q-28 -570 24 -566', h)}`,
    },
    corto: {
      atras: h => `<path d="M-134 -446 C-150 -560 -60 -604 0 -604 C60 -604 150 -560 134 -446 C128 -420 118 -400 108 -388 L-108 -388 C-118 -400 -128 -420 -134 -446 Z" fill="${HF(h)}"/>`,
      frente: h => `<path d="M-128 -464 C-126 -566 -54 -600 4 -600 C22 -600 34 -590 44 -576 C60 -592 92 -590 110 -566 C124 -546 128 -504 126 -464 C116 -494 100 -508 80 -512 C60 -516 42 -506 28 -490 C20 -504 6 -514 -10 -514 C-28 -514 -44 -500 -56 -484 C-74 -496 -100 -488 -128 -464 Z" fill="${HF(h)}"/>
        ${shine('M-78 -548 Q-36 -580 26 -574', h)}${shade('M-92 -502 Q-70 -510 -50 -500 M52 -500 Q76 -496 96 -508', h, 7, .3)}`,
    },
    mono: {
      atras: h => `<circle cx="0" cy="-608" r="52" fill="${HF(h)}"/>${shine('M-32 -634 Q-8 -654 26 -642', h, 12, .6)}
        <path d="M-140 -446 C-154 -560 -60 -600 0 -600 C60 -600 154 -560 140 -446 C130 -400 114 -360 104 -326 L-104 -326 C-114 -360 -130 -400 -140 -446 Z" fill="${HF(h)}"/>`,
      frente: h => `<path d="M-36 -584 Q0 -596 36 -584 L36 -568 Q0 -580 -36 -568 Z" fill="${PELOS[h].sombra}" opacity=".85"/>
        <path d="M-126 -466 C-122 -564 -56 -594 0 -594 C56 -594 122 -564 126 -466 L106 -474 C94 -462 80 -462 68 -474 C56 -462 40 -462 28 -474 C16 -460 0 -460 -12 -474 C-26 -462 -42 -462 -54 -474 C-68 -462 -84 -462 -96 -474 Z" fill="${HF(h)}"/>${shine('M-68 -536 Q-28 -570 24 -566', h)}`,
    },
    rizado: {
      atras: h => {
        const cs = [[-120, -514, 56], [-138, -446, 52], [-126, -378, 48], [-80, -330, 42], [80, -330, 42], [126, -378, 48], [138, -446, 52], [120, -514, 56], [-64, -566, 56], [0, -594, 62], [64, -566, 56]];
        return cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${HF(h)}"/>`).join('') +
          `<g fill="${PELOS[h].luz}" opacity=".35"><circle cx="-70" cy="-576" r="22"/><circle cx="20" cy="-612" r="24"/><circle cx="86" cy="-560" r="18"/><circle cx="-146" cy="-470" r="16"/><circle cx="148" cy="-470" r="16"/></g>` +
          shine('M-100 -560 q10 -16 26 -14 M100 -560 q-10 -16 -26 -14', h, 9, .45);
      },
      frente: h => {
        const cs = [[-84, -500, 35], [-42, -524, 35], [0, -534, 37], [42, -524, 35], [84, -500, 35]];
        return cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${HF(h)}"/>`).join('') +
          `<g fill="${PELOS[h].luz}" opacity=".35"><circle cx="-88" cy="-512" r="14"/><circle cx="-46" cy="-536" r="14"/><circle cx="0" cy="-546" r="15"/><circle cx="44" cy="-536" r="13"/></g>`;
      },
    },
    coletaAlta: {
      atras: h => `<path d="M56 -594 C150 -662 252 -612 248 -520 C244 -450 216 -396 178 -356 C192 -420 192 -476 172 -520 C150 -560 114 -580 60 -578 Z" fill="${HF(h)}"/>${shine('M160 -604 Q216 -562 220 -494 M196 -580 Q232 -534 226 -470', h, 10, .55)}
        <path d="M-136 -446 C-152 -560 -60 -600 0 -600 C60 -600 150 -560 134 -446 C124 -400 112 -360 104 -326 L-104 -326 C-112 -360 -124 -400 -136 -446 Z" fill="${HF(h)}"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C108 -506 84 -522 52 -526 C22 -530 -12 -520 -44 -500 C-74 -482 -104 -478 -126 -470 Z" fill="${HF(h)}"/>
        ${shine('M-84 -530 Q-44 -570 12 -574', h)}
        <ellipse cx="88" cy="-586" rx="24" ry="14" fill="#FF6FA5" transform="rotate(-32 88 -586)"/><ellipse cx="80" cy="-592" rx="10" ry="5" fill="#FFB6D6" transform="rotate(-32 80 -592)" opacity=".8"/>`,
    },
    ondas: {
      atras: h => `<path d="M-138 -446 C-154 -566 -60 -604 0 -604 C60 -604 154 -566 138 -446 C158 -360 184 -280 166 -196 C156 -156 128 -146 112 -166 C102 -140 74 -126 56 -146 C44 -118 16 -118 6 -142 C-6 -118 -36 -116 -50 -140 C-68 -122 -98 -132 -108 -160 C-122 -142 -156 -150 -166 -190 C-184 -272 -158 -360 -138 -446 Z" fill="${HF(h)}"/>
        ${shine('M-146 -330 Q-166 -260 -150 -190 M146 -330 Q166 -260 150 -190 M-86 -260 Q-100 -210 -78 -178 M86 -260 Q100 -210 78 -178', h, 9, .45)}`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C118 -512 100 -532 76 -540 C56 -546 36 -540 20 -520 C10 -536 -8 -544 -28 -540 C-56 -536 -86 -524 -104 -504 C-114 -494 -122 -484 -126 -470 Z" fill="${HF(h)}"/>
        ${shine('M-80 -540 Q-40 -574 14 -576 M48 -560 Q84 -548 104 -510', h, 11, .6)}`,
    },
  };

  // ---- accesorios (15) sin contorno ----
  function extraLocal(ex) {
    const E = ex || 'ninguno';
    if (E === 'corona') return `<g transform="translate(0 -604)"><path d="M-70 20 L-82 -24 L-44 -2 L0 -40 L44 -2 L82 -24 L70 20 Z" fill="#FFD45C"/><path d="M-70 20 L-82 -24 L-44 -2 L0 -40 L20 -26 L-44 10 Z" fill="#FFE68C" opacity=".8"/><rect x="-72" y="12" width="144" height="18" rx="9" fill="#FFE27A"/><circle cx="-42" cy="4" r="7" fill="#FF6B8B"/><circle cx="0" cy="4" r="8" fill="#2EC4B6"/><circle cx="42" cy="4" r="7" fill="#8A6BE0"/></g>`;
    if (E === 'lazo') return `<g transform="translate(100 -562) rotate(16)"><path d="M-4 8 C-24 -30 -64 -36 -60 0 C-56 32 -24 32 -4 8 Z" fill="#FF6F91"/><path d="M4 8 C24 -30 64 -36 60 0 C56 32 24 32 4 8 Z" fill="#FF6F91"/><path d="M-42 -6 Q-28 -16 -14 -4 M42 -6 Q28 -16 14 -4" fill="none" stroke="#FFC3D6" stroke-width="7" stroke-linecap="round"/><rect x="-12" y="-10" width="24" height="34" rx="11" fill="#E8507E"/><ellipse cx="0" cy="7" rx="5" ry="7" fill="#FFC3D6" opacity=".7"/></g>`;
    if (E === 'flor') return `<g transform="translate(-102 -548)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-21" rx="14" ry="21" fill="#FF93BA" transform="rotate(${a})"/>`).join('')}<circle r="12" fill="#FFD45C"/><circle cx="-3" cy="-3" r="4" fill="#FFF1B8"/></g>`;
    if (E === 'gafas') return `<g><circle cx="-44" cy="-424" r="37" fill="rgba(255,255,255,.3)"/><circle cx="44" cy="-424" r="37" fill="rgba(255,255,255,.3)"/><g fill="none" stroke="#4A3A55" stroke-width="6" stroke-linecap="round"><circle cx="-44" cy="-424" r="37"/><circle cx="44" cy="-424" r="37"/><path d="M-7 -428 Q0 -436 7 -428"/><path d="M-81 -428 L-122 -440 M81 -428 L122 -440"/></g><path d="M-64 -438 Q-56 -452 -40 -454 M24 -438 Q32 -452 48 -454" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/></g>`;
    if (E === 'gafasSol') return `<g>${heart(-44, -422, 42, '#FF4F78')}${heart(44, -422, 42, '#FF4F78')}<path d="M-12 -430 Q0 -444 12 -430" fill="none" stroke="#C9305A" stroke-width="7" stroke-linecap="round"/><path d="M-82 -432 L-124 -444 M82 -432 L124 -444" fill="none" stroke="#C9305A" stroke-width="7" stroke-linecap="round"/><path d="M-62 -440 Q-54 -452 -40 -452 M26 -440 Q34 -452 50 -452" fill="none" stroke="#FFD3DD" stroke-width="6" stroke-linecap="round" opacity=".9"/></g>`;
    if (E === 'orejasGato') return `<g><path d="M-114 -494 Q0 -636 114 -494" fill="none" stroke="#FF93BA" stroke-width="20" stroke-linecap="round"/><path d="M-108 -562 L-126 -660 L-48 -610 Z" fill="#FF8FB8"/><path d="M-102 -580 L-114 -634 L-70 -606 Z" fill="#FFD3E3"/><path d="M108 -562 L126 -660 L48 -610 Z" fill="#FF8FB8"/><path d="M102 -580 L114 -634 L70 -606 Z" fill="#FFD3E3"/></g>`;
    if (E === 'estrellas') return `<g>${star(-118, -560, 28, '#FFD45C')}${star(126, -542, 23, '#3FD3C5')}${star(-56, -636, 19, '#FF93BA')}${star(88, -616, 14, '#FFF1C9')}</g>`;
    if (E === 'unicornio') return `<g><path d="M-120 -558 Q-140 -602 -122 -634 Q-96 -624 -82 -594 Z" fill="${sk(0)}"/><path d="M-110 -578 Q-120 -600 -112 -616 Q-100 -608 -92 -592 Z" fill="#FFC9D8"/><path d="M120 -558 Q140 -602 122 -634 Q96 -624 82 -594 Z" fill="${sk(0)}"/><path d="M110 -578 Q120 -600 112 -616 Q100 -608 92 -592 Z" fill="#FFC9D8"/><path d="M-10 -598 L0 -690 L16 -596 Z" fill="#FFD45C"/><path d="M0 -600 L0 -690 L16 -596 Z" fill="#F2B92C" opacity=".6"/><path d="M-2 -624 L10 -618 M0 -650 L10 -644" fill="none" stroke="#E0A31C" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-694" r="9" fill="#FFE9A8"/></g>`;
    if (E === 'gorroNavidad') return `<g><path d="M-114 -546 C-110 -626 -44 -678 26 -690 C74 -654 100 -604 116 -546 Z" fill="#E8505B"/><path d="M-62 -580 Q-38 -632 8 -658 Q-30 -640 -62 -580 Z" fill="#FF8F84" opacity=".5"/><rect x="-126" y="-562" width="252" height="36" rx="18" fill="#FFFDF8"/><path d="M-126 -548 H126" stroke="#E7E0F0" stroke-width="6" opacity=".6"/><circle cx="44" cy="-690" r="26" fill="#FFFDF8"/><circle cx="36" cy="-698" r="8" fill="#fff"/></g>`;
    if (E === 'gorroBruja') return `<g><path d="M-64 -566 C-38 -612 4 -668 46 -712 C62 -668 78 -616 94 -566 Z" fill="#6C4CE0"/><path d="M-30 -584 Q2 -626 30 -664" fill="none" stroke="#A78BFA" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M-70 -570 Q10 -548 100 -570 L102 -552 Q10 -530 -72 -552 Z" fill="#FFD45C"/><ellipse cx="12" cy="-556" rx="126" ry="28" fill="#6C4CE0"/><path d="M-80 -566 Q10 -542 104 -566 Q10 -552 -80 -566 Z" fill="#9C82F0" opacity=".55"/><rect x="-12" y="-580" width="32" height="30" rx="7" fill="#FFF7E8"/>${star(3, -565, 11, '#FFD45C')}</g>`;
    if (E === 'antifaz') return `<g><path d="M-108 -430 Q-80 -474 -40 -456 Q0 -466 40 -456 Q80 -474 108 -430 Q92 -384 52 -392 Q24 -396 0 -414 Q-24 -396 -52 -392 Q-92 -384 -108 -430 Z" fill="#6C4CE0"/><path d="M-98 -436 Q-78 -460 -52 -454 M98 -436 Q78 -460 52 -454" fill="none" stroke="#A78BFA" stroke-width="6" stroke-linecap="round" opacity=".8"/><ellipse cx="-44" cy="-424" rx="24" ry="17" fill="#8E74EE"/><ellipse cx="44" cy="-424" rx="24" ry="17" fill="#8E74EE"/>${star(0, -444, 10, '#FFE08A')}</g>`;
    if (E === 'auriculares') return `<g><path d="M-128 -436 Q-132 -614 0 -618 Q132 -614 128 -436" fill="none" stroke="#8A6BE0" stroke-width="19" stroke-linecap="round"/><path d="M-98 -556 Q-68 -596 -20 -604" fill="none" stroke="#C9B6FF" stroke-width="6" stroke-linecap="round" opacity=".85"/><rect x="-160" y="-468" width="54" height="86" rx="26" fill="#FF8FB8"/><rect x="106" y="-468" width="54" height="86" rx="26" fill="#FF8FB8"/><rect x="-148" y="-448" width="16" height="44" rx="8" fill="#FFD3E3"/><rect x="132" y="-448" width="16" height="44" rx="8" fill="#FFD3E3"/><ellipse cx="-146" cy="-430" rx="8" ry="10" fill="#fff" opacity=".5"/><ellipse cx="120" cy="-430" rx="8" ry="10" fill="#fff" opacity=".5"/></g>`;
    if (E === 'vincha') return `<g><path d="M-114 -484 Q0 -588 114 -484" fill="none" stroke="#FF6FA5" stroke-width="18" stroke-linecap="round"/><path d="M-114 -484 Q0 -588 114 -484" fill="none" stroke="#FFC3DA" stroke-width="7" stroke-linecap="round" stroke-dasharray="16 12" opacity=".9"/>${star(0, -572, 17, '#FFD45C')}</g>`;
    if (E === 'coronaFlores') {
      const fl = (x, y, r, col, cen) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${(y - r * 0.72).toFixed(1)}" rx="${(r * 0.5).toFixed(1)}" ry="${(r * 0.72).toFixed(1)}" fill="${col}" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${(r * 0.36).toFixed(1)}" fill="${cen}"/>`;
      return `<g><path d="M-126 -508 Q0 -622 126 -508" fill="none" stroke="#6FBF63" stroke-width="14" stroke-linecap="round"/><ellipse cx="-98" cy="-546" rx="15" ry="8" fill="#9FDB92" transform="rotate(-44 -98 -546)"/><ellipse cx="98" cy="-546" rx="15" ry="8" fill="#9FDB92" transform="rotate(44 98 -546)"/>${fl(-110, -522, 19, '#FF93BA', '#FFD45C')}${fl(-58, -578, 21, '#FFF7E8', '#FFD45C')}${fl(0, -602, 24, '#FF9F43', '#FFE08A')}${fl(58, -578, 21, '#FF93BA', '#FFD45C')}${fl(110, -522, 19, '#FFF1B8', '#FFD45C')}</g>`;
    }
    return '';
  }

  function cabezaLocal(cfg, op = {}) {
    const pi = (cfg.piel | 0) % 6, hc = (cfg.colorPelo | 0) % PELOS.length;
    const hair = HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob;
    return `${op.sinAtras ? '' : `<g class="pelo-atras">${hair.atras(hc)}</g>`}
      <circle cx="-124" cy="-420" r="24" fill="${sk(pi)}"/><circle cx="-127" cy="-420" r="11" fill="${PIELES[pi].sombra}" opacity=".5"/>
      <circle cx="124" cy="-420" r="24" fill="${sk(pi)}"/><circle cx="127" cy="-420" r="11" fill="${PIELES[pi].sombra}" opacity=".5"/>
      <ellipse cx="0" cy="-422" rx="124" ry="116" fill="${sk(pi)}"/>
      <ellipse cx="-58" cy="-470" rx="40" ry="22" fill="#FFFFFF" opacity=".16" transform="rotate(-24 -58 -470)"/>
      ${caraLocal(cfg, pi, hc, op)}
      <g class="pelo-frente">${hair.frente(hc)}</g>
      ${extraLocal(cfg.extra)}`;
  }

  // ---- extremidades sin contorno ----
  function brazo(x1, y1, x2, y2, x3, y3, pi, manga, fill) {
    let s = `<path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" fill="none" stroke="${sk(pi)}" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (manga === 1) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; s += `<path d="M${x1} ${y1} L${mx} ${my}" fill="none" stroke="${fill}" stroke-width="58" stroke-linecap="round"/>`; }
    else if (manga === 2) { const ex = x3 - (x3 - x2) * 0.16, ey = y3 - (y3 - y2) * 0.16; s += `<path d="M${x1} ${y1} L${x2} ${y2} L${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${fill}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>`; }
    return s;
  }
  function mano(x, y, pi) { return `<circle cx="${x}" cy="${y}" r="27" fill="${sk(pi)}"/><ellipse cx="${x - 6}" cy="${y - 8}" rx="10" ry="7" fill="#fff" opacity=".18"/>`; }
  function calzado(accent) {
    return `<g transform="translate(0 -18)">
      <path d="M-46 2 C-50 -24 -36 -38 -12 -40 C8 -42 22 -30 36 -20 C52 -14 60 -2 58 10 L-42 10 C-48 10 -48 8 -46 2 Z" fill="url(#v2Shoe)"/>
      <path d="M-20 -26 Q0 -18 16 -20" fill="none" stroke="#DCD5E8" stroke-width="6" stroke-linecap="round"/>
      <path d="M-47 6 H59 Q59 30 38 30 H-32 Q-49 30 -47 6 Z" fill="${cl(accent)}"/>
      <path d="M-47 6 H59 Q59 14 60 14 H-47 Z" fill="#fff" opacity=".22"/>
      <ellipse cx="-10" cy="-24" rx="14" ry="7" fill="#fff" opacity=".85"/>
      <path d="M-26 -6 Q-8 0 10 -2" fill="none" stroke="${cl(accent)}" stroke-width="7" stroke-linecap="round"/>
    </g>`;
  }
  function piernasPara(estilo, pi, RS, rk) {
    const shoe = () => calzado(rk);
    const desnuda = side => {
      const x = side < 0 ? -46 : 46, x2 = side < 0 ? -48 : 48;
      return `<path d="M${x} -150 L${x2} -44" fill="none" stroke="${sk(pi)}" stroke-width="52" stroke-linecap="round"/><rect x="${x - 27}" y="-62" width="54" height="24" rx="12" fill="#FFFDF8"/><path d="M${x - 27} -50 H${x + 27}" stroke="#E4DEEC" stroke-width="5" opacity=".7"/><g transform="translate(${side < 0 ? -52 : 52} 0)${side > 0 ? ' scale(-1 1)' : ''}">${shoe()}</g>`;
    };
    const pantalon = (side, fill, opts) => {
      const x = side < 0 ? -46 : 46, xs = side < 0 ? -48 : 48;
      let s = `<path d="M${x} -160 L${xs} -40" fill="none" stroke="${fill}" stroke-width="58" stroke-linecap="round"/>`;
      if (opts && opts.stripe) s += `<path d="M${x + (side < 0 ? -20 : 20)} -150 L${xs + (side < 0 ? -20 : 20)} -58" fill="none" stroke="${opts.stripe}" stroke-width="8" stroke-linecap="round" opacity=".9"/>`;
      if (opts && opts.cuff) { s += `<path d="M${xs - 4} -52 H${xs + 4}" fill="none" stroke="${opts.cuff}" stroke-width="62" stroke-linecap="round"/>`; if (opts.dot) s += `<circle cx="${xs + (side < 0 ? -10 : 10)}" cy="-52" r="6" fill="${opts.dot}"/>`; }
      s += `<g transform="translate(${side < 0 ? -52 : 52} 0)${side > 0 ? ' scale(-1 1)' : ''}">${shoe()}</g>`;
      return s;
    };
    if (estilo === 'overol' || estilo === 'pijama') return { izq: pantalon(-1, cl(rk), { cuff: RS.luz }), der: pantalon(1, cl(rk), { cuff: RS.luz }) };
    if (estilo === 'deportivo') return { izq: pantalon(-1, cl(rk), { stripe: RS.luz }), der: pantalon(1, cl(rk), { stripe: RS.luz }) };
    if (estilo === 'superheroe') return { izq: pantalon(-1, cl(rk), { cuff: RS.luz }), der: pantalon(1, cl(rk), { cuff: RS.luz }) };
    if (estilo === 'astronauta') return { izq: pantalon(-1, '#F2F5FA', { cuff: cl(rk), dot: '#FFD45C' }), der: pantalon(1, '#F2F5FA', { cuff: cl(rk), dot: '#FFD45C' }) };
    return { izq: desnuda(-1), der: desnuda(1) };
  }

  function torsoPara(estilo, pi, RS, rk) {
    const C = cl(rk);
    let s = '';
    if (estilo === 'vestido' || estilo === 'princesa') {
      s += `<path d="M-72 -206 C-110 -160 -138 -104 -130 -80 C-92 -58 92 -58 130 -80 C138 -104 110 -160 72 -206 Z" fill="${C}"/>
        <path d="M-98 -126 C-60 -138 60 -138 98 -126" fill="none" stroke="${RS.luz}" stroke-width="11" stroke-linecap="round" opacity=".75"/>
        <path d="M-44 -196 C-58 -150 -68 -110 -66 -88 M0 -200 V-76 M44 -196 C58 -150 68 -110 66 -88" fill="none" stroke="${RS.sombra}" stroke-width="8" stroke-linecap="round" opacity=".35"/>
        <path d="M-130 -80 C-92 -60 92 -60 130 -80 L134 -66 C92 -46 -92 -46 -134 -66 Z" fill="${RS.sombra}" opacity=".55"/>`;
      if (estilo === 'princesa') s += `<path d="M-78 -190 C-92 -150 -102 -122 -98 -102 C-70 -90 70 -90 98 -102 C102 -122 92 -150 78 -190 Z" fill="${RS.luz}" opacity=".5"/>${star(-70, -168, 13, '#FFF7E8')}${star(0, -156, 15, '#FFE08A')}${star(70, -168, 13, '#FFF7E8')}${star(-42, -112, 11, '#FFE08A')}${star(42, -112, 11, '#FFE08A')}`;
      else s += `${heart(0, -128, 16, '#FFF7E8', .85)}`;
      s += `<path d="M-74 -304 C-90 -300 -94 -282 -92 -262 L-78 -200 H78 L92 -262 C94 -282 90 -300 74 -304 Z" fill="${C}"/>
        <path d="M-58 -294 Q0 -270 58 -294" fill="none" stroke="#FFF7E8" stroke-width="11" stroke-linecap="round" opacity=".9"/>
        <rect x="-84" y="-216" width="168" height="24" rx="12" fill="${RS.sombra}"/>
        ${heart(0, -204, 17, RS.luz)}<circle cx="0" cy="-204" r="0" fill="none"/>
        <circle cx="-98" cy="-272" r="38" fill="${C}"/><circle cx="98" cy="-272" r="38" fill="${C}"/>
        <path d="M-120 -290 Q-104 -304 -84 -298 M84 -298 Q104 -304 120 -290" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".8"/>
        <path d="M-108 -256 Q-96 -250 -84 -258 M84 -258 Q96 -250 108 -256" fill="none" stroke="${RS.sombra}" stroke-width="8" stroke-linecap="round" opacity=".5"/>`;
      return s;
    }
    if (estilo === 'brujita') {
      s += `<path d="M-72 -206 C-110 -160 -138 -104 -130 -80 C-92 -58 92 -58 130 -80 C138 -104 110 -160 72 -206 Z" fill="${C}"/>
        <path d="M-70 -190 C-94 -150 -108 -120 -106 -100 C-72 -86 72 -86 106 -100 C108 -120 92 -150 68 -190 Z" fill="${RS.sombra}" opacity=".6"/>
        <path d="M-130 -80 C-92 -60 92 -60 130 -80 L134 -66 C92 -46 -92 -46 -134 -66 Z" fill="${RS.sombra}" opacity=".8"/>
        <path d="M-74 -304 C-90 -300 -94 -282 -92 -262 L-78 -200 H78 L92 -262 C94 -282 90 -300 74 -304 Z" fill="${RS.sombra}"/>
        <path d="M-58 -294 Q0 -272 58 -294" fill="none" stroke="#FFE08A" stroke-width="11" stroke-linecap="round"/>
        <rect x="-84" y="-216" width="168" height="24" rx="12" fill="#FFD45C"/><rect x="-16" y="-224" width="32" height="40" rx="8" fill="#FFF7E8"/>
        ${star(-86, -168, 15, '#FFE08A')}${star(0, -146, 19, '#FFE08A')}${star(86, -168, 15, '#FFE08A')}${star(-50, -102, 12, '#FFE08A')}${star(50, -100, 12, '#FFE08A')}
        <circle cx="-98" cy="-272" r="36" fill="${RS.sombra}"/><circle cx="98" cy="-272" r="36" fill="${RS.sombra}"/>`;
      return s;
    }
    if (estilo === 'overol') {
      s += `<path d="M-84 -300 C-96 -292 -98 -270 -94 -246 L-90 -186 H90 L94 -246 C98 -270 96 -292 84 -300 Z" fill="${RS.luz}"/>
        <path d="M-48 -298 Q0 -274 48 -298" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round" opacity=".6"/>
        <path d="M-86 -216 H86 L90 -140 Q90 -124 72 -124 H-72 Q-90 -124 -90 -140 Z" fill="${C}"/>
        <path d="M-52 -300 H52 L58 -212 H-58 Z" fill="${C}"/>
        <path d="M-46 -300 L-74 -292 M46 -300 L74 -292" fill="none" stroke="${C}" stroke-width="16" stroke-linecap="round"/>
        <circle cx="-46" cy="-286" r="10" fill="#FFD45C"/><circle cx="-49" cy="-289" r="4" fill="#FFF1B8"/><circle cx="46" cy="-286" r="10" fill="#FFD45C"/><circle cx="43" cy="-289" r="4" fill="#FFF1B8"/>
        <rect x="-26" y="-268" width="52" height="36" rx="10" fill="${RS.luz}"/>${star(0, -250, 11, RS.base)}
        <path d="M-90 -146 H90" stroke="${RS.sombra}" stroke-width="10" opacity=".45"/>`;
      return s;
    }
    if (estilo === 'pijama') {
      s += `<path d="M-84 -300 C-96 -292 -98 -270 -94 -246 L-82 -162 C-58 -150 58 -150 82 -162 L94 -246 C98 -270 96 -292 84 -300 Z" fill="${C}"/>
        <path d="M-48 -298 Q0 -274 48 -298" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <path d="M0 -268 V-158" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".9"/>
        <circle cx="0" cy="-240" r="7" fill="#FFF7E8"/><circle cx="0" cy="-206" r="7" fill="#FFF7E8"/><circle cx="0" cy="-172" r="7" fill="#FFF7E8"/>
        ${star(-52, -232, 13, RS.luz)}${star(52, -214, 11, RS.luz)}${star(46, -176, 9, RS.luz)}
        <path d="M-82 -168 C-54 -156 54 -156 82 -168" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
        <path d="M-86 -216 H86 L90 -140 Q90 -124 72 -124 H-72 Q-90 -124 -90 -140 Z" fill="${C}"/>`;
      return s;
    }
    if (estilo === 'superheroe') {
      s += `<path d="M-84 -300 C-96 -292 -98 -270 -94 -246 L-82 -162 C-58 -150 58 -150 82 -162 L94 -246 C98 -270 96 -292 84 -300 Z" fill="${C}"/>
        <path d="M-48 -298 Q0 -274 48 -298" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <path d="M-86 -212 H86 L88 -186 H-88 Z" fill="#FFD45C"/>
        <rect x="-20" y="-222" width="40" height="48" rx="11" fill="#FFF7E8"/>${star(0, -198, 16, '#FFD45C')}
        <circle cx="0" cy="-256" r="29" fill="${RS.luz}"/>${star(0, -256, 21, '#FFD45C')}
        <path d="M-82 -168 C-54 -156 54 -156 82 -168" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
        <path d="M-86 -216 H86 L90 -140 Q90 -124 72 -124 H-72 Q-90 -124 -90 -140 Z" fill="${C}"/>`;
      return s;
    }
    if (estilo === 'astronauta') {
      s += `<path d="M-84 -300 C-96 -292 -98 -270 -94 -246 L-82 -162 C-58 -150 58 -150 82 -162 L94 -246 C98 -270 96 -292 84 -300 Z" fill="#F4F7FB"/>
        <path d="M-82 -172 C-54 -160 54 -160 82 -172" fill="none" stroke="#DCE3EE" stroke-width="10" stroke-linecap="round"/>
        <rect x="-42" y="-288" width="84" height="56" rx="15" fill="${C}"/>
        <rect x="-30" y="-278" width="28" height="14" rx="6" fill="${RS.luz}"/><rect x="-30" y="-256" width="38" height="10" rx="5" fill="${RS.sombra}" opacity=".6"/>
        <circle cx="24" cy="-272" r="7" fill="#FF6B57"/><circle cx="24" cy="-252" r="7" fill="#FFD45C"/>
        <path d="M-86 -210 H86 L88 -176 H-88 Z" fill="${C}"/>
        <rect x="-20" y="-226" width="40" height="60" rx="12" fill="#FFD45C"/><rect x="-8" y="-214" width="16" height="36" rx="5" fill="${RS.luz}"/>
        ${star(62, -260, 12, '#FFD45C')}
        <path d="M-86 -216 H86 L90 -140 Q90 -124 72 -124 H-72 Q-90 -124 -90 -140 Z" fill="#F4F7FB"/>
        <path d="M-68 -140 H-28 M28 -140 H68" stroke="#DCE3EE" stroke-width="8" stroke-linecap="round"/>`;
      return s;
    }
    // camiseta / chaqueta / deportivo
    const shortCol = estilo === 'deportivo' ? rk : 'azul';
    s += `<path d="M-86 -176 C-58 -166 58 -166 86 -176 L92 -104 C76 -96 58 -96 42 -100 L32 -136 L-32 -136 L-42 -100 C-58 -96 -76 -96 -92 -104 Z" fill="${cl(shortCol)}"/>
      <path d="M-58 -170 Q-56 -140 -64 -104 M58 -170 Q56 -140 64 -104" fill="none" stroke="${ROPAS_CL[shortCol].sombra}" stroke-width="8" stroke-linecap="round" opacity=".4"/>
      <path d="M-84 -300 C-96 -292 -98 -270 -94 -246 L-82 -162 C-58 -150 58 -150 82 -162 L94 -246 C98 -270 96 -292 84 -300 Z" fill="${C}"/>
      <path d="M-76 -286 Q0 -260 76 -286" fill="none" stroke="${RS.luz}" stroke-width="9" stroke-linecap="round" opacity=".7"/>
      <path d="M-82 -170 C-54 -158 54 -158 82 -170" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".5"/>
      <path d="M-48 -298 Q0 -272 48 -298" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".75"/>`;
    if (estilo === 'camiseta') s += star(0, -236, 27, '#FFF7E8');
    else if (estilo === 'chaqueta') {
      s += `<path d="M-10 -300 L-15 -160 M10 -300 L15 -160" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <path d="M0 -292 V-164" fill="none" stroke="#FFF7E8" stroke-width="6" stroke-dasharray="10 12" stroke-linecap="round"/>
        ${star(-64, -252, 16, '#FFE08A')}<circle cx="0" cy="-232" r="7" fill="#FFE08A"/><circle cx="0" cy="-198" r="7" fill="#FFE08A"/>`;
    } else if (estilo === 'deportivo') {
      s += `<path d="M-88 -206 H88" fill="none" stroke="${RS.sombra}" stroke-width="14" opacity=".8"/><rect x="-18" y="-216" width="36" height="22" rx="9" fill="${RS.luz}"/>
        <path d="M-56 -256 H56" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".85"/>
        ${star(0, -182, 20, '#FFF7E8')}`;
    }
    return s;
  }

  // ---- poses especiales: sentado en sillas/sillones, acostado en la cama y apoyado en un mostrador ----
  // sentado: la cadera queda en y=0 (el asiento) y las piernas cuelgan por debajo (y positiva)
  function figuraSentado(cfg, pi, estilo, RS, rk) {
    const C = cl(rk), piel = sk(pi);
    const hc = (cfg.colorPelo | 0) % PELOS.length;
    const hair = HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob;
    const falda = estilo === 'vestido' || estilo === 'princesa' || estilo === 'brujita';
    const pant = estilo === 'overol' || estilo === 'pijama' || estilo === 'deportivo' || estilo === 'superheroe' || estilo === 'astronauta';
    const colP = estilo === 'astronauta' ? '#F2F5FA' : C;
    const sh = falda ? 0 : ((estilo === 'camiseta' || estilo === 'overol') ? 1 : 2);
    const sf = estilo === 'overol' ? RS.luz : (estilo === 'astronauta' ? '#F4F7FB' : C);
    const pierna = side => {
      const x = side * 50, f = pant ? colP : piel;
      let t = `<path d="M${x} 6 L${x + side * 6} 130" fill="none" stroke="${f}" stroke-width="54" stroke-linecap="round"/>`;
      if (pant) t += `<path d="M${x + side * 19} 24 L${x + side * 25} 116" fill="none" stroke="${estilo === 'astronauta' ? '#DCE3EE' : RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;
      t += `<rect x="${x + side * 6 - 27}" y="114" width="54" height="24" rx="12" fill="#FFFDF8"/><path d="M${x + side * 6 - 27} 126 H${x + side * 6 + 27}" stroke="#E4DEEC" stroke-width="5" opacity=".7"/>`;
      t += `<g transform="translate(${x + side * 8} 146) scale(0.94)${side > 0 ? ' scale(-1 1)' : ''}">${calzado(rk)}</g>`;
      return t;
    };
    const muslo = side => `<ellipse cx="${side * 52}" cy="-6" rx="40" ry="38" fill="${pant ? colP : piel}"/>`;
    const faldaSent = falda ? `<path d="M-82 -188 C-116 -130 -144 -44 -134 8 C-108 48 108 48 134 8 C144 -44 116 -130 82 -188 Z" fill="${estilo === 'brujita' ? RS.sombra : C}"/>
        <path d="M-110 -18 C-72 0 72 0 110 -18" fill="none" stroke="${RS.luz}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <path d="M-134 8 C-108 46 108 46 134 8 L136 22 C108 62 -108 62 -136 22 Z" fill="${RS.sombra}" opacity=".5"/>` : '';
    const cadera = pant ? `<ellipse cx="0" cy="-88" rx="92" ry="52" fill="${colP}"/>` : '';
    const tronco = torsoPara(estilo, pi, RS, rk);
    const bI = [-96, -256, -120, -196, -70, -56], bD = [96, -256, 120, -196, 70, -56];
    const brazos = `<g class="brazo-izq">${brazo(bI[0], bI[1], bI[2], bI[3], bI[4], bI[5], pi, sh, sf)}</g><g class="brazo-der">${brazo(bD[0], bD[1], bD[2], bD[3], bD[4], bD[5], pi, sh, sf)}</g>`;
    const cuello = `<rect x="-24" y="-326" width="48" height="44" rx="18" fill="${PIELES[pi].sombra}"/>`;
    return `<g class="pelo-atras">${hair.atras(hc)}</g>
      <g class="pierna-izq">${pierna(-1)}</g><g class="pierna-der">${pierna(1)}</g>
      ${muslo(-1)}${muslo(1)}
      ${cadera}${tronco}${faldaSent}
      <path d="M-74 -150 C-60 -140 -66 -110 -88 -74 M74 -150 C60 -140 66 -110 88 -74" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round" opacity=".28"/>
      ${brazos}${cuello}<g class="cabeza">${cabezaLocal(cfg, { sinAtras: true })}</g>
      ${mano(bI[4], bI[5], pi)}${mano(bD[4], bD[5], pi)}`;
  }
  // acostado: boca arriba, cabeza a la derecha (x=+250) y pies a la izquierda; la espalda apoya en y=0
  function figuraAcostado(cfg, pi, estilo, RS, rk) {
    const C = cl(rk), piel = sk(pi);
    const hc = (cfg.colorPelo | 0) % PELOS.length;
    const hair = HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob;
    const falda = estilo === 'vestido' || estilo === 'princesa' || estilo === 'brujita';
    const pant = !falda && estilo !== 'camiseta';
    const colTorso = estilo === 'brujita' ? RS.sombra : (estilo === 'astronauta' ? '#F4F7FB' : C);
    const colP = estilo === 'astronauta' ? '#F2F5FA' : C;
    const sh = falda ? 0 : ((estilo === 'camiseta' || estilo === 'overol') ? 1 : 2);
    const sf = estilo === 'overol' ? RS.luz : (estilo === 'astronauta' ? '#F4F7FB' : C);
    const pierna = (y, col) => {
      let t = `<path d="M-40 ${y} L-268 ${y - 4}" fill="none" stroke="${col}" stroke-width="54" stroke-linecap="round"/>`;
      if (pant) t += `<path d="M-80 ${y - 16} L-240 ${y - 20}" fill="none" stroke="${estilo === 'astronauta' ? '#DCE3EE' : RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".65"/>`;
      else t += `<rect x="-274" y="${y + 2}" width="26" height="50" rx="12" fill="#FFFDF8" transform="rotate(4 -261 ${y + 27})"/>`;
      t += `<g transform="translate(-306 ${y + 8}) rotate(-84) scale(0.92)">${calzado(rk)}</g>`;
      return t;
    };
    const colPierna = pant ? colP : piel;
    let s = `<g class="pelo-atras" transform="translate(250 296) rotate(-70 0 -422)">${hair.atras(hc)}</g>`;
    s += `<g class="brazo-izq">${brazo(120, -74, 40, -38, -24, -56, pi, sh, sf)}</g>${mano(-24, -56, pi)}`;
    s += `<g class="pierna-izq">${pierna(-84, colPierna)}</g><g class="pierna-der">${pierna(-42, colPierna)}</g>`;
    if (falda) s += `<path d="M60 -152 C-30 -158 -140 -142 -190 -118 C-206 -100 -204 -66 -186 -46 C-140 -30 -40 -24 30 -30 C56 -34 70 -52 72 -80 Z" fill="${estilo === 'brujita' ? RS.sombra : C}"/>`;
    s += `<rect x="-50" y="-152" width="204" height="152" rx="62" fill="${colTorso}"/>`;
    if (estilo === 'camiseta') s += star(56, -86, 26, '#FFF7E8');
    else if (estilo === 'chaqueta') s += `<path d="M60 -150 V-4" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M38 -140 V-14" fill="none" stroke="#FFF7E8" stroke-width="6" stroke-dasharray="10 12" stroke-linecap="round"/>${star(84, -100, 15, '#FFE08A')}`;
    else if (estilo === 'deportivo') s += `<path d="M-6 -150 V-2" fill="none" stroke="${RS.sombra}" stroke-width="14" opacity=".8"/><path d="M16 -118 H128" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".85"/>${star(70, -70, 18, '#FFF7E8')}`;
    else if (estilo === 'pijama') s += `<path d="M-4 -140 H130" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".85"/><circle cx="24" cy="-72" r="7" fill="#FFF7E8"/><circle cx="56" cy="-72" r="7" fill="#FFF7E8"/><circle cx="88" cy="-72" r="7" fill="#FFF7E8"/>`;
    else if (estilo === 'superheroe') s += `<path d="M-14 -150 V-2" fill="none" stroke="#FFD45C" stroke-width="16"/><rect x="28" y="-120" width="44" height="48" rx="12" fill="#FFF7E8"/>${star(50, -96, 16, '#FFD45C')}`;
    else if (estilo === 'astronauta') s += `<rect x="34" y="-126" width="86" height="58" rx="15" fill="${C}"/><circle cx="58" cy="-98" r="8" fill="#FF6B57"/><circle cx="82" cy="-98" r="8" fill="#FFD45C"/>`;
    else if (estilo === 'brujita') s += `<path d="M-10 -152 V-2" fill="none" stroke="#FFD45C" stroke-width="14"/>${star(64, -96, 20, '#FFE08A')}`;
    if (falda) s += `<path d="M60 -150 C-20 -152 -120 -138 -176 -112 M-190 -118 C-206 -100 -204 -66 -186 -46" fill="none" stroke="${RS.luz}" stroke-width="9" stroke-linecap="round" opacity=".65"/>`;
    else s += `<path d="M-30 -136 H120" fill="none" stroke="${RS.luz}" stroke-width="10" stroke-linecap="round" opacity=".55"/><path d="M-40 -14 H118" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round" opacity=".4"/>`;
    s += `<g class="brazo-der">${brazo(110, -142, 58, -186, 12, -128, pi, sh, sf)}</g>${mano(12, -128, pi)}`;
    s += `<rect x="112" y="-158" width="52" height="40" rx="18" fill="${PIELES[pi].sombra}"/>`;
    s += `<g class="cabeza" transform="translate(250 296)">${cabezaLocal(cfg, { sinAtras: true, dormido: true })}</g>`;
    return s;
  }

  function figuraSVG(cfg, op) {
    op = op || {};
    const pi = (cfg.piel | 0) % 6;
    const estilo = ESTILOS_ROPA.includes(cfg.estiloRopa) ? cfg.estiloRopa : 'camiseta';
    const rk = (ROPAS[(cfg.ropa | 0) % ROPAS.length] || ROPAS[0]).clave;
    const RS = ROPAS_CL[rk] || ROPAS_CL.coral;
    const pose = op.pose || 'parado';
    const esVestido = estilo === 'vestido' || estilo === 'princesa';
    // El pelo de atrás va primero: queda DETRÁS de la ropa y del cuerpo (no tapa el torso ni hace flotar la cabeza).
    const hairAtras = `<g class="pelo-atras">${(HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob).atras((cfg.colorPelo | 0) % PELOS.length)}</g>`;
    const cabeza = `<g class="cabeza">${cabezaLocal(cfg, { sinAtras: true })}</g>`;
    const cuello = `<rect x="-24" y="-326" width="48" height="44" rx="18" fill="${PIELES[pi].sombra}"/>`;

    if (pose === 'sentado') return figuraSentado(cfg, pi, estilo, RS, rk);
    if (pose === 'acostado') return figuraAcostado(cfg, pi, estilo, RS, rk);
    if (pose === 'peluqueria') {
      const puntos = [[-70, -270, 12], [0, -282, 10], [70, -268, 13], [-84, -206, 12], [86, -204, 12], [0, -220, 10], [-40, -150, 10], [40, -148, 10], [-20, -96, 9], [30, -70, 8], [-64, -102, 8]];
      const sh = esVestido || estilo === 'brujita' ? 0 : (estilo === 'camiseta' || estilo === 'overol' ? 1 : 2);
      const sf = estilo === 'overol' ? RS.luz : (estilo === 'astronauta' ? '#F4F7FB' : cl(rk));
      return `<g class="pelo-atras">${(HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob).atras((cfg.colorPelo | 0) % PELOS.length)}</g>
        <g transform="translate(-50 -4) scale(0.86)">${calzado(rk)}</g><g transform="translate(50 -4) scale(-0.86 0.86)">${calzado(rk)}</g>
        <path d="M-76 -304 C-114 -292 -130 -250 -138 -196 C-158 -130 -174 -60 -168 -14 C-108 10 108 10 168 -14 C174 -60 158 -130 138 -196 C130 -250 114 -292 76 -304 Z" fill="#FFF9EC"/>
        ${puntos.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${RS.base}"/>`).join('')}
        <path d="M-168 -14 C-108 10 108 10 168 -14 L170 -32 C108 -8 -108 -8 -170 -32 Z" fill="${RS.base}" opacity=".8"/>
        <g class="brazo-izq">${brazo(-100, -268, -126, -228, -102, -192, pi, sh, sf)}</g>
        <g class="brazo-der">${brazo(100, -268, 126, -228, 102, -192, pi, sh, sf)}</g>
        <path d="M-70 -306 Q0 -270 70 -306" fill="none" stroke="${RS.base}" stroke-width="16" stroke-linecap="round"/>
        ${cuello}${cabeza}${mano(-102, -190, pi)}${mano(102, -190, pi)}`;
    }

    const bI = [-96, -258, -124, -212, -128, -162];
    const bD = [96, -258, 124, -212, 128, -162];
    if (pose === 'saludando') { bD[0] = 98; bD[1] = -256; bD[2] = 170; bD[3] = -322; bD[4] = 206; bD[5] = -384; }
    else if (pose === 'cadera') { bI[2] = -136; bI[3] = -226; bI[4] = -104; bI[5] = -184; }
    else if (pose === 'bailando') { bI[2] = -164; bI[3] = -318; bI[4] = -196; bI[5] = -382; bD[2] = 164; bD[3] = -318; bD[4] = 196; bD[5] = -382; }
    else if (pose === 'sosteniendo') { bI[2] = -114; bI[3] = -210; bI[4] = -80; bI[5] = -196; bD[2] = 114; bD[3] = -210; bD[4] = 80; bD[5] = -196; }
    else if (pose === 'apoyado') { bI[2] = -126; bI[3] = -200; bI[4] = -72; bI[5] = -164; bD[2] = 126; bD[3] = -200; bD[4] = 72; bD[5] = -164; }
    const sinManga = esVestido || estilo === 'brujita';
    const mangaCorta = (estilo === 'camiseta' || estilo === 'overol');
    const sh = sinManga ? 0 : (mangaCorta ? 1 : 2);
    const sf = estilo === 'overol' ? RS.luz : (estilo === 'astronauta' ? '#F4F7FB' : cl(rk));
    const armas = `<g class="brazo-izq">${brazo(bI[0], bI[1], bI[2], bI[3], bI[4], bI[5], pi, sh, sf)}</g><g class="brazo-der">${brazo(bD[0], bD[1], bD[2], bD[3], bD[4], bD[5], pi, sh, sf)}</g>`;

    let detras = '';
    if (estilo === 'superheroe' || estilo === 'brujita') {
      detras = `<g class="capa-extra"><path d="M-82 -300 C-150 -272 -180 -184 -172 -142 C-138 -138 -106 -160 -88 -206 Z" fill="${RS.sombra}"/><path d="M82 -300 C150 -272 180 -184 172 -142 C138 -138 106 -160 88 -206 Z" fill="${RS.sombra}"/><path d="M-84 -296 C-142 -268 -170 -190 -164 -150" fill="none" stroke="${RS.luz}" stroke-width="7" opacity=".4" stroke-linecap="round"/></g>`;
    } else if (estilo === 'astronauta') {
      detras = `<g class="capa-extra"><rect x="-112" y="-298" width="224" height="114" rx="30" fill="${RS.sombra}"/><rect x="-94" y="-288" width="188" height="26" rx="12" fill="${cl(rk)}"/><circle cx="-84" cy="-214" r="10" fill="${RS.luz}"/><circle cx="84" cy="-214" r="10" fill="${RS.luz}"/></g>`;
    }
    const P = piernasPara(estilo, pi, RS, rk);
    const tronco = torsoPara(estilo, pi, RS, rk);
    const manos = mano(bI[4], bI[5], pi) + mano(bD[4], bD[5], pi);
    return `${hairAtras}${detras}${armas}
      <g class="pierna-izq">${P.izq}</g><g class="pierna-der">${P.der}</g>
      ${tronco}${cuello}${cabeza}${manos}`;
  }


  // ---- estrellas y corazones clásicos (se exportan; los usan muebles y efectos) ----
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
  function instalarDefs() {
    if (typeof document === 'undefined' || !document.body || document.getElementById('av-defs')) return;
    const d = document.createElement('div'); d.innerHTML = defsPersonajes(); if (d.firstChild) document.body.appendChild(d.firstChild);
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
    const sinSombra = op.sombra === false || ['sentado', 'peluqueria', 'acostado', 'apoyado'].indexOf(pose) >= 0;
    const sombra = sinSombra ? '' : `<ellipse cx="120" cy="411" rx="86" ry="15" fill="#1E1830" opacity=".16"/>`;
    return `<g class="${clases.join(' ')}" transform="translate(${x} ${y}) scale(${s})" ${op.attrs || ''}>${sombra}<g class="cuerpo"><g transform="translate(120 414) scale(0.66)">${figuraSVG(cfgD, { pose })}</g></g></g>`;
  }
  function mini(cfg, op = {}) {
    const ancho = op.ancho || 96, alto = op.alto || 96, x = op.x || 0, y = op.y || 0;
    const cfg2 = Object.assign({}, cfg);
    if (op.pelo !== undefined) cfg2.pelo = op.pelo;
    if (op.extra !== undefined) cfg2.extra = op.extra;
    if (op.cara !== undefined) cfg2.cara = op.cara;
    return `<svg class="mini-cabeza" x="${x}" y="${y}" width="${ancho}" height="${alto}" viewBox="0 -28 240 246" aria-hidden="true"><g transform="translate(120 318) scale(0.5)">${cabezaLocal(cfg2)}</g></svg>`;
  }
  function cabezaSVG(cfg, op = {}) {
    const cfg2 = Object.assign({}, cfg);
    if (op.extra !== undefined) cfg2.extra = op.extra;
    if (op.pelo !== undefined) cfg2.pelo = op.pelo;
    if (op.cara !== undefined) cfg2.cara = op.cara;
    return `<g class="cabeza-svg"><g transform="translate(122 128)">${cabezaLocal(cfg2)}</g></g>`;
  }
  function peloAtras(cfg) { return (HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob).atras((cfg.colorPelo | 0) % PELOS.length); }
  function peloFrente(cfg) { return (HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob).frente((cfg.colorPelo | 0) % PELOS.length); }
  function extraSVG(cfg, extra) { return extraLocal(extra !== undefined ? extra : cfg.extra); }
  function caraSVG(piel, cara) { const i = Math.max(0, PIELES.findIndex(p => p.base === (piel && piel.base))); return `<g transform="translate(0 424)">${caraLocal({ cara: cara || 'feliz', piel: i }, i, 0)}</g>`; }
  function baseCabeza(piel) { const i = Math.max(0, PIELES.findIndex(p => p.base === (piel && piel.base))); return `<g transform="translate(0 424)"><ellipse cx="0" cy="0" rx="124" ry="116" fill="${sk(i)}"/></g>`; }
  instalarDefs();

  const NOMBRES_PELO = ['Bob', 'Coletas', 'Moño', 'Rizos', 'Corto', 'Largo', 'Chongos', 'Trenzas', 'Coleta alta', 'Ondas'];
  const NOMBRES_ROPA = ['Camiseta', 'Vestido', 'Overol', 'Pijama', 'Superhéroe', 'Brujita', 'Deportivo', 'Chaqueta', 'Princesa', 'Astronauta'];
  const NOMBRES_EXTRAS = ['Ninguno', 'Corona', 'Lazo', 'Flor', 'Gafas', 'Gafas de sol', 'Orejas de gato', 'Estrellas', 'Unicornio', 'Gorro navideño', 'Gorro de bruja', 'Antifaz', 'Auriculares', 'Vincha', 'Corona de flores'];
  const NOMBRES_CARAS = ['Feliz', 'Risa', 'Guiño', 'Sorpresa', 'Lengua', 'Enamorada'];
  const CREW_INICIAL = [
    { id: 'lia', nombre: 'Lía', piel: 1, pelo: 0, colorPelo: 4, ropa: 0, estiloRopa: 'vestido', extra: 'lazo', cara: 'feliz' },
    { id: 'mateo', nombre: 'Mateo', piel: 3, pelo: 4, colorPelo: 0, ropa: 2, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'risa' },
    { id: 'sofi', nombre: 'Sofi', piel: 0, pelo: 3, colorPelo: 3, ropa: 5, estiloRopa: 'vestido', extra: 'flor', cara: 'feliz' },
    { id: 'teo', nombre: 'Teo', piel: 4, pelo: 6, colorPelo: 1, ropa: 1, estiloRopa: 'overol', extra: 'ninguno', cara: 'guino' },
  ];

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
    amanecer: '<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 5v3M5.6 8.6l1.8 1.8M18.4 8.6l-1.8 1.8M2 15h2M20 15h2"/>',
    atardecer: '<path d="M3 18h18"/><path d="M7 18a5 5 0 0 1 10 0"/><path d="M12 10V5M8.5 8.5 12 5l3.5 3.5M2 21h20"/>',
    nube: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A5.5 5.5 0 0 1 17.2 10.5 3.8 3.8 0 0 1 17 18Z"/>',
    parcial: '<path d="M8.5 3v2M4.4 4.9l1.4 1.4M3 9h2"/><circle cx="8.5" cy="9" r="3"/><path d="M10 19.5a3.4 3.4 0 0 1-.5-6.8 4.3 4.3 0 0 1 8.1 1.3 2.9 2.9 0 0 1-.1 5.5Z"/>',
    viento: '<path d="M3 9h9.5a2.5 2.5 0 1 0-2.5-2.5"/><path d="M3 13h13a2.6 2.6 0 1 1-2.6 2.6"/><path d="M3 17h6.5a2.2 2.2 0 1 1-2.2 2.2"/>',
    chubascos: '<path d="M17.5 3.2v2M20.8 5.6l-1.5 1.5"/><path d="M8 15a4.4 4.4 0 0 1-.6-8.8 5.4 5.4 0 0 1 10.2 1.6A3.7 3.7 0 0 1 17 15Z"/><path d="M9 18l-1 2.5M13 18.5l-1 2M17 18l-1 2.5"/>',
    tormenta: '<path d="M7 13.5a4.4 4.4 0 0 1-.6-8.76A5.4 5.4 0 0 1 16.6 6.2 3.7 3.7 0 0 1 16.5 13.5Z"/><path d="M12.5 11 9.5 15.5h3l-1 4 4-5.5h-3l1-3Z"/>',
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
