/* Violeta's World — Cielo dinámico: momento del día y clima automáticos según la hora local del dispositivo.
   No hay botones de clima ni de día/noche: el juego usa la zona horaria donde se está jugando (hora local de
   Windows / Android / etc.) para saber si es amanecer, mañana, medio día, siesta, tarde-noche o madrugada,
   y el clima va cambiando solo cada 5 minutos (soleado, poco nublado, nublado, ventoso, chubascos, lluvia,
   tormenta o nieve) de forma estable y repetible para el mismo día y horario. */
(function () {
  'use strict';
  const CC = (window.CC = window.CC || {});
  const A = CC.Arte;

  // Momentos del día (hora local). "noche" activa luces, luna y estrellas; "luz" es la intensidad de la penumbra.
  const MOMENTOS = [
    { id: 'amanecer',   nombre: 'Amanecer',    icono: 'amanecer',  desde: 6,  hasta: 8,  noche: false, luz: 0,    fondo: '#7FA8E0', patio: '#8FB4E8' },
    { id: 'manana',     nombre: 'Mañana',      icono: 'sol',       desde: 8,  hasta: 12, noche: false, luz: 0,    fondo: '#8FD7F2', patio: '#8FD7F2' },
    { id: 'mediodia',   nombre: 'Medio día',   icono: 'sol',       desde: 12, hasta: 14, noche: false, luz: 0,    fondo: '#6CC6F5', patio: '#6CC6F5' },
    { id: 'siesta',     nombre: 'Siesta',      icono: 'sol',       desde: 14, hasta: 17, noche: false, luz: 0,    fondo: '#9FD0E8', patio: '#9FD0E8' },
    { id: 'tardenoche', nombre: 'Tarde-noche', icono: 'atardecer', desde: 17, hasta: 21, noche: true,  luz: .55,  fondo: '#3E3F7E', patio: '#3E3F7E' },
    { id: 'madrugada',  nombre: 'Madrugada',   icono: 'luna',      desde: 21, hasta: 6,  noche: true,  luz: 1,    fondo: '#1E2A58', patio: '#27356A' },
  ];
  // Climas posibles (peso = probabilidad relativa; lluvia/nieve/viento/tormenta van de 0 a 1 o más).
  const CLIMAS = [
    { id: 'soleado',   nombre: 'Soleado',      icono: 'sol',       peso: 28, nubes: 0, lluvia: 0,   nieve: 0, viento: 0,   tormenta: 0 },
    { id: 'parcial',   nombre: 'Poco nublado', icono: 'parcial',   peso: 20, nubes: 2, lluvia: 0,   nieve: 0, viento: 0,   tormenta: 0 },
    { id: 'nublado',   nombre: 'Nublado',      icono: 'nube',      peso: 16, nubes: 5, lluvia: 0,   nieve: 0, viento: .15, tormenta: 0 },
    { id: 'viento',    nombre: 'Ventoso',      icono: 'viento',    peso: 8,  nubes: 3, lluvia: 0,   nieve: 0, viento: 1,   tormenta: 0 },
    { id: 'chubascos', nombre: 'Chubascos',    icono: 'chubascos', peso: 9,  nubes: 4, lluvia: .55, nieve: 0, viento: .3,  tormenta: 0 },
    { id: 'lluvia',    nombre: 'Lluvia',       icono: 'lluvia',    peso: 10, nubes: 5, lluvia: 1,   nieve: 0, viento: .25, tormenta: 0 },
    { id: 'tormenta',  nombre: 'Tormenta',     icono: 'tormenta',  peso: 5,  nubes: 6, lluvia: 1.2, nieve: 0, viento: .6,  tormenta: 1 },
    { id: 'nieve',     nombre: 'Nieve',        icono: 'nieve',     peso: 8,  nubes: 4, lluvia: 0,   nieve: 1, viento: .2,  tormenta: 0 },
  ];
  const MINUTOS_CLIMA = 5; // cada cuántos minutos cambia el clima
  const AVISOS_CLIMA = { soleado: '¡Salió el sol!', parcial: 'Hay sol y nubes', nublado: 'Se nubló', viento: '¡Hay viento!', chubascos: '¡Chaparrones!', lluvia: '¡Empezó a llover!', tormenta: '¡Tormenta!', nieve: '¡Está nevando!' };
  const AVISOS_MOMENTO = { amanecer: '¡Amanece!', manana: '¡Buen día!', mediodia: '¡Medio día!', siesta: '¡Hora de la siesta!', tardenoche: '¡Atardece!', madrugada: '¡Noche de estrellas!' };

  function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  // Momento del día para una fecha (hora local del dispositivo: respeta la zona horaria)
  function momentoDe(fecha) {
    const h = fecha.getHours() + fecha.getMinutes() / 60;
    for (let i = 0; i < MOMENTOS.length; i++) {
      const m = MOMENTOS[i];
      if (m.desde < m.hasta) { if (h >= m.desde && h < m.hasta) return m; }
      else if (h >= m.desde || h < m.hasta) return m; // madrugada (21 a 6)
    }
    return MOMENTOS[MOMENTOS.length - 1];
  }
  // Clima para una fecha: mismo día + mismo turno de 5 minutos => mismo clima (estable entre escenas y al recargar)
  function climaDe(fecha) {
    const dia = Math.floor(new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()).getTime() / 86400000);
    const slot = Math.floor((fecha.getHours() * 60 + fecha.getMinutes()) / MINUTOS_CLIMA);
    const total = CLIMAS.reduce((a, c) => a + c.peso, 0);
    let r = hash(dia * 131 + slot * 17 + 7) * total;
    for (let i = 0; i < CLIMAS.length; i++) { r -= CLIMAS[i].peso; if (r <= 0) return CLIMAS[i]; }
    return CLIMAS[0];
  }
  function estadoDe(fecha) {
    fecha = fecha || new Date();
    const momento = momentoDe(fecha), clima = climaDe(fecha), noche = !!momento.noche;
    const nombreClima = (clima.id === 'soleado' && noche) ? 'Despejado' : clima.nombre;
    return {
      fecha, momento, clima, noche, luz: momento.luz,
      hora: String(fecha.getHours()).padStart(2, '0') + ':' + String(fecha.getMinutes()).padStart(2, '0'),
      clave: momento.id + '|' + clima.id,
      texto: momento.nombre + ' · ' + nombreClima,
    };
  }
  function estado() { return estadoDe(new Date()); }

  // Aplica las clases de momento y clima a la escena (barrio / casa). claseNoche: 'barrio-noche' o 'casa-noche'.
  function aplicarClases(el, e, claseNoche) {
    if (!el) return;
    for (let i = 0; i < MOMENTOS.length; i++) el.classList.toggle('mom-' + MOMENTOS[i].id, e.momento.id === MOMENTOS[i].id);
    for (let i = 0; i < CLIMAS.length; i++) el.classList.toggle('clima-' + CLIMAS[i].id, e.clima.id === CLIMAS[i].id);
    el.classList.toggle('clima-lluvia', e.clima.lluvia > 0);   // lluvia, chubascos o tormenta
    el.classList.toggle('clima-nieve', e.clima.nieve > 0);
    if (claseNoche) el.classList.toggle(claseNoche, e.noche);
    el.classList.toggle('cielo-noche', e.noche);
    el.setAttribute('data-momento', e.momento.id);
    el.setAttribute('data-clima', e.clima.id);
    el.setAttribute('data-hora', e.hora);
  }

  // Píldora (no clickeable) que muestra el momento y el clima actuales
  function pildora(e, x, y, op) {
    op = op || {};
    const comp = !!op.compacta;
    const w = op.ancho || (comp ? 166 : 236), h = op.alto || 58, color = op.color || '#2E2545';
    const nomClima = (e.clima.id === 'soleado' && e.noche) ? 'Despejado' : e.clima.nombre;
    const cx = comp ? 21 : 29, tx = comp ? 38 : 50, fm = comp ? 15 : 19, fc = comp ? 12.5 : 16;
    const icM = comp ? 18 : 22, icC = comp ? 15 : 20;
    return `<g class="cielo-pildora${comp ? ' compacta' : ''}" transform="translate(${x} ${y})" role="img" aria-label="Ahora es ${e.momento.nombre.toLowerCase()}, ${nomClima.toLowerCase()}">
      <rect y="4" width="${w}" height="${h}" rx="${h / 2}" fill="#D9C4A3"/><rect width="${w}" height="${h}" rx="${h / 2}" fill="#FFF7E8"/>
      <circle cx="${cx}" cy="19" r="${comp ? 11 : 13}" fill="#FFF1D9"/>${A.iconoSVG(e.momento.icono, cx - icM / 2, 19 - icM / 2, icM, '#E0A31C')}
      <text x="${tx}" y="${comp ? 25 : 26}" font-size="${fm}" font-weight="700" fill="${color}">${e.momento.nombre}</text>
      <circle cx="${cx}" cy="41" r="${comp ? 9.5 : 11}" fill="#E6F2FF"/>${A.iconoSVG(e.clima.icono, cx - icC / 2, 41 - icC / 2, icC, '#3E7FBF')}
      <text x="${tx}" y="${comp ? 46 : 47}" font-size="${fc}" font-weight="600" fill="#5B6E8C">${nomClima}</text>
    </g>`;
  }

  // Nubes grandes de clima (van en el cielo, detrás de los edificios). Se muestran según el clima con CSS.
  function nubesHTML() {
    const nubes = [[110, 214, 1.24], [470, 120, 1.05], [770, 256, 1.34], [1080, 150, 1.14], [1330, 284, 1.28], [1560, 128, 1.0], [1840, 232, 1.2], [2110, 150, 1.1]];
    let s = '<g class="nubes-clima"><g class="nubes-noche"><g class="nubes-tono">';
    nubes.forEach((c, k) => { s += `<g transform="translate(${c[0]} ${c[1]})"><g class="anim-flotar" style="animation-delay:-${(k * 1.7).toFixed(1)}s">${A.nube(0, 0, c[2], '#FFFFFF', 0.95)}</g></g>`; });
    return s + '</g></g></g>';
  }

  // Lluvia, nieve, viento, rayos y destello de tormenta (van delante de la escena)
  function climaHTML(ancho) {
    ancho = ancho || 1760;
    let s = '<g class="viento">';
    for (let i = 0; i < 5; i++) {
      const y = 200 + i * 130, dl = -(i * 1.3), dur = 2.6 + (i % 3) * 0.5;
      s += `<g class="racha" style="animation-delay:${dl.toFixed(1)}s;animation-duration:${dur.toFixed(1)}s"><path d="M-460 ${y} q90 -34 180 0 t180 0 t160 0" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".75"/><path d="M-400 ${y + 26} q70 -22 140 0 t150 0" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".55"/></g>`;
    }
    for (let i = 0; i < 7; i++) {
      const y = 250 + (i * 83) % 420, dl = -(i * 0.9), dur = 2.2 + (i % 4) * 0.45, col = ['#8FD47E', '#FFC83D', '#FF9F43', '#7FD3C6'][i % 4];
      s += `<g class="hoja-viento" style="animation-delay:${dl.toFixed(1)}s;animation-duration:${dur.toFixed(1)}s"><path d="M-520 ${y} q22 -16 44 0 q-22 16 -44 0 Z" fill="${col}"/></g>`;
    }
    s += '</g><g class="lluvia">';
    for (let i = 0; i < 30; i++) {
      const x = (i * 67 + 24) % (ancho + 20), dl = -(((i * 37) % 100) / 100 * 1.2), dur = 0.7 + ((i * 29) % 40) / 100;
      s += `<g class="gota" style="animation-delay:${dl.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s"><line x1="${x}" y1="-60" x2="${x - 16}" y2="-16" stroke="#E3F2FF" stroke-width="5" stroke-linecap="round" opacity=".8"/><line x1="${x + 34}" y1="-160" x2="${x + 18}" y2="-116" stroke="#E3F2FF" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`;
    }
    s += '</g><g class="nieve">';
    for (let i = 0; i < 44; i++) {
      const x = (i * 73 + 40) % (ancho + 10), dl = -(((i * 41) % 100) / 100 * 4), dur = 3.2 + ((i * 17) % 30) / 10, r = 4 + (i % 4) * 2;
      s += `<g class="copo" style="animation-delay:${dl.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s"><circle cx="${x}" cy="-30" r="${r}" fill="#FFFFFF" opacity=".92"/></g>`;
    }
    s += '</g><g class="rayos"><path class="rayo rayo-1" d="M470 110 L420 300 L480 300 L410 540 L520 280 L460 280 L530 110 Z" fill="#FFF6B8"/><path class="rayo rayo-2" d="M1180 90 L1130 270 L1190 270 L1110 520 L1230 250 L1170 250 L1240 90 Z" fill="#FFF6B8"/></g><rect class="destello" x="-600" y="-300" width="3200" height="1700" fill="#FFFFFF"/>';
    return s;
  }

  // Aviso para mostrar cuando cambia el clima o el momento del día estando en una escena
  function avisoDe(e, antes) {
    if (!antes) return '';
    if (e.clima.id !== antes.clima.id) return AVISOS_CLIMA[e.clima.id] || '';
    if (e.momento.id !== antes.momento.id) return AVISOS_MOMENTO[e.momento.id] || '';
    return '';
  }

  // Suscripción: revisa cada 12 segundos si cambió el momento o el clima y avisa a las escenas abiertas
  let timer = null, oyentes = [], ultimo = null;
  function revisar() {
    if (!oyentes.length) return;
    const e = CC.Cielo.estado();
    if (ultimo && e.clave !== ultimo.clave) { const antes = ultimo; ultimo = e; oyentes.slice().forEach(fn => { try { fn(e, antes); } catch (err) {} }); }
    else if (!ultimo) ultimo = e;
  }
  function escuchar(fn) {
    if (!oyentes.length) { ultimo = CC.Cielo.estado(); if (!timer) timer = setInterval(revisar, 12000); }
    oyentes.push(fn);
    return function () {
      const i = oyentes.indexOf(fn); if (i >= 0) oyentes.splice(i, 1);
      if (!oyentes.length) { if (timer) { clearInterval(timer); timer = null; } ultimo = null; }
    };
  }

  CC.Cielo = { MOMENTOS, CLIMAS, MINUTOS_CLIMA, AVISOS_CLIMA, AVISOS_MOMENTO, momentoDe, climaDe, estadoDe, estado, aplicarClases, pildora, nubesHTML, climaHTML, avisoDe, escuchar, revisar };
})();
