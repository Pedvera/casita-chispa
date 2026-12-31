/* Violeta's World — Sonidos y música sintetizados con WebAudio (100% sin archivos externos) */
(function () {
  'use strict';
  const CC = (window.CC = window.CC || {});

  let ctx = null, maestro = null, ganSfx = null, ganMusica = null;
  let activo = true;
  let tema = null, temaPedido = null, paso = 0, siguiente = 0, reloj = null;
  let bufferRuido = null;
  let secadorNodo = null;

  const midi = m => 440 * Math.pow(2, (m - 69) / 12);

  function asegurar() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        ctx = new AC();
      } catch (e) { return null; }
      maestro = ctx.createGain();
      maestro.gain.value = activo ? 1 : 0;
      maestro.connect(ctx.destination);
      ganSfx = ctx.createGain();
      ganSfx.gain.value = 0.85;
      ganSfx.connect(maestro);
      ganMusica = ctx.createGain();
      ganMusica.gain.value = 0.55;
      ganMusica.connect(maestro);
      // buffer de ruido reutilizable
      bufferRuido = ctx.createBuffer(1, ctx.sampleRate * 1.2, ctx.sampleRate);
      const d = bufferRuido.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') { ctx.resume().catch(() => {}); }
    return ctx;
  }

  function despertar() {
    asegurar();
    if (temaPedido && activo && !reloj) iniciarReloj();
    if (temaPedido && activo && ctx && !reloj) iniciarReloj();
  }

  // ------------------------------------------------------------ primitivas de sonido
  function tono(freq, dur, op = {}) {
    if (!ctx || !activo) return;
    const { tipo = 'sine', vol = 0.25, freqFin = null, delay = 0, ataque = 0.008, destino = ganSfx } = op;
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(freq, t0);
    if (freqFin) o.frequency.exponentialRampToValueAtTime(Math.max(20, freqFin), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(destino);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }

  function ruido(dur, op = {}) {
    if (!ctx || !activo) return;
    const { vol = 0.2, tipo = 'highpass', freq = 4000, freqFin = null, q = 0.8, delay = 0, ataque = 0.005, destino = ganSfx } = op;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = bufferRuido;
    const f = ctx.createBiquadFilter();
    f.type = tipo; f.frequency.setValueAtTime(freq, t0); f.Q.value = q;
    if (freqFin) f.frequency.exponentialRampToValueAtTime(freqFin, t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(destino);
    src.start(t0, Math.random() * 0.5); src.stop(t0 + dur + 0.02);
  }

  function arpegio(notas, pasoDur = 0.07, op = {}) {
    notas.forEach((m, i) => tono(midi(m), op.dur || 0.22, { tipo: op.tipo || 'triangle', vol: op.vol || 0.16, delay: i * pasoDur }));
  }

  // ------------------------------------------------------------ efectos
  const sfx = {
    tap() { tono(620, 0.07, { tipo: 'triangle', vol: 0.22, freqFin: 760 }); },
    pop(f = 1) { tono(300 * f, 0.1, { tipo: 'sine', vol: 0.3, freqFin: 620 * f }); ruido(0.03, { vol: 0.05, tipo: 'highpass', freq: 3000 }); },
    plop() { tono(220, 0.16, { tipo: 'sine', vol: 0.34, freqFin: 95 }); tono(440, 0.06, { tipo: 'sine', vol: 0.1, freqFin: 300, delay: 0.02 }); },
    boing() { tono(170, 0.26, { tipo: 'triangle', vol: 0.25, freqFin: 460 }); tono(300, 0.18, { tipo: 'sine', vol: 0.12, freqFin: 220, delay: 0.09 }); },
    chispa() { arpegio([84, 88, 91, 96], 0.055, { vol: 0.13, tipo: 'sine', dur: 0.3 }); ruido(0.18, { vol: 0.05, tipo: 'highpass', freq: 7000 }); },
    magia() { arpegio([79, 83, 86, 91, 95, 98], 0.05, { vol: 0.13, tipo: 'triangle', dur: 0.26 }); ruido(0.35, { vol: 0.06, tipo: 'highpass', freq: 6500 }); },
    exito() {
      const ns = [72, 76, 79, 84, 79, 84];
      ns.forEach((m, i) => tono(midi(m), 0.26, { tipo: 'triangle', vol: 0.18, delay: i * 0.085 }));
      tono(midi(96), 0.5, { tipo: 'sine', vol: 0.1, delay: 0.5 });
    },
    yupi() { arpegio([72, 76, 79, 84], 0.06, { vol: 0.14, dur: 0.2 }); tono(midi(88), 0.35, { tipo: 'triangle', vol: 0.15, delay: 0.24 }); },
    quien() { tono(520, 0.09, { tipo: 'triangle', vol: 0.16, freqFin: 780, delay: 0 }); tono(660, 0.09, { tipo: 'triangle', vol: 0.14, freqFin: 420, delay: 0.08 }); },
    nada() { tono(330, 0.12, { tipo: 'sine', vol: 0.16, freqFin: 280 }); tono(260, 0.16, { tipo: 'sine', vol: 0.14, freqFin: 220, delay: 0.1 }); },
    foto() { ruido(0.05, { vol: 0.25, tipo: 'highpass', freq: 2500 }); tono(1400, 0.05, { tipo: 'square', vol: 0.06, delay: 0.03 }); },
    nom() { tono(280, 0.1, { tipo: 'triangle', vol: 0.24, freqFin: 420 }); tono(360, 0.1, { tipo: 'triangle', vol: 0.2, freqFin: 250, delay: 0.1 }); },
    crunch() { ruido(0.07, { vol: 0.26, tipo: 'bandpass', freq: 1700, q: 1.2 }); ruido(0.06, { vol: 0.2, tipo: 'bandpass', freq: 1100, q: 1.2, delay: 0.08 }); },
    sorbo() { tono(420, 0.22, { tipo: 'sine', vol: 0.16, freqFin: 950 }); },
    maullido() {
      tono(620, 0.2, { tipo: 'triangle', vol: 0.2, freqFin: 860 });
      tono(860, 0.24, { tipo: 'triangle', vol: 0.18, freqFin: 520, delay: 0.17 });
      tono(900, 0.24, { tipo: 'sine', vol: 0.06, freqFin: 560, delay: 0.17 });
    },
    ronroneo() { for (let i = 0; i < 4; i++) tono(150 - i * 8, 0.16, { tipo: 'triangle', vol: 0.09, freqFin: 110 - i * 6, delay: i * 0.15 }); },
    reloj() { tono(880, 0.08, { tipo: 'sine', vol: 0.14 }); tono(660, 0.12, { tipo: 'sine', vol: 0.12, delay: 0.09 }); },
    woosh() { ruido(0.28, { vol: 0.16, tipo: 'bandpass', freq: 500, freqFin: 2400, q: 0.7 }); },
    rueda() { tono(240, 0.09, { tipo: 'triangle', vol: 0.13, freqFin: 380 }); },
    campana() { tono(1046, 0.5, { tipo: 'sine', vol: 0.13 }); tono(1568, 0.4, { tipo: 'sine', vol: 0.07, delay: 0.02 }); },
    bostezo() { tono(320, 0.4, { tipo: 'sine', vol: 0.13, freqFin: 140 }); },
    salto() { tono(300, 0.14, { tipo: 'triangle', vol: 0.22, freqFin: 640 }); },
    sorpresa() { tono(500, 0.16, { tipo: 'triangle', vol: 0.2, freqFin: 900 }); tono(900, 0.2, { tipo: 'sine', vol: 0.12, freqFin: 1250, delay: 0.12 }); },
    clic() { tono(480, 0.045, { tipo: 'triangle', vol: 0.16 }); },
    secadorSi() {
      if (!ctx || !activo || secadorNodo) return;
      const src = ctx.createBufferSource(); src.buffer = bufferRuido; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = 0.6;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 0.08);
      src.connect(f); f.connect(g); g.connect(ganSfx); src.start();
      secadorNodo = { src, g };
    },
    secadorNo() {
      if (!secadorNodo || !ctx) return;
      const { src, g } = secadorNodo; secadorNodo = null;
      g.gain.cancelScheduledValues(ctx.currentTime);
      g.gain.setValueAtTime(g.gain.value, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
      src.stop(ctx.currentTime + 0.16);
    },
    // ---- mascotas, fiesta y música ----
    ladrido() {
      for (let i = 0; i < 2; i++) {
        tono(330, 0.09, { tipo: 'triangle', vol: 0.28, freqFin: 190, delay: i * 0.17 });
        tono(660, 0.05, { tipo: 'sawtooth', vol: 0.05, freqFin: 420, delay: i * 0.17 });
        ruido(0.05, { vol: 0.07, tipo: 'bandpass', freq: 900, delay: i * 0.17 });
      }
    },
    burbujas() { for (let i = 0; i < 6; i++) tono(260 + Math.random() * 180, 0.12, { tipo: 'sine', vol: 0.14, freqFin: 520 + Math.random() * 320, delay: i * 0.09 }); },
    buu() { tono(300, 0.55, { tipo: 'sine', vol: 0.22, freqFin: 170 }); tono(340, 0.5, { tipo: 'sine', vol: 0.1, freqFin: 200, delay: 0.05 }); },
    jojojo() { for (let i = 0; i < 3; i++) { tono(190 - i * 12, 0.13, { tipo: 'triangle', vol: 0.28, freqFin: 150 - i * 8, delay: i * 0.15 }); tono(380, 0.08, { tipo: 'sine', vol: 0.1, freqFin: 300, delay: i * 0.15 }); } },
    grunido() { tono(120, 0.3, { tipo: 'sawtooth', vol: 0.13, freqFin: 85 }); ruido(0.25, { vol: 0.06, tipo: 'lowpass', freq: 320 }); },
    nota(f, dur = 0.28, vol = 0.2) { tono(f, dur, { tipo: 'triangle', vol }); tono(f * 2, dur * 0.5, { tipo: 'sine', vol: vol * 0.35 }); tono(f * 3, dur * 0.25, { tipo: 'sine', vol: vol * 0.12 }); },
    tambor() { tono(110, 0.16, { tipo: 'sine', vol: 0.4, freqFin: 55 }); ruido(0.09, { vol: 0.12, tipo: 'lowpass', freq: 900 }); },
    maraca() { ruido(0.07, { vol: 0.2, tipo: 'highpass', freq: 5200 }); ruido(0.06, { vol: 0.16, tipo: 'highpass', freq: 6500, delay: 0.08 }); },
    trompeta(f, dur = 0.3, vol = 0.15) { tono(f, dur, { tipo: 'sawtooth', vol, ataque: 0.03 }); tono(f, dur, { tipo: 'square', vol: vol * 0.32, ataque: 0.03 }); },
    microfono() { [392, 523, 440, 587, 523].forEach((f, i) => tono(f, 0.2, { tipo: 'triangle', vol: 0.2, freqFin: i % 2 ? f * 0.94 : f * 1.05, delay: i * 0.14 })); },
    aplausos() { for (let i = 0; i < 7; i++) ruido(0.05, { vol: 0.1, tipo: 'bandpass', freq: 1400 + Math.random() * 800, q: 1, delay: i * 0.055 + Math.random() * 0.02 }); },
  };

  // ------------------------------------------------------------ música
  const TEMAS = {
    barrio: {
      bpm: 104, clave: 'C',
      melodia: [76, 79, 81, 79, 76, 74, 72, null, 69, 72, 76, 74, 72, 69, null, null, 77, 81, 84, 81, 79, 77, 76, 74, 74, 76, 74, 71, 72, 74, 79, null],
      bajos: [[48, 0], [48, 4], [45, 8], [45, 12], [45, 14], [41, 16], [41, 20], [43, 24], [43, 28], [43, 30]],
      shaker: 'offs', toms: [0, 4, 8, 12, 16, 20, 24, 28],
    },
    dulce: {
      bpm: 112, clave: 'G',
      melodia: [79, 83, 86, 83, 81, 79, 76, null, 72, 76, 79, 76, 74, 72, null, null, 81, 83, 86, 88, 86, 83, 81, 79, 81, 78, 79, 81, 74, null, 79, null],
      bajos: [[43, 0], [43, 4], [36, 8], [36, 12], [40, 16], [40, 20], [38, 24], [38, 28], [38, 30]],
      shaker: 'offs', toms: [0, 8, 16, 24], campana: [2, 10, 18, 26],
    },
    fiesta: {
      bpm: 122, clave: 'F',
      melodia: [77, 81, 84, 81, 77, 79, 81, null, 74, 77, 81, 79, 77, 74, null, null, 70, 74, 77, 74, 72, 74, 77, 79, 76, 79, 77, 74, 72, null, 72, null],
      bajos: [[41, 0], [41, 3], [41, 4], [38, 8], [38, 11], [38, 12], [34, 16], [34, 19], [34, 20], [36, 24], [36, 27], [36, 28], [36, 30]],
      shaker: 'todos', toms: [0, 4, 8, 12, 16, 20, 24, 28], palmas: [2, 6, 10, 14, 18, 22, 26, 30],
    },
    rock: {
      bpm: 126, clave: 'Em', voz: 'rock',
      melodia: [64, 64, 67, 64, 69, 67, 64, null, 62, 62, 64, 62, 59, null, 62, null, 64, 64, 67, 64, 69, 71, 69, 67, 62, 64, 62, 59, 57, null, 59, null],
      bajos: [[40, 0], [40, 2], [40, 4], [40, 6], [38, 8], [38, 10], [38, 12], [38, 14], [40, 16], [40, 18], [40, 20], [40, 22], [38, 24], [38, 26], [36, 28], [38, 30]],
      shaker: 'todos', toms: [0, 4, 8, 12, 16, 20, 24, 28], palmas: [2, 6, 10, 14, 18, 22, 26, 30],
    },
    circo: {
      bpm: 136, clave: 'C',
      melodia: [72, 76, 79, 76, 72, 76, 79, 84, 81, 77, 74, 77, 81, 84, 81, 77, 79, 76, 72, 76, 79, 84, 88, 84, 79, 76, 74, 71, 72, 76, 72, null],
      bajos: [[48, 0], [43, 2], [48, 4], [43, 6], [48, 8], [43, 10], [48, 12], [43, 14], [41, 16], [48, 18], [41, 20], [48, 22], [43, 24], [50, 26], [43, 28], [50, 30]],
      shaker: 'offs', toms: [0, 4, 8, 12, 16, 20, 24, 28], campana: [2, 6, 10, 14, 18, 22, 26, 30],
    },
    cajita: {
      bpm: 86, clave: 'F', voz: 'cajita',
      melodia: [77, null, 81, null, 84, null, 81, 79, 77, null, 74, null, 72, null, null, null, 77, 79, 81, 84, 86, 84, 81, 79, 77, 76, 77, null, 72, null, null, null],
      bajos: [[41, 0], [45, 8], [41, 16], [36, 24]], shaker: 'nunca',
    },
  };
  function vozCajita(f, t, dur, vol) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2.01;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ganMusica); o2.connect(g); o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  function vozRock(f, t, dur, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sawtooth'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ganMusica); o.start(t); o.stop(t + dur + 0.05);
  }

  function vozMarimba(f, t, dur, vol) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'triangle'; o.frequency.value = f;
    o2.type = 'sine'; o2.frequency.value = f * 2;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(vol * 0.28, t + 0.008);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.5);
    o.connect(g); g.connect(ganMusica); o2.connect(g2); g2.connect(ganMusica);
    o.start(t); o.stop(t + dur + 0.05); o2.start(t); o2.stop(t + dur + 0.05);
  }
  function vozBajo(f, t, dur, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ganMusica);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function vozRuido(t, dur, vol, tipo, freq, q, buf) {
    const src = ctx.createBufferSource(); src.buffer = bufferRuido;
    const f = ctx.createBiquadFilter(); f.type = tipo; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(ganMusica);
    src.start(t, Math.random() * 0.3); src.stop(t + dur + 0.03);
  }

  function tocarPaso(def, i, t, pasoDur) {
    const m = def.melodia[i];
    if (m) {
      if (def.voz === 'cajita') vozCajita(midi(m), t, pasoDur * 3.6, 0.2);
      else if (def.voz === 'rock') { vozRock(midi(m), t, pasoDur * 1.7, 0.08); vozMarimba(midi(m), t, pasoDur * 1.5, 0.13); }
      else vozMarimba(midi(m), t, pasoDur * 2.6, 0.2);
    }
    if (def.shaker === 'todos' || (def.shaker === 'offs' && i % 2 === 1)) vozRuido(t, 0.035, i % 2 ? 0.045 : 0.03, 'highpass', 6500, 0.7);
    if (def.campana && def.campana.includes(i)) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = midi(def.melodia[i] ? def.melodia[i] + 12 : 96);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      o.connect(g); g.connect(ganMusica); o.start(t); o.stop(t + 0.75);
    }
    if (def.palmas && def.palmas.includes(i)) vozRuido(t, 0.07, 0.07, 'bandpass', 1600, 1.4);
    for (const [b, s] of def.bajos) {
      if (s === i) vozBajo(midi(b), t, pasoDur * (def.bajos.some(x => x[1] === i + 1) ? 0.95 : 1.7), 0.3);
    }
    if (def.toms && def.toms.includes(i)) vozBajo(78, t, 0.16, 0.26);
    if (def.bajos.some(x => x[1] === i + 1) && !def.bajos.some(x => x[1] === i)) {
      // nada: la nota anterior ya quedó corta
    }
  }

  function programar() {
    if (!ctx || !tema || !activo) return;
    const def = TEMAS[tema];
    if (!def) return;
    const pasoDur = 60 / def.bpm / 2;
    while (siguiente < ctx.currentTime + 0.3) {
      if (siguiente < ctx.currentTime - 0.5) siguiente = ctx.currentTime + 0.05;
      tocarPaso(def, paso, siguiente, pasoDur);
      paso = (paso + 1) % 32;
      siguiente += pasoDur;
    }
  }

  function iniciarReloj() {
    if (!ctx || !tema || !activo) return;
    if (reloj) clearInterval(reloj);
    paso = 0;
    siguiente = ctx.currentTime + 0.15;
    reloj = setInterval(programar, 70);
    programar();
  }

  function pararReloj() {
    if (reloj) { clearInterval(reloj); reloj = null; }
  }

  function musica(nombre) {
    temaPedido = nombre;
    if (!ctx) { tema = nombre; return; }
    if (tema === nombre && reloj) return;
    tema = nombre;
    pararReloj();
    if (nombre && activo) iniciarReloj();
  }

  function silenciar(si) {
    activo = !si;
    if (maestro && ctx) {
      maestro.gain.cancelScheduledValues(ctx.currentTime);
      maestro.gain.setTargetAtTime(activo ? 1 : 0, ctx.currentTime, 0.03);
    }
    if (!activo) { pararReloj(); sfx.secadorNo(); }
    else if (temaPedido) { tema = temaPedido; iniciarReloj(); }
  }

  CC.Sonido = Object.assign({
    asegurar, despertar, silenciar, musica, estaActivo: () => activo,
    whoosh() { sfx.woosh(); },
    pausarMusica() { pararReloj(); },
    reanudarMusica() { if (tema && activo && ctx) iniciarReloj(); },
  }, sfx);

  window.addEventListener('pointerdown', despertar, true);
  window.addEventListener('keydown', despertar, true);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { pararReloj(); sfx.secadorNo(); }
    else if (tema && activo && ctx && !reloj) iniciarReloj();
  });
})();
