/* Violeta's World — Rincón de colorear: 8 dibujos para pintar, desbloqueados con estrellas, con voz y sonidos */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos;
  const C = A.COLORES;
  const c = (cx, cy, r) => ({ t: 'circle', cx, cy, r });
  const e = (cx, cy, rx, ry) => ({ t: 'ellipse', cx, cy, rx, ry });
  const rc = (x, y, w, h, rx) => ({ t: 'rect', x, y, w, h, rx: rx || 0 });
  const p = d => ({ t: 'path', d });

  const PALETA = ['#FF6B57', '#FFC83D', '#2EC4B6', '#5AB8F0', '#8A6BE0', '#FF8FB8', '#74C365', '#FF9F43', '#B97A56', '#2E2545', '#FFF7E8', '#C9C2E0'];
  const NOMBRES = ['rojo', 'amarillo', 'turquesa', 'celeste', 'violeta', 'rosa', 'verde', 'naranja', 'marrón', 'negro', 'blanco', 'lila'];
  const TONOS = [523, 587, 659, 698, 784, 880, 988, 1046, 587, 440, 1175, 659]; // nota de cada color
  const POR_PAGINA = 4;

  const PAGINAS = [
    {
      id: 'gatito', titulo: 'El gatito', costo: 0,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 505, 330, 44), p('M515 435 Q650 480 618 356 Q606 322 572 330 Q618 396 548 405 Z'),
        e(400, 400, 122, 135), e(400, 428, 70, 86), c(400, 232, 118),
        p('M312 158 L292 66 L380 126 Z'), p('M488 158 L508 66 L420 126 Z'), p('M318 140 L306 94 L352 128 Z'), p('M482 140 L494 94 L448 128 Z'),
        c(358, 230, 14), c(442, 230, 14), p('M386 260 Q400 254 414 260 Q400 280 386 260 Z'), c(326, 262, 16), c(474, 262, 16),
        e(350, 518, 38, 22), e(450, 518, 38, 22), c(668, 474, 46), p(A.estrellaPuntos(140, 132, 44)),
      ],
      lineas: ['M300 262 L238 250 M300 274 L240 282 M500 262 L562 250 M500 274 L560 282', 'M400 278 Q388 292 374 284 M400 278 Q412 292 426 284', 'M634 452 Q668 462 702 452 M642 496 Q668 486 694 496', 'M540 424 Q560 410 580 418'],
    },
    {
      id: 'casa', titulo: 'Mi casa', costo: 1,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 430 H800 V560 H0 Z'), c(655, 120, 62), e(152, 110, 74, 34), e(210, 130, 50, 26),
        c(712, 352, 66), rc(698, 396, 28, 72, 8), rc(220, 250, 330, 230, 22), p('M160 268 L385 118 L610 268 Z'), rc(488, 160, 42, 82, 8),
        p('M336 480 V384 Q336 342 378 342 Q420 342 420 384 V480 Z'), rc(258, 310, 72, 74, 14), rc(448, 310, 72, 74, 14),
        c(118, 468, 28), c(610, 486, 26), c(150, 436, 44), c(592, 440, 38),
      ],
      lineas: ['M294 312 V382 M258 347 H330 M448 347 H520 M484 312 V382', 'M398 420 a8 8 0 1 0 0.1 0', 'M118 496 V530 M610 510 V532', 'M655 40 V18 M655 200 V222 M575 120 H553 M735 120 H757 M598 63 L582 47 M712 177 L728 193 M712 63 L728 47 M598 177 L582 193'],
    },
    {
      id: 'helado', titulo: 'Helado gigante', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 512, 215, 30), p('M296 304 L400 528 L504 304 Z'),
        c(336, 330, 78), c(464, 330, 78), c(400, 246, 88), c(400, 138, 26), p(A.estrellaPuntos(656, 142, 48)), c(136, 152, 32), c(680, 430, 38),
      ],
      lineas: ['M340 360 L386 470 M400 344 L400 500 M460 360 L414 470 M352 400 L330 350 M448 400 L470 350', 'M404 116 Q414 92 436 86', 'M330 300 Q360 280 384 292 M416 292 Q440 280 470 300 M300 300 Q380 330 400 350 Q420 330 500 300', 'M330 210 l10 14 M470 216 l-10 14 M380 180 l4 16 M430 186 l-4 14'],
    },
    {
      id: 'torta', titulo: 'Torta de cumpleaños', costo: 3,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 506, 232, 30), rc(210, 350, 380, 132, 30), rc(276, 252, 248, 104, 26),
        rc(330, 176, 22, 76, 8), rc(389, 160, 22, 92, 8), rc(448, 176, 22, 76, 8), c(341, 158, 15), c(400, 140, 16), c(459, 158, 15),
        c(256, 486, 22), c(544, 486, 22), c(120, 132, 30), p(A.estrellaPuntos(672, 140, 46)),
      ],
      lineas: ['M341 176 V164 M400 160 V150 M459 176 V164', 'M240 392 H560 M240 436 H560', 'M310 300 H326 M350 300 H366 M420 300 H436 M468 300 H484 M300 320 H314 M508 320 H522', 'M210 500 Q400 524 590 500'],
    },
    {
      id: 'mariposa', titulo: 'La mariposa', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(672, 108, 62), e(150, 112, 82, 30), e(214, 128, 52, 22),
        p('M0 474 Q400 440 800 474 V560 H0 Z'),
        p('M392 256 C338 118 150 110 150 232 C150 312 292 312 392 288 Z'),
        p('M392 310 C300 322 190 362 200 442 C210 502 330 480 392 362 Z'),
        p('M408 256 C462 118 650 110 650 232 C650 312 508 312 408 288 Z'),
        p('M408 310 C500 322 610 362 600 442 C590 502 470 480 408 362 Z'),
        c(238, 214, 34), c(296, 250, 19), c(562, 214, 34), c(504, 250, 19), c(264, 414, 23), c(536, 414, 23),
        e(400, 312, 20, 116), c(400, 172, 34),
        c(112, 502, 26), c(692, 498, 26),
      ],
      lineas: ['M400 150 Q372 92 332 82 M400 150 Q428 92 468 82', 'M400 150 V136', 'M192 232 Q264 166 348 246 M608 232 Q536 166 452 246', 'M234 432 Q270 392 330 398 M566 432 Q530 392 470 398', 'M110 494 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M690 490 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0'],
    },
    {
      id: 'cohete', titulo: 'Cohete espacial', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p(A.estrellaPuntos(140, 110, 42)), p(A.estrellaPuntos(662, 160, 34)), p(A.estrellaPuntos(690, 380, 26)),
        c(118, 408, 66), e(238, 522, 92, 34), e(566, 522, 86, 32),
        p('M350 440 Q326 518 400 550 Q474 518 450 440 Z'), p('M378 446 Q374 500 400 522 Q426 500 422 446 Z'),
        p('M340 380 L268 472 L340 452 Z'), p('M460 380 L532 472 L460 452 Z'),
        p('M400 80 C340 140 330 240 340 450 Q400 478 460 450 C470 240 460 140 400 80 Z'),
        p('M400 80 C365 118 350 165 346 200 L454 200 C450 165 435 118 400 80 Z'),
        p('M344 390 H456 V420 H344 Z'), c(400, 292, 54), c(400, 292, 36),
      ],
      lineas: ['M46 408 Q118 456 190 408 M70 372 Q118 340 170 366', 'M376 278 Q386 262 406 260', 'M358 236 H442 M356 356 H444', 'M330 300 H344 M456 300 H470', 'M400 110 V146'],
    },
    {
      id: 'pez', titulo: 'Pez en el mar', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 444 Q200 412 400 440 T800 432 V560 H0 Z'),
        p('M92 462 Q58 384 100 334 Q134 292 100 250 Q144 300 132 362 Q112 412 134 462 Z'),
        p('M712 462 Q680 400 720 350 Q752 310 720 270 Q762 322 750 382 Q730 422 752 462 Z'),
        c(640, 412, 24), c(618, 380, 17), c(662, 380, 17),
        p('M520 292 L624 218 Q592 292 624 366 Z'), p('M356 204 Q402 136 466 200 Z'), p('M368 378 Q402 428 456 382 Z'),
        e(392, 292, 152, 100), p('M388 302 Q424 270 458 302 Q424 336 388 302 Z'),
        c(324, 262, 30), c(314, 264, 15), c(212, 168, 24), c(182, 108, 16), c(234, 86, 11),
        p(A.estrellaPuntos(150, 486, 38)),
      ],
      lineas: ['M346 236 Q322 292 346 348', 'M254 300 Q242 310 254 318', 'M420 252 q14 14 0 28 M462 240 q14 14 0 28 M444 312 q14 14 0 28', 'M96 420 Q86 380 108 352 M712 424 Q724 388 706 360', 'M140 480 l8 10 M160 478 l8 10 M680 486 l8 10'],
    },
    {
      id: 'castillo', titulo: 'El castillo', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(680, 100, 58), e(156, 108, 72, 28), e(214, 124, 46, 20),
        p('M0 474 Q400 436 800 474 V560 H0 Z'),
        p('M130 262 L205 150 L280 262 Z'), rc(152, 256, 106, 224, 12),
        p('M520 262 L595 150 L670 262 Z'), rc(542, 256, 106, 224, 12),
        p('M240 470 V300 H272 V272 H306 V300 H350 V272 H384 V300 H416 V272 H450 V300 H494 V272 H528 V300 H560 V470 Z'),
        rc(346, 196, 108, 116, 10), p('M324 202 L400 102 L476 202 Z'),
        p('M360 476 V420 Q360 378 400 378 Q440 378 440 420 V476 Z'),
        rc(190, 312, 30, 46, 15), rc(580, 312, 30, 46, 15), rc(385, 238, 30, 42, 15),
        p('M205 150 L248 160 L205 172 Z'), p('M595 150 L638 160 L595 172 Z'), p('M400 102 L444 112 L400 124 Z'),
      ],
      lineas: ['M205 150 V112 M400 102 V66 M595 150 V112', 'M270 340 H320 M430 350 H510 M270 404 H330 M450 404 H520', 'M152 290 H258 M542 290 H648', 'M372 476 V420 Q372 398 390 388 M428 476 V420 Q428 398 410 388', 'M180 420 H240 M560 420 H620'],
    },
  ];
  const REGIONES_POR_ID = {}; PAGINAS.forEach(pg => { REGIONES_POR_ID[pg.id] = pg.regiones.length; });

  // ---------------------------------------------------------------- voz
  let voces = [];
  function cargarVoces() { try { voces = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (err) { voces = []; } }
  if (window.speechSynthesis) { cargarVoces(); try { speechSynthesis.onvoiceschanged = cargarVoces; } catch (err) {} }
  function vozEs() { if (!voces.length) cargarVoces(); return voces.find(v => /^es/i.test(v.lang)) || null; }
  function callar() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (err) {} }
  function hablar(texto, op = {}) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    try {
      if (!voces.length) cargarVoces();
      const u = new SpeechSynthesisUtterance(texto), v = vozEs();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'es-ES'; u.rate = op.rate || 0.92; u.pitch = op.pitch || 1.15;
      speechSynthesis.speak(u);
    } catch (err) {}
  }

  // ---------------------------------------------------------------- estado
  let raizRef = null, modo = 'galeria', idx = 0, colorSel = 0, paginaGal = 0;
  const lector = () => CC.estado.lector || (CC.estado.lector = { nombre: '', leidos: [], mayus: false, medallas: [], pintadas: {}, voz: true });
  const pintadas = () => lector().pintadas || (lector().pintadas = {});
  const vozActiva = () => lector().voz !== false;
  function decir(texto, op) { if (!vozActiva()) return; callar(); hablar(texto, op); }
  function completadas() {
    const m = pintadas(); let n = 0;
    PAGINAS.forEach(pg => { const arr = m[pg.id]; if (Array.isArray(arr) && arr.length >= REGIONES_POR_ID[pg.id] && arr.slice(0, REGIONES_POR_ID[pg.id]).every(x => Number.isInteger(x) && x >= 0)) n++; });
    return n;
  }
  const estrellas = () => (lector().leidos || []).length + (lector().medallas || []).length + completadas();
  const nombre = () => (lector().nombre || '').trim() || 'artista';
  CC.Colorear = { estrellasPintadas: completadas };

  function coloresDe(pg) { const m = pintadas()[pg.id]; if (!Array.isArray(m)) return pg.regiones.map(() => -1); return pg.regiones.map((_, i) => (Number.isInteger(m[i]) && m[i] >= 0 && m[i] < PALETA.length ? m[i] : -1)); }
  function guardarColores(pg, arr) { pintadas()[pg.id] = arr; CC.guardar(); }

  function forma(r, fill, attrs) {
    const st = `fill="${fill}" stroke="#2E2545" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" ${attrs || ''}`;
    if (r.t === 'circle') return `<circle cx="${r.cx}" cy="${r.cy}" r="${r.r}" ${st}/>`;
    if (r.t === 'ellipse') return `<ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" ${st}/>`;
    if (r.t === 'rect') return `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.rx}" ${st}/>`;
    return `<path d="${r.d}" ${st}/>`;
  }
  function dibujo(pg, cols, conClick) {
    let s = '';
    pg.regiones.forEach((r, i) => {
      const col = cols[i] >= 0 ? PALETA[cols[i]] : '#FFFFFF';
      s += conClick
        ? `<g class="region-color" data-region="${i}" role="button" tabindex="0" aria-label="Zona ${i + 1} para pintar">${forma(r, col)}</g>`
        : forma(r, col);
    });
    (pg.lineas || []).forEach(d => { s += `<path d="${d}" fill="none" stroke="#2E2545" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`; });
    return s;
  }

  function botonVoz(x, y) {
    const on = vozActiva();
    return `<g data-accion="voz" role="button" tabindex="0" aria-label="${on ? 'Apagar la voz' : 'Prender la voz'}" transform="translate(${x} ${y})"><g class="btn-cuerpo">
      <rect x="-92" y="-22" width="184" height="58" rx="29" fill="${on ? '#178F84' : '#D9C4A3'}"/><rect x="-92" y="-28" width="184" height="56" rx="28" fill="${on ? '#2EC4B6' : '#FFF7E8'}" stroke="#FFFDF8" stroke-width="5"/>
      ${A.iconoSVG(on ? 'altavoz' : 'silencio', -72, -13, 28, on ? '#FFFDF8' : '#9A7B55')}
      <text x="20" y="8" text-anchor="middle" font-size="25" font-weight="600" fill="${on ? '#FFFDF8' : '#9A7B55'}">Voz ${on ? 'sí' : 'no'}</text></g></g>`;
  }

  function vistaGaleria() {
    const est = estrellas(), totalPag = Math.max(1, Math.ceil(PAGINAS.length / POR_PAGINA));
    paginaGal = Math.max(0, Math.min(totalPag - 1, paginaGal));
    const xs = [292, 632, 972, 1312];
    let s = `<rect width="1600" height="900" fill="#FFF3F8"/>
      <g opacity=".55">${Array.from({ length: 16 }, (_, k) => { const a = (k * 22.5 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#FFE1EE"/>`; }).join('')}</g>
      <text x="800" y="118" text-anchor="middle" font-size="60" font-weight="700" fill="#E36C98" stroke="#FFFDF8" stroke-width="13" stroke-linejoin="round" paint-order="stroke">Rincón de colorear</text>
      <text x="800" y="158" text-anchor="middle" font-size="25" font-weight="500" fill="${C.tinta}" opacity=".75">Ganá estrellas leyendo, jugando y pintando tus dibujos</text>
      <g transform="translate(800 800)"><rect x="-130" y="-28" width="260" height="56" rx="28" fill="#D9C4A3"/><rect x="-130" y="-34" width="260" height="56" rx="28" fill="#FFFDF8"/>${A.estrella(-88, -6, 17, '#FFC83D')}<text x="18" y="4" text-anchor="middle" font-size="28" font-weight="600" fill="${C.tinta}">${est} ${est === 1 ? 'estrella' : 'estrellas'}</text></g>`;
    if (totalPag > 1) {
      s += `<g data-accion="pag" data-val="-1" role="button" tabindex="0" aria-label="Dibujos anteriores" transform="translate(60 440)"><g class="btn-cuerpo"><circle cy="6" r="36" fill="#D9A9BE"/><circle r="36" fill="#FFFDF8" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -17, -17, 34, '#E36C98')}</g></g>
        <g data-accion="pag" data-val="1" role="button" tabindex="0" aria-label="Más dibujos" transform="translate(1540 440)"><g class="btn-cuerpo"><circle cy="6" r="36" fill="#D9A9BE"/><circle r="36" fill="#FFFDF8" stroke="#FFFDF8" stroke-width="5"/><g transform="rotate(180)">${A.iconoSVG('flecha', -17, -17, 34, '#E36C98')}</g></g></g>`;
      for (let k = 0; k < totalPag; k++) {
        s += `<g data-accion="pag" data-val="${k}" role="button" tabindex="0" aria-label="Página ${k + 1} de dibujos" transform="translate(${800 + (k - (totalPag - 1) / 2) * 44} 724)"><circle r="${k === paginaGal ? 13 : 10}" fill="${k === paginaGal ? '#E36C98' : '#F3C6D8'}" stroke="#FFFDF8" stroke-width="4"/></g>`;
      }
    }
    PAGINAS.slice(paginaGal * POR_PAGINA, paginaGal * POR_PAGINA + POR_PAGINA).forEach((pg, k) => {
      const i = paginaGal * POR_PAGINA + k, cx = xs[k], abierta = est >= pg.costo, cols = coloresDe(pg), empezada = cols.some(x => x >= 0), llena = completadas() > 0 && cols.length > 0 && cols.every(x => x >= 0);
      s += `<g class="cuento-card" data-accion="abrir" data-val="${i}" role="button" tabindex="0" aria-label="${abierta ? 'Pintar ' + pg.titulo : pg.titulo + ' (bloqueado)'}" transform="translate(${cx} 206)">
        <rect x="-164" y="-4" width="328" height="490" rx="36" fill="#E9B8CC" opacity=".55"/><rect x="-164" y="-10" width="328" height="486" rx="36" fill="#FFFDF8"/>
        <rect x="-164" y="-10" width="328" height="70" rx="36" fill="#FF8FB8"/><rect x="-164" y="34" width="328" height="26" fill="#FF8FB8"/>
        <text x="0" y="35" text-anchor="middle" font-size="${pg.titulo.length > 16 ? 23 : 27}" font-weight="700" fill="#FFFDF8">${pg.titulo}</text>
        <g transform="translate(-146 86)"><svg x="0" y="0" width="292" height="212" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid meet"><rect x="0" y="0" width="800" height="560" rx="60" fill="#FFF7E8"/>${dibujo(pg, cols, false)}</svg></g>
        <g transform="translate(0 366)"><rect x="-98" y="-22" width="196" height="52" rx="26" fill="${!abierta ? '#B9B2CC' : llena ? '#FFC83D' : empezada ? '#57A44A' : '#8A6BE0'}"/><text x="0" y="11" text-anchor="middle" font-size="25" font-weight="600" fill="${!abierta || llena ? C.tinta : '#FFFDF8'}">${!abierta ? 'Bloqueado' : llena ? '¡Completo!' : empezada ? 'Seguir pintando' : 'Pintar'}</text></g>
        ${!abierta ? `<g transform="translate(0 420)"><rect x="-126" y="-22" width="252" height="44" rx="22" fill="#FFF1D9"/>${A.estrella(-100, -1, 13, '#FFC83D')}<text x="16" y="7" text-anchor="middle" font-size="22" font-weight="600" fill="#9A7B55">Necesitás ${pg.costo} ${pg.costo === 1 ? 'estrella' : 'estrellas'}</text></g>` : `<text x="0" y="432" text-anchor="middle" font-size="19" font-weight="500" fill="${C.tinta}" opacity=".6">${pg.costo === 0 ? 'Dibujo gratis' : 'Desbloqueado con ' + pg.costo + ' ' + (pg.costo === 1 ? 'estrella' : 'estrellas')}${llena ? ' · +1 estrella' : ''}</text>`}
        ${!abierta ? `<g transform="translate(0 180)" opacity=".92"><circle r="44" fill="#FFFDF8" stroke="#B9B2CC" stroke-width="5"/><rect x="-18" y="-8" width="36" height="30" rx="7" fill="#B9B2CC"/><path d="M-11 -8 V-18 Q-11 -30 0 -30 Q11 -30 11 -18 V-8" stroke="#B9B2CC" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="0" cy="7" r="5" fill="#FFFDF8"/></g>` : ''}
        ${llena ? `<g transform="translate(140 372)"><circle r="23" fill="#FFF7E8" stroke="#FFC83D" stroke-width="5"/>${A.estrella(0, 0, 14, '#FFC83D')}</g>` : ''}
      </g>`;
    });
    s += `<g data-accion="atras" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="44" fill="#C8432F"/><circle r="44" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -25, -25, 50, '#FFFDF8')}</g></g>`;
    return s;
  }

  function vistaPintar() {
    const pg = PAGINAS[idx], cols = coloresDe(pg), n = pg.regiones.length, hechas = cols.filter(x => x >= 0).length, llena = hechas === n;
    let s = `<rect width="1600" height="900" fill="#FFF3F8"/>
      <rect x="50" y="140" width="1064" height="682" rx="46" fill="#E9D9BC" transform="translate(0 8)"/><rect x="50" y="132" width="1064" height="682" rx="46" fill="#FFFDF8"/>
      <g transform="translate(182 180) scale(1.04)">${dibujo(pg, cols, true)}</g>
      <rect x="1140" y="140" width="410" height="682" rx="46" fill="#E9D9BC" transform="translate(0 8)"/><rect x="1140" y="132" width="410" height="682" rx="46" fill="#FFFDF8"/>
      <rect x="1190" y="160" width="310" height="52" rx="26" fill="#FFE1EE"/><text x="1345" y="195" text-anchor="middle" font-size="27" font-weight="700" fill="#E36C98">${pg.titulo}</text>`;
    PALETA.forEach((col, i) => {
      const cx = 1215 + (i % 3) * 130, cy = 276 + Math.floor(i / 3) * 82, sel = i === colorSel;
      s += `<g data-accion="color" data-val="${i}" role="button" tabindex="0" aria-label="Color ${NOMBRES[i]}" transform="translate(${cx} ${cy})">
        <g class="btn-cuerpo">${sel ? `<circle r="46" fill="none" stroke="${C.tinta}" stroke-width="6"/>` : ''}<circle cy="4" r="36" fill="#D9C4A3" opacity="${sel ? 0 : 1}"/><circle r="36" fill="${col}" stroke="${col === '#FFF7E8' ? '#D9CFC0' : '#FFFDF8'}" stroke-width="5"/></g></g>`;
    });
    s += `<g transform="translate(1345 604)"><rect x="-128" y="-22" width="256" height="46" rx="23" fill="#FFF1D9"/><circle cx="-96" cy="1" r="15" fill="${PALETA[colorSel]}" stroke="${PALETA[colorSel] === '#FFF7E8' ? '#D9CFC0' : '#FFFDF8'}" stroke-width="4"/><text x="14" y="9" text-anchor="middle" font-size="25" font-weight="600" fill="#9A7B55">Color: ${NOMBRES[colorSel]}</text></g>
      <g data-accion="borrar" role="button" tabindex="0" aria-label="Borrar los colores" transform="translate(1345 672)"><g class="btn-cuerpo"><rect x="-130" y="-22" width="260" height="60" rx="30" fill="#D9C4A3"/><rect x="-130" y="-28" width="260" height="58" rx="29" fill="#FFF1D9" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('basura', -104, -13, 28, C.tinta)}<text x="16" y="2" text-anchor="middle" font-size="27" font-weight="600" fill="${C.tinta}">Borrar todo</text></g></g>
      <g data-accion="galeria" role="button" tabindex="0" aria-label="Elegir otro dibujo" transform="translate(1345 744)"><g class="btn-cuerpo"><rect x="-130" y="-22" width="260" height="60" rx="30" fill="#6648BF"/><rect x="-130" y="-28" width="260" height="58" rx="29" fill="#8A6BE0" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="2" text-anchor="middle" font-size="27" font-weight="600" fill="#FFFDF8">Otro dibujo</text></g></g>
      <rect x="150" y="66" width="330" height="46" rx="23" fill="#FFFDF8"/><text x="315" y="97" text-anchor="middle" font-size="23" font-weight="600" fill="${C.tinta}">Pintado: ${hechas} de ${n} zonas</text>
      ${botonVoz(1090, 78)}
      <g data-accion="galeria" role="button" tabindex="0" aria-label="Volver a los dibujos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="40" fill="#C8432F"/><circle r="40" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -22, -22, 44, '#FFFDF8')}</g></g>`;
    return s;
  }

  function pintar() {
    const v = raizRef && raizRef.querySelector('#col-vista');
    if (v) v.innerHTML = modo === 'galeria' ? vistaGaleria() : vistaPintar();
  }

  function pintarRegion(i) {
    const pg = PAGINAS[idx], cols = coloresDe(pg);
    if (i < 0 || i >= pg.regiones.length) return;
    const antes = cols.filter(x => x >= 0).length;
    cols[i] = colorSel; guardarColores(pg, cols);
    const g = raizRef && raizRef.querySelector(`[data-region="${i}"]`);
    if (g) { g.innerHTML = forma(pg.regiones[i], PALETA[colorSel]); g.classList.remove('pop-zona'); void g.getBoundingClientRect(); g.classList.add('pop-zona'); }
    S.pop(1 + Math.random() * 0.4);
    const despues = cols.filter(x => x >= 0).length;
    raizRef.querySelectorAll('#col-vista text').forEach(t => { if (/^Pintado:/.test(t.textContent)) t.textContent = `Pintado: ${despues} de ${pg.regiones.length} zonas`; });
    if (despues > antes && despues === pg.regiones.length) {
      S.exito(); S.yupi(); Fx.confeti(560, 320, 60); Fx.estrellitas(560, 360, 14);
      const frase = `¡Quedó hermoso, ${nombre()}! Ganaste una estrella`;
      Fx.burbuja(800, 300, frase, { fs: 32, dur: 2600 });
      decir(frase);
    }
  }

  CC.registrar('colorear', {
    montar(raiz) {
      raizRef = raiz; modo = 'galeria'; idx = 0; colorSel = 0; paginaGal = 0;
      CC.fondo('#FFF3F8');
      raiz.innerHTML = `<g class="escena-colorear"><g id="col-vista"></g>${CC.htmlGrano(0.4)}${CC.htmlControles({ menu: false })}</g>`;
      pintar();
      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (modo === 'pintar') {
          const reg = CC.cerca(e, '[data-region]');
          if (reg) { pintarRegion(Number(reg.getAttribute('data-region'))); return; }
        }
        const acc = CC.cerca(e, '[data-accion]'); if (!acc) return;
        const a = acc.getAttribute('data-accion'), val = acc.getAttribute('data-val');
        if (a === 'abrir') {
          const i = Number(val), pg = PAGINAS[i];
          if (estrellas() < pg.costo) {
            S.nada();
            const falta = pg.costo - estrellas(), txt = `Necesitás ${pg.costo} ${pg.costo === 1 ? 'estrella' : 'estrellas'}: leé un cuento o jugá`;
            Fx.burbuja(800, 250, txt, { fs: 27, dur: 2000 });
            if (vozActiva()) decir(falta === 1 ? 'Te falta una estrella. Leé un cuento o jugá un minijuego' : `Te faltan ${falta} estrellas. Leé un cuento o jugá un minijuego`);
            return;
          }
          idx = i; modo = 'pintar'; S.pop(1.1); callar(); pintar();
          decir(`${pg.titulo}. ¡A pintar!`);
        } else if (a === 'color') {
          colorSel = Number(val); S.nota(TONOS[colorSel] || 660, 0.26, 0.18); callar(); pintar();
          if (vozActiva()) decir(NOMBRES[colorSel], { rate: 0.85, pitch: 1.2 });
        } else if (a === 'voz') {
          lector().voz = !vozActiva(); CC.guardar(); callar(); S.tap(); pintar();
          if (vozActiva()) decir('Voz encendida');
        } else if (a === 'borrar') {
          const estaba = completadas(); guardarColores(PAGINAS[idx], PAGINAS[idx].regiones.map(() => -1)); S.plop(); callar(); pintar();
          if (vozActiva()) decir(estaba > completadas() ? 'Todo borrado. Esta estrella vuelve cuando termines de pintar' : 'Todo borrado');
        } else if (a === 'galeria') { callar(); S.tap(); modo = 'galeria'; pintar(); }
        else if (a === 'pag') {
          const totalPag = Math.max(1, Math.ceil(PAGINAS.length / POR_PAGINA));
          paginaGal = ((paginaGal + Number(val)) % totalPag + totalPag) % totalPag; S.tap(); pintar();
        } else if (a === 'atras') { callar(); S.tap(); CC.ir('cuentos', { x: 78, y: 78, color: '#FFF3DC' }); }
      });
      S.musica('cajita');
    },
    desmontar() { callar(); raizRef = null; modo = 'galeria'; },
  });
})();
