/* Casita Chispa — Escena: Mi Casa (juego libre + constructor de casa con pisos y paquetes) */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos, M = CC.Muebles;
  const C = A.COLORES;
  const esperar = CC.util.esperar;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ITEMS = M.ITEMS, PACKS = M.PACKS, ORDEN = M.ORDEN;

  const X_MIN = 92, X_MAX = 1508, Y_MIN = 700, Y_MAX = 882;
  const escalaDe = y => 0.74 + clamp((y - Y_MIN) / (Y_MAX - Y_MIN), 0, 1) * 0.12;
  const FONDOS = [
    { nombre: 'Crema', pared: '#FFEFD9', patron: '#FFE2BE', zocalo: '#FFF8EC', borde: '#F2E0C8', piso: '#E8BC8D', tabla: '#D2A071' },
    { nombre: 'Menta', pared: '#DDF3E9', patron: '#CDEBDD', zocalo: '#F7FFFB', borde: '#E3F2EA', piso: '#E7C9A3', tabla: '#CFA87F' },
    { nombre: 'Rosa', pared: '#FFE3EC', patron: '#FFD3E1', zocalo: '#FFF7FA', borde: '#F6E0E8', piso: '#F3DFCB', tabla: '#DDC1A6' },
    { nombre: 'Lila', pared: '#ECE4FA', patron: '#DFD3F5', zocalo: '#FAF7FF', borde: '#EAE1F7', piso: '#E4C7A8', tabla: '#CBA688' },
    { nombre: 'Cielo', pared: '#DFF1FB', patron: '#CDE8F7', zocalo: '#F7FCFF', borde: '#E3F0F8', piso: '#D9E4EA', tabla: '#C0D0DA' },
  ];

  let raizRef = null, modo = 'jugar', selUid = null, arrastre = null, notasInterval = null, packActual = 'muebles';
  let posRuntime = {};

  const casa = () => CC.estado.casa;
  const piso = () => casa().pisos[casa().piso];
  const escenaEl = () => raizRef && raizRef.querySelector('.escena-casa');
  const guardar = () => CC.guardar();
  const uidNuevo = () => 'm' + (casa().sig++);

  // ---------------------------------------------------------------- fondo
  function fondoHTML(fi) {
    const F = FONDOS[fi] || FONDOS[0];
    let lunares = '';
    for (let r = 0; r < 6; r++) for (let c = 0; c < 21; c++) {
      const x = 40 + c * 80 + (r % 2 ? 40 : 0), y = 54 + r * 74;
      lunares += `<circle cx="${x}" cy="${y}" r="7"/>`;
    }
    let tablas = '';
    for (let r = 0; r < 5; r++) {
      const y0 = 590 + r * 62;
      if (r > 0) tablas += `<path d="M0 ${y0} H1600" stroke="${F.tabla}" stroke-width="5" opacity=".7"/>`;
      for (let x = (r % 2 ? 50 : 190); x < 1600; x += 370) tablas += `<path d="M${x} ${y0 + 5} V${y0 + 57}" stroke="${F.tabla}" stroke-width="5" opacity=".7"/>`;
    }
    return `<rect width="1600" height="900" fill="${F.pared}"/><g fill="${F.patron}">${lunares}</g>
      <rect x="0" y="482" width="1600" height="112" fill="${F.zocalo}"/><rect x="0" y="472" width="1600" height="14" rx="7" fill="${F.borde}"/>
      <rect x="0" y="584" width="1600" height="16" fill="${F.tabla}"/><rect x="0" y="596" width="1600" height="304" fill="${F.piso}"/>${tablas}`;
  }

  // ---------------------------------------------------------------- límites y orden
  function maxEsc(def) { return def.capa === 'pared' ? 1.05 : def.capa === 'alfombra' ? 1.25 : 1.4; }
  function limitarItem(it, def, x, y) {
    const e = it.esc || 1, hw = def.ancho * e / 2 + 14;
    x = clamp(x, Math.min(hw, 800), Math.max(1600 - hw, 800));
    if (def.capa === 'pared') y = clamp(y, Math.min(126 + def.alto * e, 500), 558);
    else if (def.capa === 'alfombra') y = clamp(y, 700, 842);
    else y = clamp(y, Math.max(590, 126 + def.alto * e), 886);
    return { x, y };
  }
  function escalaDeItem(def, e) { return clamp(e, 0.6, maxEsc(def)); }
  const capaN = { pared: 0, alfombra: 1, piso: 2 };
  function itemEl(uid) { return raizRef && raizRef.querySelector(`.item-casa[data-uid="${uid}"]`); }
  function porUid(uid) { return piso().items.find(i => i.uid === uid); }
  function radioActivo() { return piso().items.some(it => it.on && ITEMS[it.t] && ITEMS[it.t].accion === 'radio'); }

  // ---------------------------------------------------------------- pintar
  function pintarFondo() {
    const c = raizRef && raizRef.querySelector('#fondo-casa');
    if (c) c.innerHTML = fondoHTML(piso().fondo);
  }

  function pintarItems() {
    const cont = raizRef && raizRef.querySelector('#items-casa');
    if (!cont) return;
    const p = piso();
    const orden = p.items.map((it, idx) => ({ it, idx, def: ITEMS[it.t] })).filter(o => o.def);
    orden.sort((a, b) => (capaN[a.def.capa] - capaN[b.def.capa]) || (a.def.capa === 'alfombra' ? 0 : a.it.y - b.it.y) || (a.idx - b.idx));
    cont.innerHTML = orden.map(({ it, idx, def }) => {
      const esc = it.esc || 1, flip = it.flip < 0 ? -1 : 1;
      const cls = `item-casa item-${it.t}${it.on ? ' item-on' : ''}${modo === 'diseno' && selUid === it.uid ? ' sel' : ''}`;
      return `<g class="${cls}" data-item="${idx}" data-uid="${it.uid}" transform="translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) scale(${(esc * flip).toFixed(3)} ${esc.toFixed(3)})">${def.arte(it)}</g>`;
    }).join('');
  }

  function pintarLuces() {
    const cont = raizRef && raizRef.querySelector('#luces-casa');
    if (!cont) return;
    let s = '';
    piso().items.forEach(it => {
      const def = ITEMS[it.t];
      if (!def) return;
      const e = it.esc || 1;
      if (def.accion === 'lampara' && it.on) {
        const x = it.x.toFixed(0), y = (it.y - 250 * e).toFixed(0);
        s += `<g transform="translate(${x} ${y})"><circle r="${Math.round(440 * e)}" fill="url(#grad-luz)"/><path d="M${(-95 * e).toFixed(0)} 0 L${(95 * e).toFixed(0)} 0 L${(340 * e).toFixed(0)} ${(420 * e).toFixed(0)} L${(-340 * e).toFixed(0)} ${(420 * e).toFixed(0)} Z" fill="url(#grad-luz)" opacity=".55"/></g>`;
      } else if (def.accion === 'calabaza' && it.on) {
        s += `<g transform="translate(${it.x.toFixed(0)} ${(it.y - 56 * e).toFixed(0)})"><circle r="${Math.round(160 * e)}" fill="url(#grad-calabaza)"/></g>`;
      } else if (def.accion === 'chimenea' && it.on) {
        s += `<g transform="translate(${it.x.toFixed(0)} ${(it.y - 50 * e).toFixed(0)})"><circle r="${Math.round(250 * e)}" fill="url(#grad-luz)"/></g>`;
      } else if (def.accion === 'arbol' && it.on) {
        s += `<g transform="translate(${it.x.toFixed(0)} ${(it.y - 190 * e).toFixed(0)})"><circle r="${Math.round(220 * e)}" fill="url(#grad-luz)" opacity=".8"/></g>`;
      }
    });
    cont.innerHTML = s;
  }

  function pintarPersonajes() {
    const cont = raizRef && raizRef.querySelector('#personajes-casa');
    if (!cont) return;
    posRuntime = {};
    if (modo === 'diseno') { cont.innerHTML = ''; return; }
    const p = piso(), porU = {};
    p.items.forEach(it => { porU[it.uid] = it; });
    const lista = [];
    p.personajes.forEach(c => {
      if (!c || !CC.estado.crew[c.idx]) return;
      let pos = { x: c.x, y: c.y, esc: escalaDe(c.y), sombra: true, sentado: false };
      if (c.sentado) {
        const it = porU[c.sentado.uid], def = it && ITEMS[it.t];
        if (it && def && def.asiento) {
          const a = def.asiento, n = a.n || 1, slot = clamp(c.sentado.slot | 0, 0, n - 1);
          const ei = it.esc || 1, fl = it.flip < 0 ? -1 : 1;
          const dx = (a.dx + (n > 1 ? (slot - (n - 1) / 2) * a.sep : 0)) * ei * fl;
          pos = { x: it.x + dx, y: it.y + a.dy * ei, esc: 0.8 * Math.sqrt(ei), sombra: false, sentado: true };
        } else { c.sentado = null; }
      }
      posRuntime[c.idx] = pos;
      lista.push({ c, pos });
    });
    lista.sort((a, b) => a.pos.y - b.pos.y);
    const radio = radioActivo();
    cont.innerHTML = lista.map(({ c, pos }) => {
      const cfg = CC.estado.crew[c.idx], esc = pos.esc;
      const cara = c.caraTemp || cfg.cara || 'feliz';
      const clases = (c.salta ? 'salta' : 'respira') + (radio && !c.comiendo ? ' baila' : '');
      const pj = A.personaje(cfg, { x: -120 * esc, y: -414 * esc, escala: esc, pose: 'parado', cara, sombra: pos.sombra, clase: clases, attrs: `style="--retraso:${(-c.idx * 0.4).toFixed(2)}s"` });
      const comida = `<g class="pj-comida" transform="translate(${(76 * esc).toFixed(1)} ${(-124 * esc).toFixed(1)})" pointer-events="none"></g>`;
      return `<g class="pj-casa${radio && !c.comiendo ? ' baila' : ''}" data-pj="${c.idx}" role="button" tabindex="0" aria-label="Jugar con ${cfg.nombre}" transform="translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})">${pj}${comida}</g>`;
    }).join('');
  }
  function wrapperDe(idx) { return raizRef && raizRef.querySelector(`.pj-casa[data-pj="${idx}"]`); }

  function chipsHTML() {
    const p = piso();
    let s = '';
    CC.estado.crew.forEach((cfg, i) => {
      const x = 158 + i * 76, y = 74, sel = p.personajes.some(c => c.idx === i);
      s += `<g class="chip-cliente" data-cliente="${i}" role="button" tabindex="0" aria-label="${sel ? 'Sacar' : 'Traer'} a ${cfg.nombre} de este piso" transform="translate(${x} ${y})">
        <g class="btn-cuerpo">
          <circle cy="4" r="32" fill="${sel ? '#D69C14' : '#D9C4A3'}"/><circle r="32" fill="${sel ? '#FFC83D' : '#FFF7E8'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="5"/>
          <g clip-path="url(#clip-cli-casa)">${A.mini(cfg, { x: -34, y: -43, ancho: 68, alto: 70 })}</g>
        </g>
        ${sel ? `<g transform="translate(22 22)"><circle r="11" fill="#74C365" stroke="#FFFDF8" stroke-width="4"/>${A.iconoSVG('check', -7.5, -7.5, 15, '#FFFDF8')}</g>` : ''}
      </g>`;
    });
    return s;
  }

  function pildora(x, y, w, h, texto, fill, labio, icono, accion, colorTexto, colorIcono) {
    return `<g class="boton-ui" data-accion="${accion}" role="button" tabindex="0" aria-label="${texto}" transform="translate(${x} ${y})">
      <g class="btn-cuerpo">
        <rect x="0" y="6" width="${w}" height="${h}" rx="${h / 2}" fill="${labio}"/>
        <rect x="0" y="0" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="#FFFDF8" stroke-width="5"/>
        ${A.iconoSVG(icono, 20, (h - 34) / 2, 34, colorIcono || '#FFFDF8')}
        <text x="${68 + (w - 80) / 2}" y="${h / 2 + 11}" text-anchor="middle" font-size="31" font-weight="600" fill="${colorTexto || '#FFFDF8'}">${texto}</text>
      </g></g>`;
  }

  function pintarBarra() {
    const cont = raizRef && raizRef.querySelector('#barra-casa');
    if (!cont) return;
    const c = casa(), p = piso(), N = c.pisos.length;
    let s = '';
    if (modo === 'jugar') {
      s += pildora(690, 42, 220, 64, 'Diseñar', '#8A6BE0', '#6648BF', 'pincel', 'modo', '#FFFDF8', '#FFFDF8');
      s += `<g id="chips-casa">${chipsHTML()}</g>`;
    } else {
      s += pildora(690, 42, 220, 64, 'Jugar', '#74C365', '#57A44A', 'check', 'modo', '#FFFDF8', '#FFFDF8');
      s += `<g id="chips-casa"></g>`;
    }
    // botón día / noche
    s += CC.botonUI({ x: 960, y: 74, r: 36, fill: '#FFF7E8', labio: '#D9C4A3', icono: c.noche ? 'sol' : 'luna', accion: 'noche', etiqueta: c.noche ? 'Cambiar a día' : 'Cambiar a noche' });
    // botones de pisos
    for (let i = 0; i < N; i++) {
      const y = 628 - i * 62, act = i === c.piso;
      s += `<g class="boton-ui" data-accion="piso" data-val="${i}" role="button" tabindex="0" aria-label="Ir al piso ${i + 1}" transform="translate(1528 ${y})">
        <g class="btn-cuerpo">
          <circle cy="4" r="30" fill="${act ? '#D69C14' : '#D9C4A3'}"/><circle r="30" fill="${act ? '#FFD45C' : '#FFF7E8'}" stroke="${act ? '#FFFDF8' : 'none'}" stroke-width="5"/>
          <text x="0" y="11" text-anchor="middle" font-size="30" font-weight="700" fill="${C.tinta}">${i + 1}</text>
        </g></g>`;
    }
    if (modo === 'diseno' && N < 4) {
      const y = 628 - N * 62;
      s += CC.botonUI({ x: 1528, y, r: 30, fill: '#2EC4B6', labio: '#178F84', icono: 'mas', colorIcono: '#FFFDF8', accion: 'addPiso', etiqueta: 'Agregar un piso' });
    }
    if (modo === 'diseno' && N > 1) {
      s += CC.botonUI({ x: 1522, y: 688, r: 28, fill: '#FF6B57', labio: '#C8432F', icono: 'basura', colorIcono: '#FFFDF8', accion: 'borrarPiso', etiqueta: 'Quitar este piso' });
    }
    cont.innerHTML = s;
  }

  function buscarLugar(def, esc) {
    const p = piso(), capa = def.capa;
    const hw = def.ancho * esc / 2 + 12, top0 = def.alto * esc;
    const ys = capa === 'pared' ? [360, 460, 280, 500] : capa === 'alfombra' ? [760] : [700, 790, 660];
    const xs = [770, 950, 590, 1130, 420, 1310, 250, 1430, 1010, 520, 860, 1200, 690];
    for (const y0 of ys) for (const x0 of xs) {
      const lim = limitarItem({ esc }, def, x0, y0);
      const top = lim.y - top0, bot = lim.y;
      const choca = p.items.some(it => {
        const d2 = ITEMS[it.t]; if (!d2 || d2.capa !== capa) return false;
        const e2 = it.esc || 1, hw2 = d2.ancho * e2 / 2 + 12;
        if (Math.abs(it.x - lim.x) > hw + hw2 - 26) return false;
        if (capa === 'alfombra') return true;
        const top2 = it.y - d2.alto * e2;
        return !(bot < top2 - 6 || top > it.y + 18);
      });
      if (!choca) return lim;
    }
    return limitarItem({ esc }, def, 800, capa === 'pared' ? 360 : capa === 'alfombra' ? 760 : 700);
  }

  function vistaItem(def) {
    const vx = -def.ancho / 2 - 6, vy = -def.alto - 8, vw = def.ancho + 12, vh = def.alto + 18;
    return `<svg x="-38" y="-38" width="76" height="76" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid meet" pointer-events="none">${def.arte({})}</svg>`;
  }

  function pintarPanel() {
    const cont = raizRef && raizRef.querySelector('#panel-casa');
    if (!cont) return;
    if (modo !== 'diseno') { cont.innerHTML = ''; return; }
    const p = piso();
    let s = `<rect x="36" y="722" width="1528" height="170" rx="50" fill="#E3CEAA"/><rect x="36" y="714" width="1528" height="170" rx="50" fill="#FFF8EA"/>`;
    s += `<rect x="62" y="734" width="1476" height="130" rx="38" fill="none" stroke="#F1E3CC" stroke-width="4"/>`;
    // pestañas de paquetes
    PACKS.forEach((pk, i) => {
      const act = pk.id === packActual, x = 58 + i * 158;
      s += `<g class="pestana ${act ? 'activa' : ''}" data-accion="pack" data-val="${pk.id}" role="tab" aria-selected="${act}" tabindex="0" aria-label="Paquete ${pk.nombre}" transform="translate(${x} 658)">
        <g class="btn-cuerpo">
          <rect x="0" y="6" width="150" height="52" rx="26" fill="${act ? '#D69C14' : '#E0CBA7'}"/><rect x="0" y="0" width="150" height="52" rx="26" fill="${act ? '#FFC83D' : '#FFF1D9'}"/>
          <text x="75" y="35" text-anchor="middle" font-size="25" font-weight="600" fill="${C.tinta}">${pk.nombre}</text>
        </g></g>`;
    });
    // fondos
    s += `<rect x="966" y="664" width="352" height="52" rx="26" fill="#E0CBA7"/><rect x="966" y="658" width="352" height="52" rx="26" fill="#FFF1D9"/>
      <text x="1008" y="692" text-anchor="middle" font-size="20" font-weight="600" fill="#9A7B55">FONDO</text>`;
    FONDOS.forEach((F, i) => {
      const act = p.fondo === i, x = 1072 + i * 50;
      s += `<g class="opcion ${act ? 'sel' : ''}" data-accion="fondo" data-val="${i}" role="button" tabindex="0" aria-label="Fondo ${F.nombre}" transform="translate(${x} 684)">
        <g class="btn-cuerpo">
          <circle cy="3" r="21" fill="#D9C4A3"/><circle r="21" fill="${F.pared}"/><path d="M-21 0 A21 21 0 0 0 21 0 Z" fill="${F.piso}"/>
          <circle r="21" fill="none" stroke="${act ? '#FFC83D' : '#FFFDF8'}" stroke-width="${act ? 6 : 4}"/>
        </g></g>`;
    });
    // catálogo
    const ids = ORDEN[packActual] || [];
    const n = ids.length, esp = n > 12 ? 94 : 104, r = n > 12 ? 39 : 42;
    const inicio = 800 - ((n - 1) * esp) / 2;
    ids.forEach((id, i) => {
      const def = ITEMS[id];
      s += `<g class="opcion" data-accion="add" data-val="${id}" role="button" tabindex="0" aria-label="Agregar ${def.nombre}" transform="translate(${(inicio + i * esp).toFixed(1)} 800)">
        <g class="btn-cuerpo"><circle r="${r}" fill="#FFE9C9"/>${vistaItem(def)}</g></g>`;
    });
    cont.innerHTML = s;
  }

  function pintarAccionesSel() {
    const cont = raizRef && raizRef.querySelector('#acciones-sel');
    if (!cont) return;
    if (modo !== 'diseno' || !selUid || !porUid(selUid)) { cont.innerHTML = ''; return; }
    const y = 152, r = 33;
    cont.innerHTML = `
      ${CC.botonUI({ x: 636, y, r, fill: '#2EC4B6', labio: '#178F84', icono: 'copiar', colorIcono: '#FFFDF8', accion: 'dup', etiqueta: 'Duplicar' })}
      ${CC.botonUI({ x: 718, y, r, fill: '#8A6BE0', labio: '#6648BF', icono: 'voltear', colorIcono: '#FFFDF8', accion: 'flip', etiqueta: 'Dar vuelta' })}
      ${CC.botonUI({ x: 800, y, r, fill: '#FFC83D', labio: '#D69C14', icono: 'mas', colorIcono: C.tinta, accion: 'mas', etiqueta: 'Hacer más grande' })}
      ${CC.botonUI({ x: 882, y, r, fill: '#FFC83D', labio: '#D69C14', icono: 'menos', colorIcono: C.tinta, accion: 'menos', etiqueta: 'Hacer más chico' })}
      ${CC.botonUI({ x: 964, y, r, fill: '#FF6B57', labio: '#C8432F', icono: 'basura', colorIcono: '#FFFDF8', accion: 'borrar', etiqueta: 'Borrar mueble' })}`;
  }

  function refrescar() {
    pintarFondo(); pintarItems(); pintarLuces(); pintarPersonajes();
    pintarBarra(); pintarPanel(); pintarAccionesSel();
  }
  function refrescarSuave() { pintarItems(); pintarPersonajes(); pintarBarra(); pintarPanel(); pintarAccionesSel(); pintarLuces(); }

  // ---------------------------------------------------------------- notitas de la radio
  function actualizarRadio() {
    const act = radioActivo();
    if (act && !notasInterval) {
      notasInterval = CC.util.cada(1350, () => {
        if (modo === 'diseno') return;
        const r = piso().items.find(it => it.on && ITEMS[it.t] && ITEMS[it.t].accion === 'radio');
        if (r) Fx.notas(r.x, r.y - 112 * (r.esc || 1), 2);
      });
    } else if (!act && notasInterval) { clearInterval(notasInterval); notasInterval = null; }
    S.musica(act ? 'fiesta' : 'barrio');
  }

  // ---------------------------------------------------------------- acciones de muebles
  function accionCasa(nombre, it) {
    const def = ITEMS[it.t], e = it.esc || 1;
    const cx = it.x, cy = it.y;
    switch (nombre) {
      case 'tv': {
        it.canal = ((it.canal || 0) + 1) % 4;
        if (it.canal === 0) S.maullido(); else if (it.canal === 1) { S.whoosh(); S.sorpresa(); } else if (it.canal === 2) S.yupi(); else S.clic();
        guardar(); pintarItems();
        Fx.estrellitas(cx + 150 * e, cy - 400 * e, 3, ['#FFF7E8', '#FFC83D']);
        break;
      }
      case 'radio': {
        it.on = !it.on;
        if (it.on) { S.tap(); S.chispa(); } else S.clic();
        guardar(); actualizarRadio(); pintarItems(); pintarPersonajes(); pintarLuces();
        break;
      }
      case 'lampara': {
        it.on = !it.on; S.clic(); if (it.on) S.chispa();
        guardar(); pintarItems(); pintarLuces();
        break;
      }
      case 'planta': {
        it.on = !it.on; guardar();
        if (it.on) { S.magia(); Fx.estrellitas(cx, cy - 185 * e, 10, ['#FF8FB8', '#FFC83D', '#B9A2F2', '#FFF7E8']); } else S.pop(0.8);
        pintarItems();
        break;
      }
      case 'galletas': {
        const p = piso(); const c = p.personajes.find(x => !x.comiendo) || p.personajes[0];
        if (!c) { S.pop(0.9); Fx.estrellitas(cx, cy - 80 * e, 5, ['#DFA96C', '#FFF7E8', '#FFC83D']); Fx.burbuja(cx, cy - 190, '¡Galletas!', { fs: 28, dur: 1200 }); break; }
        alimentar(c); break;
      }
      case 'nevera': S.sorbo(); S.chispa(); Fx.estrellitas(cx, cy - 270 * e, 9, ['#9FE0FF', '#FFFDF8', '#7FE0D6']); Fx.burbuja(cx, cy - 390 * e, '¡Fresquito!', { fs: 28, dur: 1200 }); break;
      case 'cocina': S.campana(); S.sorbo(); Fx.corazones(cx, cy - 310 * e, 4); Fx.estrellitas(cx, cy - 330 * e, 6, ['#FFFDF8', '#FFC83D']); break;
      case 'arbol': case 'luces': {
        it.on = !it.on; guardar(); S.chispa(); if (!it.on) S.clic();
        pintarItems(); pintarLuces();
        Fx.estrellitas(cx, cy - (def.capa === 'pared' ? 0.55 : 0.72) * def.alto * e, 8, ['#FFE45C', '#FF8FB8', '#7FE0FF', '#FFFDF8']);
        break;
      }
      case 'calabaza': { it.on = !it.on; guardar(); S.buu(); pintarItems(); pintarLuces(); Fx.burbuja(cx + 30, cy - 150 * e, '¡Buu!', { fs: 30, dur: 1200 }); break; }
      case 'chimenea': { it.on = !it.on; guardar(); S.chispa(); if (!it.on) S.clic(); pintarItems(); pintarLuces(); break; }
      case 'santa': S.jojojo(); Fx.burbuja(cx + 20, cy - 262 * e, '¡Jo, jo, jo!', { fs: 30, dur: 1400 }); Fx.corazones(cx, cy - 200 * e, 4); break;
      case 'nieve': S.campana(); S.chispa(); Fx.estrellitas(cx, cy - 190 * e, 10, ['#FFFDF8', '#9FE0FF', '#FFC83D']); break;
      case 'regalo': S.yupi(); Fx.confeti(cx, cy - 120 * e, 30); Fx.estrellitas(cx, cy - 90 * e, 8); break;
      case 'fantasma': S.buu(); Fx.burbuja(cx + 30, cy - 190 * e, '¡Buu!', { fs: 30, dur: 1300 }); Fx.estrellitas(cx, cy - 120 * e, 6, ['#FFFDF8', '#B9A2F2']); break;
      case 'magia': S.magia(); Fx.estrellitas(cx, cy - 150 * e, 10, ['#FFE45C', '#B9A2F2', '#FF8FB8']); break;
      case 'arana': S.quien(); S.buu(); Fx.burbuja(cx, cy - 190 * e, '¡Ay!', { fs: 26, dur: 1000 }); break;
      case 'caldero': S.magia(); S.burbujas(); Fx.estrellitas(cx, cy - 150 * e, 10, ['#9BF07F', '#C4FFA8', '#FFE45C']); break;
      case 'monstruo': S.grunido(); Fx.burbuja(cx + 30, cy - 220 * e, '¡Gruñ!', { fs: 30, dur: 1100 }); Fx.estrellitas(cx, cy - 140 * e, 5, ['#9BF07F', '#FFE45C']); break;
      case 'gatoNegro': case 'gatito': S.maullido(); Fx.corazones(cx, cy - 140 * e, 4); break;
      case 'perrito': S.ladrido(); Fx.corazones(cx, cy - 130 * e, 4); break;
      case 'conejo': S.salto(); S.pop(1.5); Fx.burbuja(cx + 26, cy - 190 * e, '¡Boing!', { fs: 28, dur: 1100 }); Fx.estrellitas(cx, cy - 120 * e, 5); break;
      case 'pecera': S.burbujas(); Fx.estrellitas(cx, cy - 150 * e, 8, ['#9FE0FF', '#FFFDF8', '#5AB8F0']); break;
      case 'comedero': S.crunch(); Fx.corazones(cx, cy - 60 * e, 3); break;
      case 'torta': S.yupi(); S.exito(); Fx.confeti(cx, cy - 190 * e, 46); Fx.burbuja(cx + 30, cy - 250 * e, '¡Feliz cumple!', { fs: 30, dur: 1500 }); break;
      case 'globos': S.boing(); Fx.corazones(cx, cy - 200 * e, 5); Fx.estrellitas(cx, cy - 170 * e, 5); break;
      case 'pinata': S.yupi(); S.chispa(); Fx.confeti(cx, cy - 190 * e, 54); Fx.estrellitas(cx, cy - 160 * e, 14, ['#FFC83D', '#FF8FB8', '#2EC4B6', '#8A6BE0', '#FF6B57']); break;
      default: S.pop(1.1); Fx.estrellitas(cx, cy - def.alto * e * 0.5, 5);
    }
  }

  // ---------------------------------------------------------------- galletas
  function cookieSVG(r) {
    const ch = [[-0.32, -0.28, 0.16], [0.3, -0.12, 0.15], [-0.08, 0.3, 0.14], [0.33, 0.32, 0.12], [-0.42, 0.18, 0.11]];
    return `<circle r="${r}" fill="#DFA96C"/><circle r="${r - 1.5}" fill="none" stroke="#C98F55" stroke-width="${Math.max(2, r * 0.14)}" opacity=".75"/>
      <path d="M${-r * 0.52} ${-r * 0.2} Q${-r * 0.36} ${-r * 0.56} ${-r * 0.05} ${-r * 0.6}" stroke="#F0C48E" stroke-width="${Math.max(2, r * 0.14)}" fill="none" stroke-linecap="round" opacity=".8"/>
      ${ch.map(c => `<circle cx="${(c[0] * r).toFixed(1)}" cy="${(c[1] * r).toFixed(1)}" r="${(c[2] * r).toFixed(1)}" fill="#85502F"/>`).join('')}`;
  }
  function alimentar(c) {
    if (c.comiendo) return;
    c.comiendo = true; c.salta = false; c.caraTemp = 'lengua';
    const turno = (c.comidaTurno = (c.comidaTurno || 0) + 1);
    pintarPersonajes();
    const colocar = (esc) => {
      const el = wrapperDe(c.idx); if (!el) return;
      const hueco = el.querySelector('.pj-comida'); if (!hueco) return;
      hueco.innerHTML = `<g class="cookie-bocado" style="transform-box:fill-box;transform-origin:center;transform:rotate(-10deg) scale(${esc})">${cookieSVG(34)}</g>`;
      const b = hueco.querySelector('.cookie-bocado');
      CC.util.anim(b, [{ transform: `translateY(-28px) rotate(-10deg) scale(${(esc * 0.5).toFixed(2)})`, opacity: 0 }, { transform: `translateY(0px) rotate(-10deg) scale(${esc})`, opacity: 1 }], { duration: 250, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    };
    colocar(1); S.crunch();
    const pasos = [[560, 0.8, 'crunch'], [1120, 0.58, 'crunch'], [1640, 0.36, 'crunch'], [2080, 0, 'fin']];
    pasos.forEach(([t, esc, tipo]) => esperar(t, () => {
      const pos = posRuntime[c.idx];
      if (c.comidaTurno !== turno || !piso().personajes.includes(c) || !pos) return;
      if (tipo === 'crunch') { S.crunch(); colocar(esc); Fx.estrellitas(pos.x + 76 * pos.esc, pos.y - 124 * pos.esc, 6, ['#DFA96C', '#C98F55', '#F0C48E', '#FFF7E8']); }
      else {
        c.comiendo = false; c.caraTemp = 'risa';
        pintarPersonajes();
        S.nom(); S.yupi();
        Fx.corazones(pos.x, pos.y - 290, 5); Fx.estrellitas(pos.x, pos.y - 250, 6);
        Fx.burbuja(pos.x + 40, pos.y - 300, ['¡Ñam!', '¡Rico!', '¡Mmm!'][Math.floor(Math.random() * 3)], { fs: 30, dur: 1300 });
        esperar(1300, () => { if (c.comidaTurno === turno && piso().personajes.includes(c) && !c.comiendo) { c.caraTemp = null; pintarPersonajes(); } });
      }
    }));
  }

  // ---------------------------------------------------------------- personajes: arrastrar, sentar, tocar
  function liberarBien(c) { c.sentado = null; }
  function iniciarPj(e, pjEl) {
    if (modo !== 'jugar') return;
    const idx = Number(pjEl.getAttribute('data-pj'));
    const c = piso().personajes.find(x => x.idx === idx);
    if (!c) return;
    const pos = CC.punto(e);
    if (c.comiendo) { S.quien(); const rp = posRuntime[idx]; if (rp) Fx.corazones(rp.x, rp.y - 280, 2); return; }
    let dx = 0, dy = 0;
    if (c.sentado) {
      liberarBien(c);
      c.x = clamp(pos.x, X_MIN, X_MAX); c.y = clamp(pos.y + 120, Y_MIN, Y_MAX);
      dx = 0; dy = pos.y - (c.y - 140);
      pintarPersonajes();
    } else {
      dx = pos.x - c.x; dy = pos.y - (c.y - 140);
    }
    const el = wrapperDe(idx); if (!el) return;
    el.classList.add('arrastrando');
    arrastre = { tipo: 'pj', idx, dx, dy, movido: false, x0: pos.x, y0: pos.y };
  }
  function soltarPj(a, pos) {
    const p = piso(), c = p.personajes.find(x => x.idx === a.idx);
    if (!c) return;
    const el = wrapperDe(c.idx); if (el) el.classList.remove('arrastrando');
    if (!a.movido) {
      c.salta = true; c.caraTemp = 'risa';
      c.saltaTurno = (c.saltaTurno || 0) + 1;
      const st = c.saltaTurno;
      S.quien(); pintarPersonajes();
      const rp = posRuntime[c.idx] || { x: c.x, y: c.y };
      Fx.corazones(rp.x, rp.y - 300, 4);
      esperar(660, () => { if (c.saltaTurno === st && p.personajes.includes(c) && !c.comiendo) { c.salta = false; c.caraTemp = null; pintarPersonajes(); } });
    } else if (pos.y < 772 && intentarSentar(c, pos)) {
      guardar(); pintarPersonajes();
    } else {
      c.x = clamp(c.x, X_MIN, X_MAX); c.y = clamp(c.y, Y_MIN, Y_MAX);
      S.boing(); S.pop(0.8); Fx.polvo(c.x, c.y + 2, 5);
      guardar(); pintarPersonajes();
    }
  }
  function intentarSentar(c, pos) {
    const p = piso();
    let mejor = null, mejorArea = Infinity;
    p.items.forEach(it => {
      const def = ITEMS[it.t];
      if (!def || !def.asiento || def.capa !== 'piso') return;
      const e = it.esc || 1, hw = def.ancho * e / 2 + 24;
      const top = it.y - Math.min(def.alto * e * 0.85, 250 * e) - 30;
      if (pos.x >= it.x - hw && pos.x <= it.x + hw && pos.y >= top && pos.y <= it.y + 46) {
        const area = def.ancho * e;
        if (area < mejorArea) { mejorArea = area; mejor = it; }
      }
    });
    if (!mejor) return false;
    const def = ITEMS[mejor.t], as = def.asiento, n = as.n || 1, ei = mejor.esc || 1, fl = mejor.flip < 0 ? -1 : 1;
    const xSlot = s => mejor.x + (as.dx + (n > 1 ? (s - (n - 1) / 2) * as.sep : 0)) * ei * fl;
    const ocupados = {};
    p.personajes.forEach(o => { if (o !== c && o.sentado && o.sentado.uid === mejor.uid) ocupados[o.sentado.slot] = o; });
    let slot = -1, mejorD = 1e9;
    for (let s = 0; s < n; s++) { if (ocupados[s]) continue; const d = Math.abs(pos.x - xSlot(s)); if (d < mejorD) { mejorD = d; slot = s; } }
    if (slot < 0) {
      for (let s = 0; s < n; s++) { const d = Math.abs(pos.x - xSlot(s)); if (d < mejorD) { mejorD = d; slot = s; } }
      const oc = ocupados[slot];
      if (oc) { oc.sentado = null; oc.x = clamp(mejor.x + (slot === 0 ? -1 : 1) * def.ancho * 0.32, X_MIN, X_MAX); oc.y = Math.min(880, mejor.y + 64); Fx.polvo(oc.x, oc.y, 4); }
    }
    c.sentado = { uid: mejor.uid, slot }; c.salta = false; c.caraTemp = null;
    S.boing(); S.pop(1.1);
    Fx.corazones(xSlot(slot), mejor.y - def.alto * ei * 0.55, 3); Fx.estrellitas(xSlot(slot), mejor.y - def.alto * ei * 0.5, 5);
    return true;
  }

  function togglePersonaje(i) {
    if (modo !== 'jugar' || arrastre) return;
    const p = piso();
    const ex = p.personajes.find(c => c.idx === i);
    if (ex) {
      ex.comidaTurno = (ex.comidaTurno || 0) + 1;
      p.personajes = p.personajes.filter(c => c !== ex);
      S.pop(0.85);
    } else {
      const spots = [[560, 840], [730, 856], [882, 838], [420, 860], [1010, 852]];
      const spot = spots.find(([x, y]) => !p.personajes.some(c => !c.sentado && Math.hypot(c.x - x, c.y - y) < 120)) || [700, 860];
      const c = { idx: i, x: spot[0], y: spot[1], sentado: null, salta: true, caraTemp: 'risa' };
      c.saltaTurno = (c.saltaTurno || 0) + 1;
      const st = c.saltaTurno;
      p.personajes.push(c);
      S.pop(1.15); S.yupi();
      Fx.estrellitas(spot[0], spot[1] - 200, 6);
      esperar(660, () => { if (c.saltaTurno === st && p.personajes.includes(c) && !c.comiendo) { c.salta = false; c.caraTemp = null; pintarPersonajes(); } });
    }
    guardar(); pintarPersonajes(); pintarBarra();
  }

  // ---------------------------------------------------------------- muebles: agregar, arrastrar, transformar
  function iniciarItem(e, el) {
    const uid = el.getAttribute('data-uid');
    const it = porUid(uid), def = it && ITEMS[it.t];
    if (!it || !def) return;
    const pos = CC.punto(e);
    if (modo === 'diseno' && selUid !== uid) { selUid = uid; pintarItems(); pintarAccionesSel(); S.clic(); }
    const el2 = itemEl(uid);
    if (el2) el2.classList.add('arrastrando');
    arrastre = { tipo: 'item', uid, dx: pos.x - it.x, dy: pos.y - it.y, movido: false, x0: pos.x, y0: pos.y, play: modo === 'jugar' };
  }
  function moverItem(it, pos) {
    const def = ITEMS[it.t]; if (!def) return;
    const lim = limitarItem(it, def, pos.x - arrastre.dx, pos.y - arrastre.dy);
    it.x = lim.x; it.y = lim.y;
    const el = itemEl(it.uid);
    if (el) el.setAttribute('transform', `translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) scale(${((it.esc || 1) * (it.flip < 0 ? -1 : 1)).toFixed(3)} ${(it.esc || 1).toFixed(3)})`);
  }
  function soltarItem(a, pos) {
    const it = porUid(a.uid), def = it && ITEMS[it.t];
    const el = itemEl(a.uid); if (el) el.classList.remove('arrastrando');
    if (!it || !def) return;
    if (!a.movido) {
      if (a.play && def.accion) { arrastre = null; accionCasa(def.accion, it); return; }
      if (a.play) S.pop(1.05);
      pintarItems(); pintarAccionesSel();
      return;
    }
    guardar();
    S.boing();
    if (!a.play) S.clic();
    pintarItems(); pintarPersonajes(); pintarAccionesSel(); pintarLuces();
  }

  function agregarItem(tipo) {
    const def = ITEMS[tipo]; if (!def) return;
    const p = piso();
    if (p.items.length >= 46) { S.nada(); Fx.burbuja(800, 640, '¡Muchos muebles!', { fs: 28, dur: 1400 }); return; }
    const c = casa();
    c.sig = (c.sig || 60) + 1;
    const it = { uid: uidNuevo(), t: tipo, x: 800, y: 700, esc: def.esc || 1, flip: 1 };
    if (tipo === 'tele') it.canal = 0;
    const lim = buscarLugar(def, it.esc);
    it.x = lim.x; it.y = lim.y;
    p.items.push(it); selUid = it.uid;
    S.pop(1.1 + Math.random() * 0.3);
    guardar(); pintarItems(); pintarAccionesSel();
    Fx.estrellitas(it.x, it.y - def.alto * (it.esc || 1) * 0.5, 7);
  }
  function transformarSel(op) {
    const it = porUid(selUid), def = it && ITEMS[it.t];
    if (!it || !def) return;
    const p = piso();
    if (op === 'dup') {
      if (p.items.length >= 46) { S.nada(); return; }
      casa().sig = (casa().sig || 60) + 1;
      const lim = limitarItem(it, def, it.x + 50, it.y + 26);
      const copia = { uid: uidNuevo(), t: it.t, x: lim.x, y: lim.y, esc: it.esc || 1, flip: it.flip < 0 ? -1 : 1 };
      if (it.canal !== undefined) copia.canal = it.canal;
      p.items.push(copia); selUid = copia.uid; S.pop(1.3);
    } else if (op === 'flip') { it.flip = (it.flip || 1) * -1; S.quien(); }
    else if (op === 'mas' || op === 'menos') {
      const paso = op === 'mas' ? 0.12 : -0.12;
      const nueva = escalaDeItem(def, (it.esc || 1) + paso);
      if (nueva === (it.esc || 1)) { S.nada(); return; }
      it.esc = Number(nueva.toFixed(2));
      const lim = limitarItem(it, def, it.x, it.y); it.x = lim.x; it.y = lim.y;
      S.pop(op === 'mas' ? 1.35 : 0.85);
    } else if (op === 'borrar') {
      p.personajes.forEach(c => { if (c.sentado && c.sentado.uid === it.uid) { c.sentado = null; c.x = clamp(it.x, X_MIN, X_MAX); c.y = Math.min(880, it.y + 24); } });
      p.items = p.items.filter(x => x !== it);
      selUid = null; S.plop();
    }
    guardar(); pintarItems(); pintarAccionesSel(); pintarPersonajes(); pintarLuces();
  }

  // ---------------------------------------------------------------- pisos, fondo, modo
  function cambiarPiso(i) {
    if (arrastre || i === casa().piso) return;
    casa().piso = clamp(i, 0, casa().pisos.length - 1);
    selUid = null; guardar(); S.tap();
    refrescar(); actualizarRadio();
    Fx.burbuja(1460, 560, 'Piso ' + (casa().piso + 1), { fs: 28, dur: 1000 });
  }
  function agregarPiso() {
    const c = casa();
    if (c.pisos.length >= 4) { S.nada(); Fx.burbuja(1528, 420, '¡Máximo 4 pisos!', { fs: 26, dur: 1500 }); return; }
    const ult = c.pisos[c.pisos.length - 1];
    c.pisos.push({ fondo: (ult.fondo + 1) % 5, items: [], personajes: [] });
    c.piso = c.pisos.length - 1; selUid = null;
    S.yupi(); S.pop(1.2); guardar();
    refrescar(); actualizarRadio();
    Fx.confeti(800, 240, 30);
    Fx.burbuja(800, 640, '¡Piso nuevo!', { fs: 32, dur: 1700 });
  }
  function borrarPiso() {
    const c = casa(), p = piso();
    if (c.pisos.length <= 1) return;
    if (p.items.length > 0) { S.nada(); Fx.burbuja(1522, 610, '¡Sacá los muebles primero!', { fs: 26, dur: 1700 }); return; }
    c.pisos.splice(c.piso, 1);
    c.piso = clamp(c.piso, 0, c.pisos.length - 1);
    selUid = null; S.plop(); guardar(); refrescar(); actualizarRadio();
  }
  function cambiarFondo(i) {
    if (piso().fondo === i) return;
    piso().fondo = i; S.tap(); S.chispa(); guardar(); pintarFondo(); pintarPanel();
  }
  function cambiarModo(m) {
    if (arrastre || modo === m) return;
    modo = m; selUid = null;
    const e = escenaEl(); if (e) e.classList.toggle('modo-diseno', m === 'diseno');
    S.pop(m === 'diseno' ? 1.25 : 0.9); S.tap();
    refrescar();
    if (m === 'diseno') Fx.burbuja(800, 596, 'Tocá un mueble para moverlo o cambiarlo', { fs: 27, dur: 2000 });
    else Fx.burbuja(800, 620, '¡A jugar!', { fs: 30, dur: 1000 });
  }
  function toggleNoche() {
    casa().noche = !casa().noche;
    const e = escenaEl(); if (e) e.classList.toggle('casa-noche', casa().noche);
    guardar(); pintarBarra();
    if (casa().noche) { S.reloj(); S.bostezo(); } else { S.campana(); S.reloj(); }
  }

  // ---------------------------------------------------------------- UI
  function accionUI(accion, val, acc) {
    switch (accion) {
      case 'modo': cambiarModo(val === 'diseno' || val === 'jugar' ? val : (modo === 'jugar' ? 'diseno' : 'jugar')); break;
      case 'noche': toggleNoche(); break;
      case 'piso': cambiarPiso(Number(val)); break;
      case 'addPiso': agregarPiso(); break;
      case 'borrarPiso': borrarPiso(); break;
      case 'fondo': cambiarFondo(Number(val)); break;
      case 'pack': if (packActual !== val) { packActual = val; S.tap(); pintarPanel(); } break;
      case 'add': agregarItem(val); break;
      case 'dup': case 'flip': case 'mas': case 'menos': case 'borrar': transformarSel(accion); break;
    }
  }

  // ---------------------------------------------------------------- puntero
  function alMover(e) {
    if (!arrastre) return;
    const pos = CC.punto(e);
    if (!arrastre.movido && Math.hypot(pos.x - arrastre.x0, pos.y - arrastre.y0) > 7) arrastre.movido = true;
    if (!arrastre.movido) return;
    if (arrastre.tipo === 'pj') {
      const c = piso().personajes.find(x => x.idx === arrastre.idx);
      if (!c) return;
      c.x = clamp(pos.x - arrastre.dx, X_MIN, X_MAX);
      c.y = clamp(pos.y - arrastre.dy + 140, 650, Y_MAX);
      const el = wrapperDe(c.idx);
      if (el) el.setAttribute('transform', `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`);
    } else if (arrastre.tipo === 'item') {
      const it = porUid(arrastre.uid); if (it) moverItem(it, pos);
    }
  }
  function alSoltar(e) {
    if (!arrastre) return;
    const a = arrastre; arrastre = null;
    const pos = CC.punto(e);
    if (a.tipo === 'pj') soltarPj(a, pos);
    else if (a.tipo === 'item') soltarItem(a, pos);
  }

  // ---------------------------------------------------------------- montaje
  CC.registrar('casa', {
    montar(raiz) {
      raizRef = raiz;
      if (!CC.estado.casa) CC.estado.casa = M.casaDefecto();
      modo = 'jugar'; selUid = null; arrastre = null; notasInterval = null; packActual = 'muebles';
      const c = casa();

      raiz.innerHTML = `
      <g class="escena-casa${c.noche ? ' casa-noche' : ''}">
        <g class="zona-juego">
          <g id="fondo-casa"></g>
          <g id="items-casa"></g>
          <rect id="filtro-noche" width="1600" height="900" fill="#1B1F4A" opacity="0" pointer-events="none"/>
          <g id="luces-casa" pointer-events="none"></g>
          <g id="personajes-casa"></g>
          <defs>
            <clipPath id="clip-cli-casa"><circle cx="0" cy="0" r="27"/></clipPath>
            <radialGradient id="grad-luz" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFE08A" stop-opacity=".8"/><stop offset="52%" stop-color="#FFD45C" stop-opacity=".28"/><stop offset="100%" stop-color="#FFD45C" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="grad-calabaza" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFC43D" stop-opacity=".75"/><stop offset="55%" stop-color="#FF9F43" stop-opacity=".28"/><stop offset="100%" stop-color="#FF9F43" stop-opacity="0"/>
            </radialGradient>
          </defs>
        </g>
        <g id="barra-casa"></g>
        <g id="acciones-sel"></g>
        <g id="panel-casa"></g>
        ${CC.htmlGrano(0.45)}
        ${CC.htmlControles({ volver: true })}
      </g>`;

      refrescar();
      actualizarRadio();

      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (arrastre) return;
        const chip = CC.cerca(e, '[data-cliente]');
        if (chip) { togglePersonaje(Number(chip.getAttribute('data-cliente'))); return; }
        const acc = CC.cerca(e, '[data-accion]');
        if (acc) { accionUI(acc.getAttribute('data-accion'), acc.getAttribute('data-val'), acc); return; }
        if (modo === 'jugar') {
          const pj = CC.cerca(e, '.pj-casa');
          if (pj) { iniciarPj(e, pj); return; }
        }
        const itEl = CC.cerca(e, '.item-casa');
        if (itEl) { iniciarItem(e, itEl); return; }
        if (modo === 'diseno' && selUid) { selUid = null; pintarItems(); pintarAccionesSel(); }
      });
      CC.util.escuchar(window, 'pointermove', alMover);
      CC.util.escuchar(window, 'pointerup', alSoltar);
      CC.util.escuchar(window, 'pointercancel', alSoltar);

      esperar(600, () => {
        if (modo === 'jugar') Fx.burbuja(600, 518, 'Jugá con la casa o tocá Diseñar', { fs: 27, dur: 2100 });
      });
    },
    desmontar() {
      if (notasInterval) { clearInterval(notasInterval); notasInterval = null; }
      arrastre = null; selUid = null; modo = 'jugar'; raizRef = null; posRuntime = {};
    },
  });
})();
