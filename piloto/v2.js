/* Violeta's World — Piloto v2 de personajes: chibi "Toca-like" SIN contorno, con volumen suave, brillos y caritas tiernas */
(function () {
  'use strict';
  const P2 = (window.PV2 = window.PV2 || {});
  const PIELES = [
    { base: '#FFE0C6', sombra: '#F4BE9E', luz: '#FFF3E6', rubor: '#FF8FA3' },
    { base: '#F9C9A0', sombra: '#E5A57A', luz: '#FFE6CF', rubor: '#FF8FA3' },
    { base: '#EDAA7A', sombra: '#D08657', luz: '#F9CBA4', rubor: '#F0788C' },
    { base: '#CD8A5A', sombra: '#AB6A3F', luz: '#E5AB7E', rubor: '#E06A7E' },
    { base: '#9C6541', sombra: '#7D4D2F', luz: '#B9805C', rubor: '#D45E74' },
    { base: '#6E4530', sombra: '#563222', luz: '#8E6047', rubor: '#C85268' },
  ];
  const PELOS = [
    { nombre: 'Negro', base: '#3A3148', sombra: '#261F33', luz: '#65567F', brillo: '#B7A8DC' },
    { nombre: 'Castaño', base: '#7E4C2A', sombra: '#5D361B', luz: '#A97046', brillo: '#E7B585' },
    { nombre: 'Cobrizo', base: '#E2622C', sombra: '#B5481A', luz: '#F78D57', brillo: '#FFD0AA' },
    { nombre: 'Rubio', base: '#F7C64A', sombra: '#DBA124', luz: '#FFE390', brillo: '#FFF7D6' },
    { nombre: 'Rosa', base: '#FF7FB4', sombra: '#DE5C93', luz: '#FFABCD', brillo: '#FFE6F2' },
    { nombre: 'Turquesa', base: '#25BBB1', sombra: '#179188', luz: '#65E1D7', brillo: '#D1FFFB' },
    { nombre: 'Violeta', base: '#8A6BE0', sombra: '#6848C0', luz: '#B49EF5', brillo: '#EFE7FF' },
    { nombre: 'Lila', base: '#E7E0F8', sombra: '#C8BCE9', luz: '#FFFFFF', brillo: '#FFFFFF' },
    { nombre: 'Azul', base: '#3F7EE6', sombra: '#2A5BB5', luz: '#7FAEF7', brillo: '#D6E6FF' },
    { nombre: 'Rojo', base: '#D8454F', sombra: '#A82D38', luz: '#F58088', brillo: '#FFD3D6' },
    { nombre: 'Gris', base: '#98A1B3', sombra: '#737D91', luz: '#C4CBD8', brillo: '#F1F4F9' },
  ];
  const ROPAS = {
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
  P2.PAL = { PIELES, PELOS, ROPAS };

  // ---- gradientes globales ----
  function defs() {
    let s = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>`;
    PIELES.forEach((p, i) => {
      s += `<linearGradient id="v2Skin${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.luz}"/><stop offset=".5" stop-color="${p.base}"/><stop offset="1" stop-color="${p.sombra}"/></linearGradient>`;
      s += `<radialGradient id="v2Rubor${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${p.rubor}" stop-opacity=".7"/><stop offset="1" stop-color="${p.rubor}" stop-opacity="0"/></radialGradient>`;
    });
    PELOS.forEach((h, i) => s += `<linearGradient id="v2Hair${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h.luz}"/><stop offset=".45" stop-color="${h.base}"/><stop offset="1" stop-color="${h.sombra}"/></linearGradient>`);
    Object.keys(ROPAS).forEach(k => { const r = ROPAS[k]; s += `<linearGradient id="v2Cl_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r.luz}"/><stop offset=".5" stop-color="${r.base}"/><stop offset="1" stop-color="${r.sombra}"/></linearGradient>`; });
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
  function caraLocal(cfg, pi, hc) {
    const cara = cfg.cara || 'feliz';
    const y0 = -424;
    const browCol = PELOS[hc].sombra;
    const brow = (dy = 0, wide = 0) => `<path d="M${-60 - wide} ${y0 - 36 + dy} Q-46 ${y0 - 47 + dy} ${-32 - wide} ${y0 - 39 + dy}" fill="none" stroke="${browCol}" stroke-width="6.5" stroke-linecap="round" opacity=".75"/><path d="M${32 + wide} ${y0 - 39 + dy} Q46 ${y0 - 47 + dy} ${60 + wide} ${y0 - 36 + dy}" fill="none" stroke="${browCol}" stroke-width="6.5" stroke-linecap="round" opacity=".75"/>`;
    let ojos, boca, cejas = brow(), rubor = 1;
    if (cara === 'risa') {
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

  function cabezaLocal(cfg) {
    const pi = (cfg.piel | 0) % 6, hc = (cfg.colorPelo | 0) % PELOS.length;
    const hair = HAIR[ESTILOS_PELO[cfg.pelo] || 'bob'] || HAIR.bob;
    return `<g class="pelo-atras">${hair.atras(hc)}</g>
      <circle cx="-124" cy="-420" r="24" fill="${sk(pi)}"/><circle cx="-127" cy="-420" r="11" fill="${PIELES[pi].sombra}" opacity=".5"/>
      <circle cx="124" cy="-420" r="24" fill="${sk(pi)}"/><circle cx="127" cy="-420" r="11" fill="${PIELES[pi].sombra}" opacity=".5"/>
      <ellipse cx="0" cy="-422" rx="124" ry="116" fill="${sk(pi)}"/>
      <ellipse cx="-58" cy="-470" rx="40" ry="22" fill="#FFFFFF" opacity=".16" transform="rotate(-24 -58 -470)"/>
      ${caraLocal(cfg, pi, hc)}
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
      <path d="M-58 -170 Q-56 -140 -64 -104 M58 -170 Q56 -140 64 -104" fill="none" stroke="${ROPAS[shortCol].sombra}" stroke-width="8" stroke-linecap="round" opacity=".4"/>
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

  function figuraSVG(cfg, op) {
    op = op || {};
    const pi = (cfg.piel | 0) % 6;
    const estilo = ESTILOS_ROPA.includes(cfg.estiloRopa) ? cfg.estiloRopa : 'camiseta';
    const rk = cfg.ropa || 'coral';
    const RS = ROPAS[rk] || ROPAS.coral;
    const pose = op.pose || 'parado';
    const esVestido = estilo === 'vestido' || estilo === 'princesa';
    const cabeza = `<g class="cabeza">${cabezaLocal(cfg)}</g>`;
    const cuello = `<rect x="-24" y="-326" width="48" height="44" rx="18" fill="${PIELES[pi].sombra}"/>`;

    if (pose === 'sentado') {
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
    return `${detras}${armas}
      <g class="pierna-izq">${P.izq}</g><g class="pierna-der">${P.der}</g>
      ${tronco}${cuello}${cabeza}${manos}`;
  }

  P2.figura = figuraSVG;
  P2.defs = defs;
})();
