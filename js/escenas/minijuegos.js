/* Violeta's World — Minijuegos de lectura (Etapa 3) */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos, M = CC.Muebles;
  const C = A.COLORES;
  const esperar = CC.util.esperar;

  const JUEGOS = [
    { id: 'silaba', titulo: 'Atrapa la sílaba', icono: 'altavoz', color: '#FF8FB8', color2: '#E36C98', ayuda: 'Escuchá la sílaba y tocá la misma.' },
    { id: 'palabras', titulo: 'Palabras que crecen', icono: 'libro', color: '#5AB8F0', color2: '#3694CF', ayuda: 'Tocá las sílabas en orden para formar la palabra.' },
    { id: 'letra', titulo: 'Letra perdida', icono: 'lapiz', color: '#74C365', color2: '#57A44A', ayuda: '¿Qué letra falta en la palabra?' },
    { id: 'oracion', titulo: 'Ordena la oración', icono: 'estrella', color: '#FFC83D', color2: '#D69C14', ayuda: 'Tocá las palabras en orden para armar la oración.' },
  ];
  const DATOS = {
    silaba: [{ ok: 'CA', ops: ['CA', 'CO', 'LA'] }, { ok: 'PE', ops: ['PE', 'PA', 'ME'] }, { ok: 'LO', ops: ['LO', 'LA', 'DO'] }, { ok: 'TU', ops: ['TU', 'TA', 'MU'] }, { ok: 'SA', ops: ['SA', 'SO', 'MA'] }],
    palabras: [{ pal: 'GATO', sil: ['GA', 'TO'], t: 'gatito' }, { pal: 'TORTA', sil: ['TOR', 'TA'], t: 'torta' }, { pal: 'REGALO', sil: ['RE', 'GA', 'LO'], t: 'regalos' }, { pal: 'GLOBO', sil: ['GLO', 'BO'], t: 'globos' }],
    letra: [{ pal: 'GATO', falta: 2, letra: 'T', ops: ['T', 'P', 'M'] }, { pal: 'TORTA', falta: 1, letra: 'O', ops: ['O', 'A', 'E'] }, { pal: 'LIBRO', falta: 3, letra: 'R', ops: ['R', 'S', 'L'] }, { pal: 'CASA', falta: 2, letra: 'S', ops: ['S', 'M', 'P'] }, { pal: 'LUNA', falta: 2, letra: 'N', ops: ['N', 'T', 'D'] }],
    oracion: [{ pal: ['SOFI', 'COME', 'HELADO'] }, { pal: ['EL', 'GATO', 'DUERME'] }, { pal: ['LÍA', 'LEE', 'UN', 'CUENTO'] }, { pal: ['TEO', 'BAILA', 'FELIZ'] }, { pal: ['MAMÁ', 'HACE', 'UNA', 'TORTA'] }],
  };
  const TOTAL = 4;

  // ---------------------------------------------------------------- voz
  let voces = [];
  function cargarVoces() { try { voces = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voces = []; } }
  if (window.speechSynthesis) { cargarVoces(); try { speechSynthesis.onvoiceschanged = cargarVoces; } catch (e) {} }
  function hablar(texto, op = {}) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
    try {
      if (!voces.length) cargarVoces();
      const u = new SpeechSynthesisUtterance(texto), v = voces.find(x => /^es/i.test(x.lang));
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'es-ES'; u.rate = op.rate || 0.8; u.pitch = op.pitch || 1.1;
      speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  }
  function callar() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }

  // ---------------------------------------------------------------- estado
  let raizRef = null, modo = 'menu', juego = null, ronda = 0, st = {}, bloqueado = false;
  const lector = () => CC.estado.lector || (CC.estado.lector = { nombre: '', leidos: [], mayus: false, medallas: [] });
  const medallas = () => lector().medallas || (lector().medallas = []);
  const nombre = () => (lector().nombre || '').trim() || 'campeona';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------------------------------------------------------------- vistas
  function vistaMenu() {
    const med = medallas();
    let s = `<rect width="1600" height="900" fill="#EAF6FF"/>
      <g opacity=".6">${Array.from({ length: 16 }, (_, k) => { const a = (k * 22.5 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#D6EEFF"/>`; }).join('')}</g>
      <text x="800" y="150" text-anchor="middle" font-size="62" font-weight="700" fill="#2F8FD0" stroke="#FFFDF8" stroke-width="13" stroke-linejoin="round" paint-order="stroke">Minijuegos de lectura</text>
      <text x="800" y="194" text-anchor="middle" font-size="26" font-weight="500" fill="${C.tinta}" opacity=".75">Jugá con sílabas, letras y oraciones</text>
      <g transform="translate(800 800)"><rect x="-150" y="-28" width="300" height="56" rx="28" fill="#D9C4A3"/><rect x="-150" y="-34" width="300" height="56" rx="28" fill="#FFFDF8"/>
        ${A.estrella(-108, -6, 18, '#FFC83D')}<text x="18" y="4" text-anchor="middle" font-size="28" font-weight="600" fill="${C.tinta}">${med.length} de ${JUEGOS.length} medallas</text></g>`;
    JUEGOS.forEach((j, i) => {
      const cx = [255, 618, 982, 1345][i], hecha = med.indexOf(j.id) >= 0;
      s += `<g class="cuento-card" data-accion="jugar" data-val="${j.id}" role="button" tabindex="0" aria-label="Jugar ${j.titulo}" transform="translate(${cx} 268)">
        <rect x="-173" y="-4" width="346" height="452" rx="36" fill="${j.color2}" opacity=".55"/>
        <rect x="-173" y="-10" width="346" height="448" rx="36" fill="#FFFDF8"/>
        <rect x="-173" y="-10" width="346" height="112" rx="36" fill="${j.color}"/><rect x="-173" y="60" width="346" height="42" fill="${j.color}"/>
        <text x="0" y="42" text-anchor="middle" font-size="${j.titulo.length > 18 ? 23 : 26}" font-weight="700" fill="${j.color === '#FFC83D' ? C.tinta : '#FFFDF8'}">${j.titulo}</text>
        <circle cx="0" cy="196" r="66" fill="${j.color}" opacity=".25"/><circle cx="0" cy="196" r="52" fill="#FFF7E8" stroke="${j.color}" stroke-width="6"/>
        ${A.iconoSVG(j.icono, -26, 170, 52, C.tinta)}
        <text x="0" y="300" text-anchor="middle" font-size="19" font-weight="500" fill="${C.tinta}" opacity=".8">${j.ayuda.length > 40 ? j.ayuda.slice(0, 38) + '…' : j.ayuda}</text>
        <g transform="translate(0 388)"><rect x="-98" y="-22" width="196" height="52" rx="26" fill="${hecha ? '#57A44A' : '#5AB8F0'}"/><text x="0" y="11" text-anchor="middle" font-size="26" font-weight="600" fill="#FFFDF8">${hecha ? '¡Jugar otra vez!' : 'Jugar'}</text></g>
        ${hecha ? `<g transform="translate(140 392)"><circle r="21" fill="#FFF7E8" stroke="#FFC83D" stroke-width="5"/>${A.estrella(0, 0, 13, '#FFC83D')}</g>` : ''}
      </g>`;
    });
    s += `<g data-accion="atras" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="44" fill="#C8432F"/><circle r="44" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -25, -25, 50, '#FFFDF8')}</g></g>`;
    return s;
  }

  function cabecera(j, sub) {
    return `<rect x="420" y="64" width="760" height="74" rx="37" fill="#FFFDF8"/>
      <text x="800" y="112" text-anchor="middle" font-size="36" font-weight="700" fill="${j.color === '#FFC83D' ? '#B98700' : j.color2}">${j.titulo}</text>
      <g transform="translate(250 80)"><rect x="-95" y="-28" width="190" height="56" rx="28" fill="#FFFDF8"/><text x="0" y="8" text-anchor="middle" font-size="25" font-weight="600" fill="${C.tinta}">${sub}</text></g>
      <text x="800" y="176" text-anchor="middle" font-size="27" font-weight="500" fill="${C.tinta}" opacity=".8">${j.ayuda}</text>`;
  }
  function atrasBtn(aria) {
    return `<g data-accion="atras" role="button" tabindex="0" aria-label="${aria}" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="44" fill="#C8432F"/><circle r="44" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -25, -25, 50, '#FFFDF8')}</g></g>`;
  }
  function opcion(texto, accion, val, x, y, r, fill, labio, fs) {
    return `<g data-accion="${accion}" data-val="${val}" role="button" tabindex="0" aria-label="${texto}" transform="translate(${x} ${y})"><g class="btn-cuerpo">
      <circle cy="7" r="${r}" fill="${labio}"/><circle r="${r}" fill="${fill}" stroke="#FFFDF8" stroke-width="6"/>
      <text x="0" y="${(fs || r * 0.55) * 0.36}" text-anchor="middle" font-size="${fs || r * 0.55}" font-weight="700" fill="${C.tinta}">${texto}</text></g></g>`;
  }

  function vistaJuego() {
    const j = JUEGOS.find(x => x.id === juego);
    let s = `<rect width="1600" height="900" fill="#EAF6FF"/>
      <g opacity=".55">${Array.from({ length: 14 }, (_, k) => { const a = (k * 360 / 14 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#D6EEFF"/>`; }).join('')}</g>
      ${cabecera(j, 'Ronda ' + (ronda + 1) + ' de ' + TOTAL)}
      <rect x="300" y="214" width="1000" height="580" rx="50" fill="#CFE4F5"/><rect x="300" y="206" width="1000" height="580" rx="50" fill="#FFFDF8"/>`;
    if (juego === 'silaba') {
      const d = DATOS.silaba[ronda];
      s += `<g data-accion="oir" role="button" tabindex="0" aria-label="Escuchar la sílaba" transform="translate(800 320)"><g class="btn-cuerpo"><circle cy="8" r="74" fill="#D69C14"/><circle r="74" fill="#FFC83D" stroke="#FFFDF8" stroke-width="7"/>${A.iconoSVG('altavoz', -36, -36, 72, C.tinta)}</g></g>
        <text x="800" y="436" text-anchor="middle" font-size="26" font-weight="500" fill="${C.tinta}" opacity=".7">Tocá el altavoz para escuchar otra vez</text>`;
      const cols = [['#FF8FB8', '#E36C98'], ['#5AB8F0', '#3694CF'], ['#74C365', '#57A44A']];
      d.ops.forEach((op, i) => { s += opcion(op, 'op', i, 560 + i * 240, 590, 96, cols[i][0], cols[i][1], 60); });
    } else if (juego === 'palabras') {
      const d = DATOS.palabras[ronda], def = M.ITEMS[d.t];
      const k = def ? Math.min(300 / def.ancho, 240 / def.alto) : 1;
      s += `<circle cx="540" cy="480" r="200" fill="${j.color}" opacity=".16"/><g transform="translate(540 620) scale(${Math.min(k, 1.5).toFixed(3)})">${def ? def.arte({}) : ''}</g>`;
      const ns = d.sil.length;
      for (let i = 0; i < ns; i++) {
        const x = 1010 + i * 128, hecho = i < st.p;
        s += `<rect x="${x - 56}" y="286" width="112" height="112" rx="24" fill="${hecho ? '#FFE08A' : '#EAF2F8'}" stroke="${hecho ? '#FFC83D' : '#C9DCEA'}" stroke-width="6"/><text x="${x}" y="364" text-anchor="middle" font-size="44" font-weight="700" fill="${C.tinta}">${hecho ? d.sil[i] : '?'}</text>`;
      }
      const banco = st.banco || (st.banco = d.sil.slice().reverse());
      banco.forEach((sil, i) => { const x = 1000 + i * (ns === 2 ? 160 : 140); s += opcion(sil, 'op', i, x, 580, 62, '#FFF7E8', '#C9B8E8', 42).replace('fill="#FFF7E8"', `fill="${i % 2 ? '#D9CCF7' : '#FFF7E8'}"`); });
    } else if (juego === 'letra') {
      const d = DATOS.letra[ronda], n = d.pal.length, x0 = 800 - (n - 1) * 62;
      for (let i = 0; i < n; i++) {
        const x = x0 + i * 124, esFalta = i === d.falta, puesta = esFalta && st.ok;
        s += `<rect x="${x - 48}" y="286" width="96" height="112" rx="22" fill="${esFalta && !puesta ? '#FFE0EC' : '#FFF7E8'}" stroke="${esFalta ? '#FF6B90' : '#D6C8B8'}" stroke-width="6"/>
          <text x="${x}" y="366" text-anchor="middle" font-size="58" font-weight="700" fill="${puesta ? '#3E9A4E' : C.tinta}">${esFalta ? (puesta ? d.letra : '_') : d.pal[i]}</text>`;
      }
      const cols = [['#FF8FB8', '#E36C98'], ['#5AB8F0', '#3694CF'], ['#74C365', '#57A44A']];
      d.ops.forEach((op, i) => { s += opcion(op, 'op', i, 640 + i * 160, 590, 72, cols[i][0], cols[i][1], 52); });
    } else if (juego === 'oracion') {
      const d = DATOS.oracion[ronda], hechas = st.pal || [], banco = st.banco || (st.banco = d.pal.length === 3 ? [d.pal[1], d.pal[2], d.pal[0]] : [d.pal[2], d.pal[0], d.pal[3], d.pal[1]]);
      let x = 800 - (d.pal.length - 1) * 118;
      for (let i = 0; i < d.pal.length; i++) {
        const hecho = i < hechas.length;
        s += `<rect x="${x - 102}" y="280" width="204" height="84" rx="26" fill="${hecho ? '#FFE08A' : '#EAF2F8'}" stroke="${hecho ? '#FFC83D' : '#C9DCEA'}" stroke-width="6"/>
          <text x="${x}" y="336" text-anchor="middle" font-size="${hecho && hechas[i].length > 5 ? 30 : 36}" font-weight="700" fill="${C.tinta}">${hecho ? hechas[i] : i + 1}</text>`;
        x += 236;
      }
      // palabras disponibles
      let total = 0; const ws = banco.map(w => { const wd = Math.max(120, w.length * 26 + 60); total += wd + 20; return wd; });
      let bx = 800 - (total - 20) / 2;
      banco.forEach((w, i) => {
        const wd = ws[i];
        s += `<g data-accion="op" data-val="${i}" role="button" tabindex="0" aria-label="${w}" transform="translate(${(bx + wd / 2).toFixed(0)} 480)"><g class="btn-cuerpo">
          <rect x="${-wd / 2}" y="-38" width="${wd}" height="84" rx="42" fill="#3694CF" transform="translate(0 7)"/><rect x="${-wd / 2}" y="-44" width="${wd}" height="82" rx="41" fill="${i % 2 ? '#8A6BE0' : '#5AB8F0'}" stroke="#FFFDF8" stroke-width="6"/>
          <text x="0" y="10" text-anchor="middle" font-size="34" font-weight="700" fill="#FFFDF8">${w}</text></g></g>`;
        bx += wd + 20;
      });
      s += `<text x="800" y="620" text-anchor="middle" font-size="24" font-weight="500" fill="${C.tinta}" opacity=".65">Tocá las palabras de izquierda a derecha</text>`;
    }
    s += atrasBtn('Volver a los minijuegos');
    return s;
  }

  function vistaFin() {
    const j = JUEGOS.find(x => x.id === juego);
    return `<rect width="1600" height="900" fill="#EAF6FF"/>
      <g opacity=".55">${Array.from({ length: 14 }, (_, k) => { const a = (k * 360 / 14 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#D6EEFF"/>`; }).join('')}</g>
      <rect x="300" y="176" width="1000" height="590" rx="60" fill="#C9DCEA" transform="translate(0 8)"/><rect x="300" y="164" width="1000" height="590" rx="60" fill="#FFFDF8"/>
      <circle cx="800" cy="290" r="78" fill="${j.color}"/><circle cx="800" cy="290" r="62" fill="#FFF7E8"/>${A.iconoSVG(j.icono, -36, 254, 72, C.tinta)}
      ${A.estrella(640, 240, 20, '#FFC83D', 'class="anim-latir"')}${A.estrella(968, 256, 16, '#FF8FB8', 'class="anim-latir" style="animation-delay:-.6s"')}
      <text x="800" y="426" text-anchor="middle" font-size="56" font-weight="700" fill="#2F8FD0">¡Excelente, ${nombre()}!</text>
      <text x="800" y="478" text-anchor="middle" font-size="30" font-weight="500" fill="${C.tinta}" opacity=".8">Completaste “${j.titulo}” y ganaste una medalla</text>
      <g transform="translate(560 660)"><g class="btn-cuerpo" data-accion="otro" role="button" tabindex="0" aria-label="Jugar otro minijuego"><rect x="-170" y="-8" width="340" height="66" rx="33" fill="#6648BF"/><rect x="-170" y="-14" width="340" height="64" rx="32" fill="#8A6BE0" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="26" text-anchor="middle" font-size="28" font-weight="600" fill="#FFFDF8">Jugar otro</text></g></g>
      <g transform="translate(1040 660)"><g class="btn-cuerpo" data-accion="atras" role="button" tabindex="0" aria-label="Volver a los cuentos"><rect x="-170" y="-8" width="340" height="66" rx="33" fill="#57A44A"/><rect x="-170" y="-14" width="340" height="64" rx="32" fill="#74C365" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="26" text-anchor="middle" font-size="28" font-weight="600" fill="#FFFDF8">Más cuentos</text></g></g>`;
  }

  function pintar() {
    const v = raizRef && raizRef.querySelector('#mj-vista');
    if (!v) return;
    v.innerHTML = modo === 'menu' ? vistaMenu() : modo === 'juego' ? vistaJuego() : vistaFin();
  }

  // ---------------------------------------------------------------- lógica
  function iniciarJuego(id) {
    juego = id; modo = 'juego'; ronda = 0; bloqueado = false; callar();
    S.pop(1.1); iniciarRonda(); pintar();
  }
  function iniciarRonda() {
    st = { p: 0 };
    if (juego === 'palabras') { const d = DATOS.palabras[ronda]; st.banco = d.sil.slice().reverse(); }
    if (juego === 'oracion') { const d = DATOS.oracion[ronda]; st.pal = []; st.banco = d.pal.length === 3 ? [d.pal[1], d.pal[2], d.pal[0]] : [d.pal[2], d.pal[0], d.pal[3], d.pal[1]]; }
    if (juego === 'silaba') { const d = DATOS.silaba[ronda]; callar(); esperar(380, () => { if (modo === 'juego' && !bloqueado) hablar(d.ok, { rate: 0.6, pitch: 1.15 }); }); }
  }
  function temblar(sel) {
    const g = raizRef && raizRef.querySelector(sel + ' .btn-cuerpo');
    if (g) CC.util.anim(g, [{ transform: 'translateX(0)' }, { transform: 'translateX(-10px)' }, { transform: 'translateX(10px)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(0)' }], { duration: 320, easing: 'ease-in-out' });
  }
  function error(sel) { S.nada(); temblar(sel || '[data-accion="op"]'); }
  function acierto() {
    bloqueado = true; S.chispa(); S.pop(1.2); S.yupi();
    const j = JUEGOS.find(x => x.id === juego);
    Fx.estrellitas(800, 380, 10, ['#FFC83D', j.color, '#FFF7E8']); Fx.corazones(800, 360, 3);
    esperar(820, () => { bloqueado = false; siguienteRonda(); });
  }
  function siguienteRonda() {
    ronda++;
    if (ronda >= TOTAL) { terminar(); return; }
    iniciarRonda(); pintar();
  }
  function terminar() {
    const j = JUEGOS.find(x => x.id === juego), med = medallas();
    if (med.indexOf(j.id) < 0) { med.push(j.id); CC.guardar(); }
    modo = 'fin'; callar(); S.exito(); S.yupi(); pintar();
    Fx.confeti(800, 300, 80); Fx.estrellitas(800, 280, 16); Fx.corazones(800, 420, 6);
  }
  function opcionElegida(i) {
    if (bloqueado) return;
    const sel = `[data-accion="op"][data-val="${i}"]`;
    if (juego === 'silaba') {
      const d = DATOS.silaba[ronda];
      if (d.ops[i] === d.ok) { callar(); S.campana(); acierto(); } else error(sel);
    } else if (juego === 'palabras') {
      const d = DATOS.palabras[ronda], banco = st.banco || [];
      if (!banco[i]) return;
      if (banco[i] === d.sil[st.p]) { st.p++; st.banco = banco.filter((_, k) => k !== i); S.pop(1.2); pintar(); if (st.p >= d.sil.length) { S.campana(); hablar(d.pal, { rate: 0.8 }); acierto(); } }
      else error(sel);
    } else if (juego === 'letra') {
      const d = DATOS.letra[ronda];
      if (d.ops[i] === d.letra) { st.ok = true; pintar(); S.campana(); acierto(); } else error(sel);
    } else if (juego === 'oracion') {
      const d = DATOS.oracion[ronda], banco = st.banco || [];
      if (!banco[i]) return;
      if (banco[i] === d.pal[st.pal.length]) {
        st.pal.push(banco[i]); st.banco = banco.filter((_, k) => k !== i); S.pop(1.2); pintar();
        if (st.pal.length >= d.pal.length) { S.campana(); hablar(d.pal.join(' '), { rate: 0.8 }); acierto(); }
      } else error(sel);
    }
  }

  CC.registrar('minijuegos', {
    montar(raiz) {
      raizRef = raiz; modo = 'menu'; juego = null; ronda = 0; bloqueado = false;
      CC.fondo('#EAF6FF');
      raiz.innerHTML = `<g class="escena-minijuegos"><g id="mj-vista"></g>${CC.htmlGrano(0.45)}${CC.htmlControles({ menu: false })}</g>`;
      pintar();
      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        const acc = CC.cerca(e, '[data-accion]'); if (!acc) return;
        const a = acc.getAttribute('data-accion'), val = acc.getAttribute('data-val');
        if (a === 'jugar') iniciarJuego(val);
        else if (a === 'op') opcionElegida(Number(val));
        else if (a === 'oir') { if (modo === 'juego' && juego === 'silaba') { callar(); S.tap(); hablar(DATOS.silaba[ronda].ok, { rate: 0.6, pitch: 1.15 }); } }
        else if (a === 'otro') { callar(); modo = 'menu'; juego = null; bloqueado = false; S.tap(); pintar(); }
        else if (a === 'atras') {
          callar(); S.tap();
          if (modo === 'menu') CC.ir('cuentos', { x: 78, y: 78, color: '#FFF3DC' });
          else if (juego) { modo = modo === 'fin' ? 'menu' : 'juego'; if (modo === 'menu') { S.tap(); pintar(); } else CC.ir('cuentos', { x: 78, y: 78, color: '#FFF3DC' }); }
          else { modo = 'menu'; pintar(); }
        }
      });
      S.musica('dulce');
    },
    desmontar() { callar(); raizRef = null; modo = 'menu'; juego = null; bloqueado = false; },
  });
})();
