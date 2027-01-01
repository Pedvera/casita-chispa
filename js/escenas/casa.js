/* Violeta's World — Mi Casa: casa ancha con cámara, patio, ascensor, pisos y constructor */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos, M = CC.Muebles;
  const C = A.COLORES;
  const esperar = CC.util.esperar;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ITEMS = M.ITEMS, PACKS = M.PACKS, ORDEN = M.ORDEN;
  // Mascotas que se canjean en la Tienda: no se muestran en el catálogo de Mi Casa hasta tenerlas.
  const MASCOTAS_NUEVAS = ['panda', 'zorro', 'dinoBebe', 'unicornio', 'koala', 'pinguino', 'erizo', 'buho', 'tortuga', 'dragonBebe'];

  const ANCHO = 3200, MAX_PISOS = 6;
  const camMax = () => Math.max(500, ANCHO - Math.min(2400, CC.anchoVisible || 1600));
  const vistaX = () => CC.vista || { x0: 0, x1: 1600 };
  const X_MIN = 92, X_MAX = 3108, Y_MIN = 700, Y_MAX = 882;
  const escalaDe = y => 0.74 + clamp((y - Y_MIN) / (Y_MAX - Y_MIN), 0, 1) * 0.12;
  const FONDOS = [
    // 0..4: fondos base (los de siempre; Mi Casa usa estos)
    { nombre: 'Crema', pared: '#FFEFD9', patron: '#FFE2BE', zocalo: '#FFF8EC', borde: '#F2E0C8', piso: '#E8BC8D', tabla: '#D2A071' },
    { nombre: 'Menta', pared: '#DDF3E9', patron: '#CDEBDD', zocalo: '#F7FFFB', borde: '#E3F2EA', piso: '#E7C9A3', tabla: '#CFA87F' },
    { nombre: 'Rosa', pared: '#FFE3EC', patron: '#FFD3E1', zocalo: '#FFF7FA', borde: '#F6E0E8', piso: '#F3DFCB', tabla: '#DDC1A6' },
    { nombre: 'Lila', pared: '#ECE4FA', patron: '#DFD3F5', zocalo: '#FAF7FF', borde: '#EAE1F7', piso: '#E4C7A8', tabla: '#CBA688' },
    { nombre: 'Cielo', pared: '#DFF1FB', patron: '#CDE8F7', zocalo: '#F7FCFF', borde: '#E3F0F8', piso: '#D9E4EA', tabla: '#C0D0DA' },
    // 5..16: un fondo temático por edificio
    { nombre: 'Aula', pared: '#EAF6E4', patron: '#DBEFD0', zocalo: '#F9FFF4', borde: '#D6EAC8', piso: '#DDB987', tabla: '#C49B69' },      // 5 escuela
    { nombre: 'Hospital', pared: '#E6F6FA', patron: '#D2ECF4', zocalo: '#F6FDFF', borde: '#CBE6EF', piso: '#DCE8EC', tabla: '#BFD3DA' },     // 6 hospital
    { nombre: 'Súper', pared: '#FFF4D9', patron: '#FFE7B3', zocalo: '#FFFBF0', borde: '#F5DFAE', piso: '#EDE3CE', tabla: '#D3C6AC' },        // 7 super
    { nombre: 'Biblioteca', pared: '#F3E7D3', patron: '#E8D7BC', zocalo: '#FBF3E4', borde: '#E0CEB0', piso: '#BF906F', tabla: '#9C6E51' },// 8 biblioteca
    { nombre: 'Comisaría', pared: '#E3ECF9', patron: '#CFDDF2', zocalo: '#F4F8FF', borde: '#C7D8EF', piso: '#CFD6DE', tabla: '#B3BCC8' },   // 9 policia
    { nombre: 'Banco', pared: '#F4EFE2', patron: '#E7DFCB', zocalo: '#FFFDF7', borde: '#DED4BE', piso: '#E3D6BD', tabla: '#C9B995' },       // 10 banco
    { nombre: 'Estación', pared: '#EEF2F5', patron: '#DCE4EA', zocalo: '#F8FAFC', borde: '#D2DCE4', piso: '#C9CED4', tabla: '#AAB2BB' },   // 11 gasolinera
    { nombre: 'Mercadito', pared: '#F1F7E4', patron: '#DDEBC6', zocalo: '#FAFDF4', borde: '#D4E4BC', piso: '#EAE0C8', tabla: '#CFC2A4' },  // 12 minimercado
    { nombre: 'Almacén', pared: '#F6E9D2', patron: '#EAD6B8', zocalo: '#FFF8EE', borde: '#E1CBAA', piso: '#BF9069', tabla: '#9C6F50' },     // 13 almacen
    { nombre: 'Paseo', pared: '#F6E9F7', patron: '#EAD3EC', zocalo: '#FDF7FD', borde: '#E3CBE6', piso: '#EDE2EE', tabla: '#D5C3D8' },        // 14 centro
    { nombre: 'Boutique', pared: '#FFF0F5', patron: '#FFDFEA', zocalo: '#FFF9FB', borde: '#F6D6E2', piso: '#EADBCB', tabla: '#D3BEA9' },    // 15 tienda
    { nombre: 'Comidas', pared: '#FFF1E0', patron: '#FFE0C2', zocalo: '#FFFAF2', borde: '#F6DBBE', piso: '#E8D9C6', tabla: '#CDB99F' },     // 16 comida
  ];
  const FONDO_TEMA = { escuela: 5, hospital: 6, super: 7, biblioteca: 8, policia: 9, banco: 10, gasolinera: 11, minimercado: 12, almacen: 13, centro: 14, tienda: 15, comida: 16 };
  const MUSICAS = [{ t: 'fiesta', txt: '¡A bailar!' }, { t: 'rock', txt: '¡Rock!' }, { t: 'circo', txt: '¡Circo!' }, { t: 'cajita', txt: 'Musiquita' }];

  let raizRef = null, modo = 'jugar', selUid = null, arrastre = null, notasInterval = null, packActual = 'muebles', edificioId = 'casa';
  let posRuntime = {}, camX = 0, bordeCam = 0, rafCam = null, ultimoPuntero = null;

  const casa = () => edificioId === 'casa' ? CC.estado.casa : CC.estado.edificios[edificioId];
  const packsDeEdificio = () => edificioId === 'casa' ? PACKS : PACKS.filter(p => [edificioId, 'muebles', 'fiesta'].indexOf(p.id) >= 0);
  const piso = () => casa().pisos[casa().piso];
  const esPatio = p => p && p.tipo === 'patio';
  const interiores = () => casa().pisos.map((p, i) => ({ p, i })).filter(o => !esPatio(o.p));
  const indicePatio = () => casa().pisos.findIndex(p => esPatio(p));
  const numeroPiso = p => { const k = interiores().findIndex(o => o.p === p); return k < 0 ? 0 : k + 1; };
  const escenaEl = () => raizRef && raizRef.querySelector('.escena-casa');
  const guardar = () => CC.guardar();
  const uidNuevo = () => 'm' + (casa().sig++);
  const puntoMundo = e => { const p = CC.punto(e); return { x: p.x + camX, y: p.y }; };

  // efectos en coordenadas del mundo → pantalla
  const fx = {
    estrellitas: (x, y, n, c) => Fx.estrellitas(x - camX, y, n, c),
    corazones: (x, y, n) => Fx.corazones(x - camX, y, n),
    confeti: (x, y, n) => Fx.confeti(x - camX, y, n),
    polvo: (x, y, n) => Fx.polvo(x - camX, y, n),
    notas: (x, y, n) => Fx.notas(x - camX, y, n),
    burbuja: (x, y, t, o) => Fx.burbuja(x - camX, y, t, o),
  };

  // ---------------------------------------------------------------- cámara
  function aplicarCamara() {
    if (!raizRef) return;
    const t = `translate(${(-camX).toFixed(1)} 0)`;
    raizRef.querySelectorAll('.camara').forEach(g => g.setAttribute('transform', t));
  }
  function ponerCamX(v) { camX = clamp(v, 0, CAM_MAX); aplicarCamara(); if (arrastre && arrastre.movido && ultimoPuntero) reaplicarArrastre(); }
  function moverCamara(dir) {
    const desde = camX, hasta = clamp(camX + dir * 640, 0, camMax());
    if (hasta === desde) { S.clic(); return; }
    S.whoosh();
    const t0 = performance.now();
    const paso = (t) => { const k = Math.min(1, (t - t0) / 420), e = 1 - Math.pow(1 - k, 3); camX = desde + (hasta - desde) * e; aplicarCamara(); if (k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  }
  function reaplicarArrastre() {
    if (!arrastre || !arrastre.movido || !ultimoPuntero || !arrastre.movido) return;
    const pos = { x: ultimoPuntero.x + camX, y: ultimoPuntero.y };
    if (arrastre.tipo === 'pj') {
      const c = piso().personajes.find(x => x.idx === arrastre.idx); if (!c) return;
      c.x = clamp(pos.x - arrastre.dx, X_MIN, X_MAX); c.y = clamp(pos.y - arrastre.dy + 140, 650, Y_MAX);
      const el = wrapperDe(c.idx); if (el) el.setAttribute('transform', `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`);
    } else if (arrastre.tipo === 'item') {
      const it = porUid(arrastre.uid); if (it) moverItem(it, pos);
    }
  }
  function bucleCamara() {
    if (bordeCam && raizRef && (!arrastre || arrastre.tipo !== 'cam')) {
      const antes = camX;
      camX = clamp(camX + bordeCam * 9, 0, camMax());
      if (camX !== antes) aplicarCamara();
    }
    rafCam = requestAnimationFrame(bucleCamara);
  }

  // ---------------------------------------------------------------- fondos
  function fondoHTML(fi, tipo) {
    if (tipo === 'patio') return fondoPatioHTML();
    const F = FONDOS[fi] || FONDOS[0];
    let lunares = '';
    for (let r = 0; r < 6; r++) for (let c = 0; c < 42; c++) { const x = 40 + c * 80 + (r % 2 ? 40 : 0), y = 54 + r * 74; if (x <= ANCHO + 30) lunares += `<circle cx="${x}" cy="${y}" r="7"/>`; }
    let tablas = '';
    for (let r = 0; r < 5; r++) {
      const y0 = 590 + r * 62;
      if (r > 0) tablas += `<path d="M0 ${y0} H${ANCHO}" stroke="${F.tabla}" stroke-width="5" opacity=".7"/>`;
      for (let x = (r % 2 ? 50 : 190); x < ANCHO; x += 370) tablas += `<path d="M${x} ${y0 + 5} V${y0 + 57}" stroke="${F.tabla}" stroke-width="5" opacity=".7"/>`;
    }
    return `<rect width="${ANCHO}" height="900" fill="${F.pared}"/><g fill="${F.patron}">${lunares}</g>
      <rect x="0" y="482" width="${ANCHO}" height="112" fill="${F.zocalo}"/><rect x="0" y="472" width="${ANCHO}" height="14" fill="${F.borde}"/>
      <rect x="0" y="584" width="${ANCHO}" height="16" fill="${F.tabla}"/><rect x="0" y="596" width="${ANCHO}" height="304" fill="${F.piso}"/>${tablas}`;
  }
  function fondoPatioHTML() {
    let nubes = '', flores = '', pasto = '';
    for (let x = 180; x < ANCHO; x += 560) nubes += `<g class="anim-flotar"><g transform="translate(${x} ${180 + (x % 3) * 34})">${A.nube(0, 0, 0.85)}</g></g>`;
    for (let x = 90; x < ANCHO; x += 170) flores += `<circle cx="${x}" cy="${560 + (x % 5) * 16}" r="7" fill="${['#FFF7E8', '#FF8FB8', '#FFC83D', '#B9A2F2'][(x / 170 | 0) % 4]}"/><circle cx="${x}" cy="${560 + (x % 5) * 16}" r="3" fill="#FFC83D"/>`;
    const estrellas = [[140, 120, 3], [360, 80, 2.4], [640, 150, 2.8], [980, 90, 2.2], [1320, 170, 3], [1660, 110, 2.4], [2040, 140, 2.8], [2380, 80, 2.2], [2720, 130, 3], [3060, 100, 2.4], [250, 240, 2], [880, 250, 2.2], [1500, 260, 2], [2200, 230, 2.2], [2900, 250, 2]];
    for (let x = 20; x < ANCHO; x += 58) pasto += `<rect x="${x}" y="404" width="34" height="86" rx="17" fill="#FFF7E8"/><path d="M${x + 4} 404 L${x + 17} 388 L${x + 30} 404 Z" fill="#FFF7E8"/>`;
    for (let x = 0; x < ANCHO; x += 130) pasto += `<g stroke="#6FCB6A" stroke-width="6" stroke-linecap="round" fill="none"><path d="M${x + 30} 610 l-8 -18 M${x + 30} 610 l4 -22 M${x + 30} 610 l12 -14"/><path d="M${x + 76} 760 l-8 -16 M${x + 76} 760 l4 -20 M${x + 76} 760 l11 -13"/></g>`;
    return `<rect width="${ANCHO}" height="560" fill="#8FD7F2"/>
      <g class="patio-dia"><circle cx="1480" cy="150" r="80" fill="#FFE08A" opacity=".45"/><circle cx="1480" cy="150" r="52" fill="#FFD65C"/>${nubes}</g>
      <g class="patio-noche"><rect width="${ANCHO}" height="520" fill="#27356A"/>${estrellas.map(e => `<circle cx="${e[0]}" cy="${e[1]}" r="${e[2]}" fill="#FFF3C4"/>`).join('')}<circle cx="1480" cy="150" r="52" fill="#FFF3C4"/><circle cx="1458" cy="136" r="46" fill="#27356A"/></g>
      <path d="M0 400 Q300 330 640 392 T1340 380 T2040 388 T2700 376 T${ANCHO} 386 L${ANCHO} 500 L0 500 Z" fill="#A8E39A"/>
      <path d="M0 436 Q380 390 760 428 T1540 424 T2340 430 T${ANCHO} 420 L${ANCHO} 520 L0 520 Z" fill="#8CD47F"/>
      <g>${pasto}</g>
      <rect x="0" y="470" width="${ANCHO}" height="20" rx="10" fill="#F3E3C8"/><rect x="0" y="458" width="${ANCHO}" height="16" rx="8" fill="#FFF7E8"/>
      <rect x="0" y="500" width="${ANCHO}" height="400" fill="#8CD47F"/>
      <path d="M0 520 Q300 500 640 524 T1360 518 T2080 526 T2760 516 T${ANCHO} 522 L${ANCHO} 548 L0 548 Z" fill="#7ACC6E" opacity=".6"/>
      ${pasto.replace(/610|760/g, m => String(Number(m) + 40))}
      <g>${flores}</g>`;
  }

  // ---------------------------------------------------------------- límites y orden
  function maxEsc(def) { return def.capa === 'pared' ? 1.05 : def.capa === 'alfombra' ? 1.25 : 1.4; }
  function limitarItem(it, def, x, y) {
    const e = it.esc || 1, hw = def.ancho * e / 2 + 14;
    x = clamp(x, Math.min(hw, 1600), Math.max(ANCHO - hw, 1600));
    if (def.capa === 'pared') y = clamp(y, Math.min(126 + def.alto * e, 500), 558);
    else if (def.capa === 'alfombra') y = clamp(y, 700, 842);
    else y = clamp(y, Math.max(590, 126 + def.alto * e), 886);
    return { x, y };
  }
  function escalaDeItem(def, e) { return clamp(e, 0.6, maxEsc(def)); }
  const capaN = { pared: 0, alfombra: 1, piso: 2 };
  function itemEl(uid) { return raizRef && raizRef.querySelector(`.item-casa[data-uid="${uid}"]`); }
  function porUid(uid) { return piso().items.find(i => i.uid === uid); }
  function radioDePiso() { return piso().items.find(it => it.on && ITEMS[it.t] && ITEMS[it.t].accion === 'radio'); }
  function radioActivo() { return !!radioDePiso(); }

  // ---------------------------------------------------------------- pintar
  function pintarFondo() {
    const c = raizRef && raizRef.querySelector('#fondo-casa');
    if (c) { const p = piso(); c.innerHTML = fondoHTML(p.fondo, p.tipo); }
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
      const def = ITEMS[it.t]; if (!def) return;
      const e = it.esc || 1, x = it.x.toFixed(0);
      if ((def.accion === 'lampara' || def.accion === 'farol') && it.on) {
        const y = (it.y - (def.accion === 'farol' ? 320 : 250) * e).toFixed(0), r = Math.round((def.accion === 'farol' ? 380 : 440) * e);
        s += `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#grad-luz)"/>${def.accion === 'lampara' ? `<path d="M${(-95 * e).toFixed(0)} 0 L${(95 * e).toFixed(0)} 0 L${(340 * e).toFixed(0)} ${(420 * e).toFixed(0)} L${(-340 * e).toFixed(0)} ${(420 * e).toFixed(0)} Z" fill="url(#grad-luz)" opacity=".55"/>` : ''}</g>`;
      } else if (def.accion === 'calabaza' && it.on) {
        s += `<g transform="translate(${x} ${(it.y - 56 * e).toFixed(0)})"><circle r="${Math.round(160 * e)}" fill="url(#grad-calabaza)"/></g>`;
      } else if (def.accion === 'chimenea' && it.on) {
        s += `<g transform="translate(${x} ${(it.y - 50 * e).toFixed(0)})"><circle r="${Math.round(250 * e)}" fill="url(#grad-luz)"/></g>`;
      } else if (def.accion === 'arbol' && it.on) {
        s += `<g transform="translate(${x} ${(it.y - 190 * e).toFixed(0)})"><circle r="${Math.round(220 * e)}" fill="url(#grad-luz)" opacity=".8"/></g>`;
      }
    });
    cont.innerHTML = s;
  }
  // Uso de un mueble: sentarse (sentar), acostarse (acostar), hamacarse (hamaca) o apoyarse (apoyar)
  function usoDe(def) { return def && def.uso ? def.uso : null; }
  function posDeUso(c, porU) {
    if (!c.sentado) return null;
    const it = porU[c.sentado.uid], def = it && ITEMS[it.t], u = usoDe(def);
    if (!it || !u) { c.sentado = null; return null; }
    const n = u.n || 1, slot = clamp(c.sentado.slot | 0, 0, n - 1);
    const ei = it.esc || 1, fl = it.flip < 0 ? -1 : 1, raiz = Math.sqrt(ei);
    const dx = (u.dx || 0) + (n > 1 ? (slot - (n - 1) / 2) * (u.sep || 0) : 0);
    let pose = 'sentado', esc = (u.esc || 0.8) * raiz, flipU = 1, capa = u.capa || 'frente';
    if (u.tipo === 'acostar') { pose = 'acostado'; esc = (u.esc || 0.7) * raiz; flipU = (u.flip ? -1 : 1) * fl; }
    else if (u.tipo === 'apoyar') { pose = 'apoyado'; esc = (u.esc || 0.8) * raiz; capa = 'atras'; }
    return { x: it.x + dx * ei * fl, y: it.y + (u.dy || 0) * ei, esc, pose, sombra: false, sentado: true, capa, balanceo: u.balanceo || null, flipU, usoUid: it.uid };
  }
  function pintarPersonajes() {
    const cont = raizRef && raizRef.querySelector('#personajes-casa');
    const contAtras = raizRef && raizRef.querySelector('#personajes-atras');
    const contFrente = raizRef && raizRef.querySelector('#frente-casa');
    if (!cont) return;
    posRuntime = {};
    if (contAtras) contAtras.innerHTML = '';
    if (contFrente) contFrente.innerHTML = '';
    if (modo === 'diseno') { cont.innerHTML = ''; return; }
    const p = piso(), porU = {};
    p.items.forEach(it => { porU[it.uid] = it; });
    const lista = [];
    p.personajes.forEach(c => {
      if (!c || !CC.estado.crew[c.idx]) return;
      let pos = { x: c.x, y: c.y, esc: escalaDe(c.y), sombra: true, sentado: false, pose: 'parado', capa: 'frente' };
      const up = posDeUso(c, porU);
      if (up) pos = up;
      posRuntime[c.idx] = pos;
      lista.push({ c, pos });
    });
    lista.sort((a, b) => a.pos.y - b.pos.y);
    const radio = radioActivo();
    const htmlDe = ({ c, pos }) => {
      const cfg = CC.estado.crew[c.idx], esc = pos.esc;
      const cara = c.caraTemp || cfg.cara || 'feliz';
      const dePie = pos.pose === 'parado';
      const clases = (c.salta ? 'salta' : (dePie ? 'respira' : '')) + (radio && !c.comiendo && dePie ? ' baila' : '') + (c.caminando ? ' camina' : '');
      const pj = A.personaje(cfg, { x: -120 * esc, y: -414 * esc, escala: esc, pose: pos.pose, cara, sombra: pos.sombra, clase: clases, attrs: `style="--retraso:${(-c.idx * 0.4).toFixed(2)}s"` });
      const comida = `<g class="pj-comida" transform="translate(${(76 * esc).toFixed(1)} ${(-124 * esc).toFixed(1)})" pointer-events="none"></g>`;
      let interior = pj + comida;
      if (pos.flipU < 0) interior = `<g transform="scale(-1 1)">${interior}</g>`;
      if (pos.balanceo) {
        const a = pos.balanceo.amp || 5, pv = pos.balanceo.pivot || -120, dur = pos.balanceo.dur || 2.6;
        interior = `<g><animateTransform attributeName="transform" type="rotate" values="${-a} 0 ${pv};${a} 0 ${pv};${-a} 0 ${pv}" dur="${dur}s" repeatCount="indefinite"/>${interior}</g>`;
      }
      return `<g class="pj-casa${radio && !c.comiendo && dePie ? ' baila' : ''}${c.caminando ? ' caminando' : ''}${pos.sentado ? ' en-uso' : ''}" data-pj="${c.idx}" role="button" tabindex="0" aria-label="Jugar con ${cfg.nombre}" transform="translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)})">${interior}</g>`;
    };
    cont.innerHTML = lista.filter(o => o.pos.capa !== 'atras').map(htmlDe).join('');
    if (contAtras) contAtras.innerHTML = lista.filter(o => o.pos.capa === 'atras').map(htmlDe).join('');
    // Frente de los asientos (silla, pupitre, sillas, banca, banqueta, puff): se dibuja ENCIMA del personaje sentado
    // para que quede "dentro" del asiento (el respaldo y las patas detrás, el frente del asiento delante).
    if (contFrente) {
      const vistos = {};
      contFrente.innerHTML = lista.filter(o => {
        const pos = o.pos, it = pos.sentado && pos.usoUid ? porU[pos.usoUid] : null, def = it && ITEMS[it.t];
        if (!def || !def.frente || vistos[it.uid]) return false;
        vistos[it.uid] = true; return true;
      }).map(o => {
        const it = porU[o.pos.usoUid], def = ITEMS[it.t], ei = it.esc || 1, fl = it.flip < 0 ? -1 : 1;
        return `<g class="item-frente item-${it.t}" transform="translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) scale(${(ei * fl).toFixed(3)} ${ei.toFixed(3)})">${def.frente(it)}</g>`;
      }).join('');
    }
  }
  function wrapperDe(idx) { return raizRef && raizRef.querySelector(`.pj-casa[data-pj="${idx}"]`); }

  function chipsHTML() {
    const p = piso();
    let s = '';
    CC.estado.crew.forEach((cfg, i) => {
      const x = 158 + i * 76, y = 74, sel = p.personajes.some(c => c.idx === i);
      s += `<g class="chip-cliente" data-cliente="${i}" role="button" tabindex="0" aria-label="${sel ? 'Sacar' : 'Traer'} a ${cfg.nombre} de este lugar" transform="translate(${x} ${y})">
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
    const c = casa(), p = piso(), ints = interiores(), N = ints.length, iPatio = indicePatio();
    let s = '';
    if (modo === 'jugar') {
      s += pildora(690, 42, 220, 64, 'Diseñar', '#8A6BE0', '#6648BF', 'pincel', 'modo', '#FFFDF8', '#FFFDF8');
      s += `<g id="chips-casa">${chipsHTML()}</g>`;
    } else {
      s += pildora(690, 42, 220, 64, 'Jugar', '#74C365', '#57A44A', 'check', 'modo', '#FFFDF8', '#FFFDF8');
      s += `<g id="chips-casa"></g>`;
    }
    // flechas de cámara
    s += CC.botonUI({ x: 592, y: 74, r: 30, fill: '#FFF7E8', labio: '#D9C4A3', contenido: A.iconoSVG('flecha', -15, -15, 30, C.tinta), accion: 'cam', datos: 'data-val="-1"', etiqueta: 'Mirar hacia la izquierda' });
    s += CC.botonUI({ x: 1030, y: 74, r: 30, fill: '#FFF7E8', labio: '#D9C4A3', contenido: `<g transform="rotate(180)">${A.iconoSVG('flecha', -15, -15, 30, C.tinta)}</g>`, accion: 'cam', datos: 'data-val="1"', etiqueta: 'Mirar hacia la derecha' });
    s += CC.botonUI({ x: 1100, y: 74, r: 34, fill: '#FFF7E8', labio: '#D9C4A3', icono: c.noche ? 'sol' : 'luna', accion: 'noche', etiqueta: c.noche ? 'Cambiar a día' : 'Cambiar a noche' });
    s += CC.botonUI({ x: 1184, y: 74, r: 34, fill: '#FFF7E8', labio: '#D9C4A3', icono: ICONO_CLIMA[c.clima || 0], accion: 'clima', etiqueta: SIGUE_CLIMA[c.clima || 0] });
    // pisos interiores (de abajo hacia arriba)
    ints.forEach((o, k) => {
      const y = 586 - k * 58, act = o.i === c.piso;
      s += `<g class="boton-ui" data-accion="piso" data-val="${o.i}" role="button" tabindex="0" aria-label="Ir al piso ${k + 1}" transform="translate(1528 ${y})">
        <g class="btn-cuerpo">
          <circle cy="4" r="27" fill="${act ? '#D69C14' : '#D9C4A3'}"/><circle r="27" fill="${act ? '#FFD45C' : '#FFF7E8'}" stroke="${act ? '#FFFDF8' : 'none'}" stroke-width="5"/>
          <text x="0" y="10" text-anchor="middle" font-size="28" font-weight="700" fill="${C.tinta}">${k + 1}</text>
        </g></g>`;
    });
    if (modo === 'diseno' && N < MAX_PISOS) {
      s += CC.botonUI({ x: 1528, y: 586 - N * 58, r: 27, fill: '#2EC4B6', labio: '#178F84', icono: 'mas', colorIcono: '#FFFDF8', accion: 'addPiso', etiqueta: 'Agregar un piso' });
    }
    if (iPatio >= 0) {
      const act = c.piso === iPatio;
      s += `<g class="boton-ui" data-accion="piso" data-val="${iPatio}" role="button" tabindex="0" aria-label="Ir al patio" transform="translate(1528 654)">
        <g class="btn-cuerpo">
          <circle cy="4" r="27" fill="${act ? '#3E9A4E' : '#9CCB9A'}"/><circle r="27" fill="${act ? '#74C365' : '#E3F7EC'}" stroke="${act ? '#FFFDF8' : 'none'}" stroke-width="5"/>
          ${A.iconoSVG('sol', -14, -14, 28, act ? '#FFFDF8' : '#3E9A4E')}
        </g></g>`;
    }
    if (modo === 'diseno' && N > 1 && !esPatio(p)) {
      s += CC.botonUI({ x: 1454, y: 654, r: 26, fill: '#FF6B57', labio: '#C8432F', icono: 'basura', colorIcono: '#FFFDF8', accion: 'borrarPiso', etiqueta: 'Quitar este piso' });
    }
    cont.innerHTML = s;
  }
  function vistaItem(def, tam) {
    const t = tam || 76, vx = -def.ancho / 2 - 6, vy = -def.alto - 8, vw = def.ancho + 12, vh = def.alto + 18;
    return `<svg x="${-t / 2}" y="${-t / 2}" width="${t}" height="${t}" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid meet" pointer-events="none">${def.arte({})}</svg>`;
  }
  function pintarPanel() {
    const cont = raizRef && raizRef.querySelector('#panel-casa');
    if (!cont) return;
    if (modo !== 'diseno') { cont.innerHTML = ''; return; }
    const p = piso(), patio = esPatio(p);
    let s = `<rect x="36" y="722" width="1528" height="170" rx="50" fill="#E3CEAA"/><rect x="36" y="714" width="1528" height="170" rx="50" fill="#FFF8EA"/>`;
    s += `<rect x="62" y="734" width="1476" height="130" rx="38" fill="none" stroke="#F1E3CC" stroke-width="4"/>`;
    packsDeEdificio().forEach((pk, i) => {
      const act = pk.id === packActual, x = 58 + i * 140;
      s += `<g class="pestana ${act ? 'activa' : ''}" data-accion="pack" data-val="${pk.id}" role="tab" aria-selected="${act}" tabindex="0" aria-label="Paquete ${pk.nombre}" transform="translate(${x} 660)">
        <g class="btn-cuerpo">
          <rect x="0" y="6" width="132" height="50" rx="25" fill="${act ? '#D69C14' : '#E0CBA7'}"/><rect x="0" y="0" width="132" height="50" rx="25" fill="${act ? '#FFC83D' : '#FFF1D9'}"/>
          <text x="66" y="34" text-anchor="middle" font-size="${pk.nombre.length > 10 ? 19 : 23}" font-weight="600" fill="${C.tinta}">${pk.nombre}</text>
        </g></g>`;
    });
    if (!patio) {
      s += `<rect x="952" y="664" width="376" height="52" rx="26" fill="#E0CBA7"/><rect x="952" y="658" width="376" height="52" rx="26" fill="#FFF1D9"/>
        <text x="982" y="691" text-anchor="middle" font-size="19" font-weight="600" fill="#9A7B55">FONDO</text>`;
      // En cada edificio se ofrece primero su fondo temático y además los 5 fondos base (Mi Casa: solo los 5 base).
      const tema = FONDO_TEMA[edificioId];
      const opcionesFondo = tema !== undefined ? [tema].concat(FONDOS.map((_, i) => i).filter(i => i < 5)) : [0, 1, 2, 3, 4];
      opcionesFondo.forEach((i, k) => {
        const F = FONDOS[i], act = p.fondo === i, x = 1036 + k * 48;
        s += `<g class="opcion ${act ? 'sel' : ''}" data-accion="fondo" data-val="${i}" role="button" tabindex="0" aria-label="Fondo ${F.nombre}" transform="translate(${x} 684)">
          <g class="btn-cuerpo"><circle cy="3" r="20" fill="#D9C4A3"/><circle r="20" fill="${F.pared}"/><path d="M-20 0 A20 20 0 0 0 20 0 Z" fill="${F.piso}"/>
            <circle r="20" fill="none" stroke="${act ? '#FFC83D' : '#FFFDF8'}" stroke-width="${act ? 6 : 4}"/></g></g>`;
      });
    } else {
      s += `<rect x="952" y="664" width="376" height="52" rx="26" fill="#CFE8D2"/><rect x="952" y="658" width="376" height="52" rx="26" fill="#E9F8E7"/>
        ${A.iconoSVG('sol', 974, 672, 26, '#3E9A4E')}<text x="1108" y="691" text-anchor="middle" font-size="22" font-weight="600" fill="#3E7A4A">Patio al aire libre</text>`;
    }
    // Las mascotas nuevas solo aparecen en el catálogo si ya se canjearon en la Tienda de Estrellas.
    const ids = (ORDEN[packActual] || []).filter(id => packActual !== 'mascotas' || MASCOTAS_NUEVAS.indexOf(id) < 0 || (CC.Estrellas && CC.Estrellas.desbloqueado('mascota:' + id)));
    const n = ids.length;
    if (n > 16) {
      // Con muchos objetos (p. ej. todas las mascotas) el catálogo se acomoda en dos filas.
      const mitad = Math.ceil(n / 2), filas = [ids.slice(0, mitad), ids.slice(mitad)];
      const r = 28, tam = 50, esp = Math.min(148, Math.floor(1380 / Math.max(1, mitad)));
      filas.forEach((fila, f) => {
        const inicio = 800 - ((fila.length - 1) * esp) / 2;
        fila.forEach((id, i) => {
          const def = ITEMS[id];
          s += `<g class="opcion" data-accion="add" data-val="${id}" role="button" tabindex="0" aria-label="Agregar ${def.nombre}" transform="translate(${(inicio + i * esp).toFixed(1)} ${f === 0 ? 772 : 830})">
            <g class="btn-cuerpo"><circle r="${r}" fill="#FFE9C9"/>${vistaItem(def, tam)}</g></g>`;
        });
      });
    } else {
      const esp = n > 14 ? 86 : n > 12 ? 94 : 104, r = n > 14 ? 35 : n > 12 ? 39 : 42, tam = n > 14 ? 64 : 76;
      const inicio = 800 - ((n - 1) * esp) / 2;
      ids.forEach((id, i) => {
        const def = ITEMS[id];
        s += `<g class="opcion" data-accion="add" data-val="${id}" role="button" tabindex="0" aria-label="Agregar ${def.nombre}" transform="translate(${(inicio + i * esp).toFixed(1)} 800)">
          <g class="btn-cuerpo"><circle r="${r}" fill="#FFE9C9"/>${vistaItem(def, tam)}</g></g>`;
      });
    }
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
  const ICONO_CLIMA = ['sol', 'lluvia', 'nieve'];
  const NOMBRE_CLIMA = ['¡Sol!', '¡Lluvia!', '¡Nieve!'];
  const SIGUE_CLIMA = ['Poner lluvia', 'Poner nieve', 'Poner sol'];
  function aplicarClima() {
    const e = escenaEl(); if (!e) return;
    const cl = casa().clima || 0;
    e.classList.toggle('clima-lluvia', cl === 1);
    e.classList.toggle('clima-nieve', cl === 2);
    e.classList.toggle('en-patio', esPatio(piso()));
    const p = piso(), noche = !!casa().noche;
    if (esPatio(p)) CC.fondo(noche ? '#27356A' : '#8FD7F2');
    else { const F = FONDOS[p.fondo] || FONDOS[0]; CC.fondo(noche ? A.mezcla(F.pared, '#1B1F4A', 0.34) : F.pared); }
  }
  function climaHTML() {
    let s = '<g class="lluvia">';
    for (let i = 0; i < 30; i++) {
      const x = (i * 61 + 20) % 1760, dl = -(((i * 37) % 100) / 100 * 1.2), dur = 0.7 + ((i * 29) % 40) / 100;
      s += `<g class="gota" style="animation-delay:${dl.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s"><line x1="${x}" y1="-60" x2="${x - 16}" y2="-16" stroke="#E3F2FF" stroke-width="5" stroke-linecap="round" opacity=".8"/><line x1="${x + 34}" y1="-160" x2="${x + 18}" y2="-116" stroke="#E3F2FF" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`;
    }
    s += '</g><g class="nieve">';
    for (let i = 0; i < 40; i++) {
      const x = (i * 73 + 40) % 1740, dl = -(((i * 41) % 100) / 100 * 4), dur = 3.2 + ((i * 17) % 30) / 10, r = 4 + (i % 4) * 2;
      s += `<g class="copo" style="animation-delay:${dl.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s"><circle cx="${x}" cy="-30" r="${r}" fill="#FFFFFF" opacity=".92"/></g>`;
    }
    return s + '</g>';
  }
  function cambiarClima() {
    const c = casa();
    c.clima = ((c.clima || 0) + 1) % 3;
    guardar(); aplicarClima(); pintarBarra();
    if (c.clima === 1) { S.whoosh(); S.burbujas(); } else if (c.clima === 2) { S.campana(); S.chispa(); } else { S.campana(); S.yupi(); }
    Fx.burbuja(1050, 520, NOMBRE_CLIMA[c.clima], { fs: 32, dur: 1300 });
  }
  function refrescar() {
    aplicarClima(); aplicarCamara(); pintarFondo(); pintarItems(); pintarLuces(); pintarPersonajes(); pintarBarra(); pintarPanel(); pintarAccionesSel();
  }

  // ---------------------------------------------------------------- música de la radio / parlante
  function actualizarRadio() {
    const r = radioDePiso();
    const tema = r ? (MUSICAS[(r.tema || 0) % MUSICAS.length] || MUSICAS[0]).t : 'barrio';
    S.musica(tema);
    if (r && !notasInterval) {
      notasInterval = CC.util.cada(1350, () => {
        if (modo === 'diseno') return;
        const r2 = radioDePiso();
        if (r2) fx.notas(r2.x, r2.y - 112 * (r2.esc || 1), 2);
      });
    } else if (!r && notasInterval) { clearInterval(notasInterval); notasInterval = null; }
  }
  function siguienteRadio(it) {
    const e = it.esc || 1;
    if (!it.on) { it.on = true; it.tema = 0; }
    else { const n = (it.tema || 0) + 1; if (n >= MUSICAS.length) { it.on = false; it.tema = 0; } else it.tema = n; }
    guardar(); actualizarRadio(); pintarItems(); pintarPersonajes(); pintarLuces();
    if (it.on) { S.tap(); S.chispa(); const m = MUSICAS[(it.tema || 0) % MUSICAS.length]; fx.burbuja(it.x + 20, it.y - 140 * e, m.txt, { fs: 28, dur: 1500 }); }
    else S.clic();
  }

  // ---------------------------------------------------------------- acciones
  function siguientePisoActual() {
    const ints = interiores(); if (!ints.length) return null;
    const k = ints.findIndex(o => o.i === casa().piso);
    if (k < 0) return ints[0].i;
    if (ints.length <= 1) return null;
    return ints[(k + 1) % ints.length].i;
  }
  function accionCasa(nombre, it) {
    const def = ITEMS[it.t], e = it.esc || 1, cx = it.x, cy = it.y;
    switch (nombre) {
      case 'tv': {
        it.canal = ((it.canal || 0) + 1) % 4;
        if (it.canal === 0) S.maullido(); else if (it.canal === 1) { S.whoosh(); S.sorpresa(); } else if (it.canal === 2) S.yupi(); else S.clic();
        guardar(); pintarItems();
        fx.estrellitas(cx + 146 * e, cy - 400 * e, 3, ['#FFF7E8', '#FFC83D']);
        break;
      }
      case 'radio': siguienteRadio(it); break;
      case 'lampara': case 'farol': {
        it.on = !it.on; S.clic(); if (it.on) S.chispa();
        guardar(); pintarItems(); pintarLuces();
        break;
      }
      case 'planta': {
        it.on = !it.on; guardar();
        if (it.on) { S.magia(); fx.estrellitas(cx, cy - 185 * e, 10, ['#FF8FB8', '#FFC83D', '#B9A2F2', '#FFF7E8']); } else S.pop(0.8);
        pintarItems(); break;
      }
      case 'galletas': {
        const p = piso(), c = p.personajes.find(x => !x.comiendo) || p.personajes[0];
        if (!c) { S.pop(0.9); fx.estrellitas(cx, cy - 80 * e, 5, ['#DFA96C', '#FFF7E8', '#FFC83D']); fx.burbuja(cx, cy - 190, '¡Galletas!', { fs: 28, dur: 1200 }); break; }
        alimentar(c); break;
      }
      case 'nevera': S.sorbo(); S.chispa(); fx.estrellitas(cx, cy - 270 * e, 9, ['#9FE0FF', '#FFFDF8', '#7FE0D6']); fx.burbuja(cx, cy - 390 * e, '¡Fresquito!', { fs: 28, dur: 1200 }); break;
      case 'cocina': S.campana(); S.sorbo(); fx.corazones(cx, cy - 310 * e, 4); fx.estrellitas(cx, cy - 330 * e, 6, ['#FFFDF8', '#FFC83D']); break;
      case 'arbol': case 'luces': {
        it.on = !it.on; guardar(); S.chispa(); if (!it.on) S.clic(); pintarItems(); pintarLuces();
        fx.estrellitas(cx, cy - (def.capa === 'pared' ? 0.55 : 0.72) * def.alto * e, 8, ['#FFE45C', '#FF8FB8', '#7FE0FF', '#FFFDF8']);
        break;
      }
      case 'calabaza': it.on = !it.on; guardar(); S.buu(); pintarItems(); pintarLuces(); fx.burbuja(cx + 30, cy - 150 * e, '¡Buu!', { fs: 30, dur: 1200 }); break;
      case 'chimenea': it.on = !it.on; guardar(); S.chispa(); if (!it.on) S.clic(); pintarItems(); pintarLuces(); break;
      case 'santa': S.jojojo(); fx.burbuja(cx + 20, cy - 262 * e, '¡Jo, jo, jo!', { fs: 30, dur: 1400 }); fx.corazones(cx, cy - 200 * e, 4); break;
      case 'nieve': S.campana(); S.chispa(); fx.estrellitas(cx, cy - 190 * e, 10, ['#FFFDF8', '#9FE0FF', '#FFC83D']); break;
      case 'regalo': S.yupi(); fx.confeti(cx, cy - 120 * e, 30); fx.estrellitas(cx, cy - 90 * e, 8); break;
      case 'fantasma': S.buu(); fx.burbuja(cx + 30, cy - 190 * e, '¡Buu!', { fs: 30, dur: 1300 }); fx.estrellitas(cx, cy - 120 * e, 6, ['#FFFDF8', '#B9A2F2']); break;
      case 'magia': S.magia(); fx.estrellitas(cx, cy - 150 * e, 10, ['#FFE45C', '#B9A2F2', '#FF8FB8']); break;
      case 'arana': S.quien(); S.buu(); fx.burbuja(cx, cy - 190 * e, '¡Ay!', { fs: 26, dur: 1000 }); break;
      case 'caldero': S.magia(); S.burbujas(); fx.estrellitas(cx, cy - 150 * e, 10, ['#9BF07F', '#C4FFA8', '#FFE45C']); break;
      case 'monstruo': S.grunido(); fx.burbuja(cx + 30, cy - 220 * e, '¡Gruñ!', { fs: 30, dur: 1100 }); fx.estrellitas(cx, cy - 140 * e, 5, ['#9BF07F', '#FFE45C']); break;
      case 'gatoNegro': case 'gatito': S.maullido(); fx.corazones(cx, cy - 140 * e, 4); break;
      case 'perrito': S.ladrido(); fx.corazones(cx, cy - 130 * e, 4); break;
      case 'conejo': S.salto(); S.pop(1.5); fx.burbuja(cx + 26, cy - 190 * e, '¡Boing!', { fs: 28, dur: 1100 }); fx.estrellitas(cx, cy - 120 * e, 5); break;
      case 'pecera': S.burbujas(); fx.estrellitas(cx, cy - 150 * e, 8, ['#9FE0FF', '#FFFDF8', '#5AB8F0']); break;
      case 'comedero': S.crunch(); fx.corazones(cx, cy - 60 * e, 3); break;
      case 'panda': S.pop(1.3); fx.corazones(cx, cy - 150 * e, 4); fx.burbuja(cx + 26, cy - 196 * e, '¡Hola!', { fs: 28, dur: 1100 }); break;
      case 'koala': S.pop(1.3); fx.corazones(cx, cy - 140 * e, 4); break;
      case 'zorro': S.ladrido(); S.pop(1.2); fx.corazones(cx, cy - 130 * e, 4); break;
      case 'dinoBebe': S.grunido(); S.pop(1.3); fx.burbuja(cx + 26, cy - 186 * e, '¡Rawr!', { fs: 28, dur: 1100 }); fx.estrellitas(cx, cy - 110 * e, 5); break;
      case 'unicornio': S.magia(); fx.estrellitas(cx, cy - 160 * e, 10, ['#FFE45C', '#FF8FB8', '#B9A2F2', '#7FE0FF']); fx.corazones(cx, cy - 180 * e, 3); break;
      case 'pinguino': S.salto(); S.pop(1.4); fx.estrellitas(cx, cy - 120 * e, 6, ['#9FE0FF', '#FFFDF8']); break;
      case 'erizo': S.pop(1.35); fx.corazones(cx, cy - 110 * e, 4); break;
      case 'buho': S.buu(); fx.burbuja(cx + 26, cy - 172 * e, '¡Uu-uu!', { fs: 28, dur: 1100 }); fx.estrellitas(cx, cy - 110 * e, 5); break;
      case 'tortuga': S.salto(); S.pop(1.2); fx.corazones(cx, cy - 130 * e, 4); fx.burbuja(cx + 26, cy - 152 * e, '¡Lenta pero segura!', { fs: 23, dur: 1300 }); break;
      case 'dragonBebe': S.grunido(); S.pop(1.3); fx.burbuja(cx + 30, cy - 186 * e, '¡Fiuu!', { fs: 28, dur: 1100 }); fx.estrellitas(cx, cy - 130 * e, 8, ['#FFC83D', '#FF8A5B', '#FFF1B8']); break;
      case 'torta': S.yupi(); S.exito(); fx.confeti(cx, cy - 190 * e, 46); fx.burbuja(cx + 30, cy - 250 * e, '¡Feliz cumple!', { fs: 30, dur: 1500 }); break;
      case 'globos': S.boing(); fx.corazones(cx, cy - 200 * e, 5); fx.estrellitas(cx, cy - 170 * e, 5); break;
      case 'pinata': S.yupi(); S.chispa(); fx.confeti(cx, cy - 190 * e, 54); fx.estrellitas(cx, cy - 160 * e, 14, ['#FFC83D', '#FF8FB8', '#2EC4B6', '#8A6BE0', '#FF6B57']); break;
      case 'pileta': S.burbujas(); S.sorbo(); fx.estrellitas(cx, cy - 90 * e, 12, ['#9FE0FF', '#CFF1F3', '#FFFDF8', '#5AB8F0']); fx.burbuja(cx, cy - 210 * e, '¡Chapuzón!', { fs: 28, dur: 1200 }); break;
      case 'parrilla': S.campana(); S.crunch(); fx.burbuja(cx + 20, cy - 250 * e, '¡Rico asado!', { fs: 28, dur: 1300 }); fx.corazones(cx, cy - 190 * e, 3); break;
      case 'columpio': {
        S.boing(); S.rueda();
        const el = itemEl(it.uid), col = el && el.querySelector('.columpio-in');
        if (col) {
          col.style.transformBox = 'fill-box'; col.style.transformOrigin = '50% 0%';
          CC.util.anim(col, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-15deg)' }, { transform: 'rotate(13deg)' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(6deg)' }, { transform: 'rotate(0deg)' }], { duration: 1300, easing: 'ease-in-out' });
        }
        break;
      }
      case 'ascensor': {
        const el = itemEl(it.uid);
        if (el) { el.classList.add('abriendo'); esperar(430, () => { if (el) el.classList.remove('abriendo'); }); }
        S.campana();
        const dest = siguientePisoActual();
        if (dest === null) { fx.burbuja(cx + 40, cy - 470 * e, '¡Agregá pisos con Diseñar!', { fs: 25, dur: 2000 }); break; }
        esperar(320, () => cambiarPiso(dest, true));
        break;
      }
      case 'puerta': {
        S.tap(); S.pop(1.1);
        const c = casa();
        if (esPatio(piso())) { const i0 = interiores()[0]; if (i0) esperar(120, () => cambiarPiso(i0.i, true)); }
        else { const ip = indicePatio(); if (ip >= 0) esperar(120, () => cambiarPiso(ip, true)); }
        break;
      }
      default: S.pop(1.1); fx.estrellitas(cx, cy - def.alto * e * 0.5, 5);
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
      if (tipo === 'crunch') { S.crunch(); colocar(esc); fx.estrellitas(pos.x + 76 * pos.esc, pos.y - 124 * pos.esc, 6, ['#DFA96C', '#C98F55', '#F0C48E', '#FFF7E8']); }
      else {
        c.comiendo = false; c.caraTemp = 'risa';
        pintarPersonajes(); S.nom(); S.yupi();
        fx.corazones(pos.x, pos.y - 290, 5); fx.estrellitas(pos.x, pos.y - 250, 6);
        fx.burbuja(pos.x + 40, pos.y - 300, ['¡Ñam!', '¡Rico!', '¡Mmm!'][Math.floor(Math.random() * 3)], { fs: 30, dur: 1300 });
        esperar(1300, () => { if (c.comidaTurno === turno && piso().personajes.includes(c) && !c.comiendo) { c.caraTemp = null; pintarPersonajes(); } });
      }
    }));
  }

  function alimentarDeItem(c, it) {
    const p = piso();
    p.items = p.items.filter(x => x !== it); selUid = null; guardar(); pintarItems(); pintarAccionesSel();
    const esVaso = it.t === 'refresco';
    c.comiendo = true; c.salta = false; c.caraTemp = esVaso ? 'enamorado' : 'lengua';
    const turno = (c.comidaTurno = (c.comidaTurno || 0) + 1);
    pintarPersonajes();
    const dibujo = `<g transform="translate(0 30)">${M.ARTE[it.t]({})}</g>`;
    const colocar = (esc) => {
      const el = wrapperDe(c.idx); if (!el) return;
      const hueco = el.querySelector('.pj-comida'); if (!hueco) return;
      hueco.innerHTML = `<g class="cookie-bocado" style="transform-box:fill-box;transform-origin:center;transform:rotate(${esVaso ? 10 : -8}deg) scale(${esc})">${dibujo}</g>`;
      const b = hueco.querySelector('.cookie-bocado');
      CC.util.anim(b, [{ transform: `translateY(-24px) scale(${(esc * 0.5).toFixed(2)})`, opacity: 0 }, { transform: `translateY(0px) rotate(${esVaso ? 10 : -8}deg) scale(${esc})`, opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    };
    colocar(1);
    if (esVaso) { S.sorbo(); S.burbujas(); } else { S.crunch(); S.nom(); }
    const pasos = esVaso ? [[700, 0.95, 'sorbo'], [1400, 0.88, 'sorbo'], [2000, 0, 'fin']] : [[520, 0.95, 'crunch'], [1020, 0.88, 'crunch'], [1520, 0, 'fin']];
    pasos.forEach(([t, esc, tipo]) => esperar(t, () => {
      const pos = posRuntime[c.idx];
      if (c.comidaTurno !== turno || !piso().personajes.includes(c) || !pos) return;
      if (tipo === 'crunch') { S.crunch(); colocar(esc); fx.estrellitas(pos.x + 76 * pos.esc, pos.y - 124 * pos.esc, 5, ['#DFA96C', '#FFC83D', '#57B85C', '#FFF7E8']); }
      else if (tipo === 'sorbo') { S.sorbo(); colocar(esc); fx.estrellitas(pos.x + 76 * pos.esc, pos.y - 130 * pos.esc, 4, ['#FFB6D2', '#FFF7E8', '#FF8FB8']); }
      else {
        c.comiendo = false; c.caraTemp = 'risa'; pintarPersonajes();
        S.nom(); S.yupi(); fx.corazones(pos.x, pos.y - 290, 5);
        fx.burbuja(pos.x + 40, pos.y - 300, esVaso ? '¡Glu glu!' : '¡Ñam!', { fs: 30, dur: 1300 });
        esperar(1200, () => { if (c.comidaTurno === turno && piso().personajes.includes(c) && !c.comiendo) { c.caraTemp = null; pintarPersonajes(); } });
      }
    }));
  }

  // ---------------------------------------------------------------- personajes
  function iniciarPj(e, pjEl) {
    if (modo !== 'jugar') return;
    const idx = Number(pjEl.getAttribute('data-pj'));
    const c = piso().personajes.find(x => x.idx === idx);
    if (!c) return;
    const pos = puntoMundo(e);
    if (c.comiendo) { S.quien(); const rp = posRuntime[idx]; if (rp) fx.corazones(rp.x, rp.y - 280, 2); return; }
    let dx = 0, dy = 0;
    if (c.sentado) {
      c.sentado = null;
      c.x = clamp(pos.x, X_MIN, X_MAX); c.y = clamp(pos.y + 120, Y_MIN, Y_MAX);
      dx = 0; dy = pos.y - (c.y - 140);
      c.caminando = true; pintarPersonajes(); c.caminando = false;
    } else {
      dx = pos.x - c.x; dy = pos.y - (c.y - 140);
    }
    const el = wrapperDe(idx); if (!el) return;
    el.classList.add('arrastrando', 'caminando');
    arrastre = { tipo: 'pj', idx, dx, dy, movido: false, x0: pos.x, y0: pos.y };
  }
  function soltarPj(a, pos) {
    const p = piso(), c = p.personajes.find(x => x.idx === a.idx);
    if (!c) return;
    c.caminando = false;
    const el = wrapperDe(c.idx); if (el) el.classList.remove('arrastrando', 'caminando');
    if (!a.movido) {
      c.salta = true; c.caraTemp = 'risa';
      c.saltaTurno = (c.saltaTurno || 0) + 1;
      const st = c.saltaTurno;
      S.quien(); pintarPersonajes();
      const rp = posRuntime[c.idx] || { x: c.x, y: c.y };
      fx.corazones(rp.x, rp.y - 300, 4);
      esperar(660, () => { if (c.saltaTurno === st && p.personajes.includes(c) && !c.comiendo) { c.salta = false; c.caraTemp = null; pintarPersonajes(); } });
    } else if (intentarUsar(c, pos)) {
      guardar(); pintarPersonajes();
    } else {
      c.x = clamp(c.x, X_MIN, X_MAX); c.y = clamp(c.y, Y_MIN, Y_MAX);
      S.boing(); S.pop(0.8); fx.polvo(c.x, c.y + 2, 5);
      guardar(); pintarPersonajes();
    }
  }
  // mueble con uso (asiento, cama, hamaca, mostrador…) que está debajo del punto pos
  function itemUsoEn(pos) {
    const p = piso();
    let mejor = null, mejorArea = Infinity;
    p.items.forEach(it => {
      const def = ITEMS[it.t], u = usoDe(def);
      if (!u || def.capa !== 'piso') return;
      const e = it.esc || 1, hw = def.ancho * e / 2 + 34;
      const top = it.y - Math.min(def.alto * e * 0.95, 340 * e) - 24;
      if (pos.x >= it.x - hw && pos.x <= it.x + hw && pos.y >= top && pos.y <= it.y + 46) {
        const area = def.ancho * e;
        if (area < mejorArea) { mejorArea = area; mejor = it; }
      }
    });
    return mejor;
  }
  function marcarDestino(it) {
    const uid = it ? it.uid : null;
    if (marcarDestino.uid === uid) return;
    marcarDestino.uid = uid;
    if (!raizRef) return;
    raizRef.querySelectorAll('.item-casa.destino-uso').forEach(el => el.classList.remove('destino-uso'));
    if (uid) { const el = itemEl(uid); if (el) el.classList.add('destino-uso'); }
  }
  function intentarUsar(c, pos) {
    const p = piso();
    const mejor = itemUsoEn(pos);
    if (!mejor) return false;
    const def = ITEMS[mejor.t], u = def.uso, n = u.n || 1, ei = mejor.esc || 1, fl = mejor.flip < 0 ? -1 : 1;
    const xSlot = s => mejor.x + ((u.dx || 0) + (n > 1 ? (s - (n - 1) / 2) * (u.sep || 0) : 0)) * ei * fl;
    const ocupados = {};
    p.personajes.forEach(o => { if (o !== c && o.sentado && o.sentado.uid === mejor.uid) ocupados[o.sentado.slot] = o; });
    let slot = -1, mejorD = 1e9;
    for (let s = 0; s < n; s++) { if (ocupados[s]) continue; const d = Math.abs(pos.x - xSlot(s)); if (d < mejorD) { mejorD = d; slot = s; } }
    if (slot < 0) {
      for (let s = 0; s < n; s++) { const d = Math.abs(pos.x - xSlot(s)); if (d < mejorD) { mejorD = d; slot = s; } }
      const oc = ocupados[slot];
      if (oc) { oc.sentado = null; oc.x = clamp(mejor.x + (slot === 0 ? -1 : 1) * def.ancho * 0.32, X_MIN, X_MAX); oc.y = Math.min(880, mejor.y + 64); fx.polvo(oc.x, oc.y, 4); }
    }
    c.sentado = { uid: mejor.uid, slot }; c.salta = false; c.caraTemp = null; c.comiendo = false;
    const tipo = u.tipo || 'sentar';
    const cx = xSlot(slot), alto = def.alto * ei;
    if (tipo === 'acostar') {
      S.nom(); S.pop(1.1);
      fx.burbuja(cx + 40, mejor.y - alto * 0.72 - 20, 'Zzz…', { fs: 28, dur: 1600 });
      fx.corazones(cx, mejor.y - alto * 0.55, 3);
    } else if (tipo === 'hamaca') {
      S.boing(); S.pop(1.15);
      fx.burbuja(cx + 30, mejor.y - alto * 0.74, '¡Hamaca!', { fs: 26, dur: 1300 });
      fx.corazones(cx, mejor.y - alto * 0.5, 3);
    } else if (tipo === 'apoyar') {
      S.pop(1.05); S.quien();
      fx.burbuja(cx + 40, mejor.y - alto * 0.72, ['¡Hola!', '¡Buenas!', '¡Qué lindo!'][Math.floor(Math.random() * 3)], { fs: 26, dur: 1300 });
    } else {
      S.boing(); S.pop(1.1);
      fx.corazones(cx, mejor.y - alto * 0.55, 3); fx.estrellitas(cx, mejor.y - alto * 0.5, 5);
    }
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
      const x0 = clamp(camX + 560, 200, 2900);
      const spots = [[x0, 842], [x0 + 160, 858], [x0 + 320, 840], [x0 - 140, 860], [x0 + 470, 852]];
      const spot = spots.find(([x, y]) => !p.personajes.some(c => !c.sentado && Math.hypot(c.x - x, c.y - y) < 120)) || [x0, 860];
      const c = { idx: i, x: spot[0], y: spot[1], sentado: null, salta: true, caraTemp: 'risa' };
      c.saltaTurno = (c.saltaTurno || 0) + 1;
      const st = c.saltaTurno;
      p.personajes.push(c);
      S.pop(1.15); S.yupi();
      fx.estrellitas(spot[0], spot[1] - 200, 6);
      esperar(660, () => { if (c.saltaTurno === st && p.personajes.includes(c) && !c.comiendo) { c.salta = false; c.caraTemp = null; pintarPersonajes(); } });
    }
    guardar(); pintarPersonajes(); pintarBarra();
  }

  // ---------------------------------------------------------------- items
  function buscarLugar(def, esc) {
    const p = piso(), capa = def.capa;
    const hw = def.ancho * esc / 2 + 12, top0 = def.alto * esc;
    const ys = capa === 'pared' ? [360, 460, 280, 500] : capa === 'alfombra' ? [770] : [700, 800, 650];
    const base = Math.round(clamp(camX + 800, 400, 2800));
    const xs = [base, base + 180, base - 180, base + 380, base - 380, 770, 950, 590, 1130, 420, 1310, 250, 1430, 1660, 1840, 2100, 2300, 2500, 2700, 2900, 3060];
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
    return limitarItem({ esc }, def, base, capa === 'pared' ? 360 : capa === 'alfombra' ? 770 : 700);
  }
  // En modo Jugar solo se mueven los personajes, las mascotas y la comida.
  // Los muebles y objetos quedan fijos (se tocan para usarlos, pero no se arrastran): para acomodarlos está Diseñar.
  const MASCOTAS_MOVIBLES = ['perrito', 'gatito', 'conejito', 'panda', 'zorro', 'dinoBebe', 'unicornio', 'koala', 'pinguino', 'erizo', 'buho', 'tortuga', 'dragonBebe'];
  const COMIDAS_MOVIBLES = ['hamburguesa', 'refresco'];
  const movibleEnJuego = t => MASCOTAS_MOVIBLES.indexOf(t) >= 0 || COMIDAS_MOVIBLES.indexOf(t) >= 0;
  function iniciarItem(e, el) {
    const uid = el.getAttribute('data-uid');
    const it = porUid(uid), def = it && ITEMS[it.t];
    if (!it || !def) return;
    const pos = puntoMundo(e);
    if (modo === 'jugar' && !movibleEnJuego(it.t)) {
      if (def.accion) accionCasa(def.accion, it);
      else { S.pop(0.95); fx.estrellitas(it.x, it.y - def.alto * (it.esc || 1) * 0.5, 4); }
      return;
    }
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
    if (a.play && (it.t === 'hamburguesa' || it.t === 'refresco')) {
      const p = piso(); let mejor = null, md = 1e9;
      p.personajes.forEach(c => { const rp = posRuntime[c.idx]; if (!rp || c.comiendo || c.sentado) return; const d = Math.hypot(pos.x - rp.x, (pos.y - (rp.y - 235 * rp.esc)) * 1.15); if (d < md) { md = d; mejor = c; } });
      if (mejor && md < 210) { alimentarDeItem(mejor, it); return; }
    }
    guardar(); S.boing(); if (!a.play) S.clic();
    pintarItems(); pintarPersonajes(); pintarAccionesSel(); pintarLuces();
  }
  function agregarItem(tipo) {
    const def = ITEMS[tipo]; if (!def) return;
    const p = piso();
    if (p.items.length >= 60) { S.nada(); Fx.burbuja(800, 620, '¡Muchos muebles!', { fs: 28, dur: 1400 }); return; }
    casa().sig = (casa().sig || 80) + 1;
    const it = { uid: uidNuevo(), t: tipo, x: 800, y: 700, esc: def.esc || 1, flip: 1 };
    if (tipo === 'tele') it.canal = 0;
    const lim = buscarLugar(def, it.esc);
    it.x = lim.x; it.y = lim.y;
    p.items.push(it); selUid = it.uid;
    S.pop(1.1 + Math.random() * 0.3);
    guardar(); pintarItems(); pintarAccionesSel();
    const px = it.x - camX;
    if (px > 60 && px < 1540) fx.estrellitas(it.x, it.y - def.alto * (it.esc || 1) * 0.5, 7);
    else Fx.burbuja(800, 600, '¡Lo puse más a la derecha!', { fs: 26, dur: 1500 });
  }
  function transformarSel(op) {
    const it = porUid(selUid), def = it && ITEMS[it.t];
    if (!it || !def) return;
    const p = piso();
    if (op === 'dup') {
      if (p.items.length >= 60) { S.nada(); return; }
      casa().sig = (casa().sig || 80) + 1;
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
  function cambiarPiso(i, silencioso) {
    if (arrastre || i === casa().piso || i < 0 || i >= casa().pisos.length) return;
    casa().piso = i; selUid = null; camX = 0; bordeCam = 0; guardar();
    const p = piso();
    if (modo === 'diseno' && esPatio(p)) packActual = 'patio';
    refrescar(); actualizarRadio();
    if (!silencioso) {
      S.tap();
      Fx.burbuja(1400, 300, esPatio(p) ? '¡Al patio!' : 'Piso ' + numeroPiso(p), { fs: 28, dur: 1100 });
    }
  }
  function agregarPiso() {
    const c = casa(), ints = interiores();
    if (ints.length >= MAX_PISOS) { S.nada(); Fx.burbuja(1528, 300, '¡Máximo ' + MAX_PISOS + ' pisos!', { fs: 25, dur: 1500 }); return; }
    const ult = ints[ints.length - 1].p;
    c.pisos.push({ tipo: 'interior', fondo: ult.fondo < 5 ? (ult.fondo + 1) % 5 : 0, items: [], personajes: [] });
    c.piso = c.pisos.length - 1; selUid = null; camX = 0;
    S.yupi(); S.pop(1.2); guardar();
    refrescar(); actualizarRadio();
    Fx.confeti(800, 240, 30);
    Fx.burbuja(800, 600, '¡Piso nuevo!', { fs: 32, dur: 1600 });
  }
  function borrarPiso() {
    const c = casa(), p = piso();
    if (esPatio(p) || interiores().length <= 1) return;
    if (p.items.length > 0) { S.nada(); Fx.burbuja(1454, 600, '¡Sacá los muebles primero!', { fs: 25, dur: 1700 }); return; }
    const k = c.piso;
    c.pisos.splice(k, 1);
    c.piso = clamp(k, 0, c.pisos.length - 1); selUid = null; camX = 0;
    S.plop(); guardar(); refrescar(); actualizarRadio();
  }
  function cambiarFondo(i) {
    if (esPatio(piso()) || piso().fondo === i) return;
    piso().fondo = i; S.tap(); S.chispa(); guardar(); pintarFondo(); pintarPanel();
  }
  function cambiarModo(m) {
    if (arrastre || modo === m) return;
    modo = m; selUid = null; bordeCam = 0;
    const e = escenaEl(); if (e) e.classList.toggle('modo-diseno', m === 'diseno');
    if (m === 'diseno' && esPatio(piso())) packActual = 'patio';
    S.pop(m === 'diseno' ? 1.25 : 0.9); S.tap();
    refrescar();
    if (m === 'diseno') Fx.burbuja(800, 560, 'Tocá un mueble para moverlo · flechas o mouse en los bordes para recorrer', { fs: 25, dur: 2400 });
    else Fx.burbuja(800, 548, '¡A jugar! Los muebles quedan fijos: mové personajes, mascotas y comida', { fs: 25, dur: 2200 });
  }
  function toggleNoche() {
    casa().noche = !casa().noche;
    const e = escenaEl(); if (e) e.classList.toggle('casa-noche', casa().noche);
    guardar(); aplicarClima(); pintarBarra();
    if (casa().noche) { S.reloj(); S.bostezo(); } else { S.campana(); S.reloj(); }
  }
  function accionUI(accion, val) {
    switch (accion) {
      case 'modo': cambiarModo(val === 'diseno' || val === 'jugar' ? val : (modo === 'jugar' ? 'diseno' : 'jugar')); break;
      case 'cam': moverCamara(Number(val) || 1); break;
      case 'noche': toggleNoche(); break;
      case 'clima': cambiarClima(); break;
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
    const p = CC.punto(e);
    ultimoPuntero = p;
    // borde para mover la cámara con el mouse
    const zonaY = p.y > 128 && p.y < (modo === 'diseno' ? 640 : 890);
    let b = 0;
    const enBotonesPiso = p.x > 1476 && p.y > 240 && p.y < 704;
    const v = vistaX();
    if (e.pointerType !== 'touch' && zonaY && !enBotonesPiso) { if (p.x < v.x0 + 80 && camX > 0) b = -1; else if (p.x > v.x1 - 80 && camX < camMax()) b = 1; }
    bordeCam = b;
    if (!arrastre) return;
    if (arrastre.tipo === 'cam') {
      if (!arrastre.movido && Math.abs(p.x - arrastre.sx0) > 7) arrastre.movido = true;
      if (arrastre.movido) { camX = clamp(arrastre.camX0 - (p.x - arrastre.sx0), 0, camMax()); aplicarCamara(); }
      return;
    }
    const pos = { x: p.x + camX, y: p.y };
    if (!arrastre.movido && Math.hypot(pos.x - arrastre.x0, pos.y - arrastre.y0) > 7) arrastre.movido = true;
    if (!arrastre.movido) return;
    if (arrastre.tipo === 'pj') {
      const c = piso().personajes.find(x => x.idx === arrastre.idx); if (!c) return;
      c.x = clamp(pos.x - arrastre.dx, X_MIN, X_MAX);
      c.y = clamp(pos.y - arrastre.dy + 140, 650, Y_MAX);
      const el = wrapperDe(c.idx);
      if (el) el.setAttribute('transform', `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`);
      marcarDestino(itemUsoEn(pos));
    } else if (arrastre.tipo === 'item') {
      const it = porUid(arrastre.uid); if (it) moverItem(it, pos);
    }
  }
  function alSoltar(e) {
    if (!arrastre) return;
    const a = arrastre; arrastre = null;
    marcarDestino(null);
    const p = CC.punto(e), pos = { x: p.x + camX, y: p.y };
    if (a.tipo === 'pj') soltarPj(a, pos);
    else if (a.tipo === 'item') soltarItem(a, pos);
    else if (a.tipo === 'cam' && !a.movido && modo === 'diseno' && selUid) { selUid = null; pintarItems(); pintarAccionesSel(); }
  }

  // ---------------------------------------------------------------- montaje
  CC.registrar('casa', {
    montar(raiz, params) {
      raizRef = raiz;
      if (!CC.estado.casa) CC.estado.casa = M.casaDefecto();
      edificioId = (params && params.edificio) || 'casa';
      if (edificioId !== 'casa') {
        if (!CC.estado.edificios) CC.estado.edificios = {};
        if (!CC.estado.edificios[edificioId]) CC.estado.edificios[edificioId] = M.edificiosPorDefecto()[edificioId] || M.casaDefecto();
      }
      modo = 'jugar'; selUid = null; arrastre = null; notasInterval = null; packActual = edificioId === 'casa' ? 'muebles' : edificioId; camX = 0; bordeCam = 0; ultimoPuntero = null;
      const c = casa();

      raiz.innerHTML = `
      <g class="escena-casa${c.noche ? ' casa-noche' : ''}${(c.clima || 0) === 1 ? ' clima-lluvia' : (c.clima || 0) === 2 ? ' clima-nieve' : ''}">
        <g class="zona-juego">
          <g class="camara"><g id="fondo-casa"></g><g id="personajes-atras"></g><g id="items-casa"></g></g>
          <rect id="filtro-noche" x="-600" y="-350" width="2800" height="1600" fill="#1B1F4A" opacity="0" pointer-events="none"/>
          <g class="camara"><g id="luces-casa" pointer-events="none"></g><g id="personajes-casa"></g><g id="frente-casa" pointer-events="none"></g></g>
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
        <g id="clima-casa" pointer-events="none">${climaHTML()}</g>
        <g id="barra-casa"></g>
        <g id="acciones-sel"></g>
        <g id="panel-casa"></g>
        ${CC.htmlGrano(0.45)}
        ${CC.htmlControles({ volver: true })}
      </g>`;

      refrescar(); actualizarRadio();

      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (arrastre) return;
        const chip = CC.cerca(e, '[data-cliente]');
        if (chip) { togglePersonaje(Number(chip.getAttribute('data-cliente'))); return; }
        const acc = CC.cerca(e, '[data-accion]');
        if (acc) { accionUI(acc.getAttribute('data-accion'), acc.getAttribute('data-val')); return; }
        if (modo === 'jugar') { const pj = CC.cerca(e, '.pj-casa'); if (pj) { iniciarPj(e, pj); return; } }
        const itEl = CC.cerca(e, '.item-casa');
        if (itEl) { iniciarItem(e, itEl); return; }
        // arrastrar el fondo para recorrer la casa
        const p = CC.punto(e);
        arrastre = { tipo: 'cam', sx0: p.x, camX0: camX, movido: false };
      });
      CC.util.escuchar(raiz, 'wheel', (e) => {
        e.preventDefault();
        const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        ponerCamX(camX + d * 1.4);
      }, { passive: false });
      CC.util.escuchar(window, 'pointermove', alMover);
      CC.util.escuchar(window, 'pointerup', alSoltar);
      CC.util.escuchar(window, 'pointercancel', alSoltar);
      CC.util.escuchar(document.documentElement, 'mouseleave', () => { bordeCam = 0; });
      rafCam = requestAnimationFrame(bucleCamara);

      esperar(600, () => {
        if (modo === 'jugar') Fx.burbuja(560, 512, 'Jugá con la casa o tocá Diseñar', { fs: 27, dur: 2000 });
      });
    },
    desmontar() {
      if (notasInterval) { clearInterval(notasInterval); notasInterval = null; }
      if (rafCam) { cancelAnimationFrame(rafCam); rafCam = null; }
      arrastre = null; selUid = null; modo = 'jugar'; raizRef = null; posRuntime = {}; bordeCam = 0; camX = 0; ultimoPuntero = null; edificioId = 'casa';
    },
  });
})();
