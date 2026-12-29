/* Casita Chispa — Escena: Mi Casa (sala de estar para jugar libremente) */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos;
  const C = A.COLORES;
  const esperar = CC.util.esperar;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const Y_MIN = 700, Y_MAX = 880, X_MIN = 90, X_MAX = 1510;
  const SOFA_SLOTS = [678, 882], SOFA_Y = 689, SOFA_ESC = 0.8;
  const escalaDe = y => 0.74 + clamp((y - Y_MIN) / (Y_MAX - Y_MIN), 0, 1) * 0.12;

  let raizRef = null;
  let personajes = [], sentados = [null, null], galletas = [true, true, true, true];
  let noche = false, radioOn = false, lamparaOn = false, tvCanal = 0;
  let arrastre = null, notasInterval = null;

  // ---------------------------------------------------------------- galletas
  function cookieSVG(cx, cy, r) {
    const ch = [[-0.32, -0.28, 0.16], [0.3, -0.12, 0.15], [-0.08, 0.3, 0.14], [0.33, 0.32, 0.12], [-0.42, 0.18, 0.11]];
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#DFA96C"/>
      <circle cx="${cx}" cy="${cy}" r="${r - 1.5}" fill="none" stroke="#C98F55" stroke-width="${Math.max(2, r * 0.14)}" opacity=".75"/>
      <path d="M${cx - r * 0.52} ${cy - r * 0.2} Q${cx - r * 0.36} ${cy - r * 0.56} ${cx - r * 0.05} ${cy - r * 0.6}" stroke="#F0C48E" stroke-width="${Math.max(2, r * 0.14)}" fill="none" stroke-linecap="round" opacity=".8"/>
      ${ch.map(c => `<circle cx="${(cx + c[0] * r).toFixed(1)}" cy="${(cy + c[1] * r).toFixed(1)}" r="${(c[2] * r).toFixed(1)}" fill="#85502F"/>`).join('')}`;
  }
  function pintarGalletas() {
    const cont = raizRef && raizRef.querySelector('#galletas-plato');
    if (!cont) return;
    const pos = [[1000, 678], [1032, 689], [1066, 678], [1038, 666]];
    let s = '';
    galletas.forEach((hay, i) => {
      if (hay) s += `<g data-galleta="${i}" role="button" tabindex="0" aria-label="Galleta" transform="translate(${pos[i][0]} ${pos[i][1]})">${cookieSVG(0, 0, 19)}</g>`;
    });
    cont.innerHTML = s;
  }

  // ---------------------------------------------------------------- televisión
  function tvCanalHTML(c) {
    if (c === 0) {
      return `<g class="tv-gato">
        <rect x="1204" y="184" width="262" height="172" fill="#FFB84D"/>
        <rect x="1204" y="318" width="262" height="38" fill="#F29C2C"/>
        <circle cx="1240" cy="212" r="15" fill="#FFE9A8" opacity=".9"/>
        <g transform="translate(1340 278)">
          <path d="M-48 -16 L-52 -62 L-16 -42 Z" fill="#FF9F43" stroke="#FF9F43" stroke-width="10" stroke-linejoin="round"/>
          <path d="M48 -16 L52 -62 L16 -42 Z" fill="#FF9F43" stroke="#FF9F43" stroke-width="10" stroke-linejoin="round"/>
          <ellipse cx="0" cy="0" rx="54" ry="45" fill="#FF9F43"/>
          <ellipse cx="0" cy="18" rx="26" ry="18" fill="#FFE9CF"/>
          <circle cx="-21" cy="-8" r="6.5" fill="#2B2233"/><circle cx="21" cy="-8" r="6.5" fill="#2B2233"/>
          <circle cx="-23" cy="-10" r="2.2" fill="#fff"/><circle cx="19" cy="-10" r="2.2" fill="#fff"/>
          <path d="M-8 8 Q0 14 8 8" stroke="#7A3B3B" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          <path d="M0 10 L0 16 M0 16 Q-7 22 -13 17 M0 16 Q7 22 13 17" stroke="#7A3B3B" stroke-width="3.4" fill="none" stroke-linecap="round"/>
          <path d="M-30 12 L-56 8 M-30 20 L-56 24 M30 12 L56 8 M30 20 L56 24" stroke="#E07C22" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M-10 -36 L-4 -46 M0 -38 L3 -48 M10 -36 L13 -45" stroke="#E07C22" stroke-width="5.5" stroke-linecap="round"/>
        </g>
        <g class="tv-pelota"><circle cx="1340" cy="338" r="12" fill="#E8505B"/><path d="M1331 332 Q1340 339 1349 332" stroke="#FFF7E8" stroke-width="3.5" fill="none"/><circle cx="1336" cy="343" r="3" fill="#FFF7E8" opacity=".8"/></g>
      </g>`;
    }
    if (c === 1) {
      return `<g class="tv-cohete">
        <rect x="1204" y="184" width="262" height="172" fill="#2B3A67"/>
        <g fill="#FFF7E8"><circle cx="1240" cy="210" r="3"/><circle cx="1290" cy="236" r="2.2"/><circle cx="1272" cy="200" r="2"/><circle cx="1424" cy="212" r="3"/><circle cx="1448" cy="246" r="2"/><circle cx="1400" cy="196" r="2"/><circle cx="1228" cy="256" r="2"/><circle cx="1432" cy="322" r="2.5"/></g>
        <path d="M1232 206 l0 -12 M1226 200 l12 0 M1436 230 l0 -10 M1431 225 l10 0" stroke="#FFE08A" stroke-width="3" stroke-linecap="round"/>
        <circle cx="1244" cy="338" r="30" fill="#8A6BE0"/><ellipse cx="1244" cy="338" rx="46" ry="11" fill="none" stroke="#FFC83D" stroke-width="6" transform="rotate(-18 1244 338)"/>
        <g class="tv-cohete-movil">
          <g transform="translate(1348 266) rotate(18)">
            <path class="tv-llama" d="M-14 34 Q0 82 14 34 Z" fill="#FFC83D"/><path d="M-8 34 Q0 62 8 34 Z" fill="#FF6B57"/>
            <path d="M-24 16 L-46 40 L-22 34 Z" fill="#FF6B57"/><path d="M24 16 L46 40 L22 34 Z" fill="#FF6B57"/>
            <path d="M0 -58 Q34 -26 28 36 L-28 36 Q-34 -26 0 -58 Z" fill="#FFF7E8"/>
            <path d="M0 -58 Q17 -42 23 -22 Q10 -28 0 -28 Q-10 -28 -23 -22 Q-17 -42 0 -58 Z" fill="#FF6B57"/>
            <circle cx="0" cy="-4" r="13" fill="#5AB8F0" stroke="#2E2545" stroke-width="5"/>
            <circle cx="-4" cy="-8" r="3" fill="#fff" opacity=".8"/>
          </g>
        </g>
      </g>`;
    }
    if (c === 2) {
      return `<g class="tv-baile">
        <rect x="1204" y="184" width="262" height="172" fill="#FF8FB8"/>
        <circle cx="1335" cy="270" r="86" fill="#FFB6D2" opacity=".55"/>
        <rect x="1204" y="330" width="262" height="26" fill="#E36C98"/>
        ${A.estrella(1262, 292, 34, '#2EC4B6', 'class="tv-b1"')}
        <g class="tv-b2"><circle cx="1338" cy="256" r="36" fill="#FFD45C"/><circle cx="1326" cy="250" r="5" fill="#2B2233"/><circle cx="1350" cy="250" r="5" fill="#2B2233"/><path d="M1326 266 Q1338 278 1350 266" stroke="#7A3B3B" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="1318" cy="262" r="6" fill="#FF6F95" opacity=".5"/><circle cx="1358" cy="262" r="6" fill="#FF6F95" opacity=".5"/></g>
        <g class="tv-b3"><path d="M1404 332 L1412 284 Q1414 270 1428 274 L1428 332 Z" fill="#8A6BE0"/><circle cx="1418" cy="300" r="4" fill="#fff"/></g>
        <g class="tv-notas" fill="#FFF7E8"><g transform="translate(1236 224)"><ellipse rx="7" ry="5" transform="rotate(-20)"/><rect x="5" y="-24" width="4" height="24" rx="2"/><path d="M9 -24 Q20 -22 20 -10 Q15 -17 9 -17 Z"/></g><g transform="translate(1420 230)"><ellipse rx="7" ry="5" transform="rotate(-20)"/><rect x="5" y="-24" width="4" height="24" rx="2"/><path d="M9 -24 Q20 -22 20 -10 Q15 -17 9 -17 Z"/></g></g>
      </g>`;
    }
    return `<g class="tv-off">
      <rect x="1204" y="184" width="262" height="172" fill="#39314F"/>
      <path d="M1232 356 L1312 184 M1292 356 L1372 184 M1352 356 L1432 184" stroke="#FFFFFF" stroke-width="16" opacity=".05"/>
      <g transform="translate(1335 268)" fill="none" stroke="#6E6584" stroke-width="7" stroke-linecap="round"><path d="M0 -24 V-6"/><path d="M20 -16 A26 26 0 1 1 -20 -16"/></g>
    </g>`;
  }
  function pintarTV() {
    const c = raizRef && raizRef.querySelector('#tv-pantalla');
    if (c) c.innerHTML = `<g clip-path="url(#clip-tv)">${tvCanalHTML(tvCanal)}</g>`;
    const led = raizRef && raizRef.querySelector('.tv-led');
    if (led) led.setAttribute('fill', tvCanal === 3 ? '#6E6584' : '#74C365');
  }

  // ---------------------------------------------------------------- personajes
  function porIdx(idx) { return personajes.find(p => p.idx === idx); }
  function wrapperDe(idx) { return raizRef && raizRef.querySelector(`.pj-casa[data-pj="${idx}"]`); }
  function liberarSitio(p) {
    if (p.sitio !== null && p.sitio !== undefined) { if (sentados[p.sitio] === p.idx) sentados[p.sitio] = null; p.sitio = null; }
  }
  function personajeEnEscena(p) {
    const cfg = CC.estado.crew[p.idx];
    const esc = p.modo === 'sentado' ? SOFA_ESC : escalaDe(p.y);
    const cara = p.caraTemp || cfg.cara || 'feliz';
    const clases = [];
    if (p.salta) clases.push('salta'); else clases.push('respira');
    const inner = A.personaje(cfg, { x: -120 * esc, y: -414 * esc, escala: esc, pose: 'parado', cara, sombra: p.modo !== 'sentado', clase: clases.join(' '), attrs: `style="--retraso:${(-p.idx * 0.4).toFixed(2)}s"` });
    const comida = `<g class="pj-comida" transform="translate(${(76 * esc).toFixed(1)} ${(-124 * esc).toFixed(1)})" pointer-events="none"></g>`;
    return inner + comida;
  }
  function dibujarPersonajes() {
    const cont = raizRef && raizRef.querySelector('#personajes-casa');
    if (!cont) return;
    const orden = [...personajes].sort((a, b) => (a.modo === 'sentado' ? SOFA_Y : a.y) - (b.modo === 'sentado' ? SOFA_Y : b.y));
    cont.innerHTML = orden.map(p => {
      const baila = radioOn && !p.comiendo ? 'baila' : '';
      return `<g class="pj-casa ${baila}" data-pj="${p.idx}" role="button" tabindex="0" aria-label="Jugar con ${CC.estado.crew[p.idx].nombre}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})">${personajeEnEscena(p)}</g>`;
    }).join('');
  }
  function dibujarChips() {
    const c = raizRef && raizRef.querySelector('#chips-casa');
    if (!c) return;
    let s = '';
    CC.estado.crew.forEach((cfg, i) => {
      const x = 1066 + i * 78, y = 78, sel = !!porIdx(i);
      s += `<g class="chip-cliente" data-cliente="${i}" role="button" tabindex="0" aria-label="${sel ? 'Sacar' : 'Traer'} a ${cfg.nombre} de la sala" transform="translate(${x} ${y})">
        <g class="btn-cuerpo">
          <circle cy="4" r="33" fill="${sel ? '#D69C14' : '#D9C4A3'}"/>
          <circle r="33" fill="${sel ? '#FFC83D' : '#FFF7E8'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="5"/>
          <g clip-path="url(#clip-cli-casa)">${A.mini(cfg, { x: -35, y: -44, ancho: 70, alto: 72 })}</g>
        </g>
        ${sel ? `<g transform="translate(23 23)"><circle r="11" fill="#74C365" stroke="#FFFDF8" stroke-width="4"/>${A.iconoSVG('check', -7.5, -7.5, 15, '#FFFDF8')}</g>` : ''}
      </g>`;
    });
    c.innerHTML = s;
  }
  let plantaOn = false;
  function aplicarClases() {
    const e = raizRef && raizRef.querySelector('.escena-casa');
    if (!e) return;
    e.classList.toggle('casa-noche', noche);
    e.classList.toggle('radio-on', radioOn);
    e.classList.toggle('lampara-on', lamparaOn);
  }

  function toggleBaila() {
    raizRef.querySelectorAll('.pj-casa').forEach(el => {
      const p = porIdx(+el.getAttribute('data-pj'));
      const si = radioOn && p && !p.comiendo;
      el.classList.toggle('baila', !!si);
    });
  }

  // ---------------------------------------------------------------- acciones de objetos
  function accion(nombre) {
    if (nombre === 'tv') {
      tvCanal = (tvCanal + 1) % 4;
      pintarTV();
      if (tvCanal === 0) { S.maullido(); }
      else if (tvCanal === 1) { S.whoosh(); S.sorpresa(); }
      else if (tvCanal === 2) { S.yupi(); }
      else { S.clic(); }
      Fx.estrellitas(1478, 270, 3, ['#FFF7E8', '#FFC83D']);
    } else if (nombre === 'radio') {
      radioOn = !radioOn;
      aplicarClases();
      toggleBaila();
      if (radioOn) {
        S.tap(); S.chispa();
        notasInterval = CC.util.cada(1500, () => { if (radioOn) Fx.notas(800, 286, 2); });
      } else {
        S.clic();
        if (notasInterval) { clearInterval(notasInterval); notasInterval = null; }
      }
      S.musica(radioOn ? 'fiesta' : 'barrio');
    } else if (nombre === 'lampara') {
      lamparaOn = !lamparaOn;
      aplicarClases();
      if (lamparaOn) { S.clic(); S.chispa(); } else S.clic();
    } else if (nombre === 'ventana') {
      noche = !noche;
      aplicarClases();
      if (noche) { S.reloj(); S.bostezo(); Fx.estrellitas(272, 250, 6, ['#FFE08A', '#FFF7E8']); } else { S.campana(); S.reloj(); }
    } else if (nombre === 'planta') {
      plantaOn = !plantaOn;
      const e = raizRef.querySelector('.escena-casa');
      if (e) e.classList.toggle('florece', plantaOn);
      if (plantaOn) { S.magia(); Fx.estrellitas(78, 556, 10, ['#FF8FB8', '#FFC83D', '#8A6BE0', '#FFF7E8']); }
      else { S.pop(0.8); }
    } else if (nombre === 'sofa') {
      S.boing();
      const sof = raizRef.querySelector('.sofa-in');
      if (sof) {
        sof.style.transformBox = 'fill-box'; sof.style.transformOrigin = '50% 100%';
        CC.util.anim(sof, [{ transform: 'scale(1,1)' }, { transform: 'scale(1.03,.94)' }, { transform: 'scale(.98,1.03)' }, { transform: 'scale(1,1)' }], { duration: 420, easing: 'ease-out' });
      }
      Fx.polvo(640, 676, 3); Fx.polvo(920, 676, 3);
    }
  }

  // ---------------------------------------------------------------- comer galletas
  function migas(p, n) {
    const esc = p.modo === 'sentado' ? SOFA_ESC : escalaDe(p.y);
    Fx.estrellitas(p.x + 76 * esc, p.y - 124 * esc, n, ['#DFA96C', '#C98F55', '#F0C48E', '#FFF7E8']);
  }
  function alimentar(p) {
    if (p.comiendo) return;
    p.comiendo = true;
    const turno = (p.comidaTurno = (p.comidaTurno || 0) + 1);
    p.salta = false; p.caraTemp = 'lengua';
    dibujarPersonajes();
    const colocar = (esc) => {
      const el = wrapperDe(p.idx);
      if (!el) return;
      const hueco = el.querySelector('.pj-comida');
      if (!hueco) return;
      hueco.innerHTML = `<g class="cookie-bocado" style="transform-box:fill-box;transform-origin:center;transform:rotate(-10deg) scale(${esc})">${cookieSVG(0, 0, 34)}</g>`;
      const b = hueco.querySelector('.cookie-bocado');
      CC.util.anim(b, [{ transform: `translateY(-28px) rotate(-10deg) scale(${(esc * 0.5).toFixed(2)})`, opacity: 0 }, { transform: `translateY(0px) rotate(-10deg) scale(${esc})`, opacity: 1 }], { duration: 250, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    };
    colocar(1);
    S.crunch();
    const pasos = [[560, 0.8, 'crunch'], [1120, 0.58, 'crunch'], [1640, 0.36, 'crunch'], [2080, 0, 'fin']];
    pasos.forEach(([t, esc, tipo]) => esperar(t, () => {
      if (p.comidaTurno !== turno || !personajes.includes(p)) return;
      if (tipo === 'crunch') { S.crunch(); colocar(esc); migas(p, 6); }
      else {
        p.comiendo = false; p.caraTemp = 'risa'; p.salta = false;
        dibujarPersonajes();
        const el = wrapperDe(p.idx);
        if (el) el.classList.toggle('baila', radioOn);
        S.nom(); S.yupi();
        Fx.corazones(p.x, p.y - 290, 5);
        Fx.estrellitas(p.x, p.y - 250, 6);
        Fx.burbuja(p.x + 40, p.y - 300, ['¡Ñam!', '¡Rico!', '¡Mmm!'][Math.floor(Math.random() * 3)], { fs: 30, dur: 1300 });
        esperar(1300, () => { if (p.comidaTurno === turno && personajes.includes(p) && !p.comiendo) { p.caraTemp = null; dibujarPersonajes(); } });
      }
    }));
  }

  // ---------------------------------------------------------------- arrastrar y soltar
  function iniciarPj(e, pjEl) {
    const idx = Number(pjEl.getAttribute('data-pj'));
    const p = porIdx(idx);
    if (!p) return;
    const pos = CC.punto(e);
    if (p.comiendo) { S.quien(); Fx.corazones(p.x, p.y - 280, 2); return; }
    let dx = 0, dy = 0;
    if (p.modo === 'sentado') {
      liberarSitio(p); p.modo = 'pie';
      p.x = clamp(pos.x, X_MIN, X_MAX);
      p.y = clamp(pos.y + 120, Y_MIN, Y_MAX);
      dx = 0; dy = pos.y - (p.y - 140);
      dibujarPersonajes();
    } else {
      dx = pos.x - p.x; dy = pos.y - (p.y - 140);
    }
    const el = wrapperDe(idx);
    if (!el) return;
    el.classList.add('arrastrando');
    arrastre = { tipo: 'pj', idx, dx, dy, movido: false, x0: pos.x, y0: pos.y, estabaSentado: p.modo === 'sentado' };
  }

  function soltarPj(a, pos) {
    const p = porIdx(a.idx);
    if (!p) return;
    const el = wrapperDe(p.idx);
    if (el) el.classList.remove('arrastrando');
    if (!a.movido) {
      p.salta = true; p.caraTemp = 'risa';
      p.saltaTurno = (p.saltaTurno || 0) + 1;
      const st = p.saltaTurno;
      S.quien();
      dibujarPersonajes();
      Fx.corazones(p.x, p.y - 300, 4);
      esperar(660, () => {
        if (p.saltaTurno === st && personajes.includes(p) && !p.comiendo) { p.salta = false; p.caraTemp = null; dibujarPersonajes(); }
      });
    } else if (pos.x >= 590 && pos.x <= 970 && pos.y <= 748) {
      sentarEnSofa(p, pos.x);
    } else {
      p.x = clamp(p.x, X_MIN, X_MAX); p.y = clamp(p.y, Y_MIN, Y_MAX);
      S.boing(); S.pop(0.8);
      Fx.polvo(p.x, p.y + 2, 5);
      dibujarPersonajes();
    }
  }

  function sentarEnSofa(p, xCerca) {
    const libres = [0, 1].filter(s => sentados[s] === null || sentados[s] === p.idx);
    let slot;
    if (libres.length) {
      slot = libres.sort((a, b) => Math.abs(SOFA_SLOTS[a] - xCerca) - Math.abs(SOFA_SLOTS[b] - xCerca))[0];
    } else {
      slot = Math.abs(SOFA_SLOTS[0] - xCerca) <= Math.abs(SOFA_SLOTS[1] - xCerca) ? 0 : 1;
      const oc = porIdx(sentados[slot]);
      if (oc) {
        oc.modo = 'pie'; oc.sitio = null;
        oc.x = clamp(SOFA_SLOTS[slot] + (slot === 0 ? 110 : -110), 560, 990);
        oc.y = 732;
        Fx.polvo(oc.x, 732, 4);
      }
    }
    liberarSitio(p);
    sentados[slot] = p.idx; p.modo = 'sentado'; p.sitio = slot;
    p.x = SOFA_SLOTS[slot]; p.y = SOFA_Y; p.salta = false; p.caraTemp = null;
    S.boing(); S.pop(1.1);
    Fx.corazones(p.x, 590, 3); Fx.estrellitas(p.x, 610, 5);
    dibujarPersonajes();
  }

  function togglePersonaje(i) {
    const existe = porIdx(i);
    if (existe) {
      if (personajes.length === 1) {
        S.nada();
        Fx.burbuja(existe.x, existe.y - 310, '¡Alguien tiene que quedarse!', { fs: 28, dur: 1600 });
        return;
      }
      liberarSitio(existe);
      existe.comidaTurno = (existe.comidaTurno || 0) + 1;
      personajes = personajes.filter(p => p !== existe);
      S.pop(0.85);
      dibujarPersonajes(); dibujarChips();
    } else {
      const candidatos = [[540, 838], [712, 855], [882, 836], [410, 860], [960, 858]];
      const spot = candidatos.find(([x, y]) => !personajes.some(p => p.modo === 'pie' && Math.hypot(p.x - x, p.y - y) < 125)) || [700, 860];
      const p = { idx: i, x: spot[0], y: spot[1], modo: 'pie', sitio: null, salta: true, caraTemp: 'risa', comiendo: false };
      personajes.push(p);
      p.saltaTurno = (p.saltaTurno || 0) + 1;
      const st = p.saltaTurno;
      S.pop(1.15); S.yupi();
      dibujarPersonajes(); dibujarChips();
      Fx.estrellitas(p.x, p.y - 200, 6);
      esperar(660, () => { if (p.saltaTurno === st && personajes.includes(p) && !p.comiendo) { p.salta = false; p.caraTemp = null; dibujarPersonajes(); } });
    }
  }

  function iniciarGalleta(e, el) {
    const gi = Number(el.getAttribute('data-galleta'));
    if (!galletas[gi]) return;
    const pos = CC.punto(e);
    let v = document.getElementById('galleta-volando');
    if (v) v.remove();
    v = CC.el('g', { id: 'galleta-volando', transform: `translate(${pos.x} ${pos.y})`, 'pointer-events': 'none' },
      `<g transform="rotate(-10) scale(1.25) translate(0 -6)">${cookieSVG(0, 0, 26)}</g>`);
    document.getElementById('capa').appendChild(v);
    arrastre = { tipo: 'galleta', gi, movido: false, x0: pos.x, y0: pos.y };
    S.tap();
  }
  function soltarGalleta(a, pos) {
    const v = document.getElementById('galleta-volando');
    if (v) v.remove();
    if (!a.movido) return;
    if (Math.hypot(pos.x - a.x0, pos.y - a.y0) < 14) return;
    let mejor = null, mejorD = 1e9;
    personajes.forEach(p => {
      const esc = p.modo === 'sentado' ? SOFA_ESC : escalaDe(p.y);
      const cx = p.x, cy = p.y - 215 * esc;
      const d = Math.hypot(pos.x - cx, (pos.y - cy) * 0.9);
      if (d < mejorD) { mejorD = d; mejor = p; }
    });
    if (mejor && mejorD < 175 && !mejor.comiendo) {
      galletas[a.gi] = false;
      pintarGalletas();
      alimentar(mejor);
      if (galletas.every(g => !g)) {
        S.campana();
        Fx.burbuja(1040, 636, '¡Más galletas!', { fs: 28, dur: 1500 });
        esperar(2400, () => {
          galletas = [true, true, true, true];
          pintarGalletas();
          S.campana(); S.pop(1.2);
          Fx.estrellitas(1040, 668, 10, ['#FFC83D', '#FFF7E8', '#DFA96C']);
        });
      }
    } else {
      S.pop(0.85);
    }
  }

  function alMover(e) {
    if (!arrastre) return;
    const pos = CC.punto(e);
    if (!arrastre.movido && Math.hypot(pos.x - arrastre.x0, pos.y - arrastre.y0) > 7) arrastre.movido = true;
    if (arrastre.tipo === 'pj') {
      const p = porIdx(arrastre.idx);
      if (!p) return;
      if (arrastre.movido) {
        p.x = clamp(pos.x - arrastre.dx, X_MIN, X_MAX);
        p.y = clamp(pos.y - arrastre.dy + 140, 650, Y_MAX);
        const el = wrapperDe(p.idx);
        if (el) el.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      }
    } else if (arrastre.tipo === 'galleta') {
      const v = document.getElementById('galleta-volando');
      if (v) v.setAttribute('transform', `translate(${pos.x} ${pos.y})`);
    }
  }
  function alSoltar(e) {
    if (!arrastre) return;
    const a = arrastre; arrastre = null;
    const pos = CC.punto(e);
    if (a.tipo === 'pj') soltarPj(a, pos);
    else if (a.tipo === 'galleta') soltarGalleta(a, pos);
  }

  // ---------------------------------------------------------------- arte de la sala
  function florSVG(x, y, col, centro) {
    let s = `<g transform="translate(${x} ${y})">`;
    for (let k = 0; k < 5; k++) { const a = k * 72 * Math.PI / 180; s += `<circle cx="${(Math.cos(a) * 12).toFixed(1)}" cy="${(Math.sin(a) * 12).toFixed(1)}" r="9.5" fill="${col}"/>`; }
    s += `<circle r="8" fill="${centro}"/><circle cx="-2.5" cy="-2.5" r="2.5" fill="#fff" opacity=".6"/></g>`;
    return s;
  }

  function arteCasa() {
    // lunares del papel
    let lunares = '';
    for (let r = 0; r < 6; r++) for (let c = 0; c < 21; c++) {
      const x = 40 + c * 80 + (r % 2 ? 40 : 0), y = 54 + r * 74;
      lunares += `<circle cx="${x}" cy="${y}" r="7"/>`;
    }
    // tablas del piso
    let tablas = '';
    for (let r = 0; r < 5; r++) {
      const y0 = 590 + r * 62;
      if (r > 0) tablas += `<path d="M0 ${y0} H1600" stroke="#D2A071" stroke-width="5" opacity=".7"/>`;
      for (let x = (r % 2 ? 50 : 190); x < 1600; x += 370) tablas += `<path d="M${x} ${y0 + 5} V${y0 + 57}" stroke="#D2A071" stroke-width="5" opacity=".7"/>`;
    }
    // estrellas de la noche
    const estrellas = [[150, 160, 2.5], [200, 190, 2], [240, 150, 3], [300, 172, 2], [340, 148, 2.4], [382, 200, 2], [168, 232, 2.6], [322, 236, 2.2], [256, 214, 1.8], [206, 250, 1.8], [362, 252, 2.4], [140, 280, 2]];
    const puntosNoche = estrellas.map(e => `<circle cx="${e[0]}" cy="${e[1]}" r="${e[2]}" fill="#FFF3C4"/>`).join('');
    // ventana
    const ventana = `
      <g class="clic-ventana" data-accion="ventana" role="button" tabindex="0" aria-label="Cambiar entre día y noche">
        <rect x="100" y="100" width="340" height="336" rx="42" fill="#FFF7E8"/>
        <g clip-path="url(#clip-ventana-casa)">
          <g id="vista-dia">
            <rect x="118" y="118" width="304" height="300" fill="#8FD7F2"/>
            <circle cx="364" cy="190" r="36" fill="#FFD65C"/><circle cx="364" cy="190" r="52" fill="#FFE08A" opacity=".4"/>
            <g class="anim-flotar"><g transform="translate(196 208)">${A.nube(0, 0, 0.52)}</g></g>
            <path d="M118 380 Q220 316 330 348 T422 332 L422 418 L118 418 Z" fill="#8CD47F"/>
            <path d="M118 418 Q220 374 330 392 T422 382 L422 418 Z" fill="#6FCB6A"/>
            <rect x="120" y="260" width="12" height="160" fill="#FFF7E8"/><rect x="118" y="292" width="304" height="12" fill="#FFF7E8"/>
          </g>
          <g id="vista-noche">
            <rect x="118" y="118" width="304" height="300" fill="#27356A"/>
            ${puntosNoche}
            <circle cx="358" cy="196" r="38" fill="#FFF3C4"/><circle cx="342" cy="186" r="34" fill="#27356A"/>
            <path d="M118 380 Q220 326 330 352 T422 338 L422 418 L118 418 Z" fill="#2F4D70"/>
            <path d="M118 418 Q220 382 330 398 T422 388 L422 418 Z" fill="#243E5C"/>
            <rect x="120" y="260" width="12" height="160" fill="#3B4B7C"/><rect x="118" y="292" width="304" height="12" fill="#3B4B7C"/>
          </g>
        </g>
        <rect x="80" y="428" width="380" height="26" rx="13" fill="#FFF7E8"/>
        <rect x="94" y="448" width="352" height="12" rx="6" fill="#E6D2B0"/>
        <rect x="86" y="88" width="368" height="16" rx="8" fill="#FFC83D"/>
        <circle cx="82" cy="96" r="14" fill="#FFC83D"/><circle cx="458" cy="96" r="14" fill="#FFC83D"/>
        <path d="M88 104 C130 104 146 160 144 232 C142 304 154 380 128 462 L88 462 Z" fill="#2EC4B6"/>
        <path d="M450 104 C408 104 392 160 394 232 C396 304 384 380 410 462 L450 462 Z" fill="#2EC4B6"/>
        <path d="M106 118 Q128 200 120 330 M432 118 Q410 200 418 330" stroke="#1FA598" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
      </g>`;
    // sillón
    const sofa = `
      <g data-accion="sofa" role="button" tabindex="0" aria-label="Sillón">
        <g class="sofa-in">
          <ellipse cx="780" cy="694" rx="286" ry="22" fill="#1E1830" opacity=".12"/>
          <rect x="566" y="664" width="26" height="38" rx="8" fill="#B98A55"/><rect x="968" y="664" width="26" height="38" rx="8" fill="#B98A55"/>
          <rect x="548" y="390" width="464" height="272" rx="78" fill="#E8503F"/>
          <rect x="562" y="400" width="436" height="242" rx="66" fill="#FF6B57"/>
          <rect x="578" y="416" width="196" height="186" rx="50" fill="#FF7D6C"/><rect x="786" y="416" width="196" height="186" rx="50" fill="#FF7D6C"/>
          <circle cx="676" cy="480" r="7" fill="#E8503F" opacity=".45"/><circle cx="884" cy="480" r="7" fill="#E8503F" opacity=".45"/>
          <g transform="rotate(-10 642 530)"><rect x="596" y="484" width="92" height="92" rx="26" fill="#2EC4B6"/>${A.estrella(642, 530, 26, '#FFF7E8')}</g>
          <circle cx="924" cy="512" r="42" fill="#FFC83D"/><circle cx="910" cy="502" r="7" fill="#FFE08A"/><circle cx="936" cy="524" r="6" fill="#FFE08A"/><circle cx="928" cy="496" r="4" fill="#FFE08A"/>
          <rect x="510" y="500" width="78" height="190" rx="37" fill="#E8503F"/>
          <path d="M530 520 Q542 516 552 520" stroke="#FF8B7B" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>
          <rect x="972" y="500" width="78" height="190" rx="37" fill="#E8503F"/>
          <path d="M1008 520 Q1018 516 1030 520" stroke="#FF8B7B" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>
          <rect x="556" y="588" width="448" height="98" rx="44" fill="#E8503F"/>
          <rect x="580" y="574" width="198" height="78" rx="38" fill="#FF8B7B"/><rect x="782" y="574" width="198" height="78" rx="38" fill="#FF8B7B"/>
          <path d="M614 598 Q678 606 742 598 M816 598 Q880 606 944 598" stroke="#FFB0A4" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
        </g>
      </g>`;
    // TV y mueble
    const tv = `
      <ellipse cx="1336" cy="684" rx="170" ry="18" fill="#1E1830" opacity=".12"/>
      <rect x="1196" y="660" width="24" height="30" rx="8" fill="#B98A55"/><rect x="1452" y="660" width="24" height="30" rx="8" fill="#B98A55"/>
      <rect x="1170" y="528" width="332" height="150" rx="28" fill="#E0A31C"/>
      <rect x="1170" y="516" width="332" height="148" rx="28" fill="#FFD45C"/>
      <rect x="1192" y="540" width="138" height="98" rx="20" fill="#FFE08A"/><rect x="1342" y="540" width="138" height="98" rx="20" fill="#FFE08A"/>
      <circle cx="1318" cy="588" r="8" fill="#E0A31C"/><circle cx="1354" cy="588" r="8" fill="#E0A31C"/>
      <g data-accion="tv" role="button" tabindex="0" aria-label="Cambiar el canal de la tele" class="clic-tv">
        <rect x="1178" y="158" width="316" height="238" rx="30" fill="#241C3B"/>
        <rect x="1190" y="166" width="290" height="216" rx="28" fill="#2E2545"/>
        <g id="tv-pantalla"></g>
        <circle cx="1335" cy="371" r="5" fill="#74C365" class="tv-led"/>
        <rect x="1298" y="384" width="74" height="10" rx="5" fill="#3E3560"/>
        <rect x="1186" y="164" width="290" height="28" rx="14" fill="#FFFFFF" opacity=".07"/>
      </g>
      <path d="M1264 166 L1292 122 M1406 166 L1378 122" stroke="#2E2545" stroke-width="7" stroke-linecap="round"/>
      <circle cx="1292" cy="120" r="8" fill="#FF6B57"/><circle cx="1378" cy="120" r="8" fill="#FFC83D"/>`;
    // planta con flores
    const planta = `
      <g data-accion="planta" role="button" tabindex="0" aria-label="Regar la planta">
        <ellipse cx="76" cy="730" rx="58" ry="11" fill="#1E1830" opacity=".12"/>
        <path d="M46 664 Q36 606 50 562" stroke="#57B85C" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M76 664 Q80 592 78 536" stroke="#57B85C" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M106 664 Q116 610 104 568" stroke="#57B85C" stroke-width="7" fill="none" stroke-linecap="round"/>
        <ellipse cx="34" cy="626" rx="22" ry="11" fill="#6FCB6A" transform="rotate(-32 34 626)"/>
        <ellipse cx="122" cy="630" rx="22" ry="11" fill="#57B85C" transform="rotate(32 122 630)"/>
        <ellipse cx="58" cy="594" rx="18" ry="9" fill="#57B85C" transform="rotate(-40 58 594)"/>
        <ellipse cx="98" cy="600" rx="18" ry="9" fill="#6FCB6A" transform="rotate(40 98 600)"/>
        <g fill="#6FCB6A"><circle cx="50" cy="554" r="7"/><circle cx="78" cy="524" r="7"/><circle cx="104" cy="560" r="7"/></g>
        <g id="flores-planta">
          ${florSVG(50, 554, '#FF8FB8', '#FFC83D')}${florSVG(78, 524, '#FFC83D', '#FF6B57')}${florSVG(104, 560, '#B9A2F2', '#FFE08A')}
        </g>
        <path d="M42 658 L110 658 L100 722 Q98 730 88 730 L64 730 Q54 730 52 722 Z" fill="#FF8B6B"/>
        <rect x="34" y="648" width="84" height="20" rx="10" fill="#FFA48A"/>
        <circle cx="64" cy="694" r="6" fill="#fff" opacity=".3"/><circle cx="86" cy="706" r="4" fill="#fff" opacity=".3"/>
      </g>`;
    // mesa de galletas
    const mesa = `
      <ellipse cx="1040" cy="764" rx="92" ry="13" fill="#1E1830" opacity=".12"/>
      <rect x="958" y="706" width="16" height="58" rx="7" fill="#B98A55"/><rect x="1106" y="706" width="16" height="58" rx="7" fill="#B98A55"/>
      <ellipse cx="1040" cy="700" rx="114" ry="26" fill="#B98A55"/>
      <ellipse cx="1040" cy="690" rx="114" ry="26" fill="#E7B07A"/>
      <ellipse cx="1040" cy="686" rx="72" ry="18" fill="#E3CFAE"/>
      <ellipse cx="1040" cy="680" rx="72" ry="18" fill="#FFF7E8"/>
      <g id="galletas-plato"></g>`;
    // radio y estante
    const radio = `
      <g>
        <rect x="684" y="350" width="262" height="20" rx="10" fill="#C9965C"/>
        <rect x="684" y="344" width="262" height="20" rx="10" fill="#FFC83D"/>
        <g transform="translate(706 344)">
          <path d="M0 0 Q-4 -18 -12 -26 M0 0 Q4 -20 14 -26 M0 0 Q-12 -12 -22 -10" stroke="#57B85C" stroke-width="6" fill="none" stroke-linecap="round"/>
          <rect x="-18" y="-14" width="36" height="16" rx="7" fill="#FF8FB8"/>
        </g>
        <g transform="translate(800 316)"><g class="casa-radio" data-accion="radio" role="button" tabindex="0" aria-label="Encender o apagar la radio">
          <path d="M22 -46 L52 -76" stroke="#2E2545" stroke-width="6" stroke-linecap="round"/>
          <rect x="-68" y="-42" width="136" height="84" rx="22" fill="#E36C98"/>
          <rect x="-68" y="-48" width="136" height="84" rx="22" fill="#FF8FB8"/>
          <rect x="-54" y="-38" width="108" height="10" rx="5" fill="#FFFFFF" opacity=".25"/>
          <circle cx="-34" cy="-6" r="25" fill="#FFF7E8"/>
          <g class="onda"><circle cx="-34" cy="-6" r="16" fill="none" stroke="#FF8FB8" stroke-width="5"/><circle cx="-34" cy="-6" r="6" fill="#2E2545"/></g>
          <rect x="6" y="-28" width="44" height="18" rx="8" fill="#FFF7E8"/><circle cx="17" cy="-19" r="4" fill="#2E2545"/><circle cx="30" cy="-19" r="4" fill="#2E2545"/>
          <circle cx="20" cy="8" r="7" fill="#7A6A8C" class="luz-radio"/><circle cx="42" cy="8" r="7" fill="#2E2545"/>
          <rect x="-4" y="18" width="54" height="8" rx="4" fill="#E36C98"/>
        </g></g>
        <g transform="translate(912 344)">
          <rect x="-22" y="-50" width="46" height="52" rx="9" fill="#FFF7E8" transform="rotate(4 0 -24)"/>
          <rect x="-15" y="-42" width="32" height="36" rx="5" fill="#CDEFE3" transform="rotate(4 0 -24)"/>
          ${A.corazon(1, -30, 10, '#FF6B8B')}
        </g>
      </g>`;
    return `
      <rect width="1600" height="900" fill="#FFEFD9"/>
      <g fill="#FFE2BE">${lunares}</g>
      <rect x="0" y="482" width="1600" height="112" fill="#FFF8EC"/>
      <rect x="0" y="472" width="1600" height="14" rx="7" fill="#F2E0C8"/>
      <rect x="0" y="584" width="1600" height="16" fill="#D9B58A"/>
      <rect x="0" y="596" width="1600" height="304" fill="#E8BC8D"/>
      ${tablas}
      ${ventana}
      ${radio}
      ${sofa}
      ${tv}
      ${mesa}
      ${planta}

      <!-- alfombra -->
      <ellipse cx="780" cy="783" rx="474" ry="102" fill="#1E1830" opacity=".08"/>
      <ellipse cx="780" cy="774" rx="474" ry="102" fill="#2EC4B6"/>
      <ellipse cx="780" cy="774" rx="474" ry="102" fill="none" stroke="#1FA598" stroke-width="8" opacity=".6"/>
      <ellipse cx="780" cy="774" rx="398" ry="80" fill="#57D3C7"/>
      <ellipse cx="780" cy="774" rx="346" ry="66" fill="none" stroke="#FFF7E8" stroke-width="7" stroke-dasharray="2 24" stroke-linecap="round"/>

      <!-- defs -->
      <defs>
        <clipPath id="clip-cli-casa"><circle cx="0" cy="0" r="28"/></clipPath>
        <clipPath id="clip-ventana-casa"><rect x="118" y="118" width="304" height="300" rx="28"/></clipPath>
        <clipPath id="clip-tv"><rect x="1204" y="184" width="262" height="172" rx="18"/></clipPath>
        <radialGradient id="grad-luz" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFE08A" stop-opacity=".85"/>
          <stop offset="52%" stop-color="#FFD45C" stop-opacity=".3"/>
          <stop offset="100%" stop-color="#FFD45C" stop-opacity="0"/>
        </radialGradient>
      </defs>`;
  }

  // ---------------------------------------------------------------- montaje
  CC.registrar('casa', {
    montar(raiz, params) {
      raizRef = raiz;
      noche = false; radioOn = false; lamparaOn = false; tvCanal = 0; plantaOn = false;
      sentados = [null, null]; galletas = [true, true, true, true];
      arrastre = null; notasInterval = null;
      personajes = [
        { idx: 0, x: 540, y: 834, modo: 'pie', sitio: null, salta: false, caraTemp: null, comiendo: false },
        { idx: 1, x: 712, y: 854, modo: 'pie', sitio: null, salta: false, caraTemp: null, comiendo: false },
      ];

      raiz.innerHTML = `
      <g class="escena-casa">
        <g class="zona-juego">
          <g class="fondo">${arteCasa()}</g>
          <rect id="filtro-noche" width="1600" height="900" fill="#1B1F4A" opacity="0" pointer-events="none"/>
          <g class="casa-lampara-wrap"></g>
          <g id="gato-casa">${A.gatito(1215, 868, 0.96)}</g>
          <g id="personajes-casa"></g>
        </g>
        <g id="lampara-luz" pointer-events="none">
          <circle cx="490" cy="400" r="540" fill="url(#grad-luz)"/>
          <path d="M414 396 L566 396 L820 770 L160 770 Z" fill="url(#grad-luz)" opacity=".6"/>
        </g>
        <g id="chips-casa"></g>
        ${CC.htmlGrano(0.45)}
        ${CC.htmlControles({ volver: true })}
      </g>`;

      // la lámpara se dibuja encima del filtro nocturno para que quede iluminada
      raiz.querySelector('.casa-lampara-wrap').innerHTML = `
        <g class="casa-lampara" data-accion="lampara" role="button" tabindex="0" aria-label="Encender o apagar la lámpara">
          <ellipse cx="490" cy="656" rx="66" ry="16" fill="#1E1830" opacity=".12"/>
          <ellipse cx="490" cy="648" rx="58" ry="15" fill="#B98A55"/>
          <ellipse cx="490" cy="640" rx="58" ry="15" fill="#D9A76C"/>
          <rect x="481" y="386" width="18" height="256" rx="9" fill="#C9965C"/>
          <rect x="485" y="386" width="6" height="250" rx="3" fill="#E7BD8A" opacity=".8"/>
          <path class="sombra-lampara" d="M446 262 L534 262 L588 372 Q592 388 574 388 L406 388 Q388 388 392 372 Z" fill="#FFC83D"/>
          <path d="M452 276 L436 366" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".35"/>
          <rect x="394" y="380" width="192" height="18" rx="9" fill="#E0A31C"/>
          <circle class="bombilla" cx="490" cy="404" r="15" fill="#FFE9A8"/>
          <rect x="392" y="250" width="196" height="176" fill="#FFF" fill-opacity="0" pointer-events="all"/>
        </g>`;

      pintarTV(); pintarGalletas(); dibujarPersonajes(); dibujarChips();

      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (arrastre) return;
        const chip = CC.cerca(e, '[data-cliente]');
        if (chip) { togglePersonaje(Number(chip.getAttribute('data-cliente'))); return; }
        const gato = CC.cerca(e, '.gato-zona');
        if (gato) {
          S.maullido(); Fx.corazones(1215, 788, 4); Fx.estrellitas(1215, 800, 5, ['#FFE08A', '#FFF7E8']);
          const g = gato.querySelector('.anim-vaiven-suave');
          if (g) CC.util.anim(g, [{ transform: 'translateY(0)' }, { transform: 'translateY(-14px) scale(1.05)' }, { transform: 'translateY(0)' }], { duration: 380, easing: 'ease-out' });
          return;
        }
        const acc = CC.cerca(e, '[data-accion]');
        if (acc) { accion(acc.getAttribute('data-accion')); return; }
        const gal = CC.cerca(e, '[data-galleta]');
        if (gal) { iniciarGalleta(e, gal); return; }
        const pj = CC.cerca(e, '.pj-casa');
        if (pj) { iniciarPj(e, pj); return; }
      });
      CC.util.escuchar(window, 'pointermove', alMover);
      CC.util.escuchar(window, 'pointerup', alSoltar);
      CC.util.escuchar(window, 'pointercancel', alSoltar);

      // saludo inicial
      esperar(700, () => {
        Fx.burbuja(600, 516, 'Arrastra a tus personajes y toca todo', { fs: 28, dur: 2800 });
      });
      S.musica('barrio');
    },
    desmontar() {
      if (notasInterval) { clearInterval(notasInterval); notasInterval = null; }
      const v = document.getElementById('galleta-volando'); if (v) v.remove();
      arrastre = null; raizRef = null; personajes = []; sentados = [null, null];
      radioOn = false; noche = false; lamparaOn = false; plantaOn = false;
    },
  });
})();
