/* Violeta's World — Piloto de dirección de arte: sala "Escuela" con perspectiva 3/4, luz y materiales */
(function () {
  'use strict';
  const T = '#3A2A45';

  // proyección del piso: wx ∈ [-1, 1] (izq→der), wz ∈ [0, 1] (fondo→frente)
  function P(wx, wz) { return { x: 800 + wx * (640 + 170 * wz), y: 500 + 400 * wz, s: 0.80 + 0.30 * wz }; }

  function defs() {
    return `<defs>
      <linearGradient id="eWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EA"/><stop offset="1" stop-color="#FBE7C6"/></linearGradient>
      <linearGradient id="eFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDC592"/><stop offset=".5" stop-color="#E3B57E"/><stop offset="1" stop-color="#D6A268"/></linearGradient>
      <linearGradient id="eWain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0CDA0"/><stop offset="1" stop-color="#DDAE78"/></linearGradient>
      <linearGradient id="eSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD8FF"/><stop offset=".7" stop-color="#D6F1FF"/><stop offset="1" stop-color="#FFF6D8"/></linearGradient>
      <linearGradient id="eBoard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F7C60"/><stop offset="1" stop-color="#225B47"/></linearGradient>
      <linearGradient id="eWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8BC86"/><stop offset="1" stop-color="#C58C55"/></linearGradient>
      <linearGradient id="eCoral" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A8E"/><stop offset="1" stop-color="#E5544E"/></linearGradient>
      <linearGradient id="eRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A7A"/><stop offset="1" stop-color="#D8403F"/></linearGradient>
      <linearGradient id="eTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FE0D5"/><stop offset="1" stop-color="#1E9C90"/></linearGradient>
      <linearGradient id="eGlobe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9BE0FF"/><stop offset=".6" stop-color="#4FA9EE"/><stop offset="1" stop-color="#2C7BC9"/></linearGradient>
      <linearGradient id="ePuff" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE1D6"/><stop offset="1" stop-color="#2AA79B"/></linearGradient>
      <linearGradient id="eLight" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C9" stop-opacity=".55"/><stop offset="1" stop-color="#FFF6C9" stop-opacity="0"/></linearGradient>
      <radialGradient id="eVign" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#2A1638" stop-opacity="0"/><stop offset="1" stop-color="#2A1638" stop-opacity=".18"/></radialGradient>
      <clipPath id="eFloorClip"><path d="M150 500 H1450 L1650 900 H-50 Z"/></clipPath>
      <clipPath id="eVentanaClip"><rect x="66" y="74" width="224" height="316" rx="108"/></clipPath>
    </defs>`;
  }

  // ---------------------------------------------------------------- pared y piso
  function fondo() {
    let s = `<rect width="1600" height="900" fill="url(#eWall)"/>`;
    // estrellitas tenues en la pared
    let st = '';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 16; c++) { const x = 60 + c * 104 + (r % 2 ? 52 : 0), y = 46 + r * 92; st += `<path d="M${x} ${y - 9} l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z"/>`; }
    s += `<g fill="#F7E2BC" opacity=".8">${st}</g>`;
    // zócalo de madera (bastidor inferior)
    s += `<rect x="0" y="392" width="1600" height="14" fill="#F6D8AE"/><rect x="0" y="404" width="1600" height="100" fill="url(#eWain)"/>`;
    let tablas = '';
    for (let x = 23; x < 1600; x += 46) tablas += `<path d="M${x} 410 V500" stroke="#C8955F" stroke-width="4" opacity=".55"/>`;
    s += tablas + `<rect x="0" y="496" width="1600" height="12" fill="#B9834B"/>`;
    // piso en perspectiva
    s += `<path d="M150 500 H1450 L1650 900 H-50 Z" fill="url(#eFloor)"/>`;
    let juntas = '';
    for (let k = 1; k <= 7; k++) { const y = 500 + 400 * Math.pow(k / 7, 1.55); juntas += `<path d="M-50 ${y.toFixed(1)} H1650" stroke="#C18A52" stroke-width="${(2.5 + k * 0.7).toFixed(1)}" opacity=".6"/>`; }
    for (let i = -10; i <= 10; i++) { const xb = 800 + i * 128; const xt = 800 + (xb - 800) * (640 / 800); juntas += `<path d="M${xt.toFixed(1)} 500 L${xb} 900" stroke="#C18A52" stroke-width="3" opacity=".28"/>`; }
    s += `<g clip-path="url(#eFloorClip)">${juntas}</g>`;
    // luces y sombras de ambiente
    s += `<path d="M660 560 L960 640 L700 900 L120 900 Z" fill="url(#eLight)" opacity=".85"/>`;
    s += `<rect x="0" y="0" width="1600" height="900" fill="url(#eVign)"/>`;
    return s;
  }

  // ---------------------------------------------------------------- pared: ventana, pizarrón, reloj, cartelera, lámina
  function ventana() {
    return `<g>
      <rect x="56" y="64" width="244" height="336" rx="120" fill="#FFFDF8" stroke="${T}" stroke-width="7"/>
      <g clip-path="url(#eVentanaClip)">
        <rect x="66" y="74" width="224" height="316" fill="url(#eSky)"/>
        <circle cx="244" cy="128" r="30" fill="#FFE08A"/><circle cx="244" cy="128" r="44" fill="#FFE08A" opacity=".35"/>
        <g fill="#FFFFFF" opacity=".95"><ellipse cx="130" cy="150" rx="34" ry="16"/><circle cx="118" cy="140" r="16"/><circle cx="142" cy="136" r="20"/><ellipse cx="206" cy="196" rx="26" ry="12"/><circle cx="198" cy="188" r="12"/><circle cx="216" cy="186" r="14"/></g>
        <path d="M66 330 Q130 270 190 304 T330 300 V400 H66 Z" fill="#9FDB92"/>
        <path d="M66 356 Q150 316 240 338 T330 334 V400 H66 Z" fill="#7DCB71"/>
        <g transform="translate(118 316)"><rect x="-6" y="-26" width="12" height="26" fill="#B9834B"/><path d="M-26 -18 L0 -56 L26 -18 Z" fill="#FF6B5E" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><rect x="-16" y="-22" width="32" height="22" fill="#FFF3D9" stroke="${T}" stroke-width="4"/></g>
        <g transform="translate(250 330)"><rect x="-5" y="-22" width="10" height="22" fill="#B9834B"/><circle cx="0" cy="-34" r="24" fill="#57B85C"/><circle cx="-14" cy="-24" r="14" fill="#74C96B"/></g>
      </g>
      <path d="M178 74 V400 M66 236 H290" stroke="#FFFDF8" stroke-width="10"/>
      <rect x="56" y="64" width="244" height="336" rx="120" fill="none" stroke="${T}" stroke-width="7"/>
      <rect x="40" y="396" width="276" height="22" rx="10" fill="#F2CC9A" stroke="${T}" stroke-width="6"/>
      <!-- cortinas -->
      <path d="M36 56 H118 Q92 150 110 250 Q126 330 100 420 H60 Q74 300 52 190 Q42 120 36 56 Z" fill="url(#eCoral)" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M320 56 H240 Q266 150 248 250 Q232 330 258 420 H300 Q286 300 306 190 Q314 120 320 56 Z" fill="url(#eCoral)" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M74 90 Q68 180 84 300 M282 90 Q290 180 272 300" fill="none" stroke="#FFC3BA" stroke-width="6" stroke-linecap="round" opacity=".8"/>
      <rect x="26" y="46" width="304" height="18" rx="9" fill="#B9834B" stroke="${T}" stroke-width="6"/>
    </g>`;
  }

  function pizarron(x, y, w, h) {
    return `<g>
      <rect x="${x - 12}" y="${y + h - 8}" width="${w + 24}" height="24" rx="10" fill="#5A3A52" opacity=".18"/>
      <rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="24" fill="#C98F55" stroke="${T}" stroke-width="7"/>
      <rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" rx="16" fill="#F2CC9A"/>
      <rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="10" fill="url(#eBoard)"/>
      <path d="M${x + 18} ${y + 18} H${x + w - 18}" stroke="#8FE0C2" stroke-width="5" opacity=".25" stroke-linecap="round"/>
      <g fill="none" stroke="#FFF8E7" stroke-width="7" stroke-linecap="round" opacity=".9">
        <path d="M${x + 46} ${y + 84} h132"/><path d="M${x + 46} ${y + 122} h92"/><path d="M${x + 160} ${y + 122} h108"/><path d="M${x + 46} ${y + 204} h84"/><path d="M${x + 46} ${y + 240} h150"/>
      </g>
      <text x="${x + 318}" y="${y + 118}" text-anchor="middle" font-size="56" font-weight="800" fill="#FFE08A" stroke="#1D4A3A" stroke-width="9" stroke-linejoin="round" paint-order="stroke">A B C</text>
      <text x="${x + 318}" y="${y + 212}" text-anchor="middle" font-size="50" font-weight="800" fill="#FFB0D0" stroke="#1D4A3A" stroke-width="9" stroke-linejoin="round" paint-order="stroke">1+2=3</text>
      <g transform="translate(${x + w - 66} ${y + 60})" fill="none" stroke="#FFE08A" stroke-width="6" stroke-linecap="round"><circle r="19" fill="#FFE08A"/><path d="M0 -30 V-40 M0 30 V40 M-30 0 H-40 M30 0 H40 M-21 -21 l-7 -7 M21 21 l7 7 M21 -21 l7 -7 M-21 21 l-7 7"/></g>
      <path d="M${x + w - 96} ${y + h - 78} l12 24 26 4 -19 18 5 26 -24 -13 -24 13 5 -26 -19 -18 26 -4 Z" fill="none" stroke="#9FE3FF" stroke-width="6" stroke-linejoin="round"/>
      <rect x="${x - 6}" y="${y + h - 2}" width="${w + 12}" height="20" rx="10" fill="#B9834B" stroke="${T}" stroke-width="6"/>
      <rect x="${x + 58}" y="${y + h - 18}" width="46" height="13" rx="6" fill="#FFFDF8" stroke="${T}" stroke-width="4"/>
      <rect x="${x + 118}" y="${y + h - 18}" width="34" height="13" rx="6" fill="#FF8FB8" stroke="${T}" stroke-width="4"/>
      <rect x="${x + w - 150}" y="${y + h - 24}" width="66" height="22" rx="7" fill="#8A6BE0" stroke="${T}" stroke-width="4"/>
    </g>`;
  }

  function reloj(cx, cy, r) {
    return `<g transform="translate(${cx} ${cy})">
      <circle cx="2" cy="5" r="${r + 6}" fill="#5A3A52" opacity=".18"/>
      <circle r="${r}" fill="#FF6B5E" stroke="${T}" stroke-width="6"/>
      <circle r="${r - 12}" fill="#FFFDF8" stroke="${T}" stroke-width="5"/>
      <g stroke="${T}" stroke-width="5" stroke-linecap="round">${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<path d="M0 ${-(r - 20)} V${-(r - (a % 90 === 0 ? 32 : 26))}" transform="rotate(${a})"/>`).join('')}</g>
      <path d="M0 0 V${-(r - 36)} M0 0 L${(r - 44) * 0.62} ${(r - 44) * 0.42}" stroke="${T}" stroke-width="7" stroke-linecap="round"/>
      <circle r="7" fill="#FFC83D" stroke="${T}" stroke-width="4"/>
    </g>`;
  }

  function cartelera(x, y, w, h) {
    const pin = (px, py, col) => `<circle cx="${px}" cy="${py}" r="7" fill="${col}" stroke="${T}" stroke-width="4"/><circle cx="${px - 2}" cy="${py - 2}" r="2.2" fill="#fff" opacity=".8"/>`;
    return `<g>
      <rect x="${x + 4}" y="${y + 8}" width="${w}" height="${h}" rx="18" fill="#5A3A52" opacity=".16"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#C98F55" stroke="${T}" stroke-width="7"/>
      <rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" rx="10" fill="#E2AE72"/>
      <g opacity=".5" fill="#C9925A">${Array.from({ length: 26 }, (_, i) => `<circle cx="${x + 26 + (i % 7) * 38 + (i % 2 ? 9 : 0)}" cy="${y + 30 + Math.floor(i / 7) * 46}" r="3.4"/>`).join('')}</g>
      <!-- dibujo 1: arcoíris -->
      <g transform="translate(${x + 78} ${y + 92}) rotate(-4)">
        <rect x="-56" y="-52" width="112" height="86" rx="6" fill="#FFFDF8" stroke="${T}" stroke-width="4.5"/>
        ${['#FF6B5E', '#FFC83D', '#74C365', '#5AB8F0', '#8A6BE0'].map((c, i) => `<path d="M${-38 + i * 8} 22 A${38 - i * 8} ${38 - i * 8} 0 0 1 ${38 - i * 8} 22" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`).join('')}
        <circle cx="-40" cy="20" r="10" fill="#FFFDF8" stroke="${T}" stroke-width="4"/><circle cx="40" cy="20" r="10" fill="#FFFDF8" stroke="${T}" stroke-width="4"/>
        ${pin(0, -52, '#E8505B')}
      </g>
      <!-- dibujo 2: gato -->
      <g transform="translate(${x + 196} ${y + 84}) rotate(5)">
        <rect x="-50" y="-48" width="100" height="86" rx="6" fill="#FFE9F0" stroke="${T}" stroke-width="4.5"/>
        <path d="M-26 10 L-30 -26 L-8 -12 Q0 -16 8 -12 L30 -26 L26 10 Q26 28 0 28 Q-26 28 -26 10 Z" fill="#FF9F43" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="-10" cy="2" r="3.6" fill="${T}"/><circle cx="10" cy="2" r="3.6" fill="${T}"/><path d="M-4 10 L4 10 L0 15 Z" fill="#E8505B"/><path d="M0 15 q-6 6 -11 2 M0 15 q6 6 11 2" fill="none" stroke="${T}" stroke-width="3" stroke-linecap="round"/>
        ${pin(0, -48, '#2EC4B6')}
      </g>
      <!-- dibujo 3: casa -->
      <g transform="translate(${x + 70} ${y + 168}) rotate(3)">
        <rect x="-56" y="-42" width="112" height="74" rx="6" fill="#FFFDF8" stroke="${T}" stroke-width="4.5"/>
        <path d="M-34 -2 L0 -32 L34 -2 Z" fill="#FF6B5E" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>
        <rect x="-24" y="-4" width="48" height="28" fill="#FFE08A" stroke="${T}" stroke-width="4.5"/>
        <rect x="-6" y="8" width="14" height="18" fill="#B9834B" stroke="${T}" stroke-width="4"/>
        <circle cx="28" cy="-24" r="8" fill="#FFC83D"/>
        ${pin(0, -42, '#FFC83D')}
      </g>
      <!-- nota -->
      <g transform="translate(${x + 190} ${y + 166}) rotate(-5)">
        <rect x="-48" y="-36" width="96" height="66" rx="6" fill="#CFF1F3" stroke="${T}" stroke-width="4.5"/>
        <path d="M-34 -18 H34 M-34 -4 H34 M-34 10 H14" stroke="#4E9A9A" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        ${pin(0, -36, '#8A6BE0')}
      </g>
    </g>`;
  }

  function laminaABC(x, y, w, h) {
    const letras = [['A', '#FF6B5E'], ['B', '#FFC83D'], ['C', '#2EC4B6'], ['D', '#8A6BE0']];
    let s = `<g><rect x="${x + 4}" y="${y + 8}" width="${w}" height="${h}" rx="16" fill="#5A3A52" opacity=".16"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#FFFDF8" stroke="${T}" stroke-width="7"/>
      <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="9" fill="#FFF6E2" stroke="#F2D9A8" stroke-width="4"/>`;
    letras.forEach((l, i) => {
      const cx = x + w / 2 + (i % 2 ? 42 : -42), cy = y + 70 + Math.floor(i / 2) * 66;
      s += `<text x="${cx}" y="${cy}" text-anchor="middle" font-size="50" font-weight="800" fill="${l[1]}" stroke="${T}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${l[0]}</text>`;
    });
    s += `<text x="${x + w / 2}" y="${y + h - 22}" text-anchor="middle" font-size="36" font-weight="800" fill="#F2A03D" stroke="${T}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">1 2 3</text></g>`;
    return s;
  }

  // ---------------------------------------------------------------- muebles (locales: base 0,0, crecen hacia arriba)
  function pupitre() {
    return `
      <!-- silla -->
      <path d="M-44 0 L-44 -88 Q-44 -112 -20 -112 H20 Q44 -112 44 -88 L44 0 Z" fill="url(#eTeal)" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-42 -218 Q0 -236 42 -218 L34 -132 H-34 Z" fill="url(#eTeal)" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-24 -206 Q0 -214 24 -206" fill="none" stroke="#C9FFFA" stroke-width="7" stroke-linecap="round" opacity=".85"/>
      <!-- patas -->
      <rect x="-80" y="-58" width="18" height="62" rx="8" fill="#B9834B" stroke="${T}" stroke-width="6"/>
      <rect x="62" y="-58" width="18" height="62" rx="8" fill="#B9834B" stroke="${T}" stroke-width="6"/>
      <!-- frente -->
      <rect x="-88" y="-118" width="176" height="64" rx="12" fill="url(#eWood)" stroke="${T}" stroke-width="6"/>
      <path d="M-74 -104 H74" stroke="#FFE6C2" stroke-width="6" stroke-linecap="round" opacity=".7"/>
      <rect x="-16" y="-98" width="32" height="32" rx="8" fill="#FFF3D9" stroke="${T}" stroke-width="4.5"/>
      <path d="M-7 -84 h14 M-7 -75 h9" stroke="#D9A66B" stroke-width="4" stroke-linecap="round"/>
      <!-- tapa -->
      <path d="M-92 -118 H92 L108 -150 H-76 Z" fill="#F5D3A4" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-62 -136 H74" stroke="#FFF0D6" stroke-width="7" stroke-linecap="round" opacity=".9"/>
      <!-- cuaderno y lápiz -->
      <path d="M-48 -128 l52 -8 l12 16 l-52 8 Z" fill="#FFFDF8" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M-40 -125 l38 -6 M-32 -117 l38 -6" stroke="#C9C2DA" stroke-width="4" stroke-linecap="round"/>
      <path d="M28 -126 l38 -10" stroke="#FFC83D" stroke-width="8" stroke-linecap="round"/><circle cx="70" cy="-137" r="6" fill="#FF8FB8" stroke="${T}" stroke-width="4"/>`;
  }

  function mesaMaestra() {
    return `
      <rect x="-124" y="-104" width="248" height="88" rx="14" fill="url(#eWood)" stroke="${T}" stroke-width="6"/>
      <rect x="-102" y="-88" width="88" height="56" rx="9" fill="#EFC895" stroke="${T}" stroke-width="4.5"/><circle cx="-58" cy="-60" r="8" fill="#FFC83D" stroke="${T}" stroke-width="4"/>
      <rect x="14" y="-88" width="88" height="56" rx="9" fill="#EFC895" stroke="${T}" stroke-width="4.5"/><circle cx="58" cy="-60" r="8" fill="#FFC83D" stroke="${T}" stroke-width="4"/>
      <rect x="-114" y="-104" width="20" height="104" rx="9" fill="#B9834B" stroke="${T}" stroke-width="6"/><rect x="94" y="-104" width="20" height="104" rx="9" fill="#B9834B" stroke="${T}" stroke-width="6"/>
      <path d="M-130 -104 H130 L156 -142 H-100 Z" fill="#F5D3A4" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-92 -132 H116" stroke="#FFF0D6" stroke-width="7" stroke-linecap="round" opacity=".9"/>
      <!-- cartel -->
      <path d="M-30 -142 L36 -152 L40 -128 L-26 -118 Z" fill="#FFF3D9" stroke="${T}" stroke-width="4.5" stroke-linejoin="round"/>
      <text x="4" y="-131" font-size="16" font-weight="800" fill="#B9834B" text-anchor="middle">1.º A</text>
      <!-- libros -->
      <rect x="-110" y="-150" width="84" height="18" rx="6" fill="#5AB8F0" stroke="${T}" stroke-width="5"/><rect x="-102" y="-166" width="80" height="18" rx="6" fill="#FF8FB8" stroke="${T}" stroke-width="5"/>
      <path d="M-90 -141 h20 M-82 -157 h20" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round" opacity=".8"/>
      <!-- manzana -->
      <circle cx="64" cy="-162" r="21" fill="url(#eRed)" stroke="${T}" stroke-width="6"/>
      <path d="M64 -180 q4 -14 18 -14" fill="none" stroke="#57A44A" stroke-width="7" stroke-linecap="round"/><path d="M70 -190 q12 -2 16 6 q-12 6 -16 -6 Z" fill="#74C365" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="56" cy="-170" rx="6" ry="4" fill="#fff" opacity=".85"/>
      <!-- taza -->
      <rect x="96" y="-158" width="36" height="34" rx="9" fill="#FFFDF8" stroke="${T}" stroke-width="5"/><path d="M132 -148 q18 2 0 18" fill="none" stroke="${T}" stroke-width="5"/>
      <path d="M104 -164 q6 -10 0 -18 M118 -164 q6 -10 0 -18" fill="none" stroke="#D9CFE0" stroke-width="5" stroke-linecap="round"/>`;
  }

  function lockers() {
    const door = (x, col, grad, nombre) => `<g><rect x="${x}" y="-222" width="56" height="214" rx="10" fill="url(#e${grad})" stroke="${T}" stroke-width="6"/>
      <g fill="#FFF7E8" opacity=".6"><rect x="${x + 10}" y="-204" width="36" height="7" rx="3.5"/><rect x="${x + 10}" y="-190" width="36" height="7" rx="3.5"/><rect x="${x + 10}" y="-176" width="36" height="7" rx="3.5"/></g>
      <rect x="${x + 12}" y="-156" width="32" height="24" rx="6" fill="#FFFDF8" stroke="${T}" stroke-width="4"/><text x="${x + 28}" y="-139" text-anchor="middle" font-size="15" font-weight="800" fill="${col}">${nombre}</text>
      <circle cx="${x + 44}" cy="-96" r="6" fill="#FFF7E8" stroke="${T}" stroke-width="4"/></g>`;
    return `
      <path d="M-88 -232 H88 L100 -258 H-76 Z" fill="#F5D3A4" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="-88" y="-232" width="176" height="230" rx="12" fill="#C98F55" stroke="${T}" stroke-width="6"/>
      ${door(-82, '#178C80', 'Teal', 'A')}${door(-22, '#D99B18', 'Sun', 'B')}${door(38, '#D9538A', 'PinkG', 'C')}
      <rect x="-84" y="-10" width="168" height="16" rx="8" fill="#B9834B" stroke="${T}" stroke-width="5"/>`;
  }
  // gradientes extra para los casilleros
  function defsExtra() {
    return `<linearGradient id="eSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE07E"/><stop offset="1" stop-color="#E8A61C"/></linearGradient>
      <linearGradient id="ePinkG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB0D0"/><stop offset="1" stop-color="#E26A9C"/></linearGradient>`;
  }

  function libreroBajo() {
    const libros = (x0, y0, cols) => cols.map((c, i) => `<rect x="${x0 + i * 21}" y="${y0 - (54 + ((i * 7) % 16))}" width="17" height="${54 + ((i * 7) % 16)}" rx="4" fill="${c}" stroke="${T}" stroke-width="4"/>`).join('');
    return `
      <path d="M-104 -156 H104 L120 -186 H-88 Z" fill="#F5D3A4" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="-104" y="-156" width="208" height="154" rx="12" fill="url(#eWood)" stroke="${T}" stroke-width="6"/>
      <rect x="-92" y="-142" width="184" height="54" rx="6" fill="#8F5C2F"/><rect x="-92" y="-78" width="184" height="62" rx="6" fill="#8F5C2F"/>
      ${libros(-80, -88, ['#FF6B5E', '#FFC83D', '#2EC4B6', '#5AB8F0', '#8A6BE0', '#FF8FB8', '#74C365', '#FF9F43'])}
      ${libros(-80, -16, ['#5AB8F0', '#FF8FB8', '#FFC83D', '#74C365', '#8A6BE0', '#FF6B5E', '#2EC4B6', '#FF9F43'])}
      <!-- osito de peluche y planta chiquita arriba -->
      <g transform="translate(44 -186)"><circle cx="-12" cy="-24" r="10" fill="#C98F55" stroke="${T}" stroke-width="4"/><circle cx="12" cy="-24" r="10" fill="#C98F55" stroke="${T}" stroke-width="4"/><circle cy="-14" r="21" fill="#E2AE72" stroke="${T}" stroke-width="4.5"/><ellipse cy="-8" rx="9" ry="7" fill="#FFE9CF"/><circle cx="-7" cy="-17" r="3" fill="${T}"/><circle cx="7" cy="-17" r="3" fill="${T}"/><ellipse cy="-9" rx="3" ry="2.4" fill="${T}"/></g>
      <g transform="translate(-62 -188)"><path d="M-14 0 Q-24 -34 -4 -54 Q-20 -30 -8 0 Z" fill="#57B85C" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><path d="M2 0 Q16 -38 0 -62 Q10 -34 8 0 Z" fill="#74C96B" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><rect x="-14" y="-16" width="28" height="18" rx="6" fill="#FF8A6B" stroke="${T}" stroke-width="4"/></g>`;
  }

  function globo3D() {
    return `
      <ellipse cx="0" cy="2" rx="46" ry="11" fill="#B9834B" stroke="${T}" stroke-width="5"/>
      <rect x="-6" y="-92" width="12" height="92" fill="#C98F55" stroke="${T}" stroke-width="5"/>
      <circle cx="0" cy="-150" r="64" fill="url(#eGlobe)" stroke="${T}" stroke-width="6"/>
      <path d="M-34 -176 q18 -18 44 -10 q18 6 8 22 q-16 10 -34 4 q-18 0 -18 -16 Z" fill="#74C365" stroke="${T}" stroke-width="0"/>
      <path d="M-22 -132 q16 -8 28 4 q8 12 -6 18 q-18 2 -24 -8 Z" fill="#8FD47E"/>
      <path d="M28 -150 q18 -4 24 10 q-6 16 -22 10 q-8 -10 -2 -20 Z" fill="#74C365"/>
      <path d="M-44 -166 Q-36 -196 -8 -204" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".7"/>
      <path d="M-64 -150 A64 20 0 0 0 64 -150" fill="none" stroke="${T}" stroke-width="5" opacity=".55"/>`;
  }

  function planta3D() {
    return `
      <path d="M-20 -70 Q-70 -110 -60 -156 Q-28 -134 -14 -84 Z" fill="#57B85C" stroke="${T}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M14 -72 Q74 -104 68 -160 Q28 -134 8 -86 Z" fill="#4CA550" stroke="${T}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M0 -84 Q-14 -160 6 -206 Q26 -160 8 -84 Z" fill="#74C96B" stroke="${T}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M-4 -96 Q-40 -150 -34 -190 Q-10 -150 0 -98 Z" fill="#8FD980" stroke="${T}" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M-34 -64 H34 L26 0 H-26 Z" fill="#FF8A6B" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="-40" y="-74" width="80" height="20" rx="9" fill="#FFB199" stroke="${T}" stroke-width="6"/>
      <circle cx="-10" cy="-30" r="6" fill="#fff" opacity=".4"/><circle cx="8" cy="-14" r="4" fill="#fff" opacity=".4"/>`;
  }

  function puff3D() {
    return `<path d="M-84 0 Q-106 -30 -78 -66 Q-48 -96 0 -92 Q48 -96 78 -66 Q106 -30 84 0 Q40 16 0 16 Q-40 16 -84 0 Z" fill="url(#ePuff)" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-56 -56 Q-34 -80 0 -80 Q34 -80 56 -56" fill="none" stroke="#C9FFFA" stroke-width="8" stroke-linecap="round" opacity=".8"/>
      <path d="M-48 -20 Q0 -6 48 -20" fill="none" stroke="#1D8E84" stroke-width="7" stroke-linecap="round" opacity=".8"/>
      <path d="M-10 -6 l8 12 14 2 -10 10 3 14 -15 -8 -15 8 3 -14 -10 -10 14 -2 Z" fill="#FFF6E6" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>`;
  }

  function mochila3D() {
    return `<path d="M-34 -150 Q-60 -150 -62 -120 L-64 -30 Q-64 0 -32 2 H32 Q64 0 64 -30 L62 -120 Q60 -150 34 -150 Z" fill="url(#eRed)" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-40 -142 Q0 -186 40 -142 Q20 -120 0 -122 Q-20 -120 -40 -142 Z" fill="#FF8A7A" stroke="${T}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="-36" y="-64" width="72" height="44" rx="14" fill="#FFB3A6" stroke="${T}" stroke-width="5"/>
      <path d="M-18 -42 H18" stroke="${T}" stroke-width="5" stroke-linecap="round"/>
      <path d="M-10 -100 l6 12 14 2 -10 10 3 14 -13 -7 -13 7 3 -14 -10 -10 14 -2 Z" fill="#FFE08A" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M-34 -146 Q-74 -120 -70 -70" fill="none" stroke="${T}" stroke-width="10" stroke-linecap="round"/><path d="M-34 -146 Q-74 -120 -70 -70" fill="none" stroke="#FF8A7A" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M34 -146 Q74 -120 70 -70" fill="none" stroke="${T}" stroke-width="10" stroke-linecap="round"/><path d="M34 -146 Q74 -120 70 -70" fill="none" stroke="#FF8A7A" stroke-width="4.5" stroke-linecap="round"/>`;
  }

  function libros3D() {
    return `<g transform="translate(0 0)">
      <rect x="-56" y="-44" width="112" height="24" rx="8" fill="#5AB8F0" stroke="${T}" stroke-width="5.5"/>
      <rect x="-48" y="-68" width="104" height="24" rx="8" fill="#FFC83D" stroke="${T}" stroke-width="5.5" transform="rotate(-3 -48 -68)"/>
      <rect x="-50" y="-92" width="98" height="24" rx="8" fill="#FF8FB8" stroke="${T}" stroke-width="6" transform="rotate(4 -50 -92)"/>
      <path d="M-36 -36 H30 M-30 -60 H24 M-32 -84 H22" stroke="#FFF7E8" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <path d="M34 -92 l0 14 l8 -5 Z" fill="#FF6B5E" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>
    </g>`;
  }

  function alfombra(cx, cy) {
    return `<g transform="translate(${cx} ${cy})">
      <ellipse cx="0" cy="8" rx="248" ry="86" fill="#2A1638" opacity=".12"/>
      <ellipse rx="244" ry="84" fill="#FF9F43" stroke="${T}" stroke-width="6"/>
      <ellipse rx="206" ry="66" fill="#FFC86B"/>
      <ellipse rx="150" ry="46" fill="#FFE3A8"/>
      <ellipse rx="244" ry="84" fill="none" stroke="#FFF1CF" stroke-width="6" stroke-dasharray="3 20" stroke-linecap="round"/>
      <path d="M-120 0 Q-60 -22 0 0 T120 0" fill="none" stroke="#FFE3A8" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    </g>`;
  }

  function personajeSVG(x, y, escala, cfg, pose) {
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${escala.toFixed(3)})">${window.PILOTO.figura(cfg, { pose: pose || 'parado' })}</g>`;
  }
  function mueble(x, y, s, inner, sombraRx) {
    return `${sombraRx ? `<ellipse cx="${x.toFixed(1)}" cy="${(y + 4 * s).toFixed(1)}" rx="${(sombraRx * s).toFixed(1)}" ry="${(13 * s).toFixed(1)}" fill="#3B2140" opacity=".17"/>` : ''}<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})">${inner}</g>`;
  }

  function escena() {
    let s = `${defs()}${defsExtra()}`;
    s += fondo();
    s += ventana();
    s += pizarron(354, 76, 524, 296);
    s += reloj(936, 100, 36);
    s += cartelera(996, 72, 290, 232);
    s += laminaABC(1344, 44, 196, 236);

    // estantería bajo la ventana y casilleros al fondo a la derecha
    let p = P(-0.80, 0.10); s += mueble(p.x, p.y, p.s, libreroBajo(), 108);
    p = P(0.86, 0.08); s += mueble(p.x, p.y, p.s, lockers(), 92);

    // escritorio de la maestra y la maestra (Lía)
    p = P(-0.52, 0.34); s += mueble(p.x, p.y, p.s, mesaMaestra(), 132);
    p = P(-0.82, 0.27);
    s += personajeSVG(p.x, p.y, p.s * 0.54, { piel: 0, pelo: 'bob', colorPelo: 4, ropa: 'coral', estilo: 'vestido', extra: 'lazo', cara: 'feliz' }, 'cadera');

    // globo y planta
    p = P(-0.20, 0.44); s += mueble(p.x, p.y, p.s, globo3D(), 44);
    p = P(0.94, 0.32); s += mueble(p.x, p.y, p.s, planta3D(), 44);

    // pupitres del fondo
    p = P(-0.20, 0.50); s += mueble(p.x, p.y, p.s, pupitre(), 96);
    p = P(0.13, 0.58); s += mueble(p.x, p.y, p.s, pupitre(), 96);

    // rincón de lectura: alfombra, Mateo saludando, Sofi junto al puff
    p = P(0.40, 0.78); s += alfombra(p.x, p.y);
    p = P(0.32, 0.72);
    s += personajeSVG(p.x, p.y, p.s * 0.55, { piel: 4, pelo: 'corto', colorPelo: 0, ropa: 'turquesa', estilo: 'camiseta', extra: 'ninguno', cara: 'risa' }, 'saludando');
    p = P(0.64, 0.62);
    s += personajeSVG(p.x, p.y, p.s * 0.55, { piel: 1, pelo: 'largo', colorPelo: 3, ropa: 'rosa', estilo: 'vestido', extra: 'flor', cara: 'feliz' }, 'cadera');
    p = P(0.62, 0.86); s += mueble(p.x, p.y, p.s, puff3D(), 88);

    // pupitre del frente, mochila y pila de libros
    p = P(-0.42, 0.86); s += mueble(p.x, p.y, p.s, pupitre(), 96);
    p = P(-0.68, 0.90); s += mueble(p.x, p.y, p.s, mochila3D(), 34);
    p = P(0.06, 0.93); s += mueble(p.x, p.y, p.s, libros3D(), 46);

    // marco redondeado del escenario
    s += `<rect x="0" y="0" width="1600" height="900" fill="none"/>`;
    return `<svg class="escena-escuela" viewBox="0 0 1600 900" role="img" aria-label="Salón de clase de la escuela, nueva dirección de arte">${s}</svg>`;
  }

  window.PILOTO = window.PILOTO || {};
  window.PILOTO.escuela = escena;
})();
