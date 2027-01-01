/* Violeta's World — Piloto de dirección de arte: personajes "Toca-like" (SVG modular con sombras, brillos y contorno) */
(function () {
  'use strict';
  const T = '#33243F';
  const SW = 5.5;

  const PAL = {
    pieles: [
      { base: '#FFE0C4', sombra: '#F2BE9A', luz: '#FFF2E4', rubor: '#FF8FA3' },
      { base: '#F8C79E', sombra: '#E3A377', luz: '#FFE4CC', rubor: '#FF8FA3' },
      { base: '#ECA877', sombra: '#CF8453', luz: '#F8C9A1', rubor: '#F0788C' },
      { base: '#CB8757', sombra: '#A9683D', luz: '#E3A87A', rubor: '#E06A7E' },
      { base: '#9A633F', sombra: '#7B4B2D', luz: '#B77E5A', rubor: '#D45E74' },
      { base: '#6C432E', sombra: '#553020', luz: '#8C5E45', rubor: '#C85268' },
    ],
    pelos: [
      { nombre: 'Negro', base: '#352D45', sombra: '#231D30', luz: '#5A4C72', brillo: '#9C8DC4' },
      { nombre: 'Castaño', base: '#7B4A28', sombra: '#5C3419', luz: '#A56C42', brillo: '#E0AC78' },
      { nombre: 'Cobrizo', base: '#E2622C', sombra: '#B5481A', luz: '#F78D57', brillo: '#FFCEA6' },
      { nombre: 'Rubio', base: '#F7C64A', sombra: '#DBA124', luz: '#FFE390', brillo: '#FFF6D2' },
      { nombre: 'Rosa', base: '#FF7FB4', sombra: '#DE5C93', luz: '#FFABCD', brillo: '#FFE3F1' },
      { nombre: 'Turquesa', base: '#25BBB1', sombra: '#179188', luz: '#65E1D7', brillo: '#CCFFFB' },
      { nombre: 'Violeta', base: '#8A6BE0', sombra: '#6848C0', luz: '#B49EF5', brillo: '#EBE2FF' },
      { nombre: 'Lila', base: '#E5DDF6', sombra: '#C6BAE6', luz: '#FFFFFF', brillo: '#FFFFFF' },
    ],
    ropas: {
      coral:  { base: '#FF6B5E', sombra: '#D84A48', luz: '#FF9A8E', brillo: '#FFD3CD' },
      amarillo: { base: '#FFC83D', sombra: '#E09E1C', luz: '#FFE07E', brillo: '#FFF4C9' },
      turquesa: { base: '#2EC4B6', sombra: '#1B9A90', luz: '#70E0D5', brillo: '#CBFFFA' },
      azul:   { base: '#5AB8F0', sombra: '#3693CE', luz: '#94D6F8', brillo: '#DDF4FF' },
      uva:    { base: '#8A6BE0', sombra: '#6647BE', luz: '#B49EF5', brillo: '#EDE5FF' },
      rosa:   { base: '#FF8FB8', sombra: '#DE6694', luz: '#FFB8D2', brillo: '#FFE6F0' },
      verde:  { base: '#74C365', sombra: '#519E44', luz: '#A3DD96', brillo: '#DDF6D5' },
      naranja: { base: '#FF9F43', sombra: '#DD7B20', luz: '#FFC07D', brillo: '#FFE6CC' },
      fucsia: { base: '#FF2E9A', sombra: '#C4146F', luz: '#FF8ACB', brillo: '#FFD9EE' },
      dorado: { base: '#F2C230', sombra: '#C08F12', luz: '#FFE485', brillo: '#FFF6CC' },
      plateado: { base: '#C9D2E0', sombra: '#93A0B8', luz: '#EEF3FA', brillo: '#FFFFFF' },
      negro:  { base: '#3A3149', sombra: '#231C2F', luz: '#665A7F', brillo: '#A99BC8' },
    },
  };

  // ---- definiciones globales de gradientes (se insertan una vez en el documento) ----
  function defsGlobales() {
    let s = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>`;
    PAL.pieles.forEach((p, i) => {
      s += `<linearGradient id="pSkin${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.luz}"/><stop offset=".45" stop-color="${p.base}"/><stop offset="1" stop-color="${p.sombra}"/></linearGradient>`;
      s += `<radialGradient id="pRubor${i}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${p.rubor}" stop-opacity=".75"/><stop offset="1" stop-color="${p.rubor}" stop-opacity="0"/></radialGradient>`;
    });
    PAL.pelos.forEach((h, i) => {
      s += `<linearGradient id="pHair${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h.luz}"/><stop offset=".42" stop-color="${h.base}"/><stop offset="1" stop-color="${h.sombra}"/></linearGradient>`;
    });
    Object.keys(PAL.ropas).forEach(k => {
      const r = PAL.ropas[k];
      s += `<linearGradient id="pCloth_${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r.luz}"/><stop offset=".45" stop-color="${r.base}"/><stop offset="1" stop-color="${r.sombra}"/></linearGradient>`;
    });
    s += `<radialGradient id="pSuelo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A8"/><stop offset=".7" stop-color="#FFD45C"/><stop offset="1" stop-color="#E8B23A"/></radialGradient>`;
    s += `</defs></svg>`;
    return s;
  }

  // ---- piezas ----
  function ojo(x, y, tipo, piel) {
    const grad = `<radialGradient id="pIris${x}${y}" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#8B5A44"/><stop offset=".65" stop-color="#3E2A33"/><stop offset="1" stop-color="#241820"/></radialGradient>`;
    if (tipo === 'risa') return `<path d="M${x - 20} ${y + 4} Q${x} ${y - 20} ${x + 20} ${y + 4}" fill="none" stroke="${T}" stroke-width="8.5" stroke-linecap="round"/>`;
    if (tipo === 'guino' && x > 0) return `<path d="M${x - 20} ${y} Q${x} ${y - 20} ${x + 20} ${y}" fill="none" stroke="${T}" stroke-width="8.5" stroke-linecap="round"/>`;
    return `${grad}<ellipse cx="${x}" cy="${y}" rx="21" ry="26" fill="#2A1E30"/>
      <ellipse cx="${x}" cy="${y + 5}" rx="15" ry="17" fill="url(#pIris${x}${y})"/>
      <circle cx="${x}" cy="${y + 8}" r="8" fill="#1A111E"/>
      <circle cx="${x - 7}" cy="${y - 9}" r="7" fill="#fff"/><circle cx="${x + 8}" cy="${y + 9}" r="3.6" fill="#fff" opacity=".85"/>
      <path d="M${x - 21} ${y - 12} Q${x - 10} ${y - 31} ${x + 8} ${y - 29}" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round"/>`;
  }

  function caraSVG(cfg, P) {
    const cara = cfg.cara || 'feliz';
    const y0 = -424;
    let boca;
    if (cara === 'risa') boca = `<path d="M-30 ${y0 + 36} Q0 ${y0 + 52} 30 ${y0 + 36} Q24 ${y0 + 82} 0 ${y0 + 84} Q-24 ${y0 + 82} -30 ${y0 + 36} Z" fill="#6A2238" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/><path d="M-12 ${y0 + 72} Q0 ${y0 + 58} 12 ${y0 + 72} Q6 ${y0 + 84} 0 ${y0 + 84} Q-6 ${y0 + 84} -12 ${y0 + 72} Z" fill="#FF7E97"/>`;
    else if (cara === 'guino') boca = `<path d="M-26 ${y0 + 46} Q0 ${y0 + 80} 28 ${y0 + 42}" fill="none" stroke="${T}" stroke-width="7.5" stroke-linecap="round"/>`;
    else boca = `<path d="M-28 ${y0 + 42} Q0 ${y0 + 76} 28 ${y0 + 42}" fill="none" stroke="${T}" stroke-width="7.5" stroke-linecap="round"/>`;
    const cejas = cara === 'risa' ? `<path d="M-66 ${y0 - 40} Q-48 ${y0 - 52} -30 ${y0 - 43}" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round"/><path d="M30 ${y0 - 43} Q48 ${y0 - 52} 66 ${y0 - 40}" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round"/>`
      : `<path d="M-64 ${y0 - 44} Q-48 ${y0 - 53} -32 ${y0 - 46}" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round"/><path d="M32 ${y0 - 46} Q48 ${y0 - 53} 64 ${y0 - 44}" fill="none" stroke="${T}" stroke-width="6" stroke-linecap="round"/>`;
    return `
      <ellipse cx="-84" cy="${y0 + 26}" rx="27" ry="17" fill="url(#pRubor${cfg.piel})"/>
      <ellipse cx="84" cy="${y0 + 26}" rx="27" ry="17" fill="url(#pRubor${cfg.piel})"/>
      ${cejas}
      ${ojo(-46, y0, cara, P)}${ojo(46, y0, cara, P)}
      <path d="M-7 ${y0 + 18} Q0 ${y0 + 25} 7 ${y0 + 18}" fill="none" stroke="${P.sombra}" stroke-width="5" stroke-linecap="round"/>
      ${boca}`;
  }

  // ---- peinados (atrás y frente) ----
  const HAIR = {
    bob: {
      atras: h => `<path d="M-136 -440 C-150 -560 -60 -600 0 -600 C60 -600 150 -560 136 -440 C150 -390 152 -348 138 -318 C128 -300 112 -296 104 -312 L-104 -312 C-112 -296 -128 -300 -138 -318 C-152 -348 -150 -390 -136 -440 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C110 -492 96 -500 82 -502 C72 -476 54 -462 36 -466 C24 -476 18 -486 16 -494 C4 -472 -16 -458 -36 -460 C-50 -462 -60 -474 -64 -486 C-78 -466 -100 -460 -126 -470 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-74 -540 Q-40 -572 8 -574" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="12" stroke-linecap="round" opacity=".8"/>
        <path d="M-96 -508 Q-70 -500 -50 -510 M50 -512 Q76 -506 100 -518" fill="none" stroke="${PAL.pelos[h].sombra}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
    },
    largo: {
      atras: h => `<path d="M-140 -440 C-156 -566 -60 -604 0 -604 C60 -604 156 -566 140 -440 C160 -360 176 -270 158 -196 C150 -160 132 -140 118 -150 C112 -176 108 -196 104 -214 L-104 -214 C-108 -196 -112 -176 -118 -150 C-132 -140 -150 -160 -158 -196 C-176 -270 -160 -360 -140 -440 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-136 -330 Q-150 -260 -140 -190 M136 -330 Q150 -260 140 -190" fill="none" stroke="${PAL.pelos[h].luz}" stroke-width="9" stroke-linecap="round" opacity=".55"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C112 -506 92 -524 68 -532 C44 -544 14 -538 -4 -514 C-26 -540 -60 -544 -86 -524 C-104 -512 -116 -494 -126 -470 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-84 -540 Q-40 -578 20 -572" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="12" stroke-linecap="round" opacity=".85"/>
        <path d="M-104 -498 Q-86 -520 -58 -522 M40 -524 Q66 -526 90 -506" fill="none" stroke="${PAL.pelos[h].sombra}" stroke-width="7" stroke-linecap="round" opacity=".6"/>`,
    },
    coletas: {
      atras: h => `
        <g transform="rotate(-18 -120 -470)"><path d="M-172 -488 C-224 -470 -236 -392 -206 -336 C-192 -310 -160 -314 -156 -344 C-150 -380 -158 -420 -128 -444 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-196 -440 Q-214 -396 -196 -356" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>
        <g transform="rotate(18 120 -470)"><path d="M172 -488 C224 -470 236 -392 206 -336 C192 -310 160 -314 156 -344 C150 -380 158 -420 128 -444 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M196 -440 Q214 -396 196 -356" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="9" stroke-linecap="round" opacity=".7"/></g>
        <path d="M-140 -440 C-156 -560 -60 -600 0 -600 C60 -600 156 -560 140 -440 C118 -400 102 -360 100 -318 L-100 -318 C-102 -360 -118 -400 -140 -440 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 C112 -506 92 -524 70 -532 C56 -548 30 -552 14 -540 C-8 -554 -46 -552 -72 -534 C-96 -520 -114 -498 -126 -470 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-56 -546 Q-12 -574 36 -562" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="11" stroke-linecap="round" opacity=".85"/>
        <ellipse cx="-140" cy="-474" rx="16" ry="22" fill="#FFC83D" stroke="${T}" stroke-width="4.5" transform="rotate(-18 -140 -474)"/><ellipse cx="140" cy="-474" rx="16" ry="22" fill="#FFC83D" stroke="${T}" stroke-width="4.5" transform="rotate(18 140 -474)"/>`,
    },
    trenzas: {
      atras: h => {
        const lado = dir => {
          let s = '';
          const seg = [[-150, -300, 26, 30], [-160, -250, 25, 29], [-154, -200, 24, 28], [-162, -152, 22, 26], [-156, -108, 20, 24]];
          seg.forEach((c, i) => { const x = dir < 0 ? c[0] : -c[0]; s += `<ellipse cx="${x}" cy="${c[1]}" rx="${c[2]}" ry="${c[3]}" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" transform="rotate(${i % 2 ? 14 : -14} ${x} ${c[1]})"/><path d="M${x - 10} ${c[1] - 6} q8 12 18 6" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`; });
          const xb = dir < 0 ? -156 : 156;
          s += `<path d="M${xb} -86 Q${xb + 4 * -dir} -60 ${xb} -44" fill="none" stroke="${T}" stroke-width="16" stroke-linecap="round"/><path d="M${xb} -86 Q${xb + 4 * -dir} -60 ${xb} -44" fill="none" stroke="#FFC83D" stroke-width="9" stroke-linecap="round"/>`;
          return s;
        };
        return lado(-1) + lado(1) + `<path d="M-138 -450 C-152 -562 -60 -600 0 -600 C60 -600 152 -562 138 -450 C130 -400 116 -360 104 -330 L-104 -330 C-116 -360 -130 -400 -138 -450 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>`;
      },
      frente: h => `<path d="M-126 -470 C-122 -566 -56 -594 0 -594 C56 -594 122 -566 126 -470 L108 -474 C96 -462 82 -462 70 -474 C58 -462 42 -462 30 -474 C16 -460 0 -460 -12 -474 C-26 -462 -42 -462 -54 -474 C-68 -462 -84 -462 -96 -474 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-70 -538 Q-30 -572 22 -568" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="11" stroke-linecap="round" opacity=".85"/>`,
    },
    chongos: {
      atras: h => `<circle cx="-116" cy="-560" r="50" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}"/><circle cx="116" cy="-560" r="50" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}"/>
        <path d="M-138 -572 Q-124 -596 -100 -592 M94 -592 Q118 -596 134 -572" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="10" stroke-linecap="round" opacity=".8"/>
        <path d="M-134 -442 C-148 -556 -60 -596 0 -596 C60 -596 148 -556 134 -442 C122 -404 110 -368 104 -330 L-104 -330 C-110 -368 -122 -404 -134 -442 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-124 -466 C-122 -564 -56 -592 0 -592 C56 -592 122 -564 124 -466 L106 -472 C94 -460 80 -460 68 -472 C56 -460 40 -460 28 -472 C16 -458 0 -458 -12 -472 C-26 -460 -42 -460 -54 -472 C-68 -460 -84 -460 -96 -472 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-68 -536 Q-28 -570 24 -566" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="11" stroke-linecap="round" opacity=".85"/>`,
    },
    corto: {
      atras: h => `<path d="M-134 -446 C-150 -560 -60 -604 0 -604 C60 -604 150 -560 134 -446 C128 -420 118 -400 108 -388 L-108 -388 C-118 -400 -128 -420 -134 -446 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>`,
      frente: h => `<path d="M-128 -464 C-126 -566 -54 -600 4 -600 C22 -600 34 -590 44 -576 C60 -592 92 -590 110 -566 C124 -546 128 -504 126 -464 C116 -494 100 -508 80 -512 C60 -516 42 -506 28 -490 C20 -504 6 -514 -10 -514 C-28 -514 -44 -500 -56 -484 C-74 -496 -100 -488 -128 -464 Z" fill="url(#pHair${h})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-78 -548 Q-36 -580 26 -574" fill="none" stroke="${PAL.pelos[h].brillo}" stroke-width="12" stroke-linecap="round" opacity=".85"/>
        <path d="M-92 -502 Q-70 -510 -50 -500 M52 -500 Q76 -496 96 -508" fill="none" stroke="${PAL.pelos[h].sombra}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`,
    },
  };

  // ---- accesorios ----
  function extraSVG(cfg) {
    const ex = cfg.extra || 'ninguno';
    if (ex === 'lazo') return `<g transform="translate(104 -562) rotate(16)">
      <path d="M-4 8 C-24 -30 -66 -36 -62 0 C-58 32 -24 32 -4 8 Z" fill="#FF6B8B" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M4 8 C24 -30 66 -36 62 0 C58 32 24 32 4 8 Z" fill="#FF6B8B" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-44 -6 Q-30 -16 -16 -4 M44 -6 Q30 -16 16 -4" fill="none" stroke="#FFC3D6" stroke-width="7" stroke-linecap="round"/>
      <rect x="-13" y="-10" width="26" height="36" rx="12" fill="#E8507E" stroke="${T}" stroke-width="${SW}"/><circle cy="8" r="6" fill="#FFC3D6" opacity=".8"/></g>`;
    if (ex === 'flor') return `<g transform="translate(-104 -548)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-22" rx="15" ry="22" fill="#FF8FB8" stroke="${T}" stroke-width="4.5" transform="rotate(${a})"/>`).join('')}<circle r="13" fill="#FFC83D" stroke="${T}" stroke-width="4.5"/><circle r="5" fill="#FFE9A8"/></g>`;
    if (ex === 'auriculares') return `<g><path d="M-132 -436 Q-136 -616 0 -620 Q136 -616 132 -436" fill="none" stroke="${T}" stroke-width="30" stroke-linecap="round"/><path d="M-132 -436 Q-136 -616 0 -620 Q136 -616 132 -436" fill="none" stroke="#8A6BE0" stroke-width="19" stroke-linecap="round"/><path d="M-100 -556 Q-70 -598 -20 -606" fill="none" stroke="#C9B6FF" stroke-width="6" stroke-linecap="round" opacity=".9"/>
      <rect x="-164" y="-470" width="54" height="86" rx="26" fill="#FF8FB8" stroke="${T}" stroke-width="${SW}"/><rect x="110" y="-470" width="54" height="86" rx="26" fill="#FF8FB8" stroke="${T}" stroke-width="${SW}"/><rect x="-148" y="-450" width="16" height="46" rx="8" fill="#FFD3E3"/><rect x="132" y="-450" width="16" height="46" rx="8" fill="#FFD3E3"/></g>`;
    if (ex === 'corona') return `<g transform="translate(0 -604)"><path d="M-74 22 L-86 -26 L-46 -2 L0 -42 L46 -2 L86 -26 L74 22 Z" fill="#FFC83D" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/><rect x="-76" y="12" width="152" height="20" rx="9" fill="#FFDB6E" stroke="${T}" stroke-width="${SW}"/><circle cx="-44" cy="4" r="7" fill="#FF6B8B"/><circle cx="0" cy="4" r="8" fill="#2EC4B6"/><circle cx="44" cy="4" r="7" fill="#8A6BE0"/></g>`;
    if (ex === 'vincha') return `<g><path d="M-116 -486 Q0 -592 116 -486" fill="none" stroke="${T}" stroke-width="26" stroke-linecap="round"/><path d="M-116 -486 Q0 -592 116 -486" fill="none" stroke="#FF6FA5" stroke-width="16" stroke-linecap="round" stroke-dasharray="18 9"/><path d="M0 -566 L9 -544 L32 -542 L15 -528 L20 -506 L0 -518 L-20 -506 L-15 -528 L-32 -542 L-9 -544 Z" fill="#FFC83D" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
    return '';
  }

  // ---- ropa (torso, mangas, piernas) ----
  function calzado(accent, z = 0) {
    // zapatilla con suela de color
    return `<g transform="translate(0 ${z})">
      <path d="M-44 2 C-48 -22 -34 -36 -12 -38 C8 -40 20 -28 34 -18 C50 -12 58 -2 56 12 L-40 12 C-46 12 -46 8 -44 2 Z" fill="#FFFDF8" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-24 -22 Q-4 -14 14 -16" fill="none" stroke="#E4DCEF" stroke-width="6" stroke-linecap="round"/>
      <path d="M-46 8 H58 Q58 30 38 30 H-32 Q-48 30 -46 8 Z" fill="${accent}" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-24 -8 Q-8 -2 10 -4" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="-8" cy="-22" rx="12" ry="6" fill="#fff" opacity=".9"/></g>`;
  }
  function mano(x, y, P, dir) {
    return `<circle cx="${x}" cy="${y}" r="27" fill="url(#pSkin${P.i})" stroke="${T}" stroke-width="${SW}"/><circle cx="${x + dir * 20}" cy="${y + 6}" r="11" fill="${P.base}" stroke="${T}" stroke-width="${SW}"/>`;
  }
  function brazo(x1, y1, x2, y2, x3, y3, P, mangaHasta, ropa) {
    // hombro -> codo -> mano; manga según ropa (0 = sin manga, 1 = corta, 2 = larga)
    let s = `<path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" fill="none" stroke="${T}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}" fill="none" stroke="url(#pSkin${P.i})" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (mangaHasta === 1) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      s += `<path d="M${x1} ${y1} L${mx} ${my}" fill="none" stroke="${T}" stroke-width="68" stroke-linecap="round"/><path d="M${x1} ${y1} L${mx} ${my}" fill="none" stroke="url(#pCloth_${ropa})" stroke-width="56" stroke-linecap="round"/>`;
    } else if (mangaHasta === 2) {
      s += `<path d="M${x1} ${y1} L${x2} ${y2} L${x3 - (x3 - x2) * 0.18} ${y3 - (y3 - y2) * 0.18}" fill="none" stroke="${T}" stroke-width="68" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1} ${y1} L${x2} ${y2} L${x3 - (x3 - x2) * 0.18} ${y3 - (y3 - y2) * 0.18}" fill="none" stroke="url(#pCloth_${ropa})" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    return s;
  }

  function cuerpoSVG(cfg, P, R) {
    const estilo = cfg.estilo || 'vestido';
    const rk = cfg.ropa || 'coral';
    const C = `url(#pCloth_${rk})`;
    const RS = PAL.ropas[rk];
    // piernas
    let piernas = `<path d="M-46 -150 L-48 -44" fill="none" stroke="${T}" stroke-width="68" stroke-linecap="round"/><path d="M46 -150 L48 -44" fill="none" stroke="${T}" stroke-width="68" stroke-linecap="round"/>
      <path d="M-46 -150 L-48 -44" fill="none" stroke="url(#pSkin${P.i})" stroke-width="56" stroke-linecap="round"/><path d="M46 -150 L48 -44" fill="none" stroke="url(#pSkin${P.i})" stroke-width="56" stroke-linecap="round"/>
      <path d="M-62 -52 H-34 M34 -52 H62" stroke="#FFFDF8" stroke-width="22" stroke-linecap="round" opacity=".9"/>`;
    let s = '';
    if (estilo === 'vestido' || estilo === 'princesa') {
      // vestido: falda con vuelo, cintura, mangas abullonadas
      s += piernas;
      // falda
      s += `<path d="M-74 -206 C-112 -160 -140 -104 -132 -78 C-92 -56 92 -56 132 -78 C140 -104 112 -160 74 -206 Z" fill="${C}" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-96 -128 C-60 -140 60 -140 96 -128" fill="none" stroke="${RS.luz}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <path d="M-44 -196 C-58 -150 -68 -110 -66 -84 M0 -198 V-72 M44 -196 C58 -150 68 -110 66 -84" fill="none" stroke="${RS.sombra}" stroke-width="7" stroke-linecap="round" opacity=".6"/>
        <path d="M-132 -78 C-92 -58 92 -58 132 -78 L136 -64 C94 -44 -94 -44 -136 -64 Z" fill="${RS.sombra}" opacity=".85"/>`;
      // torso
      s += `<path d="M-76 -304 C-92 -300 -96 -282 -94 -262 L-80 -200 H80 L94 -262 C96 -282 92 -300 76 -304 Z" fill="${C}" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-70 -292 Q0 -266 70 -292" fill="none" stroke="${RS.luz}" stroke-width="9" stroke-linecap="round" opacity=".75"/>
        <rect x="-82" y="-214" width="164" height="24" rx="12" fill="${RS.sombra}" stroke="${T}" stroke-width="${SW}"/>
        <path d="M-16 -190 L0 -172 L16 -190 L8 -206 H-8 Z" fill="${RS.luz}" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-198" r="9" fill="${RS.base}" stroke="${T}" stroke-width="4"/>`;
      // mangas abullonadas
      s += `<circle cx="-102" cy="-276" r="38" fill="${C}" stroke="${T}" stroke-width="${SW}"/><circle cx="102" cy="-276" r="38" fill="${C}" stroke="${T}" stroke-width="${SW}"/>
        <path d="M-122 -292 Q-108 -306 -90 -302 M90 -302 Q108 -306 122 -292" fill="none" stroke="${RS.luz}" stroke-width="7" stroke-linecap="round" opacity=".85"/>`;
      // brazos (debajo de las mangas)
      s = s.replace('', '');
      return { piernas: s, brazos: '' };
    }
    // camiseta / chaqueta / deportivo
    s += `<path d="M-86 -300 C-98 -292 -100 -270 -96 -246 L-84 -162 C-60 -150 60 -150 84 -162 L96 -246 C100 -270 98 -292 86 -300 Z" fill="${C}" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-78 -286 Q0 -262 78 -286" fill="none" stroke="${RS.luz}" stroke-width="9" stroke-linecap="round" opacity=".7"/>
      <path d="M-84 -168 C-56 -158 56 -158 84 -168" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round" opacity=".8"/>`;
    if (estilo === 'camiseta') {
      s += `<path d="M0 -236 l13 26 29 4 -21 20 5 29 -26 -14 -26 14 5 -29 -21 -20 29 -4 Z" fill="#FFF6E6" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>`;
    } else if (estilo === 'chaqueta') {
      s += `<path d="M-10 -300 L-16 -158 M10 -300 L16 -158" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round"/>
        <path d="M0 -296 V-160" stroke="#FFF7E8" stroke-width="6" stroke-dasharray="10 12" stroke-linecap="round"/>
        <path d="M-66 -262 l8 14 15 -2 -6 14 11 10 -15 4 -3 15 -13 -9 -14 8 2 -15 -13 -8 12 -9 -3 -15 Z" fill="#FFE08A" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="0" cy="-230" r="7" fill="#FFE08A" stroke="${T}" stroke-width="4"/><circle cx="0" cy="-196" r="7" fill="#FFE08A" stroke="${T}" stroke-width="4"/>`;
    } else if (estilo === 'deportivo') {
      s += `<path d="M-88 -204 H88" stroke="${RS.sombra}" stroke-width="14" opacity=".9"/><rect x="-16" y="-214" width="32" height="20" rx="8" fill="${RS.luz}" stroke="${T}" stroke-width="4.5"/>
        <path d="M-56 -254 H56" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".9"/>
        <path d="M0 -198 l10 20 22 3 -16 15 4 22 -20 -11 -20 11 4 -22 -16 -15 22 -3 Z" fill="#FFF6E6" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>`;
    }
    // shorts + piernas
    s += `<path d="M-88 -170 C-60 -160 60 -160 88 -170 L96 -104 C80 -96 60 -96 46 -100 L34 -136 L-34 -136 L-46 -100 C-60 -96 -80 -96 -96 -104 Z" fill="${estilo === 'deportivo' ? C : 'url(#pCloth_azul)'}" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
      <path d="M-84 -150 H84" stroke="${T}" stroke-width="0"/>` + piernas;
    return s;
  }

  // ---- personaje completo ----
  function figura(cfg, op) {
    op = op || {};
    const P = Object.assign({ i: cfg.piel }, PAL.pieles[cfg.piel]);
    const hair = HAIR[cfg.pelo] || HAIR.bob;
    const estilo = cfg.estilo || 'vestido';
    const rk = cfg.ropa || 'coral';
    const RS = PAL.ropas[rk];
    const esVestido = (estilo === 'vestido' || estilo === 'princesa');
    const mangaLarga = (estilo === 'chaqueta' || estilo === 'deportivo');
    const pose = op.pose || 'parado';

    // puntos del brazo [hombro x,y, codo x,y, mano x,y] según la pose
    const bI = [-98, -258, -124, -212, -128, -162];
    const bD = [98, -258, 124, -212, 128, -162];
    if (pose === 'saludando') { bD[0] = 100; bD[1] = -256; bD[2] = 176; bD[3] = -320; bD[4] = 216; bD[5] = -378; }
    if (pose === 'cadera') { bI[2] = -138; bI[3] = -226; bI[4] = -104; bI[5] = -184; }
    const sh = esVestido ? 0 : (mangaLarga ? 2 : 1);
    const armas = brazo(bI[0], bI[1], bI[2], bI[3], bI[4], bI[5], P, sh, rk) + brazo(bD[0], bD[1], bD[2], bD[3], bD[4], bD[5], P, sh, rk);

    const cabeza = `
      <g class="pelo-atras">${hair.atras(cfg.colorPelo)}</g>
      <ellipse cx="-132" cy="-420" rx="26" ry="32" fill="url(#pSkin${P.i})" stroke="${T}" stroke-width="${SW}"/><ellipse cx="132" cy="-420" rx="26" ry="32" fill="url(#pSkin${P.i})" stroke="${T}" stroke-width="${SW}"/>
      <path d="M-132 -424 q6 8 14 2 M132 -424 q-6 8 -14 2" fill="none" stroke="${P.sombra}" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="0" cy="-428" rx="130" ry="124" fill="url(#pSkin${P.i})" stroke="${T}" stroke-width="${SW}"/>
      ${caraSVG(cfg, P)}
      <g class="pelo-frente">${hair.frente(cfg.colorPelo)}</g>
      ${extraSVG(cfg)}`;
    const cuello = `<rect x="-26" y="-322" width="52" height="42" rx="16" fill="${P.sombra}" stroke="${T}" stroke-width="${SW}"/>`;
    const sombraPiso = op.sombra === false ? '' : `<ellipse cx="0" cy="24" rx="150" ry="26" fill="#2A1638" opacity=".16"/>`;

    let tronco = '';
    if (esVestido) {
      tronco = `
        <path d="M-46 -150 L-48 -44 M46 -150 L48 -44" fill="none" stroke="${T}" stroke-width="68" stroke-linecap="round"/>
        <path d="M-46 -150 L-48 -44 M46 -150 L48 -44" fill="none" stroke="url(#pSkin${P.i})" stroke-width="56" stroke-linecap="round"/>
        <path d="M-26 -52 H-70 M26 -52 H70" stroke="#FFFDF8" stroke-width="20" stroke-linecap="round"/>
        <g transform="translate(-52 -18)">${calzado(RS.sombra)}</g><g transform="translate(52 -18) scale(-1 1)">${calzado(RS.sombra)}</g>
        <path d="M-74 -206 C-112 -160 -140 -104 -132 -78 C-92 -56 92 -56 132 -78 C140 -104 112 -160 74 -206 Z" fill="url(#pCloth_${rk})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-98 -126 C-60 -138 60 -138 98 -126" fill="none" stroke="${RS.luz}" stroke-width="10" stroke-linecap="round" opacity=".7"/>
        <path d="M-44 -196 C-58 -150 -68 -110 -66 -88 M0 -200 V-76 M44 -196 C58 -150 68 -110 66 -88" fill="none" stroke="${RS.sombra}" stroke-width="7" stroke-linecap="round" opacity=".55"/>
        <path d="M-132 -78 C-92 -58 92 -58 132 -78 L137 -62 C94 -42 -94 -42 -137 -62 Z" fill="${RS.sombra}" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-96 -92 q12 10 24 4 M-46 -84 q12 10 24 4 M10 -82 q12 10 24 4 M66 -90 q12 10 24 4" fill="none" stroke="#FFF6E6" stroke-width="6" stroke-linecap="round" opacity=".85"/>
        <path d="M-76 -304 C-92 -300 -96 -282 -94 -262 L-80 -200 H80 L94 -262 C96 -282 92 -300 76 -304 Z" fill="url(#pCloth_${rk})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-60 -294 Q0 -272 60 -294" fill="none" stroke="#FFF6E6" stroke-width="10" stroke-linecap="round" opacity=".9"/>
        <path d="M-70 -292 Q0 -266 70 -292" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".6"/>
        <rect x="-86" y="-216" width="172" height="26" rx="13" fill="${RS.sombra}" stroke="${T}" stroke-width="${SW}"/>
        <path d="M-18 -190 L0 -168 L18 -190 L9 -208 H-9 Z" fill="${RS.luz}" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-197" r="9" fill="${RS.base}" stroke="${T}" stroke-width="4"/>
        <circle cx="-100" cy="-272" r="40" fill="url(#pCloth_${rk})" stroke="${T}" stroke-width="${SW}"/><circle cx="100" cy="-272" r="40" fill="url(#pCloth_${rk})" stroke="${T}" stroke-width="${SW}"/>
        <path d="M-122 -290 Q-106 -306 -86 -300 M86 -300 Q106 -306 122 -290" fill="none" stroke="${RS.luz}" stroke-width="7" stroke-linecap="round" opacity=".85"/>
        <path d="M-112 -252 Q-100 -246 -88 -254 M88 -254 Q100 -246 112 -252" fill="none" stroke="${RS.sombra}" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;
    } else {
      const shortCol = estilo === 'deportivo' ? rk : 'azul';
      tronco = `
        <path d="M-46 -150 L-48 -44 M46 -150 L48 -44" fill="none" stroke="${T}" stroke-width="68" stroke-linecap="round"/>
        <path d="M-46 -150 L-48 -44 M46 -150 L48 -44" fill="none" stroke="url(#pSkin${P.i})" stroke-width="56" stroke-linecap="round"/>
        <path d="M-26 -52 H-70 M26 -52 H70" stroke="#FFFDF8" stroke-width="20" stroke-linecap="round"/>
        <g transform="translate(-52 -18)">${calzado(RS.sombra)}</g><g transform="translate(52 -18) scale(-1 1)">${calzado(RS.sombra)}</g>
        <path d="M-88 -176 C-60 -166 60 -166 88 -176 L94 -104 C78 -96 60 -96 44 -100 L34 -136 L-34 -136 L-44 -100 C-60 -96 -78 -96 -94 -104 Z" fill="url(#pCloth_${shortCol})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-60 -170 Q-58 -140 -66 -102 M60 -170 Q58 -140 66 -102" fill="none" stroke="${PAL.ropas[shortCol].sombra}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
        <path d="M-86 -300 C-98 -292 -100 -270 -96 -246 L-84 -162 C-60 -150 60 -150 84 -162 L96 -246 C100 -270 98 -292 86 -300 Z" fill="url(#pCloth_${rk})" stroke="${T}" stroke-width="${SW}" stroke-linejoin="round"/>
        <path d="M-78 -286 Q0 -260 78 -286" fill="none" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".65"/>
        <path d="M-84 -170 C-56 -158 56 -158 84 -170" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round" opacity=".85"/>
        <path d="M-50 -298 Q0 -274 50 -298" fill="none" stroke="${RS.sombra}" stroke-width="9" stroke-linecap="round"/>`;
      if (estilo === 'camiseta') {
        tronco += `<path d="M0 -238 l15 30 33 5 -24 23 6 33 -30 -16 -30 16 6 -33 -24 -23 33 -5 Z" fill="#FFF6E6" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>`;
      } else if (estilo === 'chaqueta') {
        tronco += `<path d="M-10 -300 L-16 -160 M10 -300 L16 -160" fill="none" stroke="${RS.sombra}" stroke-width="10" stroke-linecap="round"/>
          <path d="M0 -292 V-164" stroke="#FFF7E8" stroke-width="6" stroke-dasharray="10 12" stroke-linecap="round"/>
          <path d="M-64 -262 l9 15 16 -2 -6 15 12 11 -16 4 -4 16 -14 -10 -15 9 3 -16 -14 -9 13 -9 -3 -16 Z" fill="#FFE08A" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="0" cy="-232" r="7" fill="#FFE08A" stroke="${T}" stroke-width="4"/><circle cx="0" cy="-198" r="7" fill="#FFE08A" stroke="${T}" stroke-width="4"/>`;
      } else if (estilo === 'deportivo') {
        tronco += `<path d="M-90 -206 H90" stroke="${RS.sombra}" stroke-width="15" opacity=".9"/><rect x="-18" y="-216" width="36" height="22" rx="9" fill="${RS.luz}" stroke="${T}" stroke-width="4.5"/>
          <path d="M-56 -256 H56" stroke="${RS.luz}" stroke-width="8" stroke-linecap="round" opacity=".9"/>
          <path d="M0 -200 l11 22 24 3 -17 16 4 24 -22 -12 -22 12 4 -24 -17 -16 24 -3 Z" fill="#FFF6E6" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>`;
      }
    }

    const manos = mano(bI[4], bI[5], P, pose === 'cadera' ? 1 : -1) + mano(bD[4], bD[5], P, 1);
    return `${sombraPiso}${armas}${tronco}${cuello}${cabeza}${manos}`;
  }

  window.PILOTO = { PAL, defsGlobales, figura };
})();
