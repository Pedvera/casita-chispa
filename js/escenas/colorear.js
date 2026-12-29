/* Casita Chispa — Rincón de colorear (Etapa 4): dibujos para pintar desbloqueados con estrellas */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos;
  const C = A.COLORES;
  const c = (cx, cy, r) => ({ t: 'circle', cx, cy, r });
  const e = (cx, cy, rx, ry) => ({ t: 'ellipse', cx, cy, rx, ry });
  const rc = (x, y, w, h, rx) => ({ t: 'rect', x, y, w, h, rx: rx || 0 });
  const p = d => ({ t: 'path', d });

  const PALETA = ['#FF6B57', '#FFC83D', '#2EC4B6', '#5AB8F0', '#8A6BE0', '#FF8FB8', '#74C365', '#FF9F43', '#B97A56', '#2E2545', '#FFF7E8', '#C9C2E0'];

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
  ];

  let raizRef = null, modo = 'galeria', idx = 0, colorSel = 0;
  const lector = () => CC.estado.lector || (CC.estado.lector = { nombre: '', leidos: [], mayus: false, medallas: [], pintadas: {} });
  const pintadas = () => lector().pintadas || (lector().pintadas = {});
  const estrellas = () => (lector().leidos || []).length + (lector().medallas || []).length;
  const nombre = () => (lector().nombre || '').trim() || 'artista';

  function coloresDe(pg) { const m = pintadas()[pg.id]; if (!Array.isArray(m)) return pg.regiones.map(() => -1); const r = pg.regiones.map((_, i) => (Number.isInteger(m[i]) && m[i] >= 0 && m[i] < PALETA.length ? m[i] : -1)); return r; }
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

  function vistaGaleria() {
    const est = estrellas();
    let s = `<rect width="1600" height="900" fill="#FFF3F8"/>
      <g opacity=".55">${Array.from({ length: 16 }, (_, k) => { const a = (k * 22.5 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#FFE1EE"/>`; }).join('')}</g>
      <text x="800" y="118" text-anchor="middle" font-size="60" font-weight="700" fill="#E36C98" stroke="#FFFDF8" stroke-width="13" stroke-linejoin="round" paint-order="stroke">Rincón de colorear</text>
      <text x="800" y="158" text-anchor="middle" font-size="25" font-weight="500" fill="${C.tinta}" opacity=".75">Ganá estrellas leyendo y pintá tus dibujos</text>
      <g transform="translate(800 800)"><rect x="-130" y="-28" width="260" height="56" rx="28" fill="#D9C4A3"/><rect x="-130" y="-34" width="260" height="56" rx="28" fill="#FFFDF8"/>${A.estrella(-88, -6, 17, '#FFC83D')}<text x="18" y="4" text-anchor="middle" font-size="28" font-weight="600" fill="${C.tinta}">${est} ${est === 1 ? 'estrella' : 'estrellas'}</text></g>`;
    PAGINAS.forEach((pg, i) => {
      const cx = [255, 618, 982, 1345][i], abierta = est >= pg.costo, cols = coloresDe(pg), empezada = cols.some(x => x >= 0);
      s += `<g class="cuento-card" data-accion="abrir" data-val="${i}" role="button" tabindex="0" aria-label="${abierta ? 'Pintar ' + pg.titulo : pg.titulo + ' (bloqueado)'}" transform="translate(${cx} 206)">
        <rect x="-173" y="-4" width="346" height="490" rx="36" fill="#E9B8CC" opacity=".55"/><rect x="-173" y="-10" width="346" height="486" rx="36" fill="#FFFDF8"/>
        <rect x="-173" y="-10" width="346" height="70" rx="36" fill="#FF8FB8"/><rect x="-173" y="34" width="346" height="26" fill="#FF8FB8"/>
        <text x="0" y="35" text-anchor="middle" font-size="27" font-weight="700" fill="#FFFDF8">${pg.titulo}</text>
        <g transform="translate(-146 86)"><svg x="0" y="0" width="292" height="212" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid meet"><rect x="0" y="0" width="800" height="560" rx="60" fill="#FFF7E8"/>${dibujo(pg, cols, false)}</svg></g>
        <g transform="translate(0 366)"><rect x="-98" y="-22" width="196" height="52" rx="26" fill="${!abierta ? '#B9B2CC' : empezada ? '#57A44A' : '#8A6BE0'}"/><text x="0" y="11" text-anchor="middle" font-size="25" font-weight="600" fill="#FFFDF8">${!abierta ? 'Bloqueado' : empezada ? 'Seguir pintando' : 'Pintar'}</text></g>
        ${!abierta ? `<g transform="translate(0 420)"><rect x="-126" y="-22" width="252" height="44" rx="22" fill="#FFF1D9"/>${A.estrella(-100, -1, 13, '#FFC83D')}<text x="16" y="7" text-anchor="middle" font-size="22" font-weight="600" fill="#9A7B55">Necesitás ${pg.costo} ${pg.costo === 1 ? 'estrella' : 'estrellas'}</text></g>` : `<text x="0" y="432" text-anchor="middle" font-size="19" font-weight="500" fill="${C.tinta}" opacity=".6">${pg.costo === 0 ? 'Dibujo gratis' : 'Desbloqueado con ' + pg.costo + ' ' + (pg.costo === 1 ? 'estrella' : 'estrellas')}</text>`}
        ${!abierta ? `<g transform="translate(0 180)" opacity=".92"><circle r="44" fill="#FFFDF8" stroke="#B9B2CC" stroke-width="5"/><rect x="-18" y="-8" width="36" height="30" rx="7" fill="#B9B2CC"/><path d="M-11 -8 V-18 Q-11 -30 0 -30 Q11 -30 11 -18 V-8" stroke="#B9B2CC" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="0" cy="7" r="5" fill="#FFFDF8"/></g>` : ''}
      </g>`;
    });
    s += `<g data-accion="atras" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="44" fill="#C8432F"/><circle r="44" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -25, -25, 50, '#FFFDF8')}</g></g>`;
    return s;
  }

  function vistaPintar() {
    const pg = PAGINAS[idx], cols = coloresDe(pg), n = pg.regiones.length, hechas = cols.filter(x => x >= 0).length;
    let s = `<rect width="1600" height="900" fill="#FFF3F8"/>
      <rect x="50" y="140" width="1064" height="682" rx="46" fill="#E9D9BC" transform="translate(0 8)"/><rect x="50" y="132" width="1064" height="682" rx="46" fill="#FFFDF8"/>
      <g transform="translate(182 180) scale(1.04)">${dibujo(pg, cols, true)}</g>
      <rect x="1140" y="140" width="410" height="682" rx="46" fill="#E9D9BC" transform="translate(0 8)"/><rect x="1140" y="132" width="410" height="682" rx="46" fill="#FFFDF8"/>
      <rect x="1190" y="160" width="310" height="52" rx="26" fill="#FFE1EE"/><text x="1345" y="195" text-anchor="middle" font-size="27" font-weight="700" fill="#E36C98">${pg.titulo}</text>`;
    PALETA.forEach((col, i) => {
      const cx = 1215 + (i % 3) * 130, cy = 280 + Math.floor(i / 3) * 86, sel = i === colorSel;
      s += `<g data-accion="color" data-val="${i}" role="button" tabindex="0" aria-label="Color ${i + 1}" transform="translate(${cx} ${cy})">
        <g class="btn-cuerpo">${sel ? `<circle r="46" fill="none" stroke="${C.tinta}" stroke-width="6"/>` : ''}<circle cy="4" r="36" fill="#D9C4A3" opacity="${sel ? 0 : 1}"/><circle r="36" fill="${col}" stroke="${col === '#FFF7E8' ? '#D9CFC0' : '#FFFDF8'}" stroke-width="5"/></g></g>`;
    });
    s += `<g data-accion="borrar" role="button" tabindex="0" aria-label="Borrar los colores" transform="translate(1345 676)"><g class="btn-cuerpo"><rect x="-130" y="-22" width="260" height="60" rx="30" fill="#D9C4A3"/><rect x="-130" y="-28" width="260" height="58" rx="29" fill="#FFF1D9" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('basura', -104, -13, 28, C.tinta)}<text x="16" y="2" text-anchor="middle" font-size="27" font-weight="600" fill="${C.tinta}">Borrar todo</text></g></g>
      <g data-accion="galeria" role="button" tabindex="0" aria-label="Elegir otro dibujo" transform="translate(1345 748)"><g class="btn-cuerpo"><rect x="-130" y="-22" width="260" height="60" rx="30" fill="#6648BF"/><rect x="-130" y="-28" width="260" height="58" rx="29" fill="#8A6BE0" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="2" text-anchor="middle" font-size="27" font-weight="600" fill="#FFFDF8">Otro dibujo</text></g></g>
      <rect x="150" y="70" width="330" height="46" rx="23" fill="#FFFDF8"/><text x="315" y="101" text-anchor="middle" font-size="23" font-weight="600" fill="${C.tinta}">Pintado: ${hechas} de ${n} zonas</text>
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
    // actualizar sólo esa zona
    const g = raizRef && raizRef.querySelector(`[data-region="${i}"]`);
    if (g) { g.innerHTML = forma(pg.regiones[i], PALETA[colorSel]); g.classList.remove('pop-zona'); void g.getBoundingClientRect(); g.classList.add('pop-zona'); }
    S.pop(1 + Math.random() * 0.4);
    const despues = cols.filter(x => x >= 0).length;
    const cont = raizRef && raizRef.querySelector('#col-vista text');
    // actualizar contador si existe
    raizRef.querySelectorAll('#col-vista text').forEach(t => { if (/^Pintado:/.test(t.textContent)) t.textContent = `Pintado: ${despues} de ${pg.regiones.length} zonas`; });
    if (despues > antes && despues === pg.regiones.length) {
      S.exito(); S.yupi(); Fx.confeti(560, 320, 60); Fx.estrellitas(560, 360, 14);
      Fx.burbuja(800, 300, `¡Quedó hermoso, ${nombre()}!`, { fs: 34, dur: 2400 });
    }
  }

  CC.registrar('colorear', {
    montar(raiz) {
      raizRef = raiz; modo = 'galeria'; idx = 0; colorSel = 0;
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
          if (estrellas() < pg.costo) { S.nada(); Fx.burbuja(800, 250, `Necesitás ${pg.costo} ${pg.costo === 1 ? 'estrella' : 'estrellas'}: leé un cuento`, { fs: 27, dur: 2000 }); return; }
          idx = i; modo = 'pintar'; S.pop(1.1); pintar();
        } else if (a === 'color') { colorSel = Number(val); S.tap(); pintar(); }
        else if (a === 'borrar') { guardarColores(PAGINAS[idx], PAGINAS[idx].regiones.map(() => -1)); S.plop(); pintar(); }
        else if (a === 'galeria') { S.tap(); modo = 'galeria'; pintar(); }
        else if (a === 'atras') { S.tap(); CC.ir('cuentos', { x: 78, y: 78, color: '#FFF3DC' }); }
      });
      S.musica('cajita');
    },
    desmontar() { raizRef = null; modo = 'galeria'; },
  });
})();
