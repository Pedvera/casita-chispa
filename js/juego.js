/* Violeta's World — Núcleo del juego: estado, escenas, efectos, editor y controles */
(function () {
  'use strict';
  const CC = (window.CC = window.CC || {});
  const NS = 'http://www.w3.org/2000/svg';
  const A = CC.Arte;
  const $ = id => document.getElementById(id);

  // ================================================================ estado
  const CLAVE = 'casita-chispa-v1';
  function crewPorDefecto() { return JSON.parse(JSON.stringify(A.CREW_INICIAL)); }
  function casaPorDefecto() {
    if (CC.Muebles && CC.Muebles.casaDefecto) return CC.Muebles.casaDefecto();
    if (CC.casaDefecto) return CC.casaDefecto();
    return null;
  }
  CC.casaPorDefecto = casaPorDefecto;
  function cargarEstado() {
    const base = { version: 1, sonido: true, crew: crewPorDefecto(), lector: { nombre: '', leidos: [], mayus: false, medallas: [], pintadas: {} }, casa: casaPorDefecto(), mundo: { noche: false, clima: 0 }, edificios: (CC.Muebles && CC.Muebles.edificiosPorDefecto) ? CC.Muebles.edificiosPorDefecto() : {} };
    try {
      const crudo = localStorage.getItem(CLAVE);
      if (!crudo) return base;
      const g = JSON.parse(crudo);
      if (!g || !Array.isArray(g.crew) || g.crew.length !== base.crew.length) return base;
      const crew = g.crew.map((c, i) => {
        const d = base.crew[i];
        return {
          id: d.id, nombre: d.nombre,
          piel: Number.isInteger(c.piel) && A.PIELES[c.piel] ? c.piel : d.piel,
          pelo: Number.isInteger(c.pelo) && A.ESTILOS_PELO[c.pelo] ? c.pelo : d.pelo,
          colorPelo: Number.isInteger(c.colorPelo) && A.PELOS[c.colorPelo] ? c.colorPelo : d.colorPelo,
          ropa: Number.isInteger(c.ropa) && A.ROPAS[c.ropa] ? c.ropa : d.ropa,
          estiloRopa: A.ESTILOS_ROPA.includes(c.estiloRopa) ? c.estiloRopa : d.estiloRopa,
          extra: A.EXTRAS.includes(c.extra) ? c.extra : d.extra,
          cara: A.CARAS.includes(c.cara) ? c.cara : d.cara,
        };
      });
      let casa = base.casa;
      if (CC.Muebles && CC.Muebles.normalizarCasa) casa = CC.Muebles.normalizarCasa(g.casa);
      else if (CC.normalizarCasa) casa = CC.normalizarCasa(g.casa);
      const gm = g.mundo || {};
      const mundo = { noche: !!gm.noche, clima: [0, 1, 2].indexOf(gm.clima) >= 0 ? gm.clima : 0, mapa: gm.mapa !== false };
      const edificios = {};
      Object.keys(base.edificios).forEach(k => { let e = null; try { e = CC.Muebles.normalizarCasa(g.edificios && g.edificios[k], true, k); } catch (err) {} edificios[k] = e || JSON.parse(JSON.stringify(base.edificios[k])); });
      const gl = g.lector || {};
      const lector = { nombre: typeof gl.nombre === 'string' ? gl.nombre.slice(0, 16) : '', leidos: Array.isArray(gl.leidos) ? gl.leidos.filter(x => typeof x === 'string').slice(0, 60) : [], mayus: !!gl.mayus, medallas: Array.isArray(gl.medallas) ? gl.medallas.filter(x => typeof x === 'string').slice(0, 20) : [], pintadas: (gl.pintadas && typeof gl.pintadas === 'object' && !Array.isArray(gl.pintadas)) ? gl.pintadas : {}, voz: gl.voz !== false, desbloqueos: Array.isArray(gl.desbloqueos) ? gl.desbloqueos.filter(x => typeof x === 'string').slice(0, 500) : [], gastos: { p: Math.max(0, Number.isFinite(gl.gastos && gl.gastos.p) ? gl.gastos.p : 0), d: Math.max(0, Number.isFinite(gl.gastos && gl.gastos.d) ? gl.gastos.d : 0) } };
      return { version: 1, sonido: g.sonido !== false, crew, lector, casa, mundo, edificios };
    } catch (e) { return base; }
  }
  CC.estado = cargarEstado();
  CC.guardar = function () {
    try { localStorage.setItem(CLAVE, JSON.stringify(CC.estado)); } catch (e) { /* sin almacenamiento */ }
  };
  CC.cambiarCrew = function (indice, cambios) {
    Object.assign(CC.estado.crew[indice], cambios);
    CC.guardar();
  };
  CC.reiniciarCrew = function () { CC.estado.crew = crewPorDefecto(); CC.guardar(); };

  // ================================================================ utilidades de escena
  const util = { listeners: [], timers: [], intervals: [] };
  CC.util = {
    escuchar(target, tipo, fn, opts) {
      target.addEventListener(tipo, fn, opts);
      util.listeners.push([target, tipo, fn, opts]);
      return fn;
    },
    cada(ms, fn) {
      const id = setInterval(fn, ms);
      util.intervals.push(id);
      return id;
    },
    esperar(ms, fn) {
      const id = setTimeout(fn, ms);
      util.timers.push(id);
      return id;
    },
    anim(el, frames, opts) {
      if (!el || !el.animate) return null;
      try { return el.animate(frames, opts); } catch (e) { return null; }
    },
    limpiar() {
      util.listeners.forEach(([t, tipo, fn, opts]) => { try { t.removeEventListener(tipo, fn, opts); } catch (e) {} });
      util.intervals.forEach(id => clearInterval(id));
      util.timers.forEach(id => clearTimeout(id));
      util.listeners = []; util.intervals = []; util.timers = [];
    },
  };
  const escuchar = CC.util.escuchar, cada = CC.util.cada, esperar = CC.util.esperar;

  CC.punto = function (e) {
    const svg = $('escenario');
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 800, y: 450 };
    const p = pt.matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  };
  CC.cerca = function (e, selector) {
    const t = e.target;
    return t && t.closest ? t.closest(selector) : null;
  };
  CC.el = function (etiqueta, attrs = {}, inner = '') {
    const el = document.createElementNS(NS, etiqueta);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (inner) el.innerHTML = inner;
    return el;
  };

  // ================================================================ grano de papel
  function crearGrano() {
    try {
      const c = document.createElement('canvas'); c.width = 200; c.height = 200;
      const g = c.getContext('2d');
      const img = g.createImageData(200, 200);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.random() < 0.5 ? 0 : 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = Math.random() < 0.45 ? 16 : 0;
      }
      g.putImageData(img, 0, 0);
      const pat = CC.el('pattern', { id: 'grano', width: 200, height: 200, patternUnits: 'userSpaceOnUse' });
      const im = CC.el('image', { href: c.toDataURL('image/png'), width: 200, height: 200 });
      pat.appendChild(im);
      $('defs-global').appendChild(pat);
    } catch (e) { /* sin textura */ }
  }
  CC.htmlGrano = function (op = 0.5) {
    return `<rect width="1600" height="900" fill="url(#grano)" opacity="${op}" pointer-events="none"/>`;
  };

  // ================================================================ controles globales
  function iconoSonidoSVG(tam) {
    return A.iconoSVG(CC.estado.sonido ? 'nota' : 'silencio', -tam / 2, -tam / 2, tam, A.COLORES.tinta);
  }
  function botonGlobal(accion, x, y, r, op = {}) {
    const relleno = op.fill || '#FFF7E8';
    const labio = op.labio || '#D9C4A3';
    const colorIco = op.colorIcono || A.COLORES.tinta;
    const tam = Math.round(r * 1.18);
    let ico = '';
    if (accion === 'sonido') ico = `<g class="icono-sonido">${iconoSonidoSVG(tam)}</g>`;
    else ico = A.iconoSVG(op.icono || 'pantalla', -tam / 2, -tam / 2, tam, colorIco);
    return `<g class="boton-ui boton-global" data-global="${accion}" role="button" tabindex="0" aria-label="${op.etiqueta || accion}" transform="translate(${x} ${y})">
      <g class="btn-cuerpo">
        <circle cy="6" r="${r}" fill="${labio}"/>
        <circle r="${r}" fill="${relleno}" stroke="#FFFDF8" stroke-width="5"/>
        ${ico}
      </g>
    </g>`;
  }
  CC.htmlControles = function (op = {}) {
    let s = '<g class="controles">';
    if (op.volver) {
      s += `<g class="boton-ui boton-global" data-global="volver" role="button" tabindex="0" aria-label="Volver al barrio" transform="translate(78 78)">
        <g class="btn-cuerpo">
          <circle cy="6" r="44" fill="#C8432F"/>
          <circle r="44" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>
          ${A.iconoSVG('flecha', -25, -25, 50, '#FFFDF8')}
        </g>
      </g>`;
    }
    if (op.menu !== false) s += botonGlobal('menu', 1352, 78, 38, { etiqueta: 'Volver al menú principal', icono: 'casa' });
    s += botonGlobal('cerrar', 1272, 78, 38, { etiqueta: 'Cerrar el juego', icono: 'equis' });
    s += botonGlobal('sonido', 1522, 78, 38, { etiqueta: CC.estado.sonido ? 'Silenciar sonido' : 'Activar sonido' });
    s += botonGlobal('pantalla', 1432, 78, 38, { etiqueta: 'Pantalla completa' });
    s += '</g>';
    return s;
  };
  CC.botonUI = function (op) {
    // Botón redondo SVG genérico (para acciones de escena)
    const r = op.r || 44;
    const icoTam = op.iconoTam || Math.round(r * 1.15);
    const ico = op.icono ? A.iconoSVG(op.icono, -icoTam / 2, -icoTam / 2, icoTam, op.colorIcono || A.COLORES.tinta) : (op.contenido || '');
    return `<g class="boton-ui ${op.clase || ''}" ${op.accion ? `data-accion="${op.accion}"` : ''} ${op.datos || ''} role="button" tabindex="0" aria-label="${op.etiqueta || ''}" transform="translate(${op.x} ${op.y})">
      <g class="btn-cuerpo">
        <circle cy="${op.lip ?? 6}" r="${r}" fill="${op.labio || A.oscurecer(op.fill || '#FFC83D', 0.22)}"/>
        <circle r="${r}" fill="${op.fill || '#FFC83D'}" stroke="${op.borde || '#FFFDF8'}" stroke-width="${op.grosorBorde ?? 5}"/>
        ${ico}
      </g>
    </g>`;
  };
  CC.circulo = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  CC.rectRedondo = (x, y, w, h, rx, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;

  function actualizarIconosSonido() {
    document.querySelectorAll('.icono-sonido').forEach(g => { g.innerHTML = iconoSonidoSVG(44); });
    document.querySelectorAll('[data-global="sonido"]').forEach(b => b.setAttribute('aria-label', CC.estado.sonido ? 'Silenciar sonido' : 'Activar sonido'));
  }

  // ================================================================ transiciones y router
  let escenaActual = null, nombreEscena = '', cambiando = false;
  CC.escenas = {};
  CC.registrar = function (nombre, escena) { CC.escenas[nombre] = escena; };
  CC.escenaActual = () => nombreEscena;

  CC.ir = function (nombre, op = {}) {
    if (cambiando) return;
    const destino = CC.escenas[nombre];
    if (!destino) return;
    cambiando = true;
    const x = op.x ?? 800, y = op.y ?? 450;
    const color = op.color || '#FFF4E0';
    if (CC.Sonido && CC.Sonido.woosh) CC.Sonido.woosh();
    const capa = $('transicion');
    capa.innerHTML = `<g transform="translate(${x} ${y})"><g class="trans-zoom" style="transform-origin:0 0"><circle r="1800" fill="${color}"/></g></g>`;
    const zoom = capa.querySelector('.trans-zoom');
    const fin = () => {
      montarEscena(nombre, op.params || {});
      if (op.despues) { try { op.despues(); } catch (e) {} }
      capa.innerHTML = `<g transform="translate(800 450)"><g class="trans-zoom" style="transform-origin:0 0"><circle id="trans-circulo" r="1800" fill="${color}"/></g></g>`;
      const z2 = capa.querySelector('.trans-zoom');
      const c2 = capa.querySelector('#trans-circulo');
      const salir = () => { capa.innerHTML = ''; cambiando = false; };
      const a = CC.util.anim(z2, [{ transform: 'scale(1.04)' }, { transform: 'scale(0)' }], { duration: 460, easing: 'cubic-bezier(.3,.9,.4,1)' });
      if (a) { a.onfinish = salir; } else { salir(); }
    };
    const a = CC.util.anim(zoom, [{ transform: 'scale(0)' }, { transform: 'scale(1.04)' }], { duration: 340, easing: 'cubic-bezier(.55,0,.8,.35)' });
    if (a) { a.onfinish = fin; } else { fin(); }
  };

  function montarEscena(nombre, params) {
    if (escenaActual && escenaActual.desmontar) { try { escenaActual.desmontar(); } catch (e) {} }
    CC.Sonido.secadorNo();
    CC.util.limpiar();
    $('capa').innerHTML = '';
    $('tope').innerHTML = '';
    const raiz = $('escena');
    raiz.innerHTML = '';
    raiz.removeAttribute('class');
    escenaActual = CC.escenas[nombre];
    nombreEscena = nombre;
    if (escenaActual && escenaActual.montar) escenaActual.montar(raiz, params || {});
    try { window.focus(); } catch (e) {}
  }
  CC.remontar = function () { if (!cambiando) montarEscena(nombreEscena, { recarga: true }); };

  // ================================================================ efectos
  const COLORES_FIESTA = ['#FF6B57', '#FFC83D', '#2EC4B6', '#5AB8F0', '#FF8FB8', '#8A6BE0', '#74C365', '#FF9F43', '#FFFDF8'];

  function particulaConfeti(capa, x, y, i) {
    const col = COLORES_FIESTA[Math.floor(Math.random() * COLORES_FIESTA.length)];
    const tipo = Math.random();
    let shape;
    if (tipo < 0.45) shape = `<rect x="-9" y="-6" width="18" height="12" rx="3" fill="${col}"/>`;
    else if (tipo < 0.75) shape = `<circle r="7" fill="${col}"/>`;
    else if (tipo < 0.9) shape = A.corazon(0, 0, 11, col);
    else shape = A.estrella(0, 0, 12, col);
    const g = CC.el('g', { transform: `translate(${x} ${y})` }, shape);
    g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
    capa.appendChild(g);
    const ang = (-155 + Math.random() * 130) * Math.PI / 180; // hacia arriba y los costados
    const vel = 180 + Math.random() * 300;
    const dx = Math.cos(ang) * vel + (Math.random() - 0.5) * 160;
    const dyPico = Math.sin(ang) * vel - 120 - Math.random() * 140;
    const caida = 420 + Math.random() * 260;
    const rot = (Math.random() - 0.5) * 1080;
    const dur = 1500 + Math.random() * 1000;
    const a = CC.util.anim(g, [
      { transform: 'translate(0px,0px) rotate(0deg) scale(.4)', opacity: 1, offset: 0 },
      { transform: `translate(${dx * 0.55}px, ${dyPico}px) rotate(${rot * 0.4}deg) scale(1)`, opacity: 1, offset: 0.38 },
      { transform: `translate(${dx}px, ${caida}px) rotate(${rot}deg) scale(.9)`, opacity: 0, offset: 1 },
    ], { duration: dur, easing: 'cubic-bezier(.2,.6,.5,1)', fill: 'forwards', delay: Math.random() * 120 });
    if (a) a.onfinish = () => g.remove();
  }
  function confeti(x = 800, y = 380, n = 60) {
    const capa = $('capa');
    for (let i = 0; i < n; i++) particulaConfeti(capa, x + (Math.random() - 0.5) * 120, y + (Math.random() - 0.5) * 60, i);
  }
  function estrellitas(x, y, n = 10, colores) {
    const cols = colores || ['#FFC83D', '#FFFDF8', '#FF8FB8', '#2EC4B6'];
    const capa = $('capa');
    for (let i = 0; i < n; i++) {
      const col = cols[Math.floor(Math.random() * cols.length)];
      const ang = Math.random() * Math.PI * 2, dist = 50 + Math.random() * 110;
      const g = CC.el('g', { transform: `translate(${x} ${y})` }, A.estrella(0, 0, 8 + Math.random() * 9, col));
      g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center';
      capa.appendChild(g);
      const a = CC.util.anim(g, [
        { transform: 'translate(0px,0px) scale(.3) rotate(0deg)', opacity: 1 },
        { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist - 20}px) scale(1) rotate(160deg)`, opacity: 0 },
      ], { duration: 550 + Math.random() * 350, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' });
      if (a) a.onfinish = () => g.remove();
    }
  }
  function corazones(x, y, n = 5) {
    const capa = $('capa');
    const cols = ['#FF5C86', '#FF8FB8', '#FF4F78', '#FF7FA5'];
    for (let i = 0; i < n; i++) {
      const col = cols[Math.floor(Math.random() * cols.length)];
      const dx = (Math.random() - 0.5) * 110, dy = -(110 + Math.random() * 90);
      const g = CC.el('g', { transform: `translate(${x + (Math.random() - 0.5) * 50} ${y})` }, A.corazon(0, 0, 13 + Math.random() * 9, col));
      capa.appendChild(g);
      const a = CC.util.anim(g, [
        { transform: 'translate(0px,0px) scale(.2) rotate(-10deg)', opacity: 0.95 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.6}px) scale(1.05) rotate(6deg)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) scale(.7) rotate(-4deg)`, opacity: 0 },
      ], { duration: 1100 + Math.random() * 500, easing: 'ease-out', delay: i * 90, fill: 'forwards' });
      if (a) a.onfinish = () => g.remove();
    }
  }
  function notas(x, y, n = 3) {
    const capa = $('capa');
    const cols = ['#8A6BE0', '#FF6B57', '#2EC4B6', '#FFC83D'];
    for (let i = 0; i < n; i++) {
      const col = cols[Math.floor(Math.random() * cols.length)];
      const dx = (Math.random() - 0.5) * 120, dy = -(100 + Math.random() * 90);
      const g = CC.el('g', { transform: `translate(${x + (Math.random() - 0.5) * 40} ${y})` },
        `<g fill="${col}"><ellipse cx="0" cy="0" rx="11" ry="8" transform="rotate(-20)"/><rect x="8" y="-42" width="6" height="42" rx="3"/><path d="M14 -42 Q30 -38 30 -20 Q24 -30 14 -30 Z"/></g>`);
      capa.appendChild(g);
      const a = CC.util.anim(g, [
        { transform: 'translate(0px,0px) scale(.3) rotate(-10deg)', opacity: 0 },
        { transform: `translate(${dx * 0.4}px, ${dy * 0.5}px) scale(1) rotate(8deg)`, opacity: 1, offset: 0.3 },
        { transform: `translate(${dx}px, ${dy}px) scale(.8) rotate(-6deg)`, opacity: 0 },
      ], { duration: 1300 + Math.random() * 400, easing: 'ease-out', delay: i * 140, fill: 'forwards' });
      if (a) a.onfinish = () => g.remove();
    }
  }
  function polvo(x, y, n = 7) {
    const capa = $('capa');
    for (let i = 0; i < n; i++) {
      const lado = i % 2 ? 1 : -1;
      const dx = lado * (30 + Math.random() * 70), dy = -(10 + Math.random() * 30);
      const g = CC.el('g', { transform: `translate(${x} ${y})` }, `<circle r="${10 + Math.random() * 10}" fill="#FFFDF8" opacity=".85"/>`);
      capa.appendChild(g);
      const a = CC.util.anim(g, [
        { transform: 'translate(0px,0px) scale(.3)', opacity: 0.9 },
        { transform: `translate(${dx}px, ${dy}px) scale(1.2)`, opacity: 0 },
      ], { duration: 450 + Math.random() * 250, easing: 'ease-out', fill: 'forwards' });
      if (a) a.onfinish = () => g.remove();
    }
  }
  function burbuja(x, y, texto, op = {}) {
    const capa = $('capa');
    const fs = op.fs || 34;
    const hayIcono = !!op.icono;
    const w = Math.max(110, Math.round(texto.length * fs * 0.56 + 66 + (hayIcono ? 48 : 0)));
    const h = fs + 42;
    let bx = x;
    bx = Math.max(w / 2 + 24, Math.min(1600 - w / 2 - 24, bx));
    const by = Math.max(h + 30, y);
    const fill = op.fill || '#FFFDF8';
    const tinta = op.tinta || A.COLORES.tinta;
    const iconoHTML = hayIcono ? `<svg x="${-w / 2 + 30}" y="${-h - 10 + (h - 40) / 2}" width="40" height="40" viewBox="0 0 24 24" fill="${op.iconoColor || '#FF5C86'}" stroke="${op.iconoColor || '#FF5C86'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${A.ICONOS[op.icono] || ''}</svg>` : '';
    const tx = hayIcono ? 22 : 0;
    const g = CC.el('g', { transform: `translate(${bx} ${by})`, class: 'burbuja', 'pointer-events': 'none' },
      `<g class="burbuja-in" style="transform-box:fill-box;transform-origin:50% 100%">
        <path d="M-18 ${-h + 4} L0 22 L18 ${-h + 4} Z" fill="${fill}" transform="translate(0 6)"/>
        <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="${h / 2}" fill="#D8C4A4" transform="translate(0 6)"/>
        <path d="M-18 ${-h + 6} L0 23 L18 ${-h + 6} Z" fill="${fill}"/>
        <rect x="${-w / 2}" y="${-h - 10}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>
        ${iconoHTML}
        <text x="${tx}" y="${-h - 10 + h / 2 + fs * 0.34}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${tinta}">${texto}</text>
      </g>`);
    capa.appendChild(g);
    const inner = g.querySelector('.burbuja-in');
    const a1 = CC.util.anim(inner, [{ transform: 'scale(.2) translateY(10px)', opacity: 0 }, { transform: 'scale(1) translateY(0)', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'forwards' });
    if (a1) a1.onfinish = () => {
      const a2 = CC.util.anim(inner, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.85) translateY(6px)', opacity: 0 }], { duration: 200, easing: 'ease-in', delay: op.dur ?? 1900, fill: 'forwards' });
      if (a2) a2.onfinish = () => g.remove(); else esperar((op.dur ?? 1900) + 250, () => g.remove());
    };
    return g;
  }

  CC.efectos = { confeti, estrellitas, corazones, notas, polvo, burbuja, COLORES_FIESTA };

  // ================================================================ editor de personaje
  const TABS = [
    { id: 'pelo', nombre: 'Pelo', icono: 'tijeras' },
    { id: 'color', nombre: 'Color', icono: 'paleta' },
    { id: 'caras', nombre: 'Caras', icono: 'sonrisa' },
    { id: 'extras', nombre: 'Extras', icono: 'corona' },
    { id: 'ropa', nombre: 'Ropa', icono: 'gancho' },
    { id: 'piel', nombre: 'Piel', icono: 'gota' },
    { id: 'grupos', nombre: 'Grupos', icono: 'estrella' },
  ];
  const ICONO_ROPA = {
    camiseta: (c) => `<path d="M-24 -24 L-12 -34 Q0 -22 12 -34 L24 -24 L16 -8 L10 -12 L12 30 L-12 30 L-10 -12 L-16 -8 Z" fill="${c.base}"/>${A.estrella(0, 10, 8, '#FFF7E8')}`,
    vestido: (c) => `<path d="M-11 -34 L0 -24 L11 -34 L23 -24 L15 -8 L28 32 L-28 32 L-15 -8 L-23 -24 Z" fill="${c.base}"/>${A.corazon(0, 14, 7, '#FFF7E8')}`,
    overol: (c) => `<path d="M-24 -24 L-12 -34 Q0 -22 12 -34 L24 -24 L16 -8 L10 -12 L12 8 L-12 8 L-10 -12 L-16 -8 Z" fill="${c.luz}"/><path d="M-12 -12 L12 -12 L14 30 L-14 30 Z" fill="${c.base}"/><circle cx="-7" cy="-6" r="3" fill="#FFC83D"/><circle cx="7" cy="-6" r="3" fill="#FFC83D"/>`,
    pijama: (c) => `<path d="M-24 -24 L-12 -34 Q0 -22 12 -34 L24 -24 L16 -8 L10 -12 L12 30 L-12 30 L-10 -12 L-16 -8 Z" fill="${c.base}"/><path d="M0 -20 V30" stroke="${c.luz}" stroke-width="4"/><circle cx="0" cy="-6" r="2.6" fill="#FFF7E8"/><circle cx="0" cy="8" r="2.6" fill="#FFF7E8"/><circle cx="0" cy="22" r="2.6" fill="#FFF7E8"/>${A.estrella(-12, 12, 5, c.luz)}`,
    superheroe: (c) => `<path d="M-26 -22 C-38 0 -38 20 -34 32 L-18 26 L-12 -6 Z" fill="${c.sombra}"/><path d="M26 -22 C38 0 38 20 34 32 L18 26 L12 -6 Z" fill="${c.sombra}"/><path d="M-24 -24 L-12 -34 Q0 -22 12 -34 L24 -24 L16 -8 L10 -12 L12 30 L-12 30 L-10 -12 L-16 -8 Z" fill="${c.base}"/><rect x="-14" y="12" width="28" height="9" rx="3" fill="#FFC83D"/>${A.estrella(0, -2, 10, c.luz)}`,
    brujita: (c) => `<path d="M-11 -34 L0 -24 L11 -34 L23 -24 L15 -8 L28 32 L-28 32 L-15 -8 L-23 -24 Z" fill="${c.base}"/>${A.corazon(0, -22, 7, c.sombra)}${A.estrella(0, 12, 9, '#FFE08A')}`,
    deportivo: (c) => `<path d="M-24 -24 L-12 -34 Q0 -20 12 -34 L24 -24 L16 -8 L10 -12 L12 30 L-12 30 L-10 -12 L-16 -8 Z" fill="${c.base}"/><path d="M-6 -30 Q0 -18 6 -30" stroke="${c.sombra}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-3 -12 L-5 2 M3 -12 L5 2" stroke="#FFF7E8" stroke-width="3" stroke-linecap="round"/><path d="M-12 24 H12" stroke="${c.luz}" stroke-width="6" stroke-linecap="round"/>${A.estrella(0, 10, 6, '#FFF7E8')}`,
    chaqueta: (c) => `<path d="M-10 -34 L0 -24 L10 -34 L23 -24 L15 -8 L16 30 L-16 30 L-15 -8 L-23 -24 Z" fill="${c.base}"/><path d="M-5 -30 L-3 30 M5 -30 L3 30" stroke="${c.sombra}" stroke-width="4" stroke-linecap="round"/><path d="M0 -22 V30" stroke="${c.luz}" stroke-width="4"/>${A.estrella(-9, 10, 6, '#FFF1B8')}${A.estrella(9, -2, 5, '#FFF7E8')}`,
    princesa: (c) => `<circle cx="-20" cy="-18" r="9" fill="${c.base}"/><circle cx="20" cy="-18" r="9" fill="${c.base}"/><path d="M-11 -34 L0 -24 L11 -34 L19 -22 L13 -6 H-13 L-19 -22 Z" fill="${c.base}"/><path d="M-13 -4 H13 L28 32 H-28 Z" fill="${c.luz}"/><path d="M-13 -4 H13 L19 10 H-19 Z" fill="${c.base}"/><path d="M-19 10 H19 L23 20 H-23 Z" fill="${c.luz}"/><path d="M-12 -6 H12" stroke="#FFC83D" stroke-width="4"/>${A.estrella(0, 22, 7, '#FFF7E8')}`,
    astronauta: (c) => `<path d="M-24 -24 L-12 -34 Q0 -22 12 -34 L24 -24 L16 -8 L10 -12 L12 30 H-12 L-10 -12 L-16 -8 Z" fill="#FFFDF8" stroke="#D5DDEA" stroke-width="2"/><rect x="-9" y="-9" width="18" height="12" rx="3" fill="${c.base}"/><circle cx="4" cy="-3" r="2" fill="#FFC83D"/><rect x="-13" y="14" width="26" height="6" rx="3" fill="${c.sombra}"/><rect x="-3" y="11" width="6" height="12" rx="2" fill="#FFC83D"/>${A.estrella(-7, -24, 5, '#FFC83D')}`,
  };

  function renderEditor(grupo, op, estadoEd) {
    const cfg = op.obtener();
    const tabs = op.tabs || TABS;
    let s = '';
    // Panel
    s += `<rect x="36" y="722" width="1528" height="170" rx="50" fill="#E3CEAA"/>`;
    s += `<rect x="36" y="714" width="1528" height="170" rx="50" fill="#FFF8EA"/>`;
    s += `<rect x="62" y="734" width="1476" height="130" rx="38" fill="none" stroke="#F1E3CC" stroke-width="4"/>`;
    // Pestañas (con 7 o más se achican apenas para entrar antes del botón de azar)
    const nTabs = tabs.length, anchoTab = nTabs > 6 ? 148 : 164, paso = nTabs > 6 ? 154 : 172;
    tabs.forEach((t, i) => {
      const activa = t.id === estadoEd.tab;
      const x = 58 + i * paso;
      s += `<g class="pestana ${activa ? 'activa' : ''}" data-tab="${t.id}" role="tab" aria-selected="${activa}" tabindex="0" aria-label="${t.nombre}" transform="translate(${x} 660)">
        <g class="btn-cuerpo">
          <rect x="0" y="6" width="${anchoTab}" height="52" rx="26" fill="${activa ? '#D69C14' : '#E0CBA7'}"/>
          <rect x="0" y="0" width="${anchoTab}" height="52" rx="26" fill="${activa ? '#FFC83D' : '#FFF1D9'}"/>
          ${A.iconoSVG(t.icono, nTabs > 6 ? 15 : 22, 12, 28, A.COLORES.tinta)}
          <text x="${nTabs > 6 ? 48 : 58}" y="35" font-size="${nTabs > 6 ? 22 : 24}" font-weight="600" fill="${A.COLORES.tinta}">${t.nombre}</text>
        </g>
      </g>`;
    });

    const cy = 800, tab = estadoEd.tab;
    const Est = CC.Estrellas || { ropaDesbloqueada: () => true };
    const cabezaBase = Object.assign({}, cfg, { extra: 'ninguno' });
    if (tab === 'pelo') {
      // solo se ven los peinados originales y los que ya se canjearon en la Tienda
      const opc = A.ESTILOS_PELO.map((e, i) => ({ e, i })).filter(o => Est.ropaDesbloqueada('ropa:pelo:' + o.e));
      const n = opc.length, esp = Math.min(114, Math.floor(1320 / Math.max(1, n))), r = 44;
      const inicio = 800 - ((n - 1) * esp) / 2;
      opc.forEach((o, k) => {
        const sel = cfg.pelo === o.i;
        const mini = A.mini(Object.assign({}, cabezaBase, { pelo: o.i, cara: 'feliz' }), { x: -41, y: -43, ancho: 82, alto: 84 });
        s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="pelo" data-val="${o.i}" role="button" tabindex="0" aria-label="Pelo ${A.NOMBRES_PELO[o.i]}" transform="translate(${(inicio + k * esp).toFixed(1)} ${cy})">
          <g class="btn-cuerpo"><circle r="${r}" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>${mini}</g></g>`;
      });
    } else if (tab === 'color') {
      const opc = A.PELOS.map((c, i) => ({ c, i })).filter(o => Est.ropaDesbloqueada('ropa:peloColor:' + (o.c.clave || o.i)));
      const n = opc.length, esp = Math.min(112, Math.floor(1320 / Math.max(1, n))), r = 44;
      const inicio = 800 - ((n - 1) * esp) / 2;
      opc.forEach((o, k) => {
        const c = o.c, i = o.i, sel = cfg.colorPelo === i;
        s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="colorPelo" data-val="${i}" role="button" tabindex="0" aria-label="Color de pelo ${c.nombre}" transform="translate(${(inicio + k * esp).toFixed(1)} ${cy})">
          <g class="btn-cuerpo"><circle r="${r}" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>
            <circle r="33" fill="${c.base}" stroke="${c.base === '#E9E2F7' ? '#D9CEEF' : 'none'}" stroke-width="3"/>
            <path d="M-18 -12 Q-10 -23 4 -24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".65"/>
          </g></g>`;
      });
    } else if (tab === 'caras') {
      const n = A.CARAS.length, esp = 114, r = 44;
      const inicio = 800 - ((n - 1) * esp) / 2;
      A.CARAS.forEach((e, i) => {
        const sel = (cfg.cara || 'feliz') === e;
        const mini = A.mini(cabezaBase, { cara: e, x: -41, y: -43, ancho: 82, alto: 84 });
        s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="cara" data-val="${i}" role="button" tabindex="0" aria-label="Cara ${A.NOMBRES_CARAS[i]}" transform="translate(${inicio + i * esp} ${cy})">
          <g class="btn-cuerpo"><circle r="${r}" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>${mini}</g></g>`;
      });
    } else if (tab === 'extras') {
      const opc = A.EXTRAS.map((e, i) => ({ e, i })).filter(o => Est.ropaDesbloqueada('ropa:extra:' + o.e));
      const n = opc.length, esp = Math.min(96, Math.floor(1320 / Math.max(1, n))), r = n > 11 ? 34 : 37;
      const inicio = 800 - ((n - 1) * esp) / 2;
      opc.forEach((o, k) => {
        const sel = (cfg.extra || 'ninguno') === o.e;
        const mini = A.mini(Object.assign({}, cabezaBase, { extra: o.e, cara: 'feliz' }), { x: -36, y: -41, ancho: 72, alto: 80 });
        s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="extra" data-val="${o.i}" role="button" tabindex="0" aria-label="Extra ${A.NOMBRES_EXTRAS[o.i]}" transform="translate(${(inicio + k * esp).toFixed(1)} ${cy})">
          <g class="btn-cuerpo"><circle r="${r}" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>${mini}</g></g>`;
      });
    } else if (tab === 'ropa') {
      const est = A.ESTILOS_ROPA.map((e, i) => ({ e, i })).filter(o => Est.ropaDesbloqueada('ropa:estilo:' + o.e));
      const cols = A.ROPAS.map((c, i) => ({ c, i })).filter(o => Est.ropaDesbloqueada('ropa:color:' + (o.c.clave || o.i)));
      const nTot = est.length + cols.length;
      const esp = Math.min(75, Math.floor(1380 / Math.max(1, nTot)));
      const r = Math.min(34, Math.round(esp * 0.46));
      const x0 = 800 - ((nTot - 1) * esp) / 2;
      const c = A.ROPAS[cfg.ropa] || A.ROPAS[0];
      est.forEach((o, k) => {
        const sel = cfg.estiloRopa === o.e;
        s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="estiloRopa" data-val="${o.i}" role="button" tabindex="0" aria-label="Ropa ${A.NOMBRES_ROPA[o.i]}" transform="translate(${(x0 + k * esp).toFixed(1)} ${cy})">
          <g class="btn-cuerpo"><circle r="${r}" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/><g transform="scale(${(r / 40).toFixed(2)})">${(ICONO_ROPA[o.e] || ICONO_ROPA.camiseta)(c)}</g></g></g>`;
      });
      if (est.length && cols.length) {
        const xDiv = x0 + (est.length - 0.5) * esp;
        s += `<rect x="${(xDiv - 3).toFixed(1)}" y="${cy - 30}" width="6" height="60" rx="3" fill="#E8D6B8"/>`;
      }
      cols.forEach((o, k) => {
        const sel = cfg.ropa === o.i, rc = o.c;
        s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="ropa" data-val="${o.i}" role="button" tabindex="0" aria-label="Color de ropa ${rc.nombre}" transform="translate(${(x0 + (est.length + k) * esp).toFixed(1)} ${cy})">
          <g class="btn-cuerpo"><circle r="${r}" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>
            <circle r="${(r * 0.7).toFixed(1)}" fill="${rc.base}" stroke="${rc.clave === 'plateado' ? '#94A1B8' : 'none'}" stroke-width="3"/><path d="M-13 -9 Q-7 -17 3 -18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
          </g></g>`;
      });
    } else if (tab === 'piel') {
      const n = A.PIELES.length, esp = 112, r = 44;
      const inicio = 800 - ((n - 1) * esp) / 2;
      A.PIELES.forEach((p, i) => {
        const sel = cfg.piel === i;
        s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="piel" data-val="${i}" role="button" tabindex="0" aria-label="Tono de piel ${i + 1}" transform="translate(${inicio + i * esp} ${cy})">
          <g class="btn-cuerpo"><circle r="${r}" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>
            <circle r="33" fill="${p.base}" stroke="${p.sombra}" stroke-width="3"/>
            <path d="M-17 -12 Q-9 -23 5 -24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>
          </g></g>`;
      });
    } else if (tab === 'grupos') {
      // Looks de K-Pop desbloqueados en la Tienda: al tocar uno se copia al personaje actual.
      const K = CC.Kpop;
      const des = (K && K.miembros) ? K.miembros().filter(m => Est.desbloqueado(m.id)) : [];
      if (!des.length) {
        s += `<g transform="translate(800 ${cy})"><circle cx="-650" cy="-30" r="32" fill="#FFE9C9"/>${A.iconoSVG('estrella', -669, -49, 38, '#D69C14')}
          <text x="-596" y="-20" text-anchor="start" font-size="26" font-weight="600" fill="${A.COLORES.tinta}">Canjeá personajes de K-Pop en la Tienda de Estrellas</text>
          <text x="-596" y="14" text-anchor="start" font-size="20" font-weight="500" fill="#9A7B55">y elegilos acá para copiar su look</text></g>`;
      } else {
        const POR = 6, totalPag = Math.max(1, Math.ceil(des.length / POR));
        if (!(estadoEd.gruposPag >= 0) || estadoEd.gruposPag >= totalPag) estadoEd.gruposPag = 0;
        const pag = estadoEd.gruposPag, vis = des.slice(pag * POR, pag * POR + POR);
        const cw = 184, gapG = 8, pitch = cw + gapG, escG = 0.255;
        const x0 = 800 - ((vis.length - 1) * pitch) / 2;
        vis.forEach((m, k) => {
          const c = m.cfg, cx = x0 + k * pitch;
          const sel = cfg.piel === c.piel && cfg.pelo === c.pelo && cfg.colorPelo === c.colorPelo && cfg.ropa === c.ropa && cfg.estiloRopa === c.estiloRopa && (cfg.extra || 'ninguno') === c.extra && (cfg.cara || 'feliz') === c.cara;
          const chibi = A.personaje(c, { x: cx - 48 - 120 * escG, y: 738, escala: escG, sombra: false });
          s += `<g class="opcion ${sel ? 'sel' : ''}" data-op="look" data-val="${m.id}" role="button" tabindex="0" aria-label="Look de ${m.nombre} (${m.grupoNombre})">
            <rect x="${(cx - cw / 2).toFixed(1)}" y="735" width="${cw}" height="118" rx="24" fill="${sel ? '#FFE08A' : '#FFE9C9'}" stroke="${sel ? '#D69C14' : '#F3DDBB'}" stroke-width="4"/>
            ${chibi}
            <text x="${(cx + 42).toFixed(1)}" y="778" text-anchor="middle" font-size="13" font-weight="700" fill="${m.color || '#D94E86'}">${m.grupoNombre}</text>
            <text x="${(cx + 42).toFixed(1)}" y="808" text-anchor="middle" font-size="${m.nombre.length > 9 ? 16 : m.nombre.length > 7 ? 19 : 22}" font-weight="700" fill="${A.COLORES.tinta}">${m.nombre}</text>
            <text x="${(cx + 42).toFixed(1)}" y="832" text-anchor="middle" font-size="13" font-weight="600" fill="#9A7B55">${sel ? '¡Puesto!' : 'Tocar para usar'}</text>
          </g>`;
        });
        if (totalPag > 1) {
          s += `<g data-op="grupos-pag" data-val="-1" role="button" tabindex="0" aria-label="Looks anteriores" transform="translate(122 794)"><g class="btn-cuerpo"><circle r="26" fill="${pag > 0 ? '#FFFDF8' : '#F1E3CC'}"/>${A.iconoSVG('flecha', -14, -14, 28, pag > 0 ? '#8A6BE0' : '#CBB9A0')}</g></g>
            <g data-op="grupos-pag" data-val="1" role="button" tabindex="0" aria-label="Más looks" transform="translate(1478 794)"><g class="btn-cuerpo"><circle r="26" fill="${pag < totalPag - 1 ? '#FFFDF8' : '#F1E3CC'}"/><g transform="rotate(180)">${A.iconoSVG('flecha', -14, -14, 28, pag < totalPag - 1 ? '#8A6BE0' : '#CBB9A0')}</g></g></g>
            <text x="1418" y="802" text-anchor="middle" font-size="17" font-weight="700" fill="#9A7B55">${pag + 1}/${totalPag}</text>`;
        }
      }
    }
    grupo.innerHTML = s;
  }

  CC.Editor = {
    crear(grupo, op) {
      const estadoEd = { tab: op.tabInicial || 'pelo' };
      const dibujar = () => renderEditor(grupo, op, estadoEd);
      const alPulsar = (e) => {
        const tabEl = CC.cerca(e, '[data-tab]');
        if (tabEl && grupo.contains(tabEl)) {
          estadoEd.tab = tabEl.getAttribute('data-tab');
          CC.Sonido.clic();
          dibujar();
          return;
        }
        const btn = CC.cerca(e, '[data-op]');
        if (btn && grupo.contains(btn)) {
          const campo = btn.getAttribute('data-op');
          const val = btn.getAttribute('data-val');
          if (campo === 'grupos-pag') {
            const ms = (CC.Kpop && CC.Kpop.miembros) ? CC.Kpop.miembros() : [];
            const des = ms.filter(m => CC.Estrellas ? CC.Estrellas.desbloqueado(m.id) : true);
            const total = Math.max(1, Math.ceil(des.length / 6));
            estadoEd.gruposPag = Math.max(0, Math.min(total - 1, (estadoEd.gruposPag || 0) + Number(val)));
            CC.Sonido.tap();
            dibujar();
            return;
          }
          if (campo === 'look') {
            const m = CC.Kpop && CC.Kpop.porId(val);
            if (m && m.cfg) {
              const c = m.cfg;
              op.cambiar({ piel: c.piel, pelo: c.pelo, colorPelo: c.colorPelo, ropa: c.ropa, estiloRopa: c.estiloRopa, extra: c.extra, cara: c.cara });
              dibujar();
            }
            return;
          }
          const cambios = {};
          if (campo === 'estiloRopa') cambios[campo] = A.ESTILOS_ROPA[Number(val)];
          else if (campo === 'extra') cambios[campo] = A.EXTRAS[Number(val)];
          else if (campo === 'cara') cambios[campo] = A.CARAS[Number(val)];
          else cambios[campo] = Number(val);
          op.cambiar(cambios);
          dibujar();
        }
      };
      escuchar(grupo, 'pointerdown', alPulsar);
      dibujar();
      return { actualizar: dibujar, destruir() { /* escuchar se limpia con la escena */ } };
    },
  };

  // ================================================================ eventos globales
  function alPulsarGlobal(e) {
    const btn = CC.cerca(e, '[data-global]');
    if (!btn) return;
    const accion = btn.getAttribute('data-global');
    if (accion === 'volver') {
      CC.ir('barrio', { x: 78, y: 78 });
    } else if (accion === 'menu') {
      CC.ir('inicio', { x: 1352, y: 78 });
    } else if (accion === 'cerrar') {
      CC.Sonido.tap();
      try { window.close(); } catch (err) {}
      esperar(260, () => { if (!document.hidden) burbuja(1300, 190, 'Usá Alt + F4 para cerrar', { fs: 28, dur: 2400 }); });
    } else if (accion === 'sonido') {
      CC.estado.sonido = !CC.estado.sonido;
      CC.Sonido.silenciar(!CC.estado.sonido);
      actualizarIconosSonido();
      if (CC.estado.sonido) CC.Sonido.tap(); else CC.Sonido.secadorNo();
      CC.guardar();
    } else if (accion === 'pantalla') {
      CC.Sonido.tap();
      try {
        if (!document.fullscreenElement) {
          const p = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
          if (p && p.catch) p.catch(() => {});
        } else if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      } catch (err) { /* sin pantalla completa */ }
    }
  }

  function alTeclear(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const activo = document.activeElement;
    if (!activo || !activo.closest || !activo.closest('#escenario')) return;
    if (!activo.matches('[role="button"], [role="tab"]')) return;
    e.preventDefault();
    const r = activo.getBoundingClientRect();
    const ev = new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 99, isPrimary: true });
    activo.dispatchEvent(ev);
  }

  // ================================================================ vista adaptable (pantallas estiradas)
  CC.vista = { x0: 0, y0: 0, x1: 1600, y1: 900 };
  CC.anchoVisible = 1600;
  CC.fondo = function (color) { const svg = $('escenario'); if (svg) svg.style.backgroundColor = color || '#241B38'; };
  function ajustarVista() {
    const svg = $('escenario'); if (!svg) return;
    const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight), a = w / h, b = 16 / 9;
    let vx = 0, vy = 0, vw = 1600, vh = 900;
    if (a > b + 0.002) { vw = 900 * a; vx = (1600 - vw) / 2; }
    else if (a < b - 0.002) { vh = 1600 / a; vy = (900 - vh) / 2; }
    svg.setAttribute('viewBox', `${vx.toFixed(2)} ${vy.toFixed(2)} ${vw.toFixed(2)} ${vh.toFixed(2)}`);
    CC.vista = { x0: vx, y0: vy, x1: vx + vw, y1: vy + vh };
    CC.anchoVisible = Math.min(2400, Math.max(1600, vw));
  }
  CC.ajustarVista = ajustarVista;

  // ================================================================ arranque
  function iniciar() {
    crearGrano();
    ajustarVista();
    window.addEventListener('resize', () => { ajustarVista(); });
    window.addEventListener('orientationchange', () => { setTimeout(ajustarVista, 250); });
    CC.Sonido.silenciar(!CC.estado.sonido);
    const svg = $('escenario');
    svg.addEventListener('pointerdown', alPulsarGlobal);
    document.addEventListener('keydown', alTeclear);
    // desbloqueo de audio + primer gesto
    const quitarCargando = () => { const c = $('cargando'); if (c) c.classList.add('oculta'); };
    montarEscena(CC.escenas.inicio ? 'inicio' : 'barrio', { inicial: true });
    quitarCargando();
    // Reinicio de personajes para adultos: Mayúsculas + R, dos veces seguidas
    let ultimoReset = 0;
    document.addEventListener('keydown', (e) => {
      if (e.key === 'R' && e.shiftKey && !e.ctrlKey && !e.altKey) {
        const ahora = Date.now();
        if (ahora - ultimoReset < 1600) {
          CC.reiniciarCrew();
          ultimoReset = 0;
          CC.ir(nombreEscena, { color: '#FFF4E0' });
          esperar(1100, () => burbuja(800, 300, 'Personajes reiniciados', { fs: 32, dur: 1800 }));
        } else {
          ultimoReset = ahora;
        }
      }
    });
    // bloqueos para que se sienta app
    document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('#escenario')) e.preventDefault(); });
    document.addEventListener('dragstart', e => e.preventDefault());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
