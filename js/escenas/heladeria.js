/* Violeta's World — Escena: Heladería (arma helados, toppings y clientes felices) */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos;
  const C = A.COLORES;
  const esperar = CC.util.esperar;

  const EST_X = 700, EST_Y = 540;
  const CL_X = 1360, CL_Y = 208, CL_E = 0.95;
  const MAX_SCOOP = 4;

  const SABORES = {
    fresa: { nombre: 'Fresa', color: '#FF8FB8', osc: '#E36C98', luz: '#FFC2DA', detalle: 'semillas' },
    chocolate: { nombre: 'Chocolate', color: '#B97A56', osc: '#8E5537', luz: '#D8A181', detalle: 'chispas' },
    vainilla: { nombre: 'Vainilla', color: '#FFE6A8', osc: '#EACB82', luz: '#FFF6D8', detalle: 'puntitos' },
    menta: { nombre: 'Menta', color: '#9FE3D5', osc: '#74C6B8', luz: '#D2F7F0', detalle: 'chispas' },
    mango: { nombre: 'Mango', color: '#FFBE4D', osc: '#E49B22', luz: '#FFDD94', detalle: 'puntitos' },
    arandano: { nombre: 'Arándano', color: '#A98BE8', osc: '#8161C6', luz: '#D2BEF7', detalle: 'bayas' },
    limon: { nombre: 'Limón', color: '#FFF07A', osc: '#E6D040', luz: '#FFF9C2', detalle: 'puntitos' },
  };
  const ORDEN_SABORES = ['fresa', 'chocolate', 'vainilla', 'menta', 'mango', 'arandano'];
  const ENVASES = [
    { id: 'cono', nombre: 'Cono' }, { id: 'vaso', nombre: 'Vaso' }, { id: 'copa', nombre: 'Copa' },
  ];
  const TOPPINGS = [
    { id: 'chispas', nombre: 'Chispas de colores' }, { id: 'chocolate', nombre: 'Salsa de chocolate' },
    { id: 'fresa', nombre: 'Salsa de fresa' }, { id: 'nube', nombre: 'Nube de crema' },
    { id: 'cereza', nombre: 'Cereza' }, { id: 'galleta', nombre: 'Galleta' },
    { id: 'sombrilla', nombre: 'Sombrillita' }, { id: 'estrellas', nombre: 'Estrellitas' },
  ];

  let raizRef = null, idxCliente = 0, sirviendo = false, turno = 0, vueloEl = null;
  let helado = null, estadoCliente = null;

  function heladoNuevo() {
    return {
      envase: 'cono', sabores: [],
      toppings: { chispas: false, chocolate: false, fresa: false, nube: false, cereza: false, galleta: false, sombrilla: false, estrellas: false },
    };
  }
  const cfgCliente = () => CC.estado.crew[idxCliente];

  // ---------------------------------------------------------------- dibujos del helado (coordenadas locales: base en 0,0, crece hacia arriba)
  function envaseLocal(id) {
    if (id === 'vaso') {
      return `<path d="M-64 -116 L-50 -8 Q-48 0 -38 0 L38 0 Q48 0 50 -8 L64 -116 Z" fill="#FFF8EE"/>
        <path d="M-59 -70 L59 -70 L56 -40 L-56 -40 Z" fill="#2EC4B6" opacity=".8"/>
        <circle cx="-30" cy="-92" r="6" fill="#FFB6D2"/><circle cx="4" cy="-88" r="6" fill="#FFE08A"/><circle cx="34" cy="-94" r="6" fill="#FF8FB8"/>
        <path d="M-44 -24 Q-8 -12 28 -20" stroke="#FFD3E0" stroke-width="8" fill="none" stroke-linecap="round" opacity=".9"/>
        <ellipse cx="0" cy="-116" rx="64" ry="13" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-114" rx="55" ry="9" fill="#E7F4F2"/>`;
    }
    if (id === 'copa') {
      return `<ellipse cx="0" cy="-6" rx="54" ry="11" fill="#B9E7EC"/>
        <rect x="-8" y="-66" width="16" height="52" rx="7" fill="#C6EDF1"/>
        <path d="M-80 -130 Q-68 -64 0 -58 Q68 -64 80 -130 Z" fill="#D6F2F5"/>
        <path d="M-64 -116 Q-56 -84 -34 -72" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>
        <ellipse cx="0" cy="-130" rx="80" ry="14" fill="#EAF8F9"/>
        <ellipse cx="0" cy="-128" rx="68" ry="9" fill="#C6EBEF"/>`;
    }
    // cono
    return `<g>
        <path d="M-62 -140 Q0 -118 62 -140 L0 0 Z" fill="#E7A65A"/>
        <g clip-path="url(#clip-cono)" stroke="#C9853F" stroke-width="6" stroke-linecap="round" opacity=".9">
          <path d="M-90 -112 L50 20 M-62 -132 L78 0 M-30 -150 L96 -30 M-90 -72 L20 34 M-90 -34 L-10 40"/>
          <path d="M90 -112 L-50 20 M62 -132 L-78 0 M30 -150 L-96 -30 M90 -72 L-20 34 M90 -34 L10 40"/>
        </g>
        <path d="M-65 -140 Q0 -114 65 -140" stroke="#D08C3F" stroke-width="11" fill="none" stroke-linecap="round"/>
      </g>`;
  }

  function scoopLocal(cx, cy, id) {
    const s = SABORES[id] || SABORES.fresa;
    let det = '';
    if (s.detalle === 'semillas') {
      det = [[-22, -10, -30], [8, 2, 25], [-6, 24, -10], [24, -22, 40], [-32, 16, 20], [20, 26, -35]].map(p =>
        `<ellipse cx="${cx + p[0]}" cy="${cy + p[1]}" rx="3.2" ry="5.5" fill="#FFF3F8" transform="rotate(${p[2]} ${cx + p[0]} ${cy + p[1]})"/>`).join('');
    } else if (s.detalle === 'chispas') {
      det = [[-24, -8, 30], [6, 8, -40], [26, -18, 55], [-8, 26, 10], [-34, 22, -20], [30, 22, 70]].map(p =>
        `<rect x="${cx + p[0] - 7}" y="${cy + p[1] - 4}" width="14" height="8" rx="4" fill="${id === 'menta' ? '#5B3A29' : '#6E3F26'}" transform="rotate(${p[2]} ${cx + p[0]} ${cy + p[1]})"/>`).join('');
    } else if (s.detalle === 'bayas') {
      det = [[-24, -4, 8], [10, 14, 9], [28, -14, 7], [-4, -26, 8], [-14, 28, 7]].map(p =>
        `<circle cx="${cx + p[0]}" cy="${cy + p[1]}" r="${p[2]}" fill="#6C4BC4"/><circle cx="${cx + p[0] - p[2] * 0.3}" cy="${cy + p[1] - p[2] * 0.3}" r="${p[2] * 0.3}" fill="#B8A2F2"/>`).join('');
    } else {
      det = [[-22, 0, 4], [10, 12, 4.5], [24, -18, 3.5], [-2, -24, 3.5], [-28, 26, 3.5], [22, 28, 3.5]].map(p =>
        `<circle cx="${cx + p[0]}" cy="${cy + p[1]}" r="${p[2]}" fill="${s.osc}"/>`).join('');
    }
    return `<g class="bola">
      <circle cx="${cx}" cy="${cy}" r="54" fill="${s.color}"/>
      <path d="M${cx - 50} ${cy + 14} Q${cx - 42} ${cy + 50} ${cx - 16} ${cy + 46} Q${cx - 4} ${cy + 64} ${cx + 14} ${cy + 50} Q${cx + 38} ${cy + 56} ${cx + 48} ${cy + 28} Q${cx + 56} ${cy + 12} ${cx + 53} ${cy - 6} Z" fill="${s.color}"/>
      <path d="M${cx - 50} ${cy + 20} Q${cx - 40} ${cy + 50} ${cx - 16} ${cy + 46}" stroke="${s.osc}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".35"/>
      <path d="M${cx - 32} ${cy - 20} Q${cx - 16} ${cy - 42} ${cx + 12} ${cy - 40}" stroke="${s.luz}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/>
      ${det}
    </g>`;
  }

  function salsaLocal(color, luz) {
    return `<path d="M-51 -12 Q-42 -50 0 -58 Q42 -50 51 -12 Q49 8 41 -6 Q37 18 27 2 Q21 24 11 4 Q5 22 -5 2 Q-13 22 -21 2 Q-29 18 -35 -4 Q-46 6 -51 -12 Z" fill="${color}"/>
      <path d="M-30 -34 Q-10 -50 16 -46" stroke="${luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>
      <circle cx="30" cy="-20" r="4" fill="${luz}" opacity=".7"/><circle cx="-36" cy="-12" r="3.5" fill="${luz}" opacity=".7"/>`;
  }

  function nubeLocal() {
    return `<g>
      <ellipse cx="0" cy="-68" rx="54" ry="24" fill="#FFFDF8"/>
      <circle cx="-28" cy="-76" r="23" fill="#FFFDF8"/><circle cx="0" cy="-92" r="28" fill="#FFFDF8"/>
      <circle cx="28" cy="-78" r="23" fill="#FFFDF8"/><circle cx="4" cy="-110" r="16" fill="#FFFDF8"/>
      <path d="M-40 -70 Q-28 -90 -8 -92 M10 -112 Q20 -108 24 -96 M-14 -62 Q0 -70 16 -64" stroke="#EADBC6" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  function sombrillaLocal() {
    const cols = ['#FF6B8B', '#FFF7E8', '#FFC83D', '#2EC4B6'];
    let gajos = '';
    for (let i = 0; i < 4; i++) {
      const a1 = Math.PI - (i * Math.PI) / 4, a2 = Math.PI - ((i + 1) * Math.PI) / 4;
      const R = 48;
      gajos += `<path d="M0 0 L${(Math.cos(a1) * R).toFixed(1)} ${(-Math.sin(a1) * R).toFixed(1)} A${R} ${R} 0 0 1 ${(Math.cos(a2) * R).toFixed(1)} ${(-Math.sin(a2) * R).toFixed(1)} Z" fill="${cols[i]}"/>`;
    }
    return gajos;
  }

  function toppingsLocal(t, ty) {
    const nube = t.nube;
    let s = `<g transform="translate(0 ${ty})"><g class="toppings">`;
    if (t.chocolate) s += salsaLocal('#774326', '#A66B45');
    if (t.fresa) s += salsaLocal('#FF5C86', '#FF9DB8');
    if (t.chispas) {
      const cols = ['#FFF7E8', '#FFC83D', '#2EC4B6', '#8A6BE0', '#FF5C86'];
      const pts = [[-34, -24, 30], [-12, -38, 70], [14, -34, -20], [32, -14, 40], [-24, -4, -40], [0, -14, 15], [22, 6, 60], [-8, 12, -25], [10, 26, 35], [-36, 6, 10], [36, 10, -50], [2, -44, 0]];
      pts.forEach((p, i) => {
        s += `<rect x="-9" y="-4.5" width="18" height="9" rx="4.5" fill="${cols[i % cols.length]}" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"/>`;
      });
    }
    if (nube) s += nubeLocal();
    if (t.galleta) {
      const gx = 46, gy = nube ? -56 : -30;
      s += `<g transform="translate(${gx} ${gy}) rotate(-18)">
        <circle r="27" fill="#DDA76B"/><circle r="27" fill="none" stroke="#C98F55" stroke-width="5" opacity=".7"/>
        <circle cx="-9" cy="-7" r="5" fill="#8A5433"/><circle cx="8" cy="5" r="4.5" fill="#8A5433"/><circle cx="-3" cy="11" r="3.5" fill="#8A5433"/><circle cx="10" cy="-11" r="4" fill="#8A5433"/>
      </g>`;
    }
    if (t.sombrilla) {
      const uy = nube ? -140 : -128;
      s += `<path d="M-12 -48 Q-20 -90 -32 ${uy}" stroke="#FFF7E8" stroke-width="5.5" fill="none" stroke-linecap="round"/>
        <g transform="translate(-32 ${uy}) rotate(-20)">${sombrillaLocal()}<circle r="6" fill="#FFC83D"/></g>`;
    }
    if (t.cereza) {
      const cy = nube ? -128 : -64;
      s += `<path d="M8 ${cy - 14} Q18 ${cy - 44} 34 ${cy - 50}" stroke="#57A44A" stroke-width="6" fill="none" stroke-linecap="round"/>
        <ellipse cx="34" cy="${cy - 52}" rx="11" ry="6" fill="#74C365" transform="rotate(-24 34 ${cy - 52})"/>
        <circle cx="6" cy="${cy}" r="19" fill="#E8505B"/>
        <circle cx="-1" cy="${cy - 6}" r="5" fill="#FFFFFF" opacity=".65"/>`;
    }
    if (t.estrellas) {
      s += A.estrella(-54, -34, 15, '#FFE08A', 'class="anim-latir"') + A.estrella(52, -22, 12, '#FF8FB8', 'class="anim-latir" style="animation-delay:-.5s"') + A.estrella(12, nube ? -152 : -86, 11, '#FFC83D', 'class="anim-latir" style="animation-delay:-.9s"');
    }
    s += '</g></g>';
    return s;
  }

  function escalaHelado(h) {
    const n = h.sabores.length;
    if (!n) return 1;
    const t = h.toppings;
    let ext = 54;
    if (t.nube) ext = Math.max(ext, 130);
    if (t.sombrilla) ext = Math.max(ext, t.nube ? 190 : 178);
    if (t.cereza) ext = Math.max(ext, (t.nube ? 128 : 64) + 22);
    if (t.estrellas) ext = Math.max(ext, (t.nube ? 152 : 86) + 14);
    const total = 148 + (n - 1) * 56 + ext + 6;
    return Math.min(1, 434 / total);
  }
  function heladoEscalado(h) {
    const f = escalaHelado(h);
    const inner = heladoLocal(h);
    return f < 0.999 ? `<g transform="scale(${f.toFixed(3)})">${inner}</g>` : inner;
  }

  function heladoLocal(h) {
    if (!h) return '';
    let s = `<g class="capa-envase">${envaseLocal(h.envase)}</g>`;
    h.sabores.forEach((id, i) => {
      const cy = -148 - i * 56;
      s += `<g class="capa-scoop">${scoopLocal(0, cy, id)}</g>`;
    });
    if (h.sabores.length) {
      const ty = -148 - (h.sabores.length - 1) * 56;
      s += toppingsLocal(h.toppings, ty);
    }
    return s;
  }

  // iconos para el panel
  function iconoEnvase(id) {
    return `<g transform="translate(0 24) scale(0.33)">${envaseLocal(id)}</g>`;
  }
  function iconoTopping(id, tam) {
    const k = tam / 60;
    let inner = '';
    if (id === 'chispas') {
      const cols = ['#FF6B57', '#2EC4B6', '#8A6BE0', '#FF8FB8', '#5AB8F0'];
      inner = [[-16, -12, 30], [8, -18, -20], [16, 2, 60], [-8, 8, -40], [2, 20, 15], [-20, 14, 75]].map((p, i) => `<rect x="-8" y="-4" width="16" height="8" rx="4" fill="${cols[i % 5]}" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"/>`).join('');
    } else if (id === 'chocolate' || id === 'fresa') {
      const c1 = id === 'chocolate' ? '#8A5433' : '#FF5C86', c2 = id === 'chocolate' ? '#B97A56' : '#FFB6D2';
      inner = `<path d="M-22 -8 Q-20 -22 0 -22 Q20 -22 22 -8 L22 2 Q18 14 12 2 Q8 18 2 4 Q-4 18 -10 2 Q-16 12 -22 0 Z" fill="${c1}"/><path d="M-12 -14 Q-2 -18 8 -16" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    } else if (id === 'nube') {
      inner = `<g fill="#FFFDF8" stroke="#E2CFB2" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="8" rx="22" ry="10"/><circle cx="-11" cy="2" r="10"/><circle cx="2" cy="-4" r="12"/><circle cx="13" cy="4" r="9"/></g>`;
    } else if (id === 'cereza') {
      inner = `<path d="M2 6 Q6 -10 16 -20" stroke="#57A44A" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="17" cy="-20" rx="7" ry="4" fill="#74C365" transform="rotate(-24 17 -20)"/><circle cx="-2" cy="10" r="13" fill="#E8505B"/><circle cx="-6" cy="6" r="3.5" fill="#fff" opacity=".65"/>`;
    } else if (id === 'galleta') {
      inner = `<circle r="20" fill="#DDA76B" stroke="#C98F55" stroke-width="3"/><circle cx="-6" cy="-6" r="3.6" fill="#8A5433"/><circle cx="7" cy="4" r="3.2" fill="#8A5433"/><circle cx="-2" cy="9" r="2.6" fill="#8A5433"/><circle cx="8" cy="-10" r="3" fill="#8A5433"/>`;
    } else if (id === 'sombrilla') {
      inner = `<path d="M-2 24 L-8 -8" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/><g transform="translate(-8 -8) rotate(-16)">${sombrillaLocal().replace(/48/g, '26').replace(/A26 26/g, 'A26 26')}</g>`;
    } else if (id === 'estrellas') {
      inner = A.estrella(-10, 2, 13, '#FFE08A') + A.estrella(12, -10, 10, '#FF8FB8') + A.estrella(10, 12, 7, '#2EC4B6');
    }
    return `<g transform="scale(${k})">${inner}</g>`;
  }

  // ---------------------------------------------------------------- panel inferior
  function panelHTML() {
    const cy = 812;
    let s = `<rect x="36" y="722" width="1528" height="170" rx="50" fill="#E3CEAA"/>
      <rect x="36" y="714" width="1528" height="170" rx="50" fill="#FFF8EA"/>
      <rect x="62" y="734" width="1476" height="130" rx="38" fill="none" stroke="#F1E3CC" stroke-width="4"/>`;
    // rótulos
    s += `<text x="246" y="756" text-anchor="middle" font-size="21" font-weight="600" fill="#9A7B55" letter-spacing="1">ENVASE</text>
      <text x="642" y="756" text-anchor="middle" font-size="21" font-weight="600" fill="#9A7B55" letter-spacing="1">SABORES</text>
      <text x="1206" y="756" text-anchor="middle" font-size="21" font-weight="600" fill="#9A7B55" letter-spacing="1">TOPPINGS</text>`;
    const xEnv = [162, 246, 330];
    ENVASES.forEach((e, i) => {
      const sel = helado.envase === e.id;
      s += `<g class="opcion ${sel ? 'sel' : ''}" data-accion="envase" data-val="${e.id}" role="button" tabindex="0" aria-label="Envase: ${e.nombre}" transform="translate(${xEnv[i]} ${cy})">
        <g class="btn-cuerpo"><circle r="38" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>${iconoEnvase(e.id)}</g></g>`;
    });
    s += `<rect x="378" y="${cy - 34}" width="6" height="68" rx="3" fill="#E8D6B8"/>`;
    const xSab = [438, 520, 602, 684, 766, 848];
    ORDEN_SABORES.forEach((id, i) => {
      const sab = SABORES[id];
      s += `<g class="opcion" data-accion="sabor" data-val="${id}" role="button" tabindex="0" aria-label="Sabor: ${sab.nombre}" transform="translate(${xSab[i]} ${cy})">
        <g class="btn-cuerpo">
          <circle r="38" fill="#FFE9C9"/>
          ${bolitasSabor(id, 32)}
        </g></g>`;
    });
    s += `<rect x="900" y="${cy - 34}" width="6" height="68" rx="3" fill="#E8D6B8"/>`;
    const xTop = 966;
    TOPPINGS.forEach((t, i) => {
      const sel = !!helado.toppings[t.id];
      s += `<g class="opcion ${sel ? 'sel' : ''}" data-accion="topping" data-val="${t.id}" role="button" tabindex="0" aria-label="${t.nombre}" transform="translate(${xTop + i * 70} ${cy})">
        <g class="btn-cuerpo"><circle r="30" fill="${sel ? '#FFD45C' : '#FFE9C9'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="6"/>${iconoTopping(t.id, 46)}</g></g>`;
    });
    return s;
  }

  // El icono de sabor reutiliza scoopLocal con radios reducidos: versión específica más limpia
  function bolitasSabor(id, r) {
    const s = SABORES[id];
    return `<circle r="${r}" fill="${s.color}"/><path d="M${-r * 0.62} ${-r * 0.3} Q${-r * 0.3} ${-r * 0.78} ${r * 0.22} ${-r * 0.74}" stroke="${s.luz}" stroke-width="${r * 0.17}" fill="none" stroke-linecap="round" opacity=".85"/>
      <circle cx="${-r * 0.34}" cy="${r * 0.12}" r="${r * 0.09}" fill="${s.osc}"/><circle cx="${r * 0.3}" cy="${r * 0.26}" r="${r * 0.1}" fill="${s.osc}"/><circle cx="${r * 0.38}" cy="${-r * 0.26}" r="${r * 0.08}" fill="${s.osc}"/><circle cx="${-r * 0.12}" cy="${-r * 0.36}" r="${r * 0.08}" fill="${s.osc}"/>`;
  }

  // ---------------------------------------------------------------- cliente
  function clienteHTML(clase) {
    const cfg = cfgCliente();
    const conHelado = estadoCliente.conHelado;
    const cara = estadoCliente.cara || cfg.cara || 'feliz';
    const pose = conHelado ? 'sosteniendo' : 'parado';
    let s = A.personaje(cfg, { x: CL_X - 120 * CL_E, y: CL_Y, escala: CL_E, pose, cara, sombra: false, clase: clase || 'pop', attrs: 'data-cliente-pj="1"' });
    if (conHelado && estadoCliente.servido) {
      s += `<g class="helado-cliente" transform="translate(${CL_X} 600) scale(0.48)">${heladoEscalado(estadoCliente.servido)}</g>`;
    }
    return s;
  }
  function pintarCliente(clase) {
    const c = raizRef && raizRef.querySelector('#cliente-heladeria');
    if (c) c.innerHTML = clienteHTML(clase);
  }
  function pintarChips() {
    const c = raizRef && raizRef.querySelector('#chips-helados');
    if (c) c.innerHTML = chipsHTML();
  }
  function pintarPanel() {
    const c = raizRef && raizRef.querySelector('#panel-helados');
    if (c) c.innerHTML = panelHTML();
  }
  function pintarEstacion(anim) {
    const c = raizRef && raizRef.querySelector('#helado-estacion');
    if (!c) return;
    c.innerHTML = heladoEscalado(helado);
    if (anim === 'scoop') {
      const bolas = c.querySelectorAll('.capa-scoop');
      const ult = bolas[bolas.length - 1];
      if (ult) {
        ult.style.transformBox = 'fill-box'; ult.style.transformOrigin = '50% 100%';
        CC.util.anim(ult, [
          { transform: 'translateY(-170px) scale(.7)', opacity: 0 },
          { transform: 'translateY(10px) scale(1.08, .9)', opacity: 1, offset: 0.62 },
          { transform: 'translateY(-8px) scale(.97, 1.04)', opacity: 1, offset: 0.82 },
          { transform: 'translateY(0) scale(1)', opacity: 1 },
        ], { duration: 560, easing: 'ease-out' });
      }
      const top = c.querySelector('.toppings');
      if (top) { top.style.transformBox = 'fill-box'; top.style.transformOrigin = '50% 100%'; CC.util.anim(top, [{ transform: 'translateY(-50px) scale(.4)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    } else if (anim === 'topping') {
      const top = c.querySelector('.toppings');
      if (top) { top.style.transformBox = 'fill-box'; top.style.transformOrigin = '50% 80%'; CC.util.anim(top, [{ transform: 'translateY(-40px) scale(.5)', opacity: 0 }, { transform: 'translateY(0) scale(1.06)', opacity: 1, offset: 0.7 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], { duration: 360, easing: 'ease-out' }); }
    } else if (anim === 'envase') {
      const env = c.querySelector('.capa-envase');
      if (env) { env.style.transformBox = 'fill-box'; env.style.transformOrigin = '50% 100%'; CC.util.anim(env, [{ transform: 'scale(.75, .85)' }, { transform: 'scale(1.06, 1.04)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' }); }
    }
  }

  function chipsHTML() {
    let s = '';
    CC.estado.crew.forEach((cfg, i) => {
      const x = 168 + i * 82, y = 80, sel = i === idxCliente;
      s += `<g class="chip-cliente" data-cliente="${i}" role="button" tabindex="0" aria-label="Atender a ${cfg.nombre}" transform="translate(${x} ${y})">
        <g class="btn-cuerpo">
          <circle cy="4" r="35" fill="${sel ? '#D69C14' : '#D9C4A3'}"/>
          <circle r="35" fill="${sel ? '#FFC83D' : '#FFF7E8'}" stroke="${sel ? '#FFFDF8' : 'none'}" stroke-width="5"/>
          <g clip-path="url(#clip-cli)">${A.mini(cfg, { x: -37, y: -46, ancho: 74, alto: 76 })}</g>
        </g>
        ${sel ? `<g transform="translate(25 25)"><circle r="12" fill="#74C365" stroke="#FFFDF8" stroke-width="4"/>${A.iconoSVG('check', -8, -8, 16, '#FFFDF8')}</g>` : ''}
      </g>`;
    });
    return s;
  }

  // ---------------------------------------------------------------- acciones
  function animarBoton(selector) {
    const b = raizRef && raizRef.querySelector(selector);
    if (!b) return;
    const c = b.querySelector('.btn-cuerpo');
    if (c) CC.util.anim(c, [{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(0)' }], { duration: 320, easing: 'ease-in-out' });
  }

  function cambiarCliente(i) {
    if (i === idxCliente) return;
    turno++;
    if (vueloEl) { vueloEl.remove(); vueloEl = null; }
    sirviendo = false;
    idxCliente = i;
    estadoCliente = { conHelado: false, cara: null, servido: null };
    S.pop(1.1);
    pintarCliente('pop');
    pintarChips();
  }

  function reiniciarHelado() {
    if (sirviendo) return;
    helado = heladoNuevo();
    S.plop();
    pintarEstacion('reset');
    pintarPanel();
    Fx.estrellitas(EST_X, 500, 5, ['#FFF7E8', '#FFC83D']);
  }

  function agregarSabor(id) {
    if (sirviendo) return;
    if (helado.sabores.length >= MAX_SCOOP) {
      S.nada();
      animarBoton('#helado-estacion');
      Fx.burbuja(EST_X + 20, 200, '¡Ya no cabe!', { fs: 30, dur: 1400 });
      return;
    }
    helado.sabores.push(id);
    S.plop();
    pintarEstacion('scoop');
    esperar(120, () => Fx.estrellitas(EST_X, 300, 4, ['#FFF7E8', SABORES[id].luz, '#FFC83D']));
  }

  function cambiarEnvase(id) {
    if (sirviendo || helado.envase === id) return;
    helado.envase = id;
    S.pop(1.05);
    pintarEstacion('envase');
    pintarPanel();
  }

  function alternarTopping(id) {
    if (sirviendo) return;
    if (!helado.toppings[id] && helado.sabores.length === 0) {
      S.nada();
      Fx.burbuja(EST_X + 20, 200, 'Primero el helado', { fs: 30, dur: 1400 });
      return;
    }
    helado.toppings[id] = !helado.toppings[id];
    if (helado.toppings[id]) {
      if (id === 'cereza') S.pop(1.5); else if (id === 'chispas') S.chispa(); else S.pop(1.2 + Math.random() * 0.3);
      pintarEstacion('topping');
    } else {
      S.clic();
      pintarEstacion(null);
    }
    pintarPanel();
  }

  function probar() {
    if (sirviendo) return;
    const n = helado.sabores.length;
    if (n === 0) {
      S.nada();
      animarBoton('[data-accion="probar"]');
      Fx.burbuja(EST_X + 20, 210, '¿Y el helado?', { fs: 30, dur: 1500 });
      return;
    }
    sirviendo = true; turno++;
    const miTurno = turno;
    estadoCliente.conHelado = false; estadoCliente.cara = 'sorpresa'; estadoCliente.servido = null;
    pintarCliente('pop');
    S.whoosh();
    const capa = document.getElementById('capa');
    if (vueloEl) vueloEl.remove();
    const env = CC.el('g', { transform: `translate(${EST_X} ${EST_Y})` });
    const inner = CC.el('g', {});
    inner.style.transformOrigin = '0px 0px';
    inner.innerHTML = heladoEscalado(helado);
    env.appendChild(inner); capa.appendChild(env);
    vueloEl = env;
    const anim = CC.util.anim(inner, [
      { transform: 'translate(0px,0px) scale(1) rotate(0deg)' },
      { transform: 'translate(320px,-120px) scale(.8) rotate(-9deg)', offset: 0.5 },
      { transform: `translate(${CL_X - EST_X}px, 60px) scale(.48) rotate(0deg)` },
    ], { duration: 680, easing: 'cubic-bezier(.35,.05,.3,1)', fill: 'forwards' });
    const aterrizar = () => {
      if (vueloEl === env) { env.remove(); vueloEl = null; }
      if (miTurno !== turno) return;
      sirviendo = false;
      estadoCliente.conHelado = true;
      estadoCliente.servido = JSON.parse(JSON.stringify(helado));
      estadoCliente.cara = n >= 4 ? 'sorpresa' : 'enamorado';
      pintarCliente('pop');
      S.campana(); S.pop(1.2); S.yupi();
      Fx.estrellitas(CL_X, 480, 10);
      if (n >= 4) {
        Fx.burbuja(CL_X + 30, 232, '¡Increíble!', { icono: 'estrella', iconoColor: '#FFC83D', fs: 33, dur: 1900 });
        Fx.confeti(CL_X, 300, 54);
        Fx.corazones(CL_X, 400, 6);
      } else {
        Fx.burbuja(CL_X + 30, 232, '¡Mmm, qué rico!', { icono: 'corazon', iconoColor: '#FF5C86', fs: 32, dur: 1800 });
        Fx.corazones(CL_X, 400, 5);
      }
      esperar(950, () => {
        if (miTurno !== turno) return;
        estadoCliente.cara = 'lengua';
        pintarCliente('lamiendo');
        S.nom(); esperar(230, () => { if (miTurno === turno) S.nom(); });
      });
      esperar(1950, () => {
        if (miTurno !== turno) return;
        estadoCliente.cara = 'risa';
        pintarCliente('pop');
        S.exito();
        Fx.estrellitas(CL_X, 300, 12);
        Fx.burbuja(CL_X + 30, 232, n >= 2 ? '¡Delicioso!' : '¡Qué rico!', { icono: 'sonrisa', iconoColor: '#FFC83D', fs: 32, dur: 1700 });
      });
    };
    if (anim) anim.onfinish = aterrizar; else esperar(680, aterrizar);
  }

  function tocarCampana() {
    S.campana();
    const b = raizRef && raizRef.querySelector('#timbre');
    if (b) {
      const inner = b.querySelector('.timbre-in');
      if (inner) CC.util.anim(inner, [{ transform: 'rotate(0)' }, { transform: 'rotate(14deg)' }, { transform: 'rotate(-12deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(0)' }], { duration: 520, easing: 'ease-out' });
    }
    Fx.estrellitas(1040, 500, 5, ['#FFE08A', '#FFF7E8']);
  }

  // ---------------------------------------------------------------- arte de la escena
  function arteHeladeria() {
    let rayas = '';
    for (let x = 0; x < 1600; x += 96) rayas += `<rect x="${x}" y="28" width="40" height="540" fill="#C8EEE0"/>`;
    // banderín superior
    let banderin = '';
    for (let x = 0; x < 1600; x += 64) {
      const col = (x / 64) % 2 === 0 ? '#FF8FB8' : '#FFF7E8';
      banderin += `<path d="M${x} 0 h64 v26 a32 26 0 0 1 -64 0 Z" fill="${col}"/>`;
    }
    // cubetas de sabores en el mostrador
    const cubetas = [
      { x: 150, s: SABORES.fresa }, { x: 252, s: SABORES.menta }, { x: 354, s: SABORES.mango }, { x: 456, s: SABORES.chocolate },
    ];
    let tubos = '';
    cubetas.forEach(c => {
      tubos += `<g>
        <rect x="${c.x - 46}" y="486" width="92" height="64" rx="18" fill="#FFF7E8"/>
        <rect x="${c.x - 40}" y="490" width="80" height="56" rx="14" fill="${c.s.color}"/>
        <ellipse cx="${c.x}" cy="494" rx="38" ry="12" fill="${c.s.luz}"/>
        <path d="M${c.x - 26} 500 Q${c.x - 6} 490 ${c.x + 16} 498" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".65"/>
        <rect x="${c.x - 24}" y="524" width="48" height="14" rx="7" fill="${c.s.luz}" opacity=".85"/>
      </g>`;
    });
    // gajos de sombrilla ya definidos arriba

    return `
      <rect width="1600" height="900" fill="#D4F1E4"/>
      ${rayas}
      <g>${banderin}</g>

      <!-- Ventana veraniega -->
      <defs>
        <clipPath id="clip-cli"><circle cx="0" cy="0" r="29"/></clipPath>
        <clipPath id="clip-playa"><rect x="94" y="166" width="356" height="350" rx="34"/></clipPath>
        <clipPath id="clip-cono"><path d="M-62 -140 Q0 -118 62 -140 L0 0 Z"/></clipPath>
      </defs>
      <rect x="72" y="146" width="400" height="392" rx="52" fill="#FFF7E8"/>
      <g clip-path="url(#clip-playa)">
        <rect x="94" y="166" width="356" height="350" fill="#8FD7F2"/>
        <circle cx="386" cy="220" r="36" fill="#FFD65C"/><circle cx="386" cy="220" r="52" fill="#FFE08A" opacity=".4"/>
        <g class="anim-flotar"><g transform="translate(186 232)">${A.nube(0, 0, 0.55)}</g></g>
        <g class="anim-flotar" style="animation-delay:-2.4s"><g transform="translate(292 300)">${A.nube(0, 0, 0.4, '#FFFFFF', 0.85)}</g></g>
        <rect x="94" y="384" width="356" height="132" fill="#54B6EE"/>
        <path d="M94 400 q22 -12 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".75"/>
        <path d="M94 430 q22 -12 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>
        <path d="M94 520 Q210 466 330 500 T450 486 L450 520 Z" fill="#FFE2A8"/>
        <path d="M170 520 C158 468 176 420 222 356" stroke="#B9794A" stroke-width="26" fill="none" stroke-linecap="round"/>
        <path d="M174 500 Q168 470 184 440 M188 470 Q194 430 208 404" stroke="#9B6239" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
        <g transform="translate(224 346)">
          <path d="M0 0 C-20 -40 -62 -48 -84 -22 C-54 -24 -28 -14 0 0 Z" fill="#57B85C"/>
          <path d="M0 0 C-6 -46 22 -76 60 -70 C40 -52 24 -28 0 0 Z" fill="#6FCB6A"/>
          <path d="M0 0 C26 -34 68 -36 88 -8 C58 -12 28 -8 0 0 Z" fill="#57B85C"/>
          <path d="M0 0 C-30 -10 -66 8 -70 38 C-44 22 -20 12 0 0 Z" fill="#4BA852"/>
          <path d="M0 0 C6 -30 -16 -60 -48 -66 C-36 -42 -18 -20 0 0 Z" fill="#7FD37B"/>
          <circle cx="-10" cy="10" r="11" fill="#9B6239"/><circle cx="10" cy="12" r="11" fill="#8A5433"/>
        </g>
        <g transform="translate(352 500)">
          <circle r="22" fill="#FFF7E8"/>
          <path d="M0 -22 A22 22 0 0 1 21 6 L-21 6 A22 22 0 0 1 0 -22 Z" fill="#FF6B57"/>
          <path d="M-19 -4 A22 22 0 0 1 19 -4 L19 6 L-19 6 Z" fill="#FFC83D"/>
          <circle r="22" fill="none" stroke="#2EC4B6" stroke-width="5" stroke-dasharray="8 18"/>
        </g>
        <rect x="266" y="166" width="12" height="350" fill="#FFF7E8"/>
        <rect x="94" y="336" width="356" height="12" fill="#FFF7E8"/>
      </g>
      <rect x="60" y="530" width="424" height="24" rx="12" fill="#FFF7E8"/>
      <rect x="74" y="550" width="396" height="12" rx="6" fill="#E6D2B0"/>

      <!-- Arco central -->
      <path d="M520 552 L520 262 Q520 96 700 96 Q880 96 880 262 L880 552 Z" fill="#FFF1DC"/>
      <path d="M542 540 L542 266 Q542 120 700 120 Q858 120 858 266 L858 540" fill="none" stroke="#FFD9A8" stroke-width="6" stroke-dasharray="2 22" stroke-linecap="round"/>
      ${A.corazon(574, 206, 15, '#FFB6D2')}
      ${A.estrella(834, 224, 17, '#FFD45C')}
      ${A.estrella(566, 300, 10, '#9FE3D5')}
      ${A.corazon(838, 316, 10, '#FFC83D')}

      <!-- Título y estantes -->
      <text x="1072" y="132" text-anchor="middle" font-size="66" font-weight="700" fill="#FF6B57" stroke="#FFF7E8" stroke-width="14" stroke-linejoin="round" paint-order="stroke">Heladería</text>
      <g>
        <rect x="908" y="246" width="340" height="18" rx="9" fill="#E0A31C"/>
        <rect x="908" y="238" width="340" height="18" rx="9" fill="#FFC83D"/>
        <rect x="930" y="176" width="46" height="62" rx="14" fill="#FF8FB8"/><rect x="938" y="164" width="30" height="16" rx="7" fill="#FFC83D"/>
        <circle cx="945" cy="208" r="3.5" fill="#FFF7E8"/><circle cx="960" cy="220" r="3.5" fill="#FFF7E8"/><circle cx="950" cy="226" r="3" fill="#E8505B"/>
        <rect x="990" y="184" width="42" height="54" rx="13" fill="#9FE3D5"/><rect x="998" y="172" width="26" height="16" rx="7" fill="#FF8FB8"/>
        <circle cx="1006" cy="210" r="3.5" fill="#5B3A29"/><circle cx="1018" cy="200" r="3.5" fill="#5B3A29"/><circle cx="1022" cy="222" r="3.5" fill="#5B3A29"/>
        <rect x="1048" y="170" width="50" height="68" rx="15" fill="#FFE08A"/><rect x="1058" y="158" width="30" height="16" rx="7" fill="#2EC4B6"/>
        <circle cx="1064" cy="204" r="3.5" fill="#E8505B"/><circle cx="1082" cy="216" r="3.5" fill="#8A6BE0"/><circle cx="1070" cy="224" r="3" fill="#57A44A"/>
        <rect x="1116" y="186" width="44" height="52" rx="13" fill="#A98BE8"/><rect x="1124" y="174" width="28" height="16" rx="7" fill="#FFC83D"/>
        <rect x="1178" y="188" width="48" height="50" rx="13" fill="#FF9FC1"/><rect x="1186" y="176" width="32" height="16" rx="7" fill="#FFF7E8"/>
      </g>
      <g>
        <rect x="908" y="366" width="340" height="18" rx="9" fill="#E0A31C"/>
        <rect x="908" y="358" width="340" height="18" rx="9" fill="#FFC83D"/>
        <rect x="930" y="304" width="40" height="54" rx="12" fill="#FFF7E8"/><rect x="936" y="294" width="28" height="14" rx="6" fill="#FF8FB8"/>
        <circle cx="944" cy="330" r="3.5" fill="#FF6B57"/><circle cx="956" cy="342" r="3.5" fill="#2EC4B6"/>
        <g transform="translate(1020 358)"><circle cx="0" cy="-22" r="20" fill="#57B85C"/><circle cx="-18" cy="-10" r="15" fill="#6FCB6A"/><circle cx="18" cy="-10" r="15" fill="#6FCB6A"/><rect x="-15" y="-12" width="30" height="16" rx="6" fill="#FF8FB8"/></g>
        <rect x="1084" y="296" width="52" height="62" rx="14" fill="#FFC83D"/><rect x="1092" y="284" width="36" height="16" rx="7" fill="#FFF7E8"/><circle cx="1100" cy="330" r="4" fill="#E8505B"/><circle cx="1120" cy="320" r="4" fill="#8A6BE0"/>
        <rect x="1164" y="306" width="44" height="52" rx="13" fill="#5AB8F0"/><rect x="1172" y="294" width="28" height="16" rx="7" fill="#FFC83D"/>
      </g>

      <!-- Planta decorativa derecha -->
      ${A.planta(1538, 640, 1.15, '#FFC83D')}

      <!-- Cliente (detrás del mostrador) -->
      <g id="cliente-heladeria"></g>

      <!-- Mostrador -->
      <rect x="0" y="606" width="1600" height="294" fill="#FFC1D6"/>
      <g fill="#FFB3CC">
        ${Array.from({ length: 10 }, (_, k) => `<rect x="${k * 176 - 20}" y="606" width="66" height="294"/>`).join('')}
      </g>
      <rect x="-20" y="552" width="1640" height="62" rx="30" fill="#EBD4B8"/>
      <rect x="-20" y="546" width="1640" height="58" rx="30" fill="#FFF6EA"/>

      <!-- Cubetas de sabores -->
      <path d="M84 546 L84 478 Q84 448 124 448 L500 448 Q530 448 530 478 L530 546" fill="#E9F8F8" opacity=".38" stroke="#FFFFFF" stroke-width="6"/>
      ${tubos}

      <!-- Base para el helado -->
      <ellipse cx="${EST_X}" cy="553" rx="132" ry="21" fill="#EBD4B8"/>
      <ellipse cx="${EST_X}" cy="546" rx="132" ry="21" fill="#FFFDF8"/>
      <g fill="#FFB6D2">
        ${Array.from({ length: 12 }, (_, k) => { const a = k * 30 * Math.PI / 180; return `<circle cx="${(EST_X + Math.cos(a) * 112).toFixed(1)}" cy="${(546 + Math.sin(a) * 15).toFixed(1)}" r="4.5"/>`; }).join('')}
      </g>
      <g id="helado-estacion" transform="translate(${EST_X} ${EST_Y})" pointer-events="none"></g>

      <!-- Timbre y barquillos -->
      <g class="timbre" id="timbre" data-accion="campana" role="button" tabindex="0" aria-label="Tocar el timbre" transform="translate(1040 0)">
        <ellipse cx="0" cy="548" rx="36" ry="8" fill="#1E1830" opacity=".1"/>
        <g class="timbre-in" style="transform-box:fill-box;transform-origin:50% 100%">
          <rect x="-34" y="534" width="68" height="14" rx="7" fill="#E0A31C"/>
          <path d="M-28 534 Q-26 492 0 490 Q26 492 28 534 Z" fill="#FFC83D"/>
          <path d="M-16 520 Q-12 502 2 498" stroke="#FFE08A" stroke-width="7" fill="none" stroke-linecap="round"/>
          <circle cx="0" cy="486" r="8" fill="#E0A31C"/>
        </g>
      </g>
      <g>
        <rect x="900" y="520" width="70" height="26" rx="10" fill="#FFF7E8"/>
        <path d="M912 520 L922 478 L934 478 L932 520 Z" fill="#E7A65A"/><path d="M936 520 L950 482 L962 482 L956 520 Z" fill="#EDB36C"/><path d="M958 520 L976 488 L986 488 L978 520 Z" fill="#E7A65A"/>
      </g>
      <!-- Florero -->
      <g transform="translate(1180 0)">
        <rect x="-26" y="500" width="52" height="48" rx="14" fill="#9FE3D5"/>
        <rect x="-10" y="458" width="20" height="46" rx="7" fill="#CBF5EE"/>
        <path d="M0 462 L0 512" stroke="#57B85C" stroke-width="6" stroke-linecap="round"/>
        <circle cx="-16" cy="462" r="12" fill="#57B85C"/><circle cx="16" cy="470" r="12" fill="#6FCB6A"/>
        <circle cx="0" cy="446" r="18" fill="#FF8FB8"/><circle cx="0" cy="446" r="8" fill="#FFE08A"/>
      </g>`;
  }

  const ACCIONES_HTML = `
    ${CC.botonUI({ x: 1202, y: 676, r: 38, fill: '#FF6B57', labio: '#C8432F', icono: 'basura', accion: 'basura', etiqueta: 'Empezar de nuevo' })}
    <g class="boton-ui" data-accion="probar" role="button" tabindex="0" aria-label="¡Probar el helado!" transform="translate(1262 638)">
      <g class="btn-cuerpo">
        <rect x="0" y="8" width="284" height="68" rx="34" fill="#D69C14"/>
        <rect x="0" y="0" width="284" height="68" rx="34" fill="#FFC83D" stroke="#FFFDF8" stroke-width="5"/>
        ${A.iconoSVG('cuchara', 28, 17, 34, C.tinta)}
        <text x="166" y="46" text-anchor="middle" font-size="34" font-weight="600" fill="${C.tinta}">¡Probar!</text>
      </g>
    </g>`;

  // ---------------------------------------------------------------- montaje
  CC.registrar('heladeria', {
    montar(raiz, params) {
      CC.fondo('#D4F1E4');
      raizRef = raiz;
      idxCliente = (params && Number.isInteger(params.cliente)) ? params.cliente : 0;
      if (idxCliente < 0 || idxCliente >= CC.estado.crew.length) idxCliente = 0;
      helado = heladoNuevo();
      estadoCliente = { conHelado: false, cara: null, servido: null };
      sirviendo = false; turno = 0; vueloEl = null;

      raiz.innerHTML = `
      <g class="escena-heladeria">
        <g class="zona-juego">${arteHeladeria()}</g>
        <g id="chips-helados">${chipsHTML()}</g>
        <g id="panel-helados">${panelHTML()}</g>
        <g id="acciones-helados">${ACCIONES_HTML}</g>
        ${CC.htmlGrano(0.45)}
        ${CC.htmlControles({ volver: true })}
      </g>`;
      pintarEstacion(null);
      pintarCliente('pop');

      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        const chip = CC.cerca(e, '[data-cliente]');
        if (chip) { cambiarCliente(Number(chip.getAttribute('data-cliente'))); return; }
        const acc = CC.cerca(e, '[data-accion]');
        if (!acc) return;
        const a = acc.getAttribute('data-accion');
        const val = acc.getAttribute('data-val');
        if (a === 'envase') cambiarEnvase(val);
        else if (a === 'sabor') agregarSabor(val);
        else if (a === 'topping') alternarTopping(val);
        else if (a === 'basura') reiniciarHelado();
        else if (a === 'probar') probar();
        else if (a === 'campana') tocarCampana();
      });

      S.musica('fiesta');
    },
    desmontar() {
      turno++;
      if (vueloEl) { vueloEl.remove(); vueloEl = null; }
      sirviendo = false; raizRef = null; vueloEl = null;
      helado = null; estadoCliente = null;
    },
  });
})();
