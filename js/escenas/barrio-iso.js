/* Violeta's World — Mundo del barrio con vista isométrica (tipo diorama) */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, C = A.COLORES;
  const K = 0.866, S = 0.5;

  const toldas = (x, y, w, h, n, c1, c2) => {
    let s = '';
    const sw = w / n;
    for (let i = 0; i < n; i++) s += `<rect x="${(x + i * sw).toFixed(1)}" y="${y}" width="${(sw + 0.5).toFixed(1)}" height="${h}" rx="${Math.min(6, sw / 3).toFixed(1)}" fill="${i % 2 ? c2 : c1}"/>`;
    return s;
  };

  // Carteles "de frente": se dibujan con la inversa de la matriz de cada cara para que el texto quede siempre derecho y legible
  const FRENTE_TECHO = 'matrix(-0.57735 0.57735 -1 -1 0 0)';
  const FRENTE_IZQ = 'matrix(-1.1547 -0.57735 0 1 0 0)';
  const FRENTE_DER = 'matrix(1.1547 0.57735 0 1 0 0)';
  function cartel(texto, col, borde, fs, fondo) {
    fs = fs || 14;
    const w = Math.max(46, Math.round(texto.length * fs * 0.66 + 24)), h = fs + 11;
    return `<g><rect x="${-w / 2}" y="${-h / 2 + 3}" width="${w}" height="${h}" rx="${h / 2}" fill="#1E1830" opacity=".16"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${fondo || '#FFF7E8'}" ${borde ? `stroke="${borde}" stroke-width="3.5"` : ''}/><text x="0" y="${(fs * 0.36).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${col}">${texto}</text></g>`;
  }
  const cartelEn = (frente, x, y, html) => `<g transform="translate(${x} ${y}) ${frente}">${html}</g>`;

  function bld(o) {
    const { bx, by, A: a, B: b, H, cL, cR, cT } = o;
    const rcx = ((b - a) * K / 2), rcy = (-(a + b) * S / 2 - H);
    let s = `<g transform="translate(${bx} ${by}) scale(${o.k || 1})">`;
    s += `<ellipse cx="${rcx.toFixed(0)}" cy="10" rx="${((a + b) * K * 0.58).toFixed(0)}" ry="${((a + b) * 0.12 + 14).toFixed(0)}" fill="#1E1830" opacity=".14"/>`;
    s += `<path d="M0 0 L${(-a * K).toFixed(1)} ${(-a * S).toFixed(1)} L${(-a * K).toFixed(1)} ${(-a * S - H).toFixed(1)} L0 ${-H} Z" fill="${cL}"/>`;
    s += `<path d="M0 0 L${(b * K).toFixed(1)} ${(-b * S).toFixed(1)} L${(b * K).toFixed(1)} ${(-b * S - H).toFixed(1)} L0 ${-H} Z" fill="${cR}"/>`;
    s += `<path d="M0 ${-H} L${(-a * K).toFixed(1)} ${(-a * S - H).toFixed(1)} L${((b - a) * K).toFixed(1)} ${(-(a + b) * S - H).toFixed(1)} L${(b * K).toFixed(1)} ${(-b * S - H).toFixed(1)} Z" fill="${cT}"/>`;
    s += `<path d="M0 0 L0 ${-H}" stroke="#1E1830" stroke-width="0" />`;
    if (o.izq) s += `<g transform="matrix(${-K} ${-S} 0 1 0 0)">${o.izq(a, H)}</g>`;
    if (o.der) s += `<g transform="matrix(${K} ${-S} 0 1 0 0)">${o.der(b, H)}</g>`;
    if (o.techo) s += `<g transform="matrix(${-K} ${-S} ${K} ${-S} 0 ${-H})">${o.techo(a, b)}</g>`;
    if (o.icono) s += `<g transform="translate(${rcx.toFixed(1)} ${(rcy - 4).toFixed(1)})"><circle r="30" fill="#FFF7E8" stroke="#FFC83D" stroke-width="6"/>${A.iconoSVG(o.icono, -18, -18, 36, C.tinta)}</g>`;
    s += '</g>';
    return s;
  }

  function placa(px, py, texto) {
    const w = Math.max(168, Math.round(texto.length * 15.5 + 44)), hw = w / 2, fs = texto.length > 12 ? 24 : 27;
    return `<g transform="translate(${px.toFixed(0)} ${py.toFixed(0)})"><rect x="${-hw}" y="-24" width="${w}" height="48" rx="24" fill="#D9C4A3" transform="translate(0 5)"/><rect x="${-hw}" y="-24" width="${w}" height="48" rx="24" fill="#FFF7E8"/><text x="0" y="${fs > 25 ? 9 : 8}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${C.tinta}">${texto}</text></g>`;
  }

  function edif(o) {
    const k = o.k || 1;
    const px = o.bx + (o.B - o.A) * K / 2 * k, py = o.by - ((o.A + o.B) * S / 2 + o.H) * k - 96 - 18 * (k - 1);
    return `<g class="edificio" data-escena="${o.escena}"${o.edificio ? ` data-edificio="${o.edificio}"` : ''} role="button" tabindex="0" aria-label="${o.aria}"><g class="edificio-in">${bld(o)}${placa(px, py, o.nombre)}</g></g>`;
  }

  function arbolIso(x, y, s, tono) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="14" cy="6" rx="52" ry="15" fill="#1E1830" opacity=".13"/>
      <rect x="-9" y="-66" width="18" height="72" rx="9" fill="#A9794C"/>
      <circle cx="0" cy="-104" r="46" fill="${tono || '#57B85C'}"/><circle cx="-32" cy="-78" r="30" fill="#6FCB6A"/><circle cx="32" cy="-78" r="32" fill="#6FCB6A"/><circle cx="-8" cy="-130" r="24" fill="#7FD37B"/></g>`;
  }
  function matita(x, y, col) {
    return `<g transform="translate(${x} ${y})"><ellipse cx="3" cy="3" rx="18" ry="6" fill="#1E1830" opacity=".12"/><rect x="-3" y="-12" width="6" height="14" rx="3" fill="#57B85C"/><circle cx="0" cy="-26" r="12" fill="${col || '#FF8FB8'}"/><circle cx="0" cy="-26" r="5" fill="#FFE08A"/></g>`;
  }

  // ---------------------------------------------------------------- edificios isométricos
  function isoCasa() {
    return edif({
      k: 1.16, bx: 404, by: 772, A: 150, B: 150, H: 168, cL: '#FFF1D6', cR: '#F3DDB9', cT: '#FF6B57', icono: 'casa', nombre: 'Mi Casa', escena: 'casa', aria: 'Entrar a Mi Casa',
      izq: (a, h) => `<rect x="16" y="${-h + 40}" width="38" height="40" rx="9" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="5"/><path d="M35 ${-h + 42} V${-h + 78} M18 ${-h + 60} H52" stroke="#FFF7E8" stroke-width="4"/>
        <rect x="12" y="${-h + 82}" width="46" height="12" rx="6" fill="#FF9F43"/><circle cx="22" cy="${-h + 78}" r="6" fill="#74C365"/><circle cx="35" cy="${-h + 76}" r="7" fill="#FF8FB8"/><circle cx="48" cy="${-h + 78}" r="6" fill="#FFC83D"/>
        <rect x="${a - 66}" y="-94" width="48" height="94" rx="17" fill="#2EC4B6"/><circle cx="${a - 30}" cy="-46" r="5" fill="#FFC83D"/><rect x="${a - 56}" y="-78" width="22" height="24" rx="6" fill="#CFF1F3"/>
        <rect x="${a - 70}" y="-8" width="56" height="9" rx="4.5" fill="#D9C4A3"/>
        ${cartelEn(FRENTE_IZQ, a - 82, -64, '<circle cx="0" cy="0" r="11" fill="#FFC83D" stroke="#FFF7E8" stroke-width="3"/><text x="0" y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#9A6A00">1</text>')}`,
      der: (b, h) => `<rect x="24" y="${-h + 48}" width="38" height="42" rx="10" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="5"/><rect x="80" y="${-h + 48}" width="38" height="42" rx="10" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="5"/>
        <rect x="20" y="${-h + 90}" width="46" height="10" rx="5" fill="#FF9F43"/><rect x="76" y="${-h + 90}" width="46" height="10" rx="5" fill="#FF9F43"/>
        <circle cx="30" cy="${-h + 86}" r="7" fill="#74C365"/><circle cx="44" cy="${-h + 84}" r="8" fill="#FF8FB8"/><circle cx="58" cy="${-h + 86}" r="6" fill="#FFC83D"/>
        <circle cx="86" cy="${-h + 86}" r="7" fill="#FFC83D"/><circle cx="100" cy="${-h + 84}" r="8" fill="#74C365"/><circle cx="114" cy="${-h + 86}" r="6" fill="#FF8FB8"/>
        <rect x="28" y="-56" width="24" height="11" rx="4" fill="#FFF7E8"/><rect x="86" y="-56" width="26" height="11" rx="4" fill="#FFF7E8"/>`,
      techo: (a, b) => `<rect x="${a - 62}" y="24" width="32" height="34" rx="6" fill="#8A6BE0"/><rect x="${a - 67}" y="17" width="42" height="13" rx="6" fill="#A88FEF"/>
        <circle cx="${a * 0.25}" cy="${b * 0.72}" r="17" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="6"/><path d="M${a * 0.25} ${b * 0.72 - 17} V${b * 0.72 + 17} M${a * 0.25 - 17} ${b * 0.72} H${a * 0.25 + 17}" stroke="#FFF7E8" stroke-width="5"/>
        ${A.corazon(a * 0.34, b * 0.52, 15, '#FFE08A')}`,
    });
  }
  function isoSalon() {
    return edif({
      k: 1.16, bx: 1000, by: 748, A: 150, B: 140, H: 172, cL: '#FFE1EA', cR: '#FFD0DD', cT: '#FF8FB8', icono: 'tijeras', nombre: 'Salón Mágico', escena: 'salon', aria: 'Entrar al Salón Mágico',
      izq: (a, h) => `${toldas(8, -h + 46, a - 16, 26, 6, '#FF6B57', '#FFF7E8')}
        <rect x="22" y="-92" width="46" height="92" rx="17" fill="#FFC83D"/><circle cx="58" cy="-44" r="5" fill="#2E2545"/>
        <rect x="72" y="-112" width="12" height="112" rx="6" fill="#FFF7E8" stroke="#E36C98" stroke-width="4"/><path d="M72 -100 L84 -86 M72 -76 L84 -62 M72 -52 L84 -38 M72 -28 L84 -14" stroke="#FF6B57" stroke-width="4"/>
        <rect x="98" y="-124" width="44" height="62" rx="13" fill="#CFF1F3"/><circle cx="120" cy="-98" r="14" fill="#F9C9A2"/><path d="M104 -96 C104 -120 136 -120 136 -96 C128 -104 114 -106 104 -96 Z" fill="#FF7FB0"/>
        <rect x="94" y="-58" width="52" height="11" rx="5.5" fill="#FF9F43"/><circle cx="104" cy="-54" r="6" fill="#74C365"/><circle cx="118" cy="-52" r="7" fill="#FFC83D"/><circle cx="132" cy="-54" r="6" fill="#FF8FB8"/>`,
      der: (b, h) => `${toldas(8, -h + 46, b - 16, 26, 6, '#FF6B57', '#FFF7E8')}
        <rect x="24" y="-132" width="92" height="76" rx="15" fill="#CFF1F3"/><path d="M24 -96 H116" stroke="#FFF7E8" stroke-width="6"/>
        <rect x="34" y="-122" width="14" height="22" rx="5" fill="#FF6B57"/><rect x="54" y="-118" width="14" height="18" rx="5" fill="#FFC83D"/><rect x="74" y="-124" width="14" height="24" rx="5" fill="#2EC4B6"/><rect x="92" y="-118" width="14" height="18" rx="5" fill="#8A6BE0"/>
        <circle cx="46" cy="-80" r="9" fill="#FF8FB8"/><circle cx="74" cy="-76" r="9" fill="#FFC83D"/><circle cx="98" cy="-82" r="8" fill="#2EC4B6"/>
        ${cartelEn(FRENTE_DER, 70, -32, cartel('BELLEZA Y MAGIA', '#FFFDF8', '#E36C98', 11, '#E36C98'))}`,
      techo: (a, b) => `${A.estrella(a * 0.72, b * 0.74, 15, '#FFF7E8', 'class="anim-latir"')}${A.corazon(a * 0.28, b * 0.72, 12, '#FFE08A')}
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('SALÓN', '#E36C98', '#E36C98', 13))}`,
    });
  }
  function isoHeladeria() {
    return edif({
      k: 1.16, bx: 1556, by: 792, A: 140, B: 140, H: 158, cL: '#CDEFE3', cR: '#B7E4D5', cT: '#2EC4B6', icono: 'helado', nombre: 'Heladería', escena: 'heladeria', aria: 'Entrar a la Heladería',
      izq: (a, h) => `<rect x="14" y="-128" width="72" height="58" rx="12" fill="#CFF1F3"/><path d="M14 -92 H86" stroke="#FFF7E8" stroke-width="6"/>
        <circle cx="30" cy="-112" r="12" fill="#FF8FB8"/><circle cx="52" cy="-106" r="12" fill="#FFD66B"/><circle cx="72" cy="-114" r="11" fill="#9FE3D5"/>
        <rect x="${a - 58}" y="-94" width="44" height="94" rx="16" fill="#FF6B57"/><circle cx="${a - 26}" cy="-46" r="5" fill="#FFC83D"/><circle cx="${a - 36}" cy="-72" r="10" fill="#CFF1F3"/>
        <g transform="translate(${a - 44} -114)"><path d="M-12 0 L0 26 L12 0 Z" fill="#E7A65A"/><circle cx="-6" cy="-6" r="9" fill="#FF8FB8"/><circle cx="6" cy="-7" r="9" fill="#FFD66B"/><circle cx="0" cy="-18" r="9" fill="#9FE3D5"/></g>
        <rect x="86" y="-32" width="48" height="12" rx="6" fill="#FF9F43"/><circle cx="94" cy="-28" r="6" fill="#74C365"/><circle cx="108" cy="-26" r="7" fill="#FFC83D"/><circle cx="122" cy="-28" r="6" fill="#FF8FB8"/>`,
      der: (b, h) => `${toldas(8, -h + 46, b - 16, 26, 6, '#1FA598', '#FFF7E8')}
        <rect x="24" y="-128" width="92" height="62" rx="14" fill="#FFF7E8"/><rect x="32" y="-120" width="76" height="46" rx="10" fill="#CFF1F3"/>
        <circle cx="50" cy="-96" r="11" fill="#FF8FB8"/><circle cx="70" cy="-92" r="11" fill="#FFC83D"/><circle cx="90" cy="-98" r="11" fill="#2EC4B6"/>
        ${cartelEn(FRENTE_DER, 70, -46, cartel('3 BOLAS $2', '#FFF7E8', '#1FA598', 12, '#1FA598'))}
        <rect x="18" y="-32" width="104" height="22" rx="8" fill="#FFF7E8" stroke="#8FD7F2" stroke-width="4"/><rect x="26" y="-28" width="16" height="14" rx="4" fill="#FF8FB8"/><rect x="46" y="-28" width="16" height="14" rx="4" fill="#FFC83D"/><rect x="66" y="-28" width="16" height="14" rx="4" fill="#2EC4B6"/><rect x="86" y="-28" width="16" height="14" rx="4" fill="#8A6BE0"/>`,
      techo: (a, b) => `<g transform="translate(${-a * 0.26} ${b * 0.04})"><path d="M${a * 0.42} ${b * 0.3} L${a * 0.5} ${b * 0.8} L${a * 0.58} ${b * 0.3} Z" fill="#E7A65A"/><circle cx="${a * 0.42}" cy="${b * 0.28}" r="15" fill="#9FE3D5"/><circle cx="${a * 0.58}" cy="${b * 0.27}" r="15" fill="#FFD66B"/><circle cx="${a * 0.5}" cy="${b * 0.22}" r="18" fill="#FF8FB8"/><circle cx="${a * 0.5}" cy="${b * 0.12}" r="6" fill="#E8505B"/></g>
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('HELADOS', '#E36C98', '#2EC4B6', 12))}`,
    });
  }
  function isoEscuela() {
    return edif({
      k: 1.16, bx: 2150, by: 764, A: 170, B: 150, H: 184, cL: '#FFF1D6', cR: '#F3DDB9', cT: '#FFC83D', icono: 'lapiz', nombre: 'Escuela', escena: 'casa', edificio: 'escuela', aria: 'Entrar a la Escuela',
      izq: (a, h) => `<rect x="18" y="${-h + 44}" width="42" height="40" rx="9" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="5"/><rect x="74" y="${-h + 44}" width="42" height="40" rx="9" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="5"/>
        <rect x="14" y="${-h + 86}" width="50" height="10" rx="5" fill="#FF9F43"/><circle cx="24" cy="${-h + 82}" r="6" fill="#74C365"/><circle cx="38" cy="${-h + 80}" r="7" fill="#FF8FB8"/><circle cx="52" cy="${-h + 82}" r="6" fill="#FFC83D"/>
        <rect x="${a - 110}" y="-96" width="40" height="96" rx="12" fill="#FF6B57"/><rect x="${a - 68}" y="-96" width="40" height="96" rx="12" fill="#FF6B57"/>
        <rect x="${a - 98}" y="-84" width="18" height="46" rx="7" fill="#CFF1F3"/><rect x="${a - 56}" y="-84" width="18" height="46" rx="7" fill="#CFF1F3"/>
        <circle cx="${a - 79}" cy="-38" r="4.5" fill="#FFC83D"/><circle cx="${a - 37}" cy="-38" r="4.5" fill="#FFC83D"/>`,
      der: (b, h) => `<rect x="24" y="${-h + 46}" width="42" height="44" rx="10" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="5"/><rect x="82" y="${-h + 46}" width="42" height="44" rx="10" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M45 ${-h + 48} V${-h + 88} M26 ${-h + 68} H64 M103 ${-h + 48} V${-h + 88} M84 ${-h + 68} H122" stroke="#FFF7E8" stroke-width="4"/>
        ${toldas(18, -86, 110, 20, 5, '#FF9F43', '#FFC83D')}
        ${cartelEn(FRENTE_DER, 75, -38, cartel('1 + 1 = 2', '#FFF7E8', '#FFC83D', 18, '#2E2545'))}`,
      techo: (a, b) => `<rect x="${a * 0.3}" y="${b * 0.3}" width="6" height="46" fill="#C9965C"/><path d="M${a * 0.3 + 6} ${b * 0.3 + 2} L${a * 0.3 + 40} ${b * 0.3 + 12} L${a * 0.3 + 6} ${b * 0.3 + 24} Z" fill="#FF6B57"/><circle cx="${a * 0.74}" cy="${b * 0.68}" r="21" fill="#FFF7E8" stroke="#FFC83D" stroke-width="6"/><path d="M${a * 0.74} ${b * 0.68 - 12} V${b * 0.68} L${a * 0.74 + 10} ${b * 0.68 + 5}" stroke="#2E2545" stroke-width="4.5" stroke-linecap="round" fill="none"/>
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('ESCUELA', '#E07C22', '#FFC83D', 13))}`,
    });
  }
  function isoHospital() {
    return edif({
      k: 1.15, bx: 2700, by: 776, A: 160, B: 150, H: 176, cL: '#FFFFFF', cR: '#E4EEF5', cT: '#FF6B57', icono: 'corazon', nombre: 'Hospital', escena: 'casa', edificio: 'hospital', aria: 'Entrar al Hospital',
      izq: (a, h) => `<rect x="18" y="${-h + 44}" width="44" height="44" rx="10" fill="#CFF1F3" stroke="#D6E2EA" stroke-width="4"/><rect x="78" y="${-h + 44}" width="44" height="44" rx="10" fill="#CFF1F3" stroke="#D6E2EA" stroke-width="4"/>
        <path d="M40 ${-h + 46} V${-h + 86} M20 ${-h + 66} H60 M100 ${-h + 46} V${-h + 86} M80 ${-h + 66} H120" stroke="#D6E2EA" stroke-width="4"/>
        <rect x="102" y="-138" width="40" height="13" rx="6" fill="#FF6B57"/><rect x="115" y="-151" width="13" height="40" rx="6" fill="#FF6B57"/>
        <rect x="16" y="-96" width="52" height="96" rx="16" fill="#5AB8F0"/><rect x="25" y="-86" width="34" height="36" rx="9" fill="#CFF1F3"/><circle cx="56" cy="-48" r="4.5" fill="#FFF7E8"/>
        <rect x="37" y="-76" width="16" height="5" rx="2.5" fill="#FF6B57"/><rect x="42.5" y="-81" width="5" height="16" rx="2.5" fill="#FF6B57"/>`,
      der: (b, h) => `<rect x="22" y="${-h + 46}" width="44" height="46" rx="10" fill="#CFF1F3" stroke="#D6E2EA" stroke-width="4"/><rect x="82" y="${-h + 46}" width="44" height="46" rx="10" fill="#CFF1F3" stroke="#D6E2EA" stroke-width="4"/>
        <path d="M44 ${-h + 48} V${-h + 90} M24 ${-h + 69} H66 M104 ${-h + 48} V${-h + 90} M84 ${-h + 69} H126" stroke="#D6E2EA" stroke-width="4"/>
        <rect x="52" y="-96" width="48" height="14" rx="6" fill="#FF6B57"/><rect x="69" y="-110" width="14" height="42" rx="6" fill="#FF6B57"/>
        <path d="M20 -54 H132" stroke="#D6E2EA" stroke-width="7" stroke-linecap="round"/>
        ${cartelEn(FRENTE_DER, 75, -36, cartel('GUARDIA 24HS', '#2F8FD0', '#5AB8F0', 12))}`,
      techo: (a, b) => `<circle cx="${a * 0.25}" cy="${b * 0.74}" r="19" fill="#FFF7E8"/><rect x="${a * 0.25 - 12}" y="${b * 0.74 - 4}" width="24" height="8" rx="3" fill="#FF6B57"/><rect x="${a * 0.25 - 4}" y="${b * 0.74 - 12}" width="8" height="24" rx="3" fill="#FF6B57"/>
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('HOSPITAL', '#FF6B57', '#FF6B57', 12))}`,
    });
  }
  function isoSuper() {
    return edif({
      k: 1.15, bx: 3270, by: 790, A: 160, B: 146, H: 162, cL: '#FFF3D6', cR: '#F2E0BD', cT: '#FF8FB8', icono: 'regalo', nombre: 'Supermercado', escena: 'casa', edificio: 'super', aria: 'Entrar al Supermercado',
      izq: (a, h) => `${toldas(8, -h + 44, a - 16, 26, 6, '#FF6B57', '#FFF7E8')}
        <rect x="16" y="-126" width="34" height="54" rx="8" fill="#CFF1F3"/><circle cx="26" cy="-104" r="7" fill="#FF8FB8"/><circle cx="40" cy="-98" r="7" fill="#FFC83D"/>
        <rect x="62" y="-94" width="44" height="94" rx="10" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="108" y="-94" width="44" height="94" rx="10" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M82 -86 H118" stroke="#FFF7E8" stroke-width="5"/>
        <g><rect x="8" y="-40" width="50" height="34" rx="7" fill="#C9965C"/><path d="M8 -24 H58" stroke="#B98A55" stroke-width="5"/><circle cx="20" cy="-44" r="9" fill="#FF6B57"/><circle cx="35" cy="-46" r="9" fill="#FFC83D"/><circle cx="48" cy="-43" r="8" fill="#74C365"/></g>`,
      der: (b, h) => `${toldas(8, -h + 44, b - 16, 26, 6, '#FF6B57', '#FFF7E8')}
        <rect x="20" y="-132" width="106" height="74" rx="14" fill="#CFF1F3"/><path d="M20 -94 H126" stroke="#FFF7E8" stroke-width="6"/>
        <circle cx="38" cy="-112" r="11" fill="#FF6B57"/><rect x="54" y="-124" width="20" height="24" rx="5" fill="#FFC83D"/><rect x="80" y="-126" width="18" height="26" rx="5" fill="#2EC4B6"/><circle cx="110" cy="-112" r="11" fill="#8A6BE0"/>
        <circle cx="40" cy="-76" r="11" fill="#74C365"/><rect x="58" y="-86" width="22" height="20" rx="5" fill="#FF8FB8"/><circle cx="98" cy="-76" r="11" fill="#FF9F43"/>
        <g transform="translate(28 -42)"><path d="M0 0 H10 L16 24 H58 L64 8 H14" fill="none" stroke="#9AA0B5" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="24" cy="32" r="6" fill="#3B3350"/><circle cx="50" cy="32" r="6" fill="#3B3350"/><rect x="26" y="6" width="14" height="12" rx="3" fill="#FFC83D"/><rect x="44" y="8" width="12" height="10" rx="3" fill="#FF6B57"/></g>`,
      techo: (a, b) => `${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('SÚPER', '#E36C98', '#FF8FB8', 15))}`,
    });
  }
  function isoBiblioteca() {
    return edif({
      k: 1.15, bx: 4040, by: 774, A: 160, B: 150, H: 178, cL: '#FFF3E6', cR: '#F0DCC6', cT: '#8A6BE0', icono: 'libro', nombre: 'Biblioteca', escena: 'casa', edificio: 'biblioteca', aria: 'Entrar a la Biblioteca',
      izq: (a, h) => `<rect x="16" y="${-h + 42}" width="50" height="70" rx="16" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M16 ${-h + 76} H66" stroke="#FFF7E8" stroke-width="5"/><rect x="24" y="${-h + 86}" width="9" height="20" rx="2" fill="#FF6B57"/><rect x="36" y="${-h + 82}" width="9" height="24" rx="2" fill="#FFC83D"/><rect x="48" y="${-h + 86}" width="9" height="20" rx="2" fill="#2EC4B6"/>
        <rect x="14" y="${-h + 114}" width="54" height="10" rx="5" fill="#FF9F43"/><circle cx="24" cy="${-h + 110}" r="6" fill="#74C365"/><circle cx="38" cy="${-h + 108}" r="7" fill="#FF8FB8"/><circle cx="52" cy="${-h + 110}" r="6" fill="#FFC83D"/>
        <rect x="92" y="-98" width="50" height="98" rx="16" fill="#8A6BE0"/><path d="M104 -54 L117 -62 L130 -54 L130 -36 L117 -44 L104 -36 Z" fill="#FFF7E8"/><circle cx="132" cy="-26" r="4" fill="#FFC83D"/>
        <circle cx="117" cy="-114" r="12" fill="#FFC83D" stroke="#FFF7E8" stroke-width="4"/><path d="M117 -124 V-104" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/>`,
      der: (b, h) => `<rect x="20" y="${-h + 46}" width="46" height="72" rx="14" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="82" y="${-h + 46}" width="46" height="72" rx="14" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M20 ${-h + 84} H66 M82 ${-h + 84} H128" stroke="#FFF7E8" stroke-width="5"/>
        <rect x="28" y="${-h + 92}" width="10" height="22" rx="2" fill="#FF8FB8"/><rect x="44" y="${-h + 88}" width="10" height="26" rx="2" fill="#5AB8F0"/><rect x="92" y="${-h + 94}" width="10" height="20" rx="2" fill="#74C365"/><rect x="108" y="${-h + 88}" width="10" height="26" rx="2" fill="#FF9F43"/>
        ${cartelEn(FRENTE_DER, 75, -34, cartel('LIBROS Y CUENTOS', '#8A6BE0', '#8A6BE0', 11))}`,
      techo: (a, b) => `<g transform="translate(${a * 0.74} ${b * 0.74}) rotate(-8)"><rect x="-26" y="-9" width="52" height="12" rx="5" fill="#FFC83D"/><rect x="-22" y="-18" width="46" height="12" rx="5" fill="#FF8FB8"/><rect x="-18" y="-27" width="40" height="12" rx="5" fill="#5AB8F0"/></g>
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('BIBLIO', '#8A6BE0', '#8A6BE0', 13))}`,
    });
  }
  function isoPolicia() {
    return edif({
      k: 1.15, bx: 4600, by: 780, A: 160, B: 146, H: 170, cL: '#E3F1FB', cR: '#CBE3F4', cT: '#4A78C8', icono: 'escudo', nombre: 'Comisaría', escena: 'casa', edificio: 'policia', aria: 'Entrar a la Comisaría',
      izq: (a, h) => `<rect x="16" y="${-h + 42}" width="48" height="48" rx="10" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M40 ${-h + 44} V${-h + 88} M18 ${-h + 66} H62" stroke="#FFF7E8" stroke-width="4"/>
        <rect x="94" y="-98" width="50" height="98" rx="16" fill="#4A78C8"/><rect x="102" y="-80" width="34" height="30" rx="8" fill="#CFF1F3"/>${A.estrella(119, -30, 9, '#FFC83D')}
        <circle cx="92" cy="-110" r="8" fill="#FF6B57"/><circle cx="103" cy="-110" r="8" fill="#5AB8F0"/>
        ${cartelEn(FRENTE_IZQ, 44, -30, cartel('ORDEN', '#4A78C8', '#4A78C8', 12))}`,
      der: (b, h) => `<rect x="20" y="${-h + 44}" width="46" height="48" rx="10" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M43 ${-h + 46} V${-h + 90} M22 ${-h + 68} H64" stroke="#FFF7E8" stroke-width="4"/>
        <rect x="82" y="${-h + 44}" width="46" height="48" rx="10" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M105 ${-h + 46} V${-h + 90} M84 ${-h + 68} H126" stroke="#FFF7E8" stroke-width="4"/>
        ${toldas(18, -30, 110, 18, 5, '#4A78C8', '#FFF7E8')}
        ${cartelEn(FRENTE_DER, 73, -47, cartel('SIEMPRE CERCA', '#2F5FA8', '#FFC83D', 11))}`,
      techo: (a, b) => `<g transform="translate(${a * 0.24} ${b * 0.7})"><rect x="-20" y="-22" width="42" height="12" rx="6" fill="#2F5FA8"/><circle cx="-9" cy="0" r="10" fill="#FF6B57"/><circle cx="12" cy="0" r="10" fill="#5AB8F0"/><circle cx="-12" cy="-3" r="3.5" fill="#FFB0A4"/><circle cx="9" cy="-3" r="3.5" fill="#CFF1F3"/></g>
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('POLICÍA', '#4A78C8', '#4A78C8', 13))}`,
    });
  }
  function isoBanco() {
    return edif({
      k: 1.15, bx: 5200, by: 776, A: 160, B: 146, H: 176, cL: '#EAF4EC', cR: '#D3E4D6', cT: '#3E8E7E', icono: 'billete', nombre: 'Banco', escena: 'casa', edificio: 'banco', aria: 'Entrar al Banco',
      izq: (a, h) => `<rect x="16" y="${-h + 42}" width="36" height="42" rx="9" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="108" y="${-h + 42}" width="36" height="42" rx="9" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <rect x="12" y="${-h + 86}" width="42" height="10" rx="5" fill="#FFC83D"/><circle cx="22" cy="${-h + 82}" r="6" fill="#74C365"/><circle cx="34" cy="${-h + 80}" r="7" fill="#FF8FB8"/><circle cx="46" cy="${-h + 82}" r="6" fill="#FFC83D"/>
        <rect x="104" y="${-h + 86}" width="42" height="10" rx="5" fill="#FFC83D"/><circle cx="114" cy="${-h + 82}" r="6" fill="#FF8FB8"/><circle cx="126" cy="${-h + 80}" r="7" fill="#74C365"/><circle cx="138" cy="${-h + 82}" r="6" fill="#FFC83D"/>
        <rect x="52" y="-104" width="62" height="104" rx="12" fill="#2E8B7E"/><rect x="62" y="-92" width="42" height="92" rx="8" fill="#7FD3C6"/><path d="M62 -60 H104" stroke="#FFF7E8" stroke-width="5"/>
        <circle cx="83" cy="-122" r="14" fill="#FFC83D" stroke="#FFF7E8" stroke-width="4"/><text x="83" y="-115" text-anchor="middle" font-size="20" font-weight="700" fill="#9A6A00">$</text>
        <circle cx="40" cy="-22" r="11" fill="#FFC83D" stroke="#E0A31C" stroke-width="4"/><circle cx="24" cy="-12" r="8" fill="#FFE08A" stroke="#E0A31C" stroke-width="3"/>`,
      der: (b, h) => `<rect x="20" y="${-h + 46}" width="46" height="48" rx="10" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="80" y="${-h + 46}" width="46" height="48" rx="10" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M43 ${-h + 48} V${-h + 92} M22 ${-h + 70} H64 M103 ${-h + 48} V${-h + 92} M82 ${-h + 70} H124" stroke="#FFF7E8" stroke-width="4"/>
        ${cartelEn(FRENTE_DER, 74, -144, cartel('BANCO', '#2E8B7E', '#2E8B7E', 13))}
        <rect x="20" y="-72" width="108" height="12" rx="6" fill="#FFC83D"/>
        <rect x="32" y="-60" width="16" height="60" rx="6" fill="#FFF7E8"/><rect x="64" y="-60" width="16" height="60" rx="6" fill="#FFF7E8"/><rect x="96" y="-60" width="16" height="60" rx="6" fill="#FFF7E8"/>
        <rect x="24" y="-8" width="104" height="10" rx="5" fill="#2E8B7E"/>`,
      techo: (a, b) => `${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('BANCO', '#2E8B7E', '#2E8B7E', 13))}
        <circle cx="${a * 0.25}" cy="${b * 0.72}" r="24" fill="#FFF7E8" stroke="#FFC83D" stroke-width="6"/><text x="${a * 0.25}" y="${b * 0.72 + 10}" text-anchor="middle" font-size="28" font-weight="700" fill="#3E8E7E">$</text>
        <g transform="translate(${a * 0.72} ${b * 0.74})"><rect x="-24" y="-8" width="48" height="16" rx="5" fill="#FFF7E8"/><path d="M-16 -8 V8 M-8 -8 V8 M0 -8 V8 M8 -8 V8 M16 -8 V8" stroke="#3E8E7E" stroke-width="4" stroke-linecap="round"/></g>`,
    });
  }
  function isoGasolinera() {
    return edif({
      k: 1.15, bx: 5770, by: 778, A: 165, B: 150, H: 150, cL: '#FFF1E2', cR: '#F3DCC5', cT: '#FF6B57', icono: 'surtidor', nombre: 'Gasolinera', escena: 'casa', edificio: 'gasolinera', aria: 'Entrar a la Gasolinera',
      izq: (a, h) => `${toldas(12, -h + 26, a - 22, 24, 6, '#FF6B57', '#FFF7E8')}
        <rect x="18" y="-96" width="54" height="44" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M45 -94 V-54 M20 -72 H70" stroke="#FFF7E8" stroke-width="4"/>
        ${cartelEn(FRENTE_IZQ, 42, -34, cartel('NAFTA $1', '#7A3B1A', '#E0A31C', 12, '#FFC83D'))}
        <g transform="translate(28 -4)"><path d="M-8 12 L0 -14 L8 12 Z" fill="#FF9F43"/><path d="M-5 2 H5" stroke="#FFF7E8" stroke-width="4"/><rect x="-10" y="10" width="20" height="6" rx="3" fill="#FF6B57"/></g>
        <rect x="96" y="-98" width="46" height="98" rx="15" fill="#FF6B57"/><rect x="104" y="-84" width="30" height="38" rx="8" fill="#CFF1F3"/><circle cx="130" cy="-48" r="5" fill="#FFC83D"/>`,
      der: (b, h) => `${toldas(10, -h + 30, b - 18, 24, 6, '#FF6B57', '#FFF7E8')}
        <rect x="22" y="-100" width="56" height="74" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="86" y="-100" width="46" height="74" rx="12" fill="#FF6B57"/><circle cx="110" cy="-62" r="5" fill="#FFC83D"/>
        <path d="M34 -88 h30 M34 -76 h20" stroke="#FFF7E8" stroke-width="5" stroke-linecap="round"/>
        <g><rect x="30" y="-56" width="11" height="26" rx="4" fill="#FFC83D"/><rect x="44" y="-62" width="11" height="32" rx="4" fill="#FF6B57"/><rect x="58" y="-54" width="11" height="24" rx="4" fill="#5AB8F0"/></g>
        <rect x="24" y="-20" width="110" height="12" rx="6" fill="#FFC83D"/>`,
      techo: (a, b) => `${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('NAFTA', '#C8432F', '#FF6B57', 13))}
        <g transform="translate(${a * 0.25} ${b * 0.72}) rotate(-6)"><path d="M-16 -12 C-6 -4 6 -4 16 -12 L12 12 Q0 18 -12 12 Z" fill="#E7A65A"/><path d="M-8 -8 L-6 10 M0 -6 V12 M8 -8 L6 10" stroke="#C9853F" stroke-width="3.5" stroke-linecap="round"/></g>`,
    });
  }
  function isoMinimercado() {
    return edif({
      k: 1.15, bx: 6340, by: 780, A: 160, B: 148, H: 164, cL: '#EAF7EE', cR: '#D3EAD9', cT: '#2EC4B6', icono: 'bolsa', nombre: 'Minimercado', escena: 'casa', edificio: 'minimercado', aria: 'Entrar al Minimercado',
      izq: (a, h) => `${toldas(10, -h + 27, a - 18, 24, 6, '#2EC4B6', '#FFF7E8')}
        <rect x="18" y="-94" width="54" height="42" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M45 -92 V-54 M20 -74 H70" stroke="#FFF7E8" stroke-width="4"/>
        <g><rect x="10" y="-42" width="50" height="36" rx="8" fill="#C9965C"/><path d="M10 -26 H60" stroke="#B98A55" stroke-width="5"/><circle cx="22" cy="-44" r="8" fill="#FF6B57"/><circle cx="36" cy="-46" r="8" fill="#FFC83D"/><circle cx="49" cy="-43" r="7" fill="#74C365"/></g>
        <rect x="96" y="-98" width="46" height="98" rx="15" fill="#FF9F43"/><rect x="104" y="-84" width="30" height="36" rx="8" fill="#CFF1F3"/><circle cx="130" cy="-48" r="5" fill="#FFC83D"/>`,
      der: (b, h) => `${toldas(10, -h + 30, b - 18, 24, 6, '#2EC4B6', '#FFF7E8')}
        <rect x="20" y="-102" width="52" height="72" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="84" y="-102" width="46" height="72" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M20 -68 H72 M84 -68 H130" stroke="#FFF7E8" stroke-width="5"/>
        <circle cx="34" cy="-86" r="9" fill="#FF6B57"/><circle cx="50" cy="-84" r="8" fill="#FFC83D"/><rect x="96" y="-96" width="10" height="24" rx="3" fill="#74C365"/><rect x="110" y="-92" width="10" height="20" rx="3" fill="#8A6BE0"/>
        <rect x="24" y="-38" width="100" height="12" rx="6" fill="#FFC83D"/><circle cx="42" cy="-26" r="11" fill="#FF9F43"/><circle cx="68" cy="-26" r="11" fill="#74C365"/><circle cx="94" cy="-26" r="11" fill="#FF6B57"/>`,
      techo: (a, b) => `<g transform="translate(${a * 0.25} ${b * 0.72})"><path d="M-12 14 V0 a12 12 0 0 1 24 0 V14 Z" fill="none" stroke="#FF6B57" stroke-width="5" stroke-linejoin="round"/><path d="M-21 12 h42 l-5 28 h-32 Z" fill="#FFF7E8" stroke="#FF6B57" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="26" r="6" fill="#FFC83D"/></g>
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('MINI', '#0E9C90', '#0E9C90', 13))}`,
    });
  }
  function isoAlmacen() {
    return edif({
      k: 1.15, bx: 6920, by: 780, A: 160, B: 148, H: 162, cL: '#FFF3D6', cR: '#F2E0BD', cT: '#FF9F43', icono: 'almacen', nombre: 'Almacén', escena: 'casa', edificio: 'almacen', aria: 'Entrar al Almacén',
      izq: (a, h) => `${toldas(10, -h + 27, a - 18, 24, 6, '#FF9F43', '#FFF7E8')}
        <rect x="18" y="-94" width="54" height="42" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><path d="M45 -92 V-54 M20 -74 H70" stroke="#FFF7E8" stroke-width="4"/>
        <path d="M10 -6 Q4 -30 14 -46 Q22 -56 30 -46 Q40 -30 34 -6 Z" fill="#F1E3C8"/><path d="M14 -46 Q22 -40 30 -46" stroke="#D9C4A3" stroke-width="5" fill="none"/>
        <path d="M34 -6 Q30 -26 38 -40 Q46 -50 54 -40 Q62 -26 58 -6 Z" fill="#F6E9D2"/><path d="M38 -40 Q46 -34 54 -40" stroke="#D9C4A3" stroke-width="5" fill="none"/>
        <rect x="96" y="-100" width="46" height="100" rx="15" fill="#B97A36"/><rect x="104" y="-86" width="30" height="38" rx="8" fill="#F3D3A6"/><circle cx="130" cy="-48" r="5" fill="#FFC83D"/>`,
      der: (b, h) => `${toldas(10, -h + 30, b - 18, 24, 6, '#FF9F43', '#FFF7E8')}
        <rect x="20" y="-102" width="50" height="72" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="82" y="-102" width="48" height="72" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M20 -68 H70 M82 -68 H130" stroke="#FFF7E8" stroke-width="5"/>
        <circle cx="34" cy="-86" r="10" fill="#FF6B57"/><rect x="50" y="-96" width="10" height="26" rx="3" fill="#57A44A"/><circle cx="96" cy="-86" r="10" fill="#FFC83D"/><rect x="112" y="-94" width="10" height="24" rx="3" fill="#E7B07A"/>
        <g><rect x="26" y="-42" width="44" height="36" rx="8" fill="#E7B07A" stroke="#FFF7E8" stroke-width="4"/><path d="M48 -42 V-6 M26 -24 H70" stroke="#C9965C" stroke-width="4"/></g>
        <ellipse cx="98" cy="-18" rx="14" ry="18" fill="#F1E3C8"/><ellipse cx="122" cy="-16" rx="13" ry="16" fill="#F6E9D2"/><path d="M88 -28 q10 -8 20 0 M112 -26 q10 -8 20 0" stroke="#D9C4A3" stroke-width="4" fill="none"/>`,
      techo: (a, b) => `<g transform="translate(${a * 0.25} ${b * 0.72})"><rect x="-24" y="-24" width="48" height="44" rx="8" fill="#FFF7E8" stroke="#FF9F43" stroke-width="6"/><path d="M0 -24 V20 M-24 -2 H24" stroke="#FF9F43" stroke-width="6"/></g>
        ${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('ALMACÉN', '#B97A36', '#B97A36', 12))}`,
    });
  }
  function isoCentro() {
    return edif({
      k: 1.15, bx: 7520, by: 782, A: 165, B: 150, H: 174, cL: '#F3ECFB', cR: '#E4D8F5', cT: '#8A6BE0', icono: 'centro', nombre: 'Centro Comercial', escena: 'casa', edificio: 'centro', aria: 'Entrar al Centro Comercial',
      izq: (a, h) => `<rect x="16" y="${-h + 30}" width="60" height="46" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="88" y="${-h + 30}" width="60" height="46" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M46 ${-h + 32} V${-h + 74} M18 ${-h + 53} H74 M118 ${-h + 32} V${-h + 74} M90 ${-h + 53} H146" stroke="#FFF7E8" stroke-width="4"/>
        <rect x="56" y="-98" width="54" height="98" rx="14" fill="#FF8FB8"/><rect x="66" y="-86" width="34" height="74" rx="8" fill="#FFE1EA"/><path d="M66 -56 H100" stroke="#FFF7E8" stroke-width="5"/><circle cx="96" cy="-44" r="4.5" fill="#FFC83D"/>
        <g transform="translate(28 -4)"><path d="M-13 0 h26 l-4 -18 h-18 Z" fill="#FF8FB8"/><circle cx="0" cy="-26" r="14" fill="#57B85C"/><circle cx="-10" cy="-20" r="9" fill="#6FCB6A"/><circle cx="10" cy="-20" r="9" fill="#6FCB6A"/></g>
        <g transform="translate(128 -4)"><path d="M-11 0 h22 l-4 -15 h-14 Z" fill="#FFC83D"/><circle cx="0" cy="-22" r="12" fill="#57B85C"/><circle cx="-8" cy="-17" r="8" fill="#6FCB6A"/><circle cx="8" cy="-17" r="8" fill="#6FCB6A"/></g>`,
      der: (b, h) => `<rect x="20" y="${-h + 40}" width="120" height="72" rx="14" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M20 ${-h + 76} H140" stroke="#FFF7E8" stroke-width="5"/>
        <circle cx="42" cy="${-h + 58}" r="10" fill="#FF8FB8"/><circle cx="68" cy="${-h + 56}" r="10" fill="#FFC83D"/><rect x="90" y="${-h + 50}" width="18" height="24" rx="5" fill="#2EC4B6"/><rect x="112" y="${-h + 54}" width="18" height="20" rx="5" fill="#8A6BE0"/>
        <path d="M22 ${-h + 36} H138" stroke="#FFF7E8" stroke-width="4"/>${[30, 52, 74, 96, 118].map((fx, i) => `<path d="M${fx} ${-h + 36} l14 0 l-7 13 Z" fill="${['#FF8FB8', '#FFC83D', '#5AB8F0', '#74C365', '#FF9F43'][i]}"/>`).join('')}
        <g><rect x="26" y="-70" width="44" height="70" rx="14" fill="#6648BF"/><path d="M34 -48 L48 -60 L62 -48" stroke="#FFC83D" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M34 -34 L48 -46 L62 -34" stroke="#FF8FB8" stroke-width="5" fill="none" stroke-linecap="round"/></g>
        <g><rect x="84" y="-70" width="44" height="70" rx="14" fill="#6648BF"/><path d="M92 -48 L106 -60 L120 -48" stroke="#5AB8F0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M92 -34 L106 -46 L120 -34" stroke="#74C365" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
      techo: (a, b) => `${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('CC', '#8A6BE0', '#8A6BE0', 21))}
        <g transform="translate(${a * 0.25} ${b * 0.72})"><circle r="19" fill="#FFC83D"/><path d="M0 -10 V10 M-10 0 H10" stroke="#FFF7E8" stroke-width="5" stroke-linecap="round"/></g>`,
    });
  }
  function isoTienda() {
    return edif({
      k: 1.15, bx: 8100, by: 780, A: 158, B: 146, H: 166, cL: '#FFE8F0', cR: '#F7D2E0', cT: '#FF6B9E', icono: 'camiseta', nombre: 'Tienda de ropa', escena: 'casa', edificio: 'tienda', aria: 'Entrar a la Tienda de ropa',
      izq: (a, h) => `${toldas(10, -h + 26, a - 18, 24, 6, '#FF6B9E', '#FFF7E8')}
        <rect x="16" y="-98" width="56" height="46" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M44 -92 L34 -82 L26 -88 M44 -92 L54 -82 L62 -88 M44 -92 V-60 M34 -70 H54 M31 -60 H57" stroke="#FF8FB8" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="10" y="-46" width="66" height="10" rx="5" fill="#FF9F43"/><circle cx="20" cy="-50" r="6" fill="#74C365"/><circle cx="34" cy="-48" r="7" fill="#FF8FB8"/><circle cx="48" cy="-50" r="6" fill="#FFC83D"/><circle cx="62" cy="-50" r="6" fill="#8A6BE0"/><circle cx="72" cy="-52" r="5" fill="#5AB8F0"/>
        <g transform="translate(80 -6)"><rect x="-11" y="-26" width="22" height="24" rx="5" fill="#FF8FB8"/><path d="M-6 -26 q6 -10 12 0" stroke="#E36C98" stroke-width="3.5" fill="none"/><circle cx="0" cy="-14" r="4" fill="#FFF7E8"/></g>
        <rect x="96" y="-98" width="46" height="98" rx="15" fill="#8A6BE0"/><rect x="104" y="-84" width="30" height="38" rx="8" fill="#D9CCF7"/><circle cx="130" cy="-48" r="5" fill="#FFC83D"/>`,
      der: (b, h) => `${toldas(10, -h + 30, b - 18, 24, 6, '#FF6B9E', '#FFF7E8')}
        <rect x="18" y="-106" width="112" height="68" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M18 -32 H130" stroke="#FFF7E8" stroke-width="5"/>
        <g><path d="M38 -100 L46 -108 L54 -100 L58 -100 L58 -62 L34 -62 L34 -100 Z" fill="#FF8FB8"/><path d="M74 -98 L82 -106 L90 -98 L94 -98 L94 -64 L70 -64 L70 -98 Z" fill="#FFC83D"/><path d="M108 -96 L116 -104 L124 -96 L128 -96 L128 -66 L104 -66 L104 -96 Z" fill="#5AB8F0"/></g>
        ${cartelEn(FRENTE_DER, 106, -82, '<g><rect x="-14" y="-12" width="28" height="24" rx="7" fill="#FFF7E8" stroke="#FF6B9E" stroke-width="3"/><circle cx="-7" cy="-4" r="2.5" fill="#FF6B9E"/><text x="3" y="6" text-anchor="middle" font-size="13" font-weight="700" fill="#E36C98">$</text></g>')}
        <rect x="22" y="-20" width="106" height="12" rx="6" fill="#8A6BE0"/>`,
      techo: (a, b) => `${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('MODA', '#E36C98', '#FF6B9E', 13))}
        ${A.corazon(a * 0.25, b * 0.72, 15, '#FFF7E8')}`,
    });
  }
  function isoComida() {
    return edif({
      k: 1.15, bx: 8690, by: 778, A: 160, B: 146, H: 158, cL: '#FFF1D6', cR: '#F6DFB9', cT: '#FFC83D', icono: 'comida', nombre: 'Comida rápida', escena: 'casa', edificio: 'comida', aria: 'Entrar a Comida rápida',
      izq: (a, h) => `${toldas(10, -h + 26, a - 18, 24, 6, '#FF6B57', '#FFF7E8')}
        <rect x="16" y="-92" width="58" height="40" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/>
        <path d="M24 -78 h42 M24 -68 h28" stroke="#FF6B57" stroke-width="5" stroke-linecap="round"/>
        ${cartelEn(FRENTE_IZQ, 37, -30, '<g><rect x="-26" y="-22" width="52" height="44" rx="9" fill="#2E2545" stroke="#FFC83D" stroke-width="3"/><text x="0" y="-2" text-anchor="middle" font-size="12" font-weight="700" fill="#FFC83D">MENÚ</text><path d="M-16 5 h32 M-16 13 h22" stroke="#FFF7E8" stroke-width="3.5" stroke-linecap="round"/></g>')}
        <rect x="96" y="-98" width="46" height="98" rx="15" fill="#FF6B57"/><rect x="104" y="-84" width="30" height="38" rx="8" fill="#CFF1F3"/><circle cx="130" cy="-48" r="5" fill="#FFC83D"/>`,
      der: (b, h) => `${toldas(10, -h + 30, b - 18, 24, 6, '#FF6B57', '#FFF7E8')}
        <rect x="18" y="-104" width="54" height="70" rx="12" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="5"/><rect x="84" y="-104" width="46" height="70" rx="12" fill="#FF6B57"/><circle cx="107" cy="-66" r="5" fill="#FFC83D"/>
        <g><ellipse cx="45" cy="-64" rx="20" ry="8" fill="#E7B07A"/><rect x="30" y="-74" width="30" height="10" rx="5" fill="#74C365"/><ellipse cx="45" cy="-76" rx="18" ry="8" fill="#FF9F43"/></g>
        ${cartelEn(FRENTE_DER, 46, -44, cartel('COMBO $3', '#7A3B1A', '#E0A31C', 11, '#FFC83D'))}
        <rect x="24" y="-22" width="108" height="12" rx="6" fill="#FF6B57"/>`,
      techo: (a, b) => `${cartelEn(FRENTE_TECHO, a * 0.78, b * 0.14, cartel('COMIDA', '#C8432F', '#FF6B57', 13))}
        <g transform="translate(${a * 0.25} ${b * 0.72})"><path d="M-13 -8 h26 l-4 32 h-18 Z" fill="#FF6B57"/><path d="M-12 4 h24" stroke="#FFF7E8" stroke-width="4"/><path d="M-8 -12 l2 -14 M0 -12 v-16 M8 -12 l-2 -15 M13 -11 l4 -13" stroke="#FFC83D" stroke-width="4" stroke-linecap="round"/></g>`,
    });
  }
  function fuenteIso(x, y) {
    if (x === undefined) { x = 9260; y = 796; }
    return `<g transform="translate(${x} ${y}) scale(1.12)"><ellipse cx="0" cy="8" rx="128" ry="42" fill="#1E1830" opacity=".14"/>
      <ellipse cx="0" cy="-8" rx="124" ry="40" fill="#C9D0E0"/><ellipse cx="0" cy="-14" rx="116" ry="36" fill="#FFF7E8"/><ellipse cx="0" cy="-16" rx="92" ry="27" fill="#5AB8F0"/><ellipse cx="0" cy="-16" rx="92" ry="27" fill="none" stroke="#7FD3F0" stroke-width="6" opacity=".7"/>
      <path d="M-74 -22 Q-40 -12 0 -12 M20 -10 Q52 -12 78 -20" stroke="#9FE0FF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
      <g transform="translate(44 -24)"><ellipse cx="0" cy="0" rx="15" ry="9" fill="#FFF7E8"/><circle cx="10" cy="-9" r="7.5" fill="#FFF7E8"/><path d="M17 -9 L25 -6 L17 -3 Z" fill="#FF9F43"/><circle cx="12" cy="-11" r="1.7" fill="#2E2545"/></g>
      <rect x="-12" y="-84" width="24" height="66" rx="9" fill="#FFF7E8"/><ellipse cx="0" cy="-86" rx="52" ry="16" fill="#FFF7E8"/><ellipse cx="0" cy="-88" rx="42" ry="10" fill="#5AB8F0"/>
      <path d="M0 -92 Q-10 -122 0 -140 M-18 -90 Q-30 -112 -18 -124 M18 -90 Q30 -112 18 -124" stroke="#9FE0FF" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="-26" cy="-148" r="6" fill="#CFF1F3"/><circle cx="26" cy="-138" r="5" fill="#CFF1F3"/>
      ${A.estrella(60, -120, 9, '#FFF7E8', 'class="anim-latir"')}${A.estrella(-62, -104, 7, '#FFE08A', 'class="anim-latir" style="animation-delay:-.6s"')}
      <circle cx="-108" cy="-4" r="9" fill="#FF8FB8"/><circle cx="-108" cy="-4" r="3.5" fill="#FFE08A"/><circle cx="106" cy="-2" r="9" fill="#FFC83D"/><circle cx="106" cy="-2" r="3.5" fill="#FFF7E8"/><circle cx="-64" cy="14" r="7" fill="#FF6B57"/><circle cx="70" cy="14" r="7" fill="#8A6BE0"/><circle cx="70" cy="14" r="3" fill="#FFE08A"/></g>`;
  }

  // ---------------------------------------------------------------- fondo lejano (skyline de ciudad + colinas), con parallax
  function torreFondo(x, w, h, col, colV, techo) {
    const y0 = 640 - h;
    let s = `<rect x="${x}" y="${y0}" width="${w}" height="${h + 24}" rx="7" fill="${col}"/>`;
    if (techo === 'pico') s += `<path d="M${x - 5} ${y0 + 2} L${x + w / 2} ${y0 - 28} L${x + w + 5} ${y0 + 2} Z" fill="${colV}"/><rect x="${x + w / 2 - 2}" y="${y0 - 44}" width="4" height="20" rx="2" fill="${colV}"/>`;
    else if (techo === 'escalon') s += `<rect x="${x + w * 0.22}" y="${y0 - 20}" width="${w * 0.56}" height="26" rx="6" fill="${col}"/><rect x="${x + w * 0.36}" y="${y0 - 36}" width="${w * 0.28}" height="20" rx="5" fill="${col}"/>`;
    else s += `<rect x="${x - 5}" y="${y0 - 9}" width="${w + 10}" height="14" rx="6" fill="${colV}"/>`;
    const paso = 17, vw = 8, vh = 12, cols = Math.max(1, Math.floor((w - 10) / paso));
    const offX = x + (w - (cols * paso - (paso - vw))) / 2;
    for (let fy = y0 + 16; fy < 622; fy += 23) {
      for (let c = 0; c < cols; c++) s += `<rect x="${(offX + c * paso).toFixed(1)}" y="${fy.toFixed(0)}" width="${vw}" height="${vh}" rx="2.5" fill="${colV}" opacity=".8"/>`;
    }
    return s;
  }
  function skyline() {
    const T = [
      [6, 92, 196, 0, 'techo'], [104, 62, 142, 1, 'pico'], [172, 112, 252, 4, 'escalon'], [290, 68, 158, 2, 'techo'], [364, 98, 216, 3, 'pico'], [468, 58, 132, 5, 'techo'], [532, 124, 286, 0, 'escalon'], [662, 64, 168, 6, 'techo'], [732, 92, 228, 1, 'pico'], [830, 72, 150, 7, 'techo'], [908, 110, 262, 2, 'escalon'], [1024, 62, 164, 4, 'techo'], [1092, 94, 206, 3, 'pico'], [1192, 68, 140, 5, 'techo'], [1266, 102, 232, 0, 'escalon'], [1374, 64, 150, 6, 'pico'], [1444, 62, 122, 7, 'techo'], [1512, 72, 172, 1, 'pico'],
    ];
    const cols = [['#BFDDF5', '#8FBFE8'], ['#F7CBDC', '#E79BBB'], ['#FBE6B0', '#EBCB7A'], ['#CDEBD6', '#96CFAA'], ['#DCD0F8', '#B6A0EA'], ['#FFD8C2', '#F0AE8E'], ['#C7E6F0', '#8CC7DA'], ['#F3D9F0', '#DDA6D6']];
    let s = '<g class="skyline">';
    T.forEach(t => { s += torreFondo(t[0], t[1], t[2], cols[t[3]][0], cols[t[3]][1], t[4]); });
    // techitos extra: tanques de agua y antenas
    s += '<rect x="566" y="326" width="22" height="16" rx="4" fill="#8FBFE8"/><rect x="572" y="310" width="10" height="18" rx="3" fill="#8FBFE8"/><rect x="948" y="344" width="4" height="26" rx="2" fill="#EBCB7A"/><circle cx="950" cy="342" r="5" fill="#FF6B57"/>';
    return s + '</g>';
  }
  function arbolFondo(x, y, s, tono) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-28" width="8" height="34" rx="4" fill="#A9794C"/><circle cx="0" cy="-46" r="23" fill="${tono}"/><circle cx="-15" cy="-34" r="15" fill="${tono}"/><circle cx="15" cy="-34" r="16" fill="${tono}"/><circle cx="-6" cy="-58" r="12" fill="#7FD37B" opacity=".85"/></g>`;
  }
  function casitaFondo(x, y, s, pared, techo) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-34" width="44" height="40" rx="5" fill="${pared}"/><path d="M-28 -32 L0 -56 L28 -32 Z" fill="${techo}"/><rect x="-7" y="-20" width="14" height="24" rx="3" fill="#FFF7E8"/><rect x="10" y="-26" width="8" height="8" rx="2" fill="#CFF1F3"/></g>`;
  }
  function colinas() {
    let s = '<g class="colinas">';
    s += `<path d="M0 540 Q200 492 400 528 T800 534 T1200 518 T1600 540 V672 H0 Z" fill="#A6E19E"/>`;
    s += arbolFondo(70, 530, 0.62, '#63BE68') + arbolFondo(250, 514, 0.55, '#57B15F') + arbolFondo(430, 526, 0.6, '#6AC56E') + arbolFondo(610, 536, 0.52, '#63BE68') + casitaFondo(760, 536, 0.9, '#FFF1D6', '#FF8FB8') + arbolFondo(900, 536, 0.58, '#57B15F') + arbolFondo(1080, 524, 0.6, '#6AC56E') + casitaFondo(1215, 524, 0.85, '#F3ECFB', '#8A6BE0') + arbolFondo(1360, 526, 0.62, '#63BE68') + arbolFondo(1510, 536, 0.55, '#57B15F');
    s += `<path d="M0 580 Q200 550 400 578 T800 574 T1200 584 T1600 580 V682 H0 Z" fill="#7BCF76"/>`;
    [[30, 596, 0.66, '#57B85C'], [150, 588, 0.5, '#6FCB6A'], [300, 590, 0.58, '#57B85C'], [520, 584, 0.62, '#6FCB6A'], [690, 592, 0.5, '#57B85C'], [980, 584, 0.6, '#57B85C'], [1150, 590, 0.56, '#6FCB6A'], [1320, 588, 0.64, '#4BAE52'], [1460, 592, 0.52, '#6FCB6A']].forEach(t => { s += arbolFondo(t[0], t[1], t[2], t[3]); });
    [[210, 604, '#FF8FB8'], [640, 600, '#FFC83D'], [1050, 602, '#FF6B57'], [1410, 604, '#FFC83D']].forEach(f => { s += `<circle cx="${f[0]}" cy="${f[1]}" r="5" fill="${f[2]}"/><circle cx="${f[0] + 12}" cy="${f[1] + 4}" r="4" fill="${f[2]}" opacity=".8"/>`; });
    return s + '</g>';
  }

  // ---------------------------------------------------------------- calle, plaza y autos
  function farolIso(x, y, s) {
    s = s || 1;
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="16" ry="5" fill="#1E1830" opacity=".16"/>
      <rect x="-5" y="-98" width="10" height="100" rx="5" fill="#58658C"/><rect x="-11" y="-10" width="22" height="10" rx="5" fill="#44507A"/>
      <rect x="-13" y="-122" width="26" height="30" rx="9" fill="#FFF1BE" stroke="#58658C" stroke-width="4"/><path d="M-16 -122 H16 L10 -134 H-10 Z" fill="#58658C"/><circle cx="0" cy="-140" r="4" fill="#58658C"/>
      <path d="M-4 -116 H4" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round" opacity=".9"/></g>`;
  }
  function bancoIso(x, y, s, col, col2) {
    s = s || 1; col = col || '#FF9F43'; col2 = col2 || '#E07C22';
    return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="3" rx="48" ry="8" fill="#1E1830" opacity=".15"/>
      <rect x="-34" y="-22" width="9" height="24" rx="4" fill="#58658C"/><rect x="25" y="-22" width="9" height="24" rx="4" fill="#58658C"/>
      <rect x="-42" y="-64" width="84" height="10" rx="5" fill="${col}"/><rect x="-42" y="-50" width="84" height="10" rx="5" fill="${col}"/>
      <rect x="-44" y="-66" width="8" height="46" rx="4" fill="${col2}"/><rect x="36" y="-66" width="8" height="46" rx="4" fill="${col2}"/>
      <rect x="-42" y="-30" width="84" height="14" rx="6" fill="${col2}"/><rect x="-42" y="-37" width="84" height="14" rx="6" fill="${col}"/></g>`;
  }
  function estanqueIso(x, y, s, col) {
    s = s || 1; col = col || '#FFE08A';
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="0" rx="112" ry="30" fill="#D9C4A3"/><ellipse cx="0" cy="-3" rx="108" ry="27" fill="#FFF1D9"/>
      <ellipse cx="0" cy="-4" rx="94" ry="21" fill="#5AB8F0"/><ellipse cx="-22" cy="-8" rx="52" ry="9" fill="#8FD7F2" opacity=".75"/>
      <ellipse cx="44" cy="3" rx="22" ry="10" fill="#74C365"/><circle cx="38" cy="1" r="7" fill="#FF8FB8"/><circle cx="50" cy="4" r="5" fill="#FFF7E8"/>
      <g transform="translate(-34 -12)"><ellipse cx="0" cy="0" rx="16" ry="10" fill="${col}"/><circle cx="11" cy="-10" r="8" fill="${col}"/><path d="M18 -10 L27 -7 L18 -4 Z" fill="#FF9F43"/><circle cx="13" cy="-12" r="1.8" fill="#2E2545"/><path d="M-8 2 q8 5 16 0" stroke="#E0A31C" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(14 -14) scale(.72)"><ellipse cx="0" cy="0" rx="16" ry="10" fill="#FFF7E8"/><circle cx="11" cy="-10" r="8" fill="#FFF7E8"/><path d="M18 -10 L27 -7 L18 -4 Z" fill="#FF9F43"/><circle cx="13" cy="-12" r="1.8" fill="#2E2545"/></g>
      <g fill="#57B85C"><ellipse cx="-66" cy="-10" rx="12" ry="6"/><ellipse cx="68" cy="-12" rx="10" ry="5"/></g></g>`;
  }
  function canteroIso(x, y, w, col) {
    w = w || 120; col = col || '#FF8FB8';
    let s = `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="4" rx="${w / 2 + 4}" ry="8" fill="#1E1830" opacity=".12"/><rect x="${-w / 2}" y="-16" width="${w}" height="20" rx="10" fill="#C9965C"/><rect x="${-w / 2 + 4}" y="-22" width="${w - 8}" height="14" rx="7" fill="#6FCB6A"/>`;
    const n = Math.max(3, Math.round(w / 26));
    for (let i = 0; i < n; i++) { const fx = -w / 2 + 14 + i * ((w - 28) / (n - 1)); s += `<circle cx="${fx.toFixed(1)}" cy="-27" r="6.5" fill="${i % 2 ? '#FFC83D' : col}"/><circle cx="${fx.toFixed(1)}" cy="-27" r="2.6" fill="#FFF7E8"/>`; }
    return s + '</g>';
  }
  function autoIso(col, col2) {
    return `<ellipse cx="0" cy="4" rx="50" ry="8" fill="#1E1830" opacity=".18"/>
      <path d="M-32 -30 Q-26 -52 -6 -54 H14 Q34 -52 38 -30 Z" fill="${col}"/>
      <path d="M-24 -33 Q-20 -47 -8 -48 H-3 V-33 Z" fill="#CFF1F3"/><path d="M5 -48 H13 Q26 -46 30 -33 H5 Z" fill="#CFF1F3"/>
      <rect x="-48" y="-34" width="96" height="26" rx="12" fill="${col}"/>
      <rect x="-48" y="-15" width="96" height="8" rx="4" fill="${col2}"/>
      <circle cx="38" cy="-24" r="5.5" fill="#FFE08A"/><circle cx="-40" cy="-24" r="4" fill="#FF6B57"/>
      <path d="M-32 -28 H32" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round" opacity=".6"/>
      <circle cx="-26" cy="-6" r="11" fill="#2E2545"/><circle cx="-26" cy="-6" r="5" fill="#C9CEDC"/>
      <circle cx="26" cy="-6" r="11" fill="#2E2545"/><circle cx="26" cy="-6" r="5" fill="#C9CEDC"/>`;
  }

  // ---------------------------------------------------------------- ambiente vivo: vecinos, mascotas, pájaros y mariposas
  function vecinoIso(o) {
    const piel = o.piel || '#F9C9A2', pelo = o.pelo || '#5B3A29', ropa = o.ropa || '#FF8FB8', pant = o.pant || '#5AB8F0', zapatos = o.zapatos || '#2E2545';
    let peloHTML = '';
    if (o.estilo === 'corta') peloHTML = `<path d="M-14 -56 Q-14 -72 0 -72 Q14 -72 14 -56 Q6 -64 -14 -56 Z" fill="${pelo}"/>`;
    else if (o.estilo === 'rodete') peloHTML = `<path d="M-15 -54 Q-16 -72 0 -72 Q16 -72 15 -54 Q0 -66 -15 -54 Z" fill="${pelo}"/><circle cx="0" cy="-74" r="7" fill="${pelo}"/>`;
    else if (o.estilo === 'larga') peloHTML = `<path d="M-15 -54 Q-16 -72 0 -72 Q16 -72 15 -54 L14 -38 Q8 -48 6 -56 Q-4 -50 -15 -38 Z" fill="${pelo}"/>`;
    else if (o.estilo === 'gorra') peloHTML = `<path d="M-14 -58 Q-14 -72 0 -72 Q14 -72 14 -58 Z" fill="${pelo}"/><path d="M-16 -58 Q0 -66 18 -58 L26 -54 Q18 -50 12 -52 L-16 -52 Z" fill="${o.gorra || '#FF6B57'}"/>`;
    else if (o.estilo === 'abuelo') peloHTML = `<path d="M-14 -56 Q-12 -68 -4 -68 Q-8 -62 -10 -54 Z M14 -56 Q12 -68 4 -68 Q8 -62 10 -54 Z" fill="${pelo}"/><path d="M-7 -47 Q0 -43 7 -47" stroke="${pelo}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    const dress = !!o.vestido;
    return `<g><ellipse cx="0" cy="2" rx="16" ry="5" fill="#1E1830" opacity=".16"/>
      <g class="ped-pierna ped-pierna-a"><rect x="-8" y="-22" width="7" height="19" rx="3.5" fill="${dress ? piel : pant}"/><ellipse cx="-4.5" cy="-3" rx="6" ry="3.5" fill="${zapatos}"/></g>
      <g class="ped-pierna ped-pierna-b"><rect x="2" y="-22" width="7" height="19" rx="3.5" fill="${dress ? piel : pant}"/><ellipse cx="5.5" cy="-3" rx="6" ry="3.5" fill="${zapatos}"/></g>
      <g class="ped-cuerpo">
        ${dress ? `<path d="M-11 -46 L11 -46 L17 -18 L-17 -18 Z" fill="${ropa}"/><rect x="-10" y="-48" width="20" height="14" rx="7" fill="${ropa}"/>` : `<rect x="-12" y="-48" width="24" height="28" rx="9" fill="${ropa}"/><rect x="-15" y="-44" width="8" height="18" rx="4" fill="${ropa}"/><rect x="7" y="-44" width="8" height="18" rx="4" fill="${ropa}"/>`}
        <circle cx="-14" cy="-28" r="4.5" fill="${piel}"/><circle cx="14" cy="-28" r="4.5" fill="${piel}"/>
        <circle cx="0" cy="-56" r="14.5" fill="${piel}"/>
        ${peloHTML}
        <circle cx="-5" cy="-56" r="1.9" fill="#2B2233"/><circle cx="6" cy="-56" r="1.9" fill="#2B2233"/>
        <path d="M-3 -48 Q1.5 -44 6 -48" stroke="#7A3342" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <circle cx="-9.5" cy="-50" r="2.4" fill="#FF6F95" opacity=".55"/><circle cx="10.5" cy="-50" r="2.4" fill="#FF6F95" opacity=".55"/>
      </g></g>`;
  }
  function perritoIso(col, col2) {
    col = col || '#E7B07A'; col2 = col2 || '#B9793F';
    return `<g><ellipse cx="0" cy="2" rx="20" ry="5" fill="#1E1830" opacity=".15"/>
      <g class="ped-cola"><path d="M-15 -22 Q-30 -30 -26 -44" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
      <g class="ped-pierna ped-pierna-a"><rect x="-13" y="-16" width="6" height="16" rx="3" fill="${col2}"/></g>
      <g class="ped-pierna ped-pierna-b"><rect x="8" y="-16" width="6" height="16" rx="3" fill="${col2}"/></g>
      <g class="ped-cuerpo">
        <rect x="-17" y="-32" width="36" height="21" rx="10" fill="${col}"/>
        <circle cx="16" cy="-36" r="12" fill="${col}"/><ellipse cx="27" cy="-33" rx="7" ry="5" fill="#FFE9CF"/>
        <path d="M8 -44 L10 -58 L18 -47 Z" fill="${col2}"/><path d="M18 -46 L24 -58 L27 -43 Z" fill="${col2}"/>
        <circle cx="14" cy="-38" r="2" fill="#2B2233"/><circle cx="14.6" cy="-38.7" r=".7" fill="#fff"/><circle cx="24" cy="-38" r="2" fill="#2B2233"/>
        <ellipse cx="34" cy="-34" rx="3.5" ry="2.8" fill="#2B2233"/>
        <path d="M26 -24 Q30 -20 34 -24" stroke="#FF6B57" stroke-width="4" fill="none" stroke-linecap="round"/>
      </g></g>`;
  }
  function gatitoIso(col, col2) {
    col = col || '#C9CEDC'; col2 = col2 || '#9AA2B6';
    return `<g><ellipse cx="0" cy="2" rx="16" ry="4.5" fill="#1E1830" opacity=".15"/>
      <g class="ped-cola"><path d="M-12 -18 Q-26 -22 -24 -36" stroke="${col}" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>
      <g class="ped-pierna ped-pierna-a"><rect x="-10" y="-12" width="5" height="12" rx="2.5" fill="${col2}"/></g>
      <g class="ped-pierna ped-pierna-b"><rect x="6" y="-12" width="5" height="12" rx="2.5" fill="${col2}"/></g>
      <g class="ped-cuerpo"><rect x="-13" y="-26" width="28" height="17" rx="8.5" fill="${col}"/>
        <circle cx="13" cy="-28" r="10" fill="${col}"/><path d="M5 -34 L7 -44 L12 -36 Z" fill="${col}"/><path d="M13 -36 L18 -44 L21 -33 Z" fill="${col}"/>
        <circle cx="10" cy="-29" r="1.7" fill="#2B2233"/><circle cx="18" cy="-29" r="1.7" fill="#2B2233"/><path d="M12 -25 Q14 -23 16 -25" stroke="#7A3342" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M21 -27 L35 -31 M21 -23 L34 -19" stroke="${col2}" stroke-width="1.6" opacity=".8"/></g></g>`;
  }
  function pajaroIso(col) {
    col = col || '#58658C';
    return `<g class="pajaro-alas"><path d="M-13 -2 Q-7 -12 0 0 Q7 -12 13 -2" stroke="${col}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="1" r="3" fill="${col}"/></g>`;
  }
  function mariposaIso(col, col2) {
    col = col || '#FF8FB8'; col2 = col2 || '#FFC83D';
    return `<g class="mariposa-alas"><path d="M0 0 C-14 -16 -26 -8 -20 4 C-16 12 -6 8 0 2 Z" fill="${col}"/><path d="M0 0 C14 -16 26 -8 20 4 C16 12 6 8 0 2 Z" fill="${col}"/><path d="M0 2 C-10 8 -18 16 -10 18 C-4 18 -1 10 0 4 Z" fill="${col2}"/><path d="M0 2 C10 8 18 16 10 18 C4 18 1 10 0 4 Z" fill="${col2}"/><ellipse cx="0" cy="2" rx="2.2" ry="7" fill="#3B3350"/><path d="M-1 -4 Q-6 -12 -9 -11 M1 -4 Q6 -12 9 -11" stroke="#3B3350" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
  }

  function html() {
    const L = 9600;
    // ondas periódicas cada 1600 px (L es múltiplo de 1600 → el mundo cierra al dar la vuelta)
    const olas = (y) => { let o = ''; for (let k = 2; k <= L / 800; k++) o += ` T${k * 800} ${y}`; return o; };
    const olasFin = (y) => { let o = ''; for (let k = L / 800 - 2; k >= 1; k--) o += ` T${k * 800} ${y}`; return o; };
    // baldosas rombales (patrón periódico cada 128 px → sin costura al dar la vuelta)
    let losas = '';
    for (let r = 0; r < 4; r++) {
      const cy = 652 + r * 36;
      for (let c = -1; c < L / 128 + 1; c++) {
        const cx = c * 128 + (r % 2 ? 64 : 0);
        const relleno = (r + c) % 3 === 0 ? 'fill="#93DA88" opacity=".45"' : 'fill="none"';
        losas += `<path d="M${cx} ${cy - 20} L${cx + 64} ${cy} L${cx} ${cy + 20} L${cx - 64} ${cy} Z" ${relleno} stroke="#7ACC6E" stroke-width="4" opacity=".5"/>`;
      }
    }
    return `
      <path d="M0 604 Q400 566 800 604${olas(604)} L${L} 604 L${L} 900 L0 900 Z" fill="#A8E39A"/>
      <path d="M0 646 Q400 612 800 646${olas(646)} L${L} 646 L${L} 900 L0 900 Z" fill="#8CD47F"/>
      ${losas}
      <path d="M0 744 Q400 726 800 744${olas(744)} L${L} 744 L${L} 864 L0 864 Z" fill="#FFE7C5"/>
      <path d="M0 744 Q400 726 800 744${olas(744)}" fill="none" stroke="#E9C79F" stroke-width="5"/>
      <path d="M0 798 Q400 780 800 798${olas(798)} L${L} 798 L${L} 864 L0 864 Z" fill="#7E90B8"/>
      <path d="M0 800 Q400 782 800 800${olas(800)}" fill="none" stroke="#D9B68C" stroke-width="7" opacity=".55"/>
      <path d="M0 803 Q400 785 800 803${olas(803)}" fill="none" stroke="#FFF7E8" stroke-width="3.5" opacity=".8"/>
      <g fill="#FFF7E8" opacity=".82">${Array.from({ length: L / 160 }, (_, k) => `<rect x="${24 + k * 160}" y="815" width="78" height="6" rx="3"/>`).join('')}</g>
      ${[180, 580, 1150, 1740, 2340, 3090, 3560, 4250, 4880, 5400, 5980, 6540, 7120, 7720, 8300, 8920].map(cx => `<g transform="translate(${cx} 800) skewX(-12)" fill="#FFF7E8" opacity=".9">${[0, 1, 2, 3, 4].map(i => `<rect x="${-30 + i * 15}" y="4" width="8" height="46" rx="3"/>`).join('')}</g>`).join('')}
      <path d="M0 860 Q400 842 800 860${olas(860)} L${L} 860 L${L} 900 L0 900 Z" fill="#8CD47F"/>
      ${arbolIso(690, 766, 1.05, '#57B85C')}${arbolIso(1264, 752, 0.95, '#4BAE52')}${arbolIso(1850, 768, 1.05, '#57B85C')}${arbolIso(2440, 760, 0.95, '#4BAE52')}${arbolIso(3010, 790, 1.0, '#57B85C')}${arbolIso(3680, 792, 1.05, '#4BAE52')}${arbolIso(4380, 790, 1.0, '#57B85C')}
      ${arbolIso(5500, 768, 1.0, '#57B85C')}${arbolIso(6060, 760, 0.95, '#4BAE52')}${arbolIso(6640, 790, 1.0, '#57B85C')}${arbolIso(7230, 766, 0.95, '#4BAE52')}${arbolIso(7810, 790, 1.0, '#57B85C')}${arbolIso(8400, 764, 1.0, '#4BAE52')}${arbolIso(9000, 790, 0.95, '#57B85C')}
      ${isoCasa()}${isoSalon()}${isoHeladeria()}${isoEscuela()}${isoHospital()}${isoSuper()}${isoBiblioteca()}${isoPolicia()}${isoBanco()}${isoGasolinera()}${isoMinimercado()}${isoAlmacen()}${isoCentro()}${isoTienda()}${isoComida()}
      ${fuenteIso(9260, 796)}
      <g class="autos-barrio">
        <g class="auto-viaja auto-a"><g transform="translate(0 827) scale(.64)">${autoIso('#FF6B57', '#C8432F')}</g></g>
        <g class="auto-viaja auto-b"><g transform="translate(0 829) scale(.68)">${autoIso('#FFC83D', '#D69C14')}</g></g>
        <g class="auto-viaja auto-izq auto-c"><g transform="translate(0 846) scale(-.66 .66)">${autoIso('#5AB8F0', '#2F8FD0')}</g></g>
        <g class="auto-viaja auto-izq auto-d"><g transform="translate(0 844) scale(-.62 .62)">${autoIso('#74C365', '#57A44A')}</g></g>
      </g>
      <g class="peatones-barrio">
        <g class="ped-viaja ped-a"><g transform="translate(0 794)">${vecinoIso({ piel: '#F9C9A2', pelo: '#FF7FB0', estilo: 'larga', ropa: '#FF8FB8', zapatos: '#FFF7E8' })}</g></g>
        <g class="ped-viaja ped-b"><g transform="translate(0 793) scale(.94)">${vecinoIso({ piel: '#C98B5E', pelo: '#2E2545', estilo: 'gorra', gorra: '#5AB8F0', ropa: '#FFC83D', pant: '#2EC4B6', zapatos: '#FFF7E8' })}</g></g>
        <g class="ped-vuelve ped-c"><g transform="translate(0 795) scale(-.95 .95)">${vecinoIso({ piel: '#F3DCC0', pelo: '#C9C2E0', estilo: 'rodete', vestido: true, ropa: '#74C365', zapatos: '#8A6BE0' })}</g></g>
        <g class="ped-vuelve ped-d"><g transform="translate(0 794) scale(-.96 .96)">${vecinoIso({ piel: '#E7B58A', pelo: '#FFF7E8', estilo: 'abuelo', ropa: '#FF9F43', pant: '#58658C', zapatos: '#3B3350' })}</g></g>
        <g class="ped-viaja ped-e"><g transform="translate(0 797)">${perritoIso('#E7B07A', '#B9793F')}</g></g>
        <g class="ped-vuelve ped-f"><g transform="translate(0 796) scale(-.95 .95)">${gatitoIso('#C9CEDC', '#9AA2B6')}</g></g>
      </g>
      <g class="plaza-barrio">
        ${[760, 1370, 2000, 2520, 2880, 3760, 4700, 5340, 5920, 6480, 7060, 7660, 8240, 8820].map(x => farolIso(x, 880, 1)).join('')}
        ${[[820, '#FF9F43', '#E07C22'], [1405, '#FF8FB8', '#E36C98'], [3845, '#8A6BE0', '#6648BF'], [5000, '#2EC4B6', '#178F84'], [6700, '#FF9F43', '#E07C22'], [9040, '#FF8FB8', '#E36C98']].map(b => bancoIso(b[0], 881, 0.9, b[1], b[2])).join('')}
        ${estanqueIso(1880, 876, 0.82, '#FFE08A')}${estanqueIso(6070, 876, 0.82, '#FFF7E8')}${estanqueIso(9480, 876, 0.82, '#FFE08A')}
        ${[[150, 130, '#FF8FB8'], [2280, 140, '#FFC83D'], [3430, 130, '#FF8FB8'], [5180, 130, '#B9A2F2'], [6820, 130, '#FFC83D'], [8640, 130, '#FF8FB8']].map(c2 => canteroIso(c2[0], 886, c2[1], c2[2])).join('')}
        ${[[70, 890, '#FFC83D'], [420, 890, '#FF8FB8'], [1240, 888, '#FFC83D'], [1560, 890, '#B9A2F2'], [1700, 890, '#FF8FB8'], [2120, 890, '#FFC83D'], [2630, 888, '#FF8FB8'], [2950, 890, '#FFC83D'], [3260, 890, '#B9A2F2'], [3650, 888, '#FF8FB8'], [4050, 890, '#FFC83D'], [4530, 890, '#FF8FB8'], [5100, 890, '#FFC83D'], [5580, 888, '#FF8FB8'], [5860, 890, '#FFC83D'], [6400, 890, '#B9A2F2'], [6900, 888, '#FF8FB8'], [7320, 890, '#FFC83D'], [7880, 890, '#FF8FB8'], [8480, 888, '#FFC83D'], [8760, 890, '#B9A2F2'], [9120, 890, '#FF8FB8'], [9330, 890, '#FFC83D']].map(m => matita(m[0], m[1], m[2])).join('')}
      </g>
      <g class="pajaros-barrio" pointer-events="none">
        <g class="pajaro-viaja pajaro-a"><g transform="translate(0 178)">${pajaroIso('#58658C')}</g></g>
        <g class="pajaro-viaja pajaro-b"><g transform="translate(0 228) scale(.8)">${pajaroIso('#FF6B9E')}</g></g>
        <g class="pajaro-vuelve pajaro-c"><g transform="translate(0 204) scale(-.9 .9)">${pajaroIso('#8A6BE0')}</g></g>
        <g class="pajaro-viaja pajaro-d"><g transform="translate(0 286) scale(.72)">${pajaroIso('#E0A31C')}</g></g>
      </g>
      <g class="mariposas-barrio" pointer-events="none">
        <g class="mariposa-viaja mariposa-a"><g transform="translate(0 846)"><g class="mariposa-flota">${mariposaIso('#FF8FB8', '#FFC83D')}</g></g></g>
        <g class="mariposa-vuelve mariposa-b"><g transform="translate(0 856) scale(-.85 .85)"><g class="mariposa-flota" style="animation-delay:-.8s">${mariposaIso('#5AB8F0', '#FFF7E8')}</g></g></g>
        <g class="mariposa-viaja mariposa-c"><g transform="translate(0 862) scale(.9)"><g class="mariposa-flota" style="animation-delay:-1.5s">${mariposaIso('#8A6BE0', '#FFE08A')}</g></g></g>
        <g class="mariposa-vuelve mariposa-d"><g transform="translate(0 850) scale(-.8 .8)"><g class="mariposa-flota" style="animation-delay:-.4s">${mariposaIso('#FFC83D', '#FF6B57')}</g></g></g>
      </g>
      <g transform="translate(1000 878)"><circle cx="0" cy="0" r="28" fill="#57B85C"/><circle cx="42" cy="8" r="22" fill="#6FCB6A"/><circle cx="-32" cy="10" r="18" fill="#6FCB6A"/><circle cx="-6" cy="-13" r="9" fill="#FF8FB8"/><circle cx="-6" cy="-13" r="3.5" fill="#FFE08A"/></g>
      <g class="crew-hub">${''}</g>
      <g data-gato-hub="1" role="button" tabindex="0" aria-label="Acariciar al gatito">${A.gatito(1290, 884, 0.92)}</g>`;
  }

  CC.BarrioIso = { html, skyline, colinas, fichasCrew: null };
})();
