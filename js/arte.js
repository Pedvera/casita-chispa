/* Violeta's World — Arte original dibujado con SVG (sin recursos externos) */
(function () {
  'use strict';

  const CC = (window.CC = window.CC || {});

  // ---------------------------------------------------------------- utilidades de color
  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgb2hex(r, g, b) {
    const c = v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  }
  function mezcla(a, b, t) {
    const A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  const oscurecer = (h, t) => mezcla(h, '#1a1026', t);
  const aclarar = (h, t) => mezcla(h, '#ffffff', t);

  // ---------------------------------------------------------------- paletas
  const COLORES = {
    tinta: '#2E2545',
    crema: '#FFF7E8',
    cremaOsc: '#EAD9BC',
    blanco: '#FFFDF8',
    coral: '#FF6B57',
    coralOsc: '#DE4F3D',
    rosa: '#FF8FB8',
    rosaOsc: '#E36C98',
    amarillo: '#FFC83D',
    amarilloOsc: '#E0A620',
    turquesa: '#2EC4B6',
    turquesaOsc: '#1FA598',
    cielo: '#7CCBF2',
    azul: '#5AB8F0',
    uva: '#8A6BE0',
    verde: '#74C365',
    verdeOsc: '#57A44A',
    naranja: '#FF9F43',
    durazno: '#FFD9B8',
    menta: '#CDEFE3',
    rojo: '#E8505B',
  };

  const PIELES = [
    { base: '#FFE2C9', sombra: '#F0C3A2' },
    { base: '#F9C9A2', sombra: '#E4A87D' },
    { base: '#EFA97B', sombra: '#D4885B' },
    { base: '#CF8D60', sombra: '#AF6F46' },
    { base: '#9C6644', sombra: '#7E4E32' },
    { base: '#6E4630', sombra: '#573523' },
  ];

  const PELOS = [
    { nombre: 'Negro', base: '#2E2739', luz: '#4C425E' },
    { nombre: 'Castaño', base: '#6E4527', luz: '#96643C' },
    { nombre: 'Cobrizo', base: '#D65A2E', luz: '#F27F52' },
    { nombre: 'Rubio', base: '#F6C64F', luz: '#FFE08A' },
    { nombre: 'Rosa', base: '#FF7FB0', luz: '#FFA9CC' },
    { nombre: 'Turquesa', base: '#2BB8AE', luz: '#63DCD3' },
    { nombre: 'Violeta', base: '#8A6BE0', luz: '#AE97F2' },
    { nombre: 'Lila', base: '#E9E2F7', luz: '#FFFFFF' },
  ].map((p, i) => Object.assign(p, { sombra: oscurecer(p.base, 0.24), clave: ['negro', 'castano', 'cobrizo', 'rubio', 'rosa', 'turquesa', 'violeta', 'lila'][i] || ('p' + i) }));

  // Los 8 primeros colores son los originales (siempre disponibles); los nuevos se canjean en la Tienda.
  const ROPAS = [
    { nombre: 'Coral', clave: 'coral', base: '#FF6B57', sombra: '#DB4B39', luz: '#FF9384' },
    { nombre: 'Amarillo', clave: 'amarillo', base: '#FFC83D', sombra: '#E0A31C', luz: '#FFDE7E' },
    { nombre: 'Turquesa', clave: 'turquesa', base: '#2EC4B6', sombra: '#1B9F93', luz: '#6FDCD2' },
    { nombre: 'Azul', clave: 'azul', base: '#5AB8F0', sombra: '#3694CF', luz: '#8DD2F7' },
    { nombre: 'Uva', clave: 'uva', base: '#8A6BE0', sombra: '#6648BF', luz: '#B09AF0' },
    { nombre: 'Rosa', clave: 'rosa', base: '#FF8FB8', sombra: '#DD6894', luz: '#FFB6D2' },
    { nombre: 'Verde', clave: 'verde', base: '#74C365', sombra: '#529F45', luz: '#9FDB92' },
    { nombre: 'Naranja', clave: 'naranja', base: '#FF9F43', sombra: '#DE7D21', luz: '#FFBE7D' },
    { nombre: 'Fucsia neón', clave: 'fucsia', base: '#FF2E9A', sombra: '#C2146E', luz: '#FF8ACB' },
    { nombre: 'Dorado', clave: 'dorado', base: '#F2C230', sombra: '#C29112', luz: '#FFE58A' },
    { nombre: 'Plateado', clave: 'plateado', base: '#C9D2E0', sombra: '#94A1B8', luz: '#F0F4FA' },
    { nombre: 'Negro', clave: 'negro', base: '#332B40', sombra: '#1E1828', luz: '#6A5E80' },
  ];

  // Los 8 primeros peinados, estilos, extras y colores de pelo son originales; los agregados al final se canjean.
  const ESTILOS_PELO = ['bob', 'coletas', 'mono', 'rizado', 'corto', 'largo', 'chongos', 'trenzas', 'coletaAlta', 'ondas'];
  const NOMBRES_PELO = ['Bob', 'Coletas', 'Moño', 'Rizos', 'Corto', 'Largo', 'Chongos', 'Trenzas', 'Coleta alta', 'Ondas'];
  const ESTILOS_ROPA = ['camiseta', 'vestido', 'overol', 'pijama', 'superheroe', 'brujita', 'deportivo', 'chaqueta', 'princesa', 'astronauta'];
  const NOMBRES_ROPA = ['Camiseta', 'Vestido', 'Overol', 'Pijama', 'Superhéroe', 'Brujita', 'Deportivo', 'Chaqueta', 'Princesa', 'Astronauta'];
  const EXTRAS = ['ninguno', 'corona', 'lazo', 'flor', 'gafas', 'gafasSol', 'orejasGato', 'estrellas', 'unicornio', 'gorroNavidad', 'gorroBruja', 'antifaz', 'auriculares', 'vincha', 'coronaFlores'];
  const NOMBRES_EXTRAS = ['Ninguno', 'Corona', 'Lazo', 'Flor', 'Gafas', 'Gafas de sol', 'Orejas de gato', 'Estrellas', 'Unicornio', 'Gorro navideño', 'Gorro de bruja', 'Antifaz', 'Auriculares', 'Vincha', 'Corona de flores'];
  const CARAS = ['feliz', 'risa', 'guino', 'sorpresa', 'lengua', 'enamorado'];
  const NOMBRES_CARAS = ['Feliz', 'Risa', 'Guiño', 'Sorpresa', 'Lengua', 'Enamorada'];

  const CREW_INICIAL = [
    { id: 'lia', nombre: 'Lía', piel: 1, pelo: 0, colorPelo: 4, ropa: 0, estiloRopa: 'vestido', extra: 'lazo', cara: 'feliz' },
    { id: 'mateo', nombre: 'Mateo', piel: 3, pelo: 4, colorPelo: 0, ropa: 2, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'risa' },
    { id: 'sofi', nombre: 'Sofi', piel: 0, pelo: 3, colorPelo: 3, ropa: 5, estiloRopa: 'vestido', extra: 'flor', cara: 'feliz' },
    { id: 'teo', nombre: 'Teo', piel: 4, pelo: 6, colorPelo: 1, ropa: 1, estiloRopa: 'overol', extra: 'ninguno', cara: 'guino' },
  ];

  // ---------------------------------------------------------------- piezas de cabeza
  const PELO_ATRAS = {
    bob: p => `<path d="M32 128 C18 -16 222 -16 208 128 L211 184 C213 204 194 214 174 208 L66 208 C46 214 27 204 29 184 Z" fill="${p.base}"/>`,
    coletas: p => `
      <g transform="rotate(-16 34 130)">
        <ellipse cx="18" cy="168" rx="27" ry="54" fill="${p.base}"/>
        <path d="M10 140 Q3 170 14 200" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".65"/>
      </g>
      <g transform="rotate(16 206 130)">
        <ellipse cx="222" cy="168" rx="27" ry="54" fill="${p.base}"/>
        <path d="M230 140 Q237 170 226 200" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".65"/>
      </g>
      <ellipse cx="40" cy="115" rx="12" ry="15" fill="#FFC83D" transform="rotate(-24 40 115)"/>
      <ellipse cx="200" cy="115" rx="12" ry="15" fill="#FFC83D" transform="rotate(24 200 115)"/>
      <path d="M34 116 L46 112 M206 116 L194 112" stroke="#E0A31C" stroke-width="5" stroke-linecap="round"/>`,
    mono: p => `
      <circle cx="120" cy="24" r="35" fill="${p.base}"/>
      <path d="M96 26 Q112 4 142 16" stroke="${p.sombra}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>
      <path d="M100 44 Q118 28 142 36" stroke="${p.luz}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`,
    rizado: p => {
      const cs = [[44, 96, 30], [34, 134, 25], [60, 64, 30], [98, 44, 32], [146, 40, 31], [188, 56, 30], [208, 94, 30], [218, 136, 25], [192, 160, 22], [46, 164, 22]];
      return cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${p.base}"/>`).join('') +
        `<path d="M40 100 q8 -12 20 -8 M124 34 q14 -8 24 2 M190 60 q10 4 10 16 M196 160 q8 -6 14 0" stroke="${p.luz}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`;
    },
    corto: p => '',
    largo: p => `
      <path d="M28 128 C14 -16 226 -16 212 128 L228 256 C234 284 224 306 206 302 C196 320 174 322 162 306 C150 326 128 326 116 308 C104 326 82 326 70 308 C58 322 38 322 28 304 C10 308 -2 288 6 258 Z" fill="${p.base}"/>
      <path d="M32 236 Q22 270 32 296 M208 236 Q218 270 208 296" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>`,
    chongos: p => `
      <circle cx="56" cy="42" r="33" fill="${p.base}"/>
      <circle cx="184" cy="42" r="33" fill="${p.base}"/>
      <path d="M36 46 Q46 22 70 26" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".65"/>
      <path d="M164 46 Q174 22 198 26" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".65"/>
      <path d="M40 56 Q50 40 66 42 M180 56 Q190 40 206 42" stroke="${p.sombra}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".45"/>`,
    trenzas: p => {
      const lado = dir => {
        const x0 = dir < 0 ? 30 : 210;
        let s = '';
        const seg = [[0, 158, 21, 25], [-4, 194, 20, 24], [-2, 230, 19, 23], [-5, 264, 18, 22], [-2, 296, 16, 20]];
        seg.forEach((c, i) => {
          const x = x0 + c[0] * (dir < 0 ? 1 : -1);
          s += `<ellipse cx="${x}" cy="${c[1]}" rx="${c[2]}" ry="${c[3]}" fill="${i % 2 ? p.sombra : p.base}"/>`;
          s += `<path d="M${x - 8} ${c[1] - 4} q6 10 14 6" stroke="${p.luz}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>`;
        });
        s += `<circle cx="${x0 - 2 * dir}" cy="322" r="10" fill="${p.base}"/>`;
        s += `<ellipse cx="${x0 - 4 * dir}" cy="340" rx="13" ry="18" fill="${p.base}"/>`;
        return s;
      };
      return lado(-1) + lado(1);
    },
    coletaAlta: p => `
      <path d="M142 30 C196 2 250 40 242 104 C236 160 214 204 190 232 C198 188 206 140 196 98 C188 62 170 44 142 44 Z" fill="${p.base}"/>
      <path d="M188 70 Q214 110 200 168 M176 60 Q202 92 214 128" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>
      <path d="M196 40 Q218 60 222 88" stroke="${p.sombra}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".4"/>`,
    ondas: p => `
      <path d="M28 128 C14 -16 226 -16 212 128 C228 174 246 212 234 258 C228 292 202 300 186 276 C178 304 152 318 134 300 C124 326 102 326 94 302 C76 320 50 308 44 278 C30 300 6 288 8 254 C2 212 18 174 28 128 Z" fill="${p.base}"/>
      <path d="M36 196 Q22 238 46 266 M204 196 Q218 238 194 266 M76 236 Q66 270 92 288 M164 236 Q174 270 148 288" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>
      <path d="M28 170 Q20 206 30 236 M212 170 Q220 206 210 236" stroke="${p.sombra}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".4"/>`,
  };

  const DOMO = 'M34 128 C18 -16 222 -16 206 128';
  const FLEQUILLO = 'L200 104 C186 115 174 115 162 102 C150 115 134 115 122 102 C110 115 94 115 82 102 C70 115 56 115 44 104 Z';
  const PELO_FRENTE = {
    bob: p => `
      <path d="${DOMO} ${FLEQUILLO}" fill="${p.base}"/>
      <path d="M72 60 Q100 36 142 42" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
    coletas: p => `
      <path d="${DOMO} C196 100 180 82 152 74 C120 62 82 72 58 94 C48 104 40 116 34 128 Z" fill="${p.base}"/>
      <path d="M74 68 Q104 44 144 48" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
    mono: p => `
      <path d="${DOMO} C196 100 180 82 152 74 C120 62 82 72 58 94 C48 104 40 116 34 128 Z" fill="${p.base}"/>
      <path d="M74 68 Q104 44 144 48" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
    rizado: p => {
      const cs = [[56, 86, 24], [86, 62, 26], [122, 54, 26], [158, 62, 26], [188, 86, 24]];
      return cs.map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${p.base}"/>`).join('') +
        `<path d="M46 88 q4 -12 16 -12 M80 68 q6 -12 18 -12 M116 60 q8 -12 20 -8 M152 68 q10 -8 20 0 M180 88 q10 -2 14 8" stroke="${p.luz}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`;
    },
    corto: p => `
      <path d="M34 126 C20 18 82 6 116 24 C132 32 144 40 160 32 C180 22 204 34 206 62 C209 84 208 106 206 126 C196 106 178 96 152 92 C122 86 86 92 58 108 C48 113 40 118 34 126 Z" fill="${p.base}"/>
      <path d="M58 76 Q80 46 114 46" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M148 36 C164 34 178 42 182 56 M86 42 Q98 32 110 36" stroke="${p.sombra}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>`,
    largo: p => `
      <path d="M40 104 C28 140 24 190 34 228 C40 242 58 242 62 228 C54 190 56 146 68 112 Z" fill="${p.base}"/>
      <path d="M200 104 C212 140 216 190 206 228 C200 242 182 242 178 228 C186 190 184 146 172 112 Z" fill="${p.base}"/>
      <path d="M40 150 Q34 182 42 212 M200 150 Q206 182 198 212" stroke="${p.luz}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M120 20 C82 20 40 50 34 128 C42 112 54 102 68 96 C88 86 106 72 120 52 Z" fill="${p.base}"/>
      <path d="M120 20 C158 20 200 50 206 128 C198 112 186 102 172 96 C152 86 134 72 120 52 Z" fill="${p.base}"/>
      <path d="M56 84 Q74 58 102 46 M184 84 Q166 52 138 46" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>`,
    chongos: p => `
      <path d="${DOMO} ${FLEQUILLO}" fill="${p.base}"/>
      <path d="M72 60 Q100 36 142 42" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
    trenzas: p => `
      <path d="${DOMO} ${FLEQUILLO}" fill="${p.base}"/>
      <path d="M72 60 Q100 36 142 42" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
    coletaAlta: p => `
      <path d="${DOMO} C196 100 180 82 152 74 C120 62 82 72 58 94 C48 104 40 116 34 128 Z" fill="${p.base}"/>
      <path d="M74 68 Q104 44 144 48" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>
      <path d="M46 112 Q60 92 84 78" stroke="${p.sombra}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".35"/>
      <g transform="rotate(-30 144 34)"><ellipse cx="144" cy="34" rx="24" ry="13" fill="#FF6FA5"/><path d="M128 30 Q144 24 160 32" stroke="#FFB6D2" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
    ondas: p => `
      <path d="M34 128 C40 50 80 14 120 20 C86 32 62 66 54 108 C56 96 60 86 68 78 C58 100 46 116 34 128 Z" fill="${p.base}"/>
      <path d="M206 128 C200 50 160 14 120 20 C154 32 178 66 186 108 C184 96 180 86 172 78 C182 100 194 116 206 128 Z" fill="${p.base}"/>
      <path d="M64 96 Q78 70 104 56 M176 96 Q162 70 136 56" stroke="${p.luz}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>
      <path d="M120 20 Q110 40 120 58 Q130 40 120 20 Z" fill="${p.sombra}" opacity=".35"/>`,
  };

  function corazon(x, y, tam, fill, op = 1, extra = '') {
    const s = tam / 31;
    return `<path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z" transform="translate(${x} ${y}) scale(${s}) translate(0 -24)" fill="${fill}" opacity="${op}" ${extra}/>`;
  }
  function estrellaPuntos(cx, cy, R, r = 0.48, rot = -90) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = ((rot + i * 36) * Math.PI) / 180;
      const rad = i % 2 === 0 ? R : R * r;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rad).toFixed(1) + ' ' + (cy + Math.sin(a) * rad).toFixed(1) + ' ';
    }
    return d + 'Z';
  }
  function estrella(cx, cy, R, fill, extra = '', rot = -90) {
    return `<path d="${estrellaPuntos(cx, cy, R, 0.48, rot)}" fill="${fill}" ${extra}/>`;
  }

  // ---------------------------------------------------------------- accesorios
  const EXTRAS_SVG = {
    ninguno: () => '',
    corona: () => `
      <g transform="translate(0 2)">
        <path d="M80 46 L70 8 L96 26 L120 2 L144 26 L170 8 L160 46 Z" fill="#FFC83D" stroke="#FFC83D" stroke-width="10" stroke-linejoin="round"/>
        <path d="M80 44 L160 44" stroke="#E0A31C" stroke-width="7" stroke-linecap="round"/>
        <circle cx="120" cy="38" r="6" fill="#FF6B8B"/>
        <circle cx="98" cy="38" r="5" fill="#2EC4B6"/>
        <circle cx="142" cy="38" r="5" fill="#8A6BE0"/>
        <circle cx="72" cy="8" r="6" fill="#FFE08A"/><circle cx="120" cy="2" r="7" fill="#FFE08A"/><circle cx="168" cy="8" r="6" fill="#FFE08A"/>
      </g>`,
    lazo: () => `
      <g transform="translate(174 44) rotate(18)">
        <path d="M-4 6 C-18 -22 -48 -26 -46 0 C-44 24 -18 24 -4 6 Z" fill="#FF6B8B"/>
        <path d="M4 6 C18 -22 48 -26 46 0 C44 24 18 24 4 6 Z" fill="#FF6B8B"/>
        <path d="M-34 -2 Q-24 -10 -14 -2 M34 -2 Q24 -10 14 -2" stroke="#FFB6D2" stroke-width="6" fill="none" stroke-linecap="round"/>
        <rect x="-10" y="-8" width="20" height="28" rx="9" fill="#E8507E"/>
        <circle cx="0" cy="6" r="5" fill="#FFB6D2" opacity=".7"/>
      </g>`,
    flor: () => `
      <g transform="translate(58 62)">
        ${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-17" rx="12" ry="17" fill="#FF8FB8" transform="rotate(${a})"/>`).join('')}
        <circle r="10" fill="#FFC83D"/>
        <circle r="4" fill="#FFE08A"/>
      </g>`,
    gafas: () => `
      <g fill="rgba(255,255,255,.28)" stroke="#2E2545" stroke-width="6">
        <circle cx="88" cy="132" r="25"/>
        <circle cx="152" cy="132" r="25"/>
        <path d="M113 130 Q120 123 127 130" fill="none"/>
        <path d="M63 128 L42 120 M177 128 L198 120" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M74 126 Q78 116 88 114 M138 126 Q142 116 152 114" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`,
    gafasSol: () => `
      <g transform="translate(88 124) scale(0.82)" fill="#FF4F78" stroke="#2E2545" stroke-width="7" stroke-linejoin="round">
        <path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z"/>
      </g>
      <g transform="translate(156 124) scale(0.82)" fill="#FF4F78" stroke="#2E2545" stroke-width="7" stroke-linejoin="round">
        <path d="M0 10 C-14 -4 -34 6 -28 22 C-24 34 -8 42 0 50 C8 42 24 34 28 22 C34 6 14 -4 0 10 Z"/>
      </g>
      <path d="M112 128 Q122 120 132 128" stroke="#2E2545" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M64 126 L42 118 M182 126 L200 118" stroke="#2E2545" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M74 128 Q80 118 90 116 M142 128 Q148 118 158 116" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>`,
    orejasGato: () => `
      <path d="M44 92 Q120 -44 196 92" stroke="#FF8FB8" stroke-width="11" fill="none" stroke-linecap="round"/>
      <path d="M46 76 L60 6 L90 48 Z" fill="#FF8FB8" stroke="#FF8FB8" stroke-width="10" stroke-linejoin="round"/>
      <path d="M194 76 L180 6 L150 48 Z" fill="#FF8FB8" stroke="#FF8FB8" stroke-width="10" stroke-linejoin="round"/>
      <path d="M58 58 L63 28 L78 50 Z" fill="#FFD3E3"/>
      <path d="M182 58 L177 28 L162 50 Z" fill="#FFD3E3"/>`,
    estrellas: () => `
      ${estrella(56, 80, 19, '#FFC83D', 'stroke="#FFF7E8" stroke-width="4" stroke-linejoin="round"', -100)}
      ${estrella(184, 68, 17, '#2EC4B6', 'stroke="#FFF7E8" stroke-width="4" stroke-linejoin="round"', -70)}
      ${estrella(74, 50, 13, '#FF8FB8', 'stroke="#FFF7E8" stroke-width="4" stroke-linejoin="round"', -80)}`,
    unicornio: () => `
      <path d="M68 58 Q54 34 64 16 Q88 26 96 50 Z" fill="#F9C9A2" stroke="#F9C9A2" stroke-width="8" stroke-linejoin="round"/>
      <path d="M70 48 Q64 36 67 26 Q80 32 84 46 Z" fill="#FF9DBB"/>
      <path d="M172 58 Q186 34 176 16 Q152 26 144 50 Z" fill="#F9C9A2" stroke="#F9C9A2" stroke-width="8" stroke-linejoin="round"/>
      <path d="M170 48 Q176 36 173 26 Q160 32 156 46 Z" fill="#FF9DBB"/>
      <path d="M103 48 L120 -14 L137 48 Z" fill="#FFC83D" stroke="#FFC83D" stroke-width="10" stroke-linejoin="round"/>
      <path d="M108 38 L132 28 M113 22 L127 15" stroke="#E0A31C" stroke-width="6" stroke-linecap="round"/>
      <circle cx="120" cy="-10" r="7" fill="#FFE08A"/>`,
    gorroNavidad: () => `
      <g transform="translate(120 14) rotate(-7)">
        <path d="M-66 16 C-68 -16 -24 -64 22 -70 C46 -46 62 -14 68 16 Z" fill="#E8505B"/>
        <path d="M-44 4 Q-38 -26 -10 -46" stroke="#FF8B7B" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>
        <rect x="-82" y="6" width="158" height="32" rx="16" fill="#FFFDF8"/>
        <circle cx="24" cy="-70" r="19" fill="#FFFDF8"/><circle cx="18" cy="-76" r="6" fill="#FFFFFF" opacity=".9"/>
      </g>`,
    gorroBruja: () => `
      <g transform="translate(120 26) rotate(-5)">
        <path d="M-64 4 C-40 -34 2 -86 44 -122 C60 -82 76 -36 92 4 Z" fill="#5B3E9E"/>
        <path d="M-26 -10 Q4 -46 30 -78" stroke="#8A6BE0" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>
        <path d="M-72 2 Q10 30 98 2 Q10 12 -72 2 Z" fill="#4A3190"/>
        <ellipse cx="10" cy="4" rx="104" ry="20" fill="#5B3E9E"/>
        <path d="M-40 -6 Q10 10 62 -8 L64 8 Q10 24 -42 10 Z" fill="#FFC83D"/>
        <rect x="-8" y="-6" width="22" height="24" rx="5" fill="#FFF7E8" stroke="#E0A31C" stroke-width="4"/>
        ${A_estrella_inline(30, -34, 9, '#FFE08A')}
      </g>`,
    antifaz: () => `
      <g>
        <path d="M46 130 Q68 104 120 122 Q172 104 194 130 Q186 160 152 154 Q136 150 120 138 Q104 150 88 154 Q54 160 46 130 Z" fill="#6C4CE0"/>
        <path d="M58 124 Q80 114 100 122 M182 124 Q160 114 140 122" stroke="#9C82F0" stroke-width="6" fill="none" stroke-linecap="round"/>
        <ellipse cx="88" cy="134" rx="8.5" ry="11" fill="#2B2233"/><circle cx="85.4" cy="130" r="3" fill="#fff"/>
        <ellipse cx="152" cy="134" rx="8.5" ry="11" fill="#2B2233"/><circle cx="149.4" cy="130" r="3" fill="#fff"/>
      </g>`,
    auriculares: () => `
      <g>
        <path d="M40 124 Q36 4 120 0 Q204 4 200 124" stroke="#FFFDF8" stroke-width="22" fill="none" stroke-linecap="round"/>
        <path d="M40 124 Q36 4 120 0 Q204 4 200 124" stroke="#8A6BE0" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path d="M64 52 Q86 24 116 18" stroke="#B9A4F5" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
        <rect x="10" y="104" width="50" height="72" rx="22" fill="#FF8FB8" stroke="#2E2545" stroke-width="6"/>
        <rect x="180" y="104" width="50" height="72" rx="22" fill="#FF8FB8" stroke="#2E2545" stroke-width="6"/>
        <rect x="22" y="116" width="14" height="46" rx="7" fill="#FFD3E3"/>
        <rect x="204" y="116" width="14" height="46" rx="7" fill="#FFD3E3"/>
        <circle cx="35" cy="146" r="6" fill="#FFFDF8" opacity=".8"/><circle cx="205" cy="146" r="6" fill="#FFFDF8" opacity=".8"/>
      </g>`,
    vincha: () => `
      <g>
        <path d="M40 106 Q120 40 200 106" stroke="#FFFDF8" stroke-width="20" fill="none" stroke-linecap="round"/>
        <path d="M40 106 Q120 40 200 106" stroke="#FF6FA5" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="16 7"/>
        ${estrella(120, 56, 25, '#FFC83D', 'stroke="#FFFDF8" stroke-width="6" stroke-linejoin="round"')}
        ${estrella(120, 56, 8, '#FFE08A')}
        <circle cx="74" cy="86" r="5" fill="#FFF7E8"/><circle cx="166" cy="86" r="5" fill="#FFF7E8"/>
      </g>`,
    coronaFlores: () => {
      const fl = (x, y, r, col, cen) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${(y - r * 0.72).toFixed(1)}" rx="${(r * 0.5).toFixed(1)}" ry="${(r * 0.72).toFixed(1)}" fill="${col}" transform="rotate(${a} ${x} ${y})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${(r * 0.36).toFixed(1)}" fill="${cen}"/>`;
      return `<g>
        <path d="M42 104 Q120 22 198 104" stroke="#74C365" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M60 86 Q74 70 92 64 M148 64 Q166 70 180 86" stroke="#57A44A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
        <ellipse cx="72" cy="84" rx="10" ry="6" fill="#9FDB92" transform="rotate(-40 72 84)"/>
        <ellipse cx="170" cy="84" rx="10" ry="6" fill="#9FDB92" transform="rotate(40 170 84)"/>
        ${fl(46, 94, 15, '#FF8FB8', '#FFC83D')}${fl(82, 62, 16, '#FFF7E8', '#FFC83D')}${fl(120, 46, 19, '#FF9F43', '#FFE08A')}${fl(158, 62, 16, '#FF8FB8', '#FFC83D')}${fl(194, 94, 15, '#FFF1B8', '#FFC83D')}
      </g>`;
    },
  };
  function A_estrella_inline(cx, cy, R, fill) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = ((-90 + i * 36) * Math.PI) / 180, rad = i % 2 === 0 ? R : R * 0.48;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rad).toFixed(1) + ' ' + (cy + Math.sin(a) * rad).toFixed(1) + ' ';
    }
    return `<path d="${d}Z" fill="${fill}"/>`;
  }

  // ---------------------------------------------------------------- caras
  function caraSVG(piel, cara) {
    const t = COLORES.tinta;
    let ojos = '', boca = '', cejas = '', rubor = 0.42, nariz = true;
    const ojo = (x, y = 132) => `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="11.5" fill="#2B2233"/><circle cx="${x - 2.6}" cy="${y - 4}" r="3" fill="#fff"/>`;
    const ojoFeliz = x => `<path d="M${x - 11} 135 Q${x} 121 ${x + 11} 135" stroke="#2B2233" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    const ojoCerrado = x => `<path d="M${x - 11} 131 Q${x} 141 ${x + 11} 131" stroke="#2B2233" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    switch (cara) {
      case 'risa':
        ojos = ojoFeliz(88) + ojoFeliz(152);
        boca = `<path d="M94 158 Q120 168 146 158 Q144 198 120 200 Q96 198 94 158 Z" fill="#69243A"/><path d="M106 188 Q120 176 134 188 Q128 199 120 199 Q112 199 106 188 Z" fill="#FF7B93"/>`;
        cejas = `<path d="M74 108 Q88 99 100 106 M140 106 Q152 99 166 108" stroke="#2B2233" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`;
        break;
      case 'guino':
        ojos = ojo(88) + ojoFeliz(152);
        boca = `<path d="M98 163 Q120 188 144 161" stroke="#7A3342" stroke-width="7" fill="none" stroke-linecap="round"/>`;
        cejas = `<path d="M74 110 Q88 104 100 109 M140 104 Q152 98 164 106" stroke="#2B2233" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`;
        break;
      case 'sorpresa':
        ojos = `<ellipse cx="88" cy="131" rx="10.5" ry="13.5" fill="#2B2233"/><circle cx="85" cy="126" r="3.6" fill="#fff"/><ellipse cx="152" cy="131" rx="10.5" ry="13.5" fill="#2B2233"/><circle cx="149" cy="126" r="3.6" fill="#fff"/>`;
        boca = `<ellipse cx="120" cy="176" rx="11" ry="14" fill="#69243A"/><ellipse cx="120" cy="185" rx="6.5" ry="4" fill="#FF7B93"/>`;
        cejas = `<path d="M72 104 Q86 94 100 100 M140 100 Q154 94 168 104" stroke="#2B2233" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`;
        break;
      case 'lengua':
        ojos = ojo(88) + ojo(152);
        boca = `<path d="M102 162 Q120 168 138 162 Q136 184 120 186 Q104 184 102 162 Z" fill="#69243A"/><path d="M111 180 Q114 208 128 206 Q137 202 131 180 Q121 176 111 180 Z" fill="#FF7B93"/><path d="M121 186 L122 200" stroke="#E8507E" stroke-width="3.5" stroke-linecap="round"/>`;
        cejas = `<path d="M74 108 Q88 100 100 106 M140 106 Q152 100 166 108" stroke="#2B2233" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`;
        break;
      case 'enamorado':
        ojos = corazon(88, 132, 15, '#FF4F78', 1, 'stroke="#2B2233" stroke-width="3"') + corazon(152, 132, 15, '#FF4F78', 1, 'stroke="#2B2233" stroke-width="3"');
        boca = `<path d="M100 164 Q120 188 140 164" stroke="#7A3342" stroke-width="7" fill="none" stroke-linecap="round"/>`;
        cejas = `<path d="M74 104 Q88 96 100 102 M140 102 Q152 96 166 104" stroke="#2B2233" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>`;
        rubor = 0.7;
        break;
      case 'dormido':
        ojos = ojoCerrado(88) + ojoCerrado(152);
        boca = `<path d="M108 172 Q120 181 132 172" stroke="#7A3342" stroke-width="6" fill="none" stroke-linecap="round"/>`;
        break;
      default: // feliz
        ojos = ojo(88) + ojo(152);
        boca = `<path d="M100 164 Q120 185 140 164" stroke="#7A3342" stroke-width="7" fill="none" stroke-linecap="round"/>`;
        cejas = `<path d="M75 110 Q88 104 100 108 M140 108 Q152 104 165 110" stroke="#2B2233" stroke-width="5" fill="none" stroke-linecap="round" opacity=".65"/>`;
    }
    return `
      <ellipse cx="62" cy="158" rx="15" ry="9" fill="#FF6F95" opacity="${rubor}"/>
      <ellipse cx="178" cy="158" rx="15" ry="9" fill="#FF6F95" opacity="${rubor}"/>
      ${cejas}${ojos}
      ${nariz ? `<path d="M114 148 Q120 153 126 148" stroke="${piel.sombra}" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}
      ${boca}`;
  }

  function baseCabeza(piel) {
    return `
      <circle cx="34" cy="136" r="16" fill="${piel.base}"/>
      <circle cx="206" cy="136" r="16" fill="${piel.base}"/>
      <path d="M34 134 Q38 138 42 134 M206 134 Q202 138 198 134" stroke="${piel.sombra}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="120" cy="122" rx="84" ry="82" fill="${piel.base}"/>
      <path d="M42 150 Q44 190 88 203 Q60 190 54 162 Z" fill="${piel.sombra}" opacity=".28"/>`;
  }

  function peloAtras(cfg) {
    const estilo = ESTILOS_PELO[cfg.pelo] || ESTILOS_PELO[0];
    return (PELO_ATRAS[estilo] || PELO_ATRAS.bob)(PELOS[cfg.colorPelo] || PELOS[0]);
  }
  function peloFrente(cfg) {
    const estilo = ESTILOS_PELO[cfg.pelo] || ESTILOS_PELO[0];
    return (PELO_FRENTE[estilo] || PELO_FRENTE.bob)(PELOS[cfg.colorPelo] || PELOS[0]);
  }
  function extraSVG(cfg, extra) {
    const e = extra !== undefined ? extra : cfg.extra;
    return (EXTRAS_SVG[e] || EXTRAS_SVG.ninguno)();
  }

  // Cabeza completa (para avatares y vistas previas)
  function cabezaSVG(cfg, op = {}) {
    const piel = PIELES[cfg.piel] || PIELES[0];
    const cara = op.cara || cfg.cara || 'feliz';
    const extra = op.extra !== undefined ? op.extra : cfg.extra;
    return `<g class="cabeza-svg">
      <g class="pelo-atras">${peloAtras(cfg)}</g>
      ${baseCabeza(piel)}
      ${caraSVG(piel, cara)}
      <g class="pelo-frente">${peloFrente(cfg)}${extraSVG(cfg, extra)}</g>
    </g>`;
  }

  // Miniatura de cabeza como <svg> anidado
  function mini(cfg, op = {}) {
    const ancho = op.ancho || 96, alto = op.alto || 96;
    const x = op.x || 0, y = op.y || 0;
    const cfg2 = op.pelo !== undefined ? Object.assign({}, cfg, { pelo: op.pelo }) : cfg;
    return `<svg class="mini-cabeza" x="${x}" y="${y}" width="${ancho}" height="${alto}" viewBox="0 -28 240 246" aria-hidden="true">${cabezaSVG(cfg2, op)}</svg>`;
  }

  // ---------------------------------------------------------------- cuerpo
  function zapato(x, dir, accent) {
    return `<g transform="translate(${x} 390) scale(${dir} 1)">
      <path d="M-34 4 C-36 -10 -22 -20 -6 -18 C8 -16 14 -6 24 -2 C38 4 42 12 36 18 L-24 18 C-32 18 -36 12 -34 4 Z" fill="#FFFDF8"/>
      <path d="M-36 15 L37 15 C38 21 33 24 27 24 L-26 24 C-33 24 -37 21 -36 15 Z" fill="${COLORES.tinta}"/>
      <path d="M-12 -6 Q2 0 14 0" stroke="${accent}" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  function brazos(pose, piel, ropa, estiloRopa) {
    const manga = (x1, y1, x2, y2, w = 36) => {
      let m = `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${ropa.base}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
      if (estiloRopa === 'deportivo') m += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${ropa.luz}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/>`;
      if (estiloRopa === 'chaqueta') {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        m += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${ropa.sombra}" stroke-width="6" stroke-linecap="round" fill="none" opacity=".75"/>`;
        m += `<circle cx="${(x1 * 0.72 + x2 * 0.28).toFixed(1)}" cy="${(y1 * 0.72 + y2 * 0.28).toFixed(1)}" r="4.6" fill="#FFF1B8"/><circle cx="${(mx + 5).toFixed(1)}" cy="${(my - 3).toFixed(1)}" r="3.4" fill="#FFF7E8"/>`;
      }
      return m;
    };
    const brazo = (x1, y1, x2, y2, hx, hy, w = 26) =>
      `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${piel.base}" stroke-width="${w}" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="17" fill="${piel.base}"/>`;
    if (pose === 'saludando') {
      return `
        <g class="brazo-izq">${manga(70, 212, 52, 246)}${brazo(52, 246, 43, 288, 42, 294)}</g>
        <g class="brazo-saluda">${manga(170, 212, 197, 228)}${brazo(197, 228, 212, 180, 214, 170)}</g>`;
    }
    if (pose === 'bailando') {
      return `
        ${manga(70, 212, 48, 238)}${brazo(48, 238, 30, 198, 27, 188)}
        ${manga(170, 212, 192, 238)}${brazo(192, 238, 210, 198, 213, 188)}`;
    }
    if (pose === 'sosteniendo') {
      return `
        ${manga(70, 212, 56, 250)}${brazo(56, 250, 90, 308, 94, 312)}
        ${manga(170, 212, 184, 250)}${brazo(184, 250, 150, 308, 146, 312)}`;
    }
    // parado
    if (estiloRopa === 'vestido' || estiloRopa === 'princesa') {
      return `
        <g class="brazo brazo-izq"><circle cx="64" cy="218" r="23" fill="${ropa.base}"/>${brazo(58, 236, 46, 288, 44, 296)}</g>
        <g class="brazo brazo-der"><circle cx="176" cy="218" r="23" fill="${ropa.base}"/>${brazo(182, 236, 194, 288, 196, 296)}</g>`;
    }
    return `
      <g class="brazo brazo-izq">${manga(70, 212, 54, 246)}${brazo(54, 246, 44, 288, 42, 295)}</g>
      <g class="brazo brazo-der">${manga(170, 212, 186, 246)}${brazo(186, 246, 196, 288, 198, 295)}</g>`;
  }

  function torso(piel, ropa, estiloRopa) {
    const cuello = `<rect x="103" y="182" width="34" height="40" rx="12" fill="${piel.base}"/><rect x="103" y="182" width="34" height="18" rx="9" fill="${piel.sombra}" opacity=".5"/>`;
    let cuerpo = '';
    if (estiloRopa === 'vestido') {
      cuerpo = `
        <path d="M64 208 C64 194 78 188 96 188 L144 188 C162 188 176 194 176 208 L164 254 L76 254 Z" fill="${ropa.base}"/>
        <path d="M76 250 L164 250 C176 284 190 318 196 342 C198 352 188 360 176 357 C150 368 90 368 64 357 C52 360 42 352 44 342 C50 318 64 284 76 250 Z" fill="${ropa.base}"/>
        <path d="M72 328 C100 342 140 342 168 328 L178 352 C150 364 90 364 62 352 Z" fill="${ropa.luz}" opacity=".55"/>
        <path d="M76 252 L164 252" stroke="${ropa.sombra}" stroke-width="7" stroke-linecap="round"/>
        <path d="M100 190 Q120 207 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        ${corazon(120, 292, 13, '#FFF7E8', 0.9)}`;
    } else if (estiloRopa === 'overol') {
      cuerpo = `
        <path d="M64 208 C64 194 78 188 96 188 L144 188 C162 188 176 194 176 208 L182 302 C183 312 175 318 164 318 L76 318 C65 318 57 312 58 302 Z" fill="${ropa.luz}"/>
        <path d="M86 230 L154 230 C158 230 160 234 160 238 L164 314 L76 314 L80 238 C80 234 82 230 86 230 Z" fill="${ropa.base}"/>
        <path d="M86 232 L78 190 M154 232 L162 190" stroke="${ropa.base}" stroke-width="16" stroke-linecap="round"/>
        <circle cx="88" cy="240" r="7" fill="#FFC83D"/><circle cx="152" cy="240" r="7" fill="#FFC83D"/>
        <rect x="100" y="258" width="40" height="30" rx="10" fill="${ropa.luz}" opacity=".65"/>
        <path d="M100 190 Q120 207 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    } else if (estiloRopa === 'pijama') {
      cuerpo = `
        <path d="M64 208 C64 194 78 188 96 188 L144 188 C162 188 176 194 176 208 L180 300 C181 310 173 316 162 316 L78 316 C67 316 59 310 60 300 Z" fill="${ropa.base}"/>
        <path d="M100 190 Q120 208 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M120 204 V314" stroke="${ropa.luz}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="120" cy="236" r="5" fill="#FFF7E8"/><circle cx="120" cy="268" r="5" fill="#FFF7E8"/><circle cx="120" cy="300" r="5" fill="#FFF7E8"/>
        ${estrella(84, 250, 11, ropa.luz, 'opacity=".9"')}${estrella(156, 270, 9, ropa.luz, 'opacity=".9"')}${estrella(94, 292, 7, ropa.luz, 'opacity=".8"')}
        <path d="M60 296 C90 306 150 306 180 296 L180 300 C181 310 173 316 162 316 L78 316 C67 316 59 310 60 300 Z" fill="${ropa.sombra}" opacity=".4"/>`;
    } else if (estiloRopa === 'superheroe') {
      cuerpo = `
        <path d="M64 208 C64 194 78 188 96 188 L144 188 C162 188 176 194 176 208 L180 300 C181 310 173 316 162 316 L78 316 C67 316 59 310 60 300 Z" fill="${ropa.base}"/>
        <path d="M62 284 L178 284 L180 302 L60 302 Z" fill="#FFC83D"/>
        <rect x="108" y="279" width="24" height="28" rx="6" fill="#FFF7E8" stroke="#E0A31C" stroke-width="4"/>
        ${estrella(120, 242, 23, ropa.luz, 'stroke="#FFF7E8" stroke-width="4" stroke-linejoin="round"')}
        <path d="M100 190 Q120 208 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M60 296 C90 306 150 306 180 296 L180 300 C181 310 173 316 162 316 L78 316 C67 316 59 310 60 300 Z" fill="${ropa.sombra}" opacity=".4"/>`;
    } else if (estiloRopa === 'brujita') {
      cuerpo = `
        <path d="M64 208 C64 194 78 188 96 188 L144 188 C162 188 176 194 176 208 L164 254 L76 254 Z" fill="${ropa.sombra}"/>
        <path d="M76 250 L164 250 C176 284 190 318 196 342 C198 352 188 360 176 357 C150 368 90 368 64 357 C52 360 42 352 44 342 C50 318 64 284 76 250 Z" fill="${ropa.base}"/>
        <path d="M70 336 C98 350 142 350 170 336 L178 354 C150 366 90 366 62 354 Z" fill="${ropa.luz}" opacity=".6"/>
        <path d="M76 252 L164 252" stroke="#FFC83D" stroke-width="7" stroke-linecap="round"/>
        <path d="M100 190 Q120 207 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        ${estrella(120, 296, 14, '#FFE08A')}${estrella(84, 322, 9, '#FFE08A', 'opacity=".85"')}${estrella(156, 316, 9, '#FFE08A', 'opacity=".85"')}`;
    } else if (estiloRopa === 'deportivo') {
      cuerpo = `
        <path d="M86 184 Q120 226 154 184 Q146 170 120 170 Q94 170 86 184 Z" fill="${ropa.sombra}"/>
        <path d="M62 214 C62 196 80 186 98 186 L142 186 C160 186 178 196 178 214 L180 300 C180 310 172 316 162 316 L78 316 C68 316 60 310 60 300 Z" fill="${ropa.base}"/>
        <path d="M98 188 Q120 212 142 188" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M104 200 L100 240 M136 200 L140 240" stroke="#FFF7E8" stroke-width="5" stroke-linecap="round"/>
        <circle cx="100" cy="243" r="4" fill="#FFF7E8"/><circle cx="140" cy="243" r="4" fill="#FFF7E8"/>
        <path d="M90 268 H150 L160 310 H80 Z" fill="${ropa.sombra}" opacity=".5"/>
        <path d="M60 296 C90 308 150 308 180 296 L180 306 C150 318 90 318 60 306 Z" fill="${ropa.sombra}"/>
        <path d="M72 214 L86 214 M154 214 L168 214" stroke="${ropa.luz}" stroke-width="7" stroke-linecap="round"/>
        ${estrella(120, 246, 15, '#FFF7E8', 'opacity=".95"')}`;
    } else if (estiloRopa === 'chaqueta') {
      cuerpo = `
        <path d="M96 186 L144 186 L150 314 H90 Z" fill="${ropa.luz}"/>
        <path d="M64 208 C64 194 80 186 98 186 L108 186 L112 316 L76 316 C66 316 58 310 59 300 Z" fill="${ropa.base}"/>
        <path d="M176 208 C176 194 160 186 142 186 L132 186 L128 316 L164 316 C174 316 182 310 181 300 Z" fill="${ropa.base}"/>
        <path d="M100 190 Q120 214 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M108 186 L100 234 M132 186 L140 234" stroke="${ropa.sombra}" stroke-width="7" stroke-linecap="round"/>
        <path d="M62 298 C66 310 74 316 84 316 L112 316 L112 300 C96 304 78 302 62 298 Z" fill="${ropa.sombra}" opacity=".55"/>
        <path d="M178 298 C174 310 166 316 156 316 L128 316 L128 300 C144 304 162 302 178 298 Z" fill="${ropa.sombra}" opacity=".55"/>
        <path d="M112 244 V314 M128 244 V314" stroke="${ropa.luz}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
        <circle cx="116" cy="262" r="4.5" fill="#FFF7E8"/><circle cx="124" cy="262" r="4.5" fill="#FFF7E8"/>
        ${estrella(86, 248, 11, '#FFF1B8')}${estrella(154, 272, 13, '#FFF1B8')}${estrella(88, 292, 8, '#FFF7E8')}${estrella(150, 226, 8, '#FFF7E8')}`;
    } else if (estiloRopa === 'princesa') {
      cuerpo = `
        <path d="M66 206 C66 192 80 186 98 186 L142 186 C160 186 174 192 174 206 L166 250 L74 250 Z" fill="${ropa.base}"/>
        <path d="M100 190 Q120 214 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <path d="M104 192 L112 236 M136 192 L128 236" stroke="${ropa.luz}" stroke-width="5" stroke-linecap="round" opacity=".85"/>
        <path d="M74 248 H166 C182 282 206 320 220 356 C194 376 152 384 120 380 C88 384 46 376 20 356 C34 320 58 282 74 248 Z" fill="${ropa.base}"/>
        <path d="M74 248 H166 C178 274 190 300 200 328 C160 346 80 346 40 328 C50 300 62 274 74 248 Z" fill="${ropa.luz}"/>
        <path d="M40 328 C80 346 160 346 200 328 C205 338 210 347 215 356 C176 372 64 372 25 356 Z" fill="${ropa.luz}" opacity=".9"/>
        <path d="M22 356 C64 372 176 372 218 356 L224 368 C194 386 146 394 120 390 C94 394 46 386 16 368 Z" fill="${ropa.sombra}" opacity=".65"/>
        <path d="M74 250 H166" stroke="#FFC83D" stroke-width="9" stroke-linecap="round"/>
        ${corazon(120, 226, 11, '#FFE08A')}
        ${estrella(70, 336, 10, '#FFF7E8', 'opacity=".9"')}${estrella(120, 356, 12, '#FFF7E8', 'opacity=".9"')}${estrella(170, 336, 10, '#FFF7E8', 'opacity=".9"')}${estrella(96, 306, 7, '#FFF7E8', 'opacity=".8"')}${estrella(146, 306, 7, '#FFF7E8', 'opacity=".8"')}`;
    } else if (estiloRopa === 'astronauta') {
      cuerpo = `
        <path d="M64 208 C64 194 78 188 96 188 L144 188 C162 188 176 194 176 208 L180 300 C181 310 173 316 162 316 L78 316 C67 316 59 310 60 300 Z" fill="#FFFDF8"/>
        <path d="M60 286 C90 296 150 296 180 286 L181 300 C181 310 173 316 162 316 L78 316 C67 316 59 310 60 300 Z" fill="#E0E6F0"/>
        <path d="M100 190 Q120 212 140 190" stroke="${ropa.base}" stroke-width="9" fill="none" stroke-linecap="round"/>
        <rect x="86" y="222" width="68" height="46" rx="13" fill="${ropa.base}"/>
        <rect x="94" y="230" width="24" height="13" rx="6" fill="${ropa.luz}"/>
        <rect x="94" y="248" width="34" height="9" rx="4" fill="${ropa.sombra}" opacity=".7"/>
        <circle cx="138" cy="236" r="6" fill="#FF6B57"/><circle cx="138" cy="253" r="6" fill="#FFC83D"/>
        <rect x="60" y="286" width="120" height="20" rx="8" fill="${ropa.sombra}"/>
        <rect x="106" y="281" width="28" height="30" rx="8" fill="#FFC83D"/>
        <rect x="113" y="288" width="14" height="16" rx="4" fill="${ropa.luz}"/>
        ${estrella(164, 222, 11, '#FFC83D', 'stroke="#FFF7E8" stroke-width="3" stroke-linejoin="round"')}
        <path d="M78 250 L68 250 M78 262 L68 262" stroke="${ropa.sombra}" stroke-width="4" stroke-linecap="round"/>`;
    } else {
      cuerpo = `
        <path d="M64 208 C64 194 78 188 96 188 L144 188 C162 188 176 194 176 208 L182 300 C183 310 175 316 164 316 L76 316 C65 316 57 310 58 300 Z" fill="${ropa.base}"/>
        <path d="M100 190 Q120 208 140 190" stroke="${ropa.sombra}" stroke-width="7" fill="none" stroke-linecap="round"/>
        ${estrella(120, 250, 20, '#FFF7E8', 'opacity=".92"')}
        <path d="M58 296 C90 308 150 308 182 296 L182 300 C183 310 175 316 164 316 L76 316 C65 316 57 310 58 300 Z" fill="${ropa.sombra}" opacity=".5"/>`;
    }
    return cuello + cuerpo;
  }

  function piernaLado(lado, piel, ropa, estiloRopa) {
    const izq = lado === 'izq';
    const x1 = izq ? 98 : 142, x2 = izq ? 96 : 144;
    const shoe = zapato(izq ? 92 : 148, izq ? -1 : 1, ropa.base);
    if (estiloRopa === 'overol' || estiloRopa === 'pijama') {
      let s = `<path d="M${x1} 300 L${x2} 372" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/><path d="M${x2} 370 L${x2} 386" stroke="${piel.base}" stroke-width="28" stroke-linecap="round"/>`;
      if (estiloRopa === 'pijama') s += izq ? `<circle cx="90" cy="340" r="4.5" fill="${ropa.luz}"/><circle cx="104" cy="358" r="3.5" fill="${ropa.luz}"/>` : `<circle cx="148" cy="356" r="4.5" fill="${ropa.luz}"/><circle cx="136" cy="328" r="3.5" fill="${ropa.luz}"/>`;
      return s + shoe;
    }
    if (estiloRopa === 'superheroe') {
      return `<path d="M${x1} 310 L${x2} 372" stroke="${ropa.base}" stroke-width="30" stroke-linecap="round"/><path d="M${x2} 358 L${x2} 372" stroke="${ropa.luz}" stroke-width="32" stroke-linecap="round"/>${shoe}`;
    }
    if (estiloRopa === 'deportivo') {
      const dx = izq ? -12 : 12;
      return `<path d="M${x1} 300 L${x2} 372" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/><path d="M${x1 + dx} 306 L${x2 + dx} 364" stroke="${ropa.luz}" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="M${x2} 370 L${x2} 386" stroke="${piel.base}" stroke-width="28" stroke-linecap="round"/>${shoe}`;
    }
    if (estiloRopa === 'chaqueta') {
      return `<path d="M${x1} 300 L${x2} 372" stroke="${ropa.sombra}" stroke-width="36" stroke-linecap="round"/><path d="M${x2} 370 L${x2} 386" stroke="${piel.base}" stroke-width="28" stroke-linecap="round"/>${shoe}`;
    }
    if (estiloRopa === 'princesa') {
      return `<path d="M${x1} 310 L${x2} 384" stroke="${piel.base}" stroke-width="30" stroke-linecap="round" fill="none"/>${shoe}`;
    }
    if (estiloRopa === 'astronauta') {
      const bx1 = izq ? 90 : 138, bx2 = izq ? 86 : 142;
      return `<path d="M${x1} 300 L${x2} 372" stroke="#FFFDF8" stroke-width="36" stroke-linecap="round"/><path d="M${x2} 354 L${x2} 372" stroke="${ropa.base}" stroke-width="37" stroke-linecap="round"/><circle cx="${bx2}" cy="366" r="5" fill="#FFC83D"/><path d="M${x2} 376 L${x2} 386" stroke="#E0E6F0" stroke-width="28" stroke-linecap="round"/>${shoe}`;
    }
    return `<path d="M${x1} 310 L${x2} 384" stroke="${piel.base}" stroke-width="30" stroke-linecap="round" fill="none"/>${shoe}`;
  }

  function piernas(pose, piel, ropa, estiloRopa) {
    if (pose === 'sentado') return '';
    const pierna = (x1, x2) => `<path d="M${x1} 310 L${x2} 384" stroke="${piel.base}" stroke-width="30" stroke-linecap="round" fill="none"/>`;
    let s = '';
    if (estiloRopa === 'overol') {
      s += `<path d="M98 300 L96 372" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/><path d="M142 300 L144 372" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/>`;
      s += `<path d="M96 370 L96 386 M144 370 L144 386" stroke="${piel.base}" stroke-width="28" stroke-linecap="round"/>`;
    } else if (estiloRopa === 'vestido' || estiloRopa === 'brujita') {
      s += pierna(98, 96) + pierna(142, 144);
    } else if (estiloRopa === 'pijama') {
      s += `<path d="M98 300 L96 372" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/><path d="M142 300 L144 372" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/>`;
      s += `<path d="M96 370 L96 386 M144 370 L144 386" stroke="${piel.base}" stroke-width="28" stroke-linecap="round"/>`;
      s += `<circle cx="90" cy="340" r="4.5" fill="${ropa.luz}"/><circle cx="148" cy="356" r="4.5" fill="${ropa.luz}"/><circle cx="104" cy="358" r="3.5" fill="${ropa.luz}"/>`;
    } else if (estiloRopa === 'superheroe') {
      s += `<path d="M98 310 L96 372" stroke="${ropa.base}" stroke-width="30" stroke-linecap="round"/><path d="M142 310 L144 372" stroke="${ropa.base}" stroke-width="30" stroke-linecap="round"/>`;
      s += `<path d="M96 358 L96 372 M144 358 L144 372" stroke="${ropa.luz}" stroke-width="32" stroke-linecap="round"/>`;
    } else if (estiloRopa === 'deportivo' || estiloRopa === 'chaqueta') {
      const col = estiloRopa === 'deportivo' ? ropa.base : ropa.sombra;
      s += `<path d="M98 300 L96 372" stroke="${col}" stroke-width="36" stroke-linecap="round"/><path d="M142 300 L144 372" stroke="${col}" stroke-width="36" stroke-linecap="round"/>`;
      if (estiloRopa === 'deportivo') s += `<path d="M86 308 L84 364 M156 308 L158 364" stroke="${ropa.luz}" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
      s += `<path d="M96 370 L96 386 M144 370 L144 386" stroke="${piel.base}" stroke-width="28" stroke-linecap="round"/>`;
    } else if (estiloRopa === 'princesa') {
      s += pierna(98, 96) + pierna(142, 144);
    } else if (estiloRopa === 'astronauta') {
      s += `<path d="M98 300 L96 372" stroke="#FFFDF8" stroke-width="36" stroke-linecap="round"/><path d="M142 300 L144 372" stroke="#FFFDF8" stroke-width="36" stroke-linecap="round"/>`;
      s += `<path d="M96 356 L96 372 M144 356 L144 372" stroke="${ropa.base}" stroke-width="37" stroke-linecap="round"/>`;
      s += `<circle cx="96" cy="366" r="5" fill="#FFC83D"/><circle cx="144" cy="366" r="5" fill="#FFC83D"/>`;
    } else {
      s += pierna(98, 96) + pierna(142, 144);
      s += `<path d="M74 300 L162 300 C168 300 170 304 170 310 L168 326 C168 334 160 338 152 338 L126 338 C122 338 120 334 120 330 L118 326 L116 330 C116 334 114 338 110 338 L84 338 C76 338 68 334 68 326 L66 310 C66 304 68 300 74 300 Z" fill="${ropa.sombra}"/>`;
    }
    return s;
  }

  function cuerpoDePie(piel, pelo, ropa, cfg, pose, cara) {
    const estiloRopa = cfg.estiloRopa || 'camiseta';
    const estiloPelo = ESTILOS_PELO[cfg.pelo] || 'bob';
    const capaExtra = (estiloRopa === 'superheroe' || estiloRopa === 'brujita')
      ? `<g class="capa-extra"><path d="M80 196 C34 228 8 304 16 380 C56 390 98 358 110 296 Z" fill="${ropa.sombra}"/><path d="M160 196 C206 228 232 304 224 380 C184 390 142 358 130 296 Z" fill="${ropa.sombra}"/></g>`
      : estiloRopa === 'astronauta'
        ? `<g class="capa-extra"><rect x="50" y="196" width="140" height="112" rx="24" fill="${ropa.sombra}"/><rect x="66" y="208" width="108" height="24" rx="10" fill="${ropa.base}"/><circle cx="70" cy="270" r="9" fill="${ropa.luz}"/><circle cx="170" cy="270" r="9" fill="${ropa.luz}"/></g>` : '';
    return `
      <g class="pelo-atras">${peloAtras(cfg)}</g>
      ${capaExtra}
      <g class="piernas"><g class="pierna pierna-izq">${piernaLado('izq', piel, ropa, estiloRopa)}</g><g class="pierna pierna-der">${piernaLado('der', piel, ropa, estiloRopa)}</g>${estiloRopa === 'camiseta' ? `<path d="M74 300 L162 300 C168 300 170 304 170 310 L168 326 C168 334 160 338 152 338 L126 338 C122 338 120 334 120 330 L118 326 L116 330 C116 334 114 338 110 338 L84 338 C76 338 68 334 68 326 L66 310 C66 304 68 300 74 300 Z" fill="${ropa.sombra}"/>` : ''}</g>
      ${torso(piel, ropa, estiloRopa)}
      <g class="brazos">${brazos(pose, piel, ropa, estiloRopa)}</g>
      <g class="cabeza">${baseCabeza(piel)}${caraSVG(piel, cara)}<g class="pelo-frente">${peloFrente(cfg)}${extraSVG(cfg)}</g></g>`;
  }

  function cuerpoSentado(piel, pelo, ropa, cfg, cara) {
    const puntos = [[72, 272, 11], [118, 250, 9], [164, 284, 12], [96, 322, 13], [148, 344, 10], [56, 332, 9], [122, 304, 8], [78, 372, 9], [166, 366, 8], [128, 382, 7]];
    return `
      <g class="pelo-atras">${peloAtras(cfg)}</g>
      <g class="capa">
        <path d="M78 194 C58 198 48 220 44 250 C34 300 24 352 28 380 C60 398 180 398 212 380 C216 352 206 300 196 250 C192 220 182 198 162 194 Z" fill="#FFF7E8"/>
        ${puntos.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${ropa.base}"/>`).join('')}
        <path d="M28 376 C60 394 180 394 212 376 L212 386 C180 402 60 402 28 386 Z" fill="${ropa.base}" opacity=".35"/>
      </g>
      <g class="piernas"><g transform="translate(0 -14)">${zapato(90, -1, ropa.base)}${zapato(150, 1, ropa.base)}</g></g>
      <g class="brazos">
        <path d="M74 210 L48 252" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/>
        <path d="M48 252 L32 300" stroke="${piel.base}" stroke-width="26" stroke-linecap="round"/><circle cx="30" cy="308" r="17" fill="${piel.base}"/>
        <path d="M166 210 L192 252" stroke="${ropa.base}" stroke-width="36" stroke-linecap="round"/>
        <path d="M192 252 L208 300" stroke="${piel.base}" stroke-width="26" stroke-linecap="round"/><circle cx="210" cy="308" r="17" fill="${piel.base}"/>
      </g>
      <g class="cabeza">${baseCabeza(piel)}${caraSVG(piel, cara)}<g class="pelo-frente">${peloFrente(cfg)}${extraSVG(cfg)}</g></g>
      <path d="M92 196 Q120 214 148 196" stroke="${ropa.base}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  }

  /**
   * Dibuja un personaje completo.
   * op: { x, y, escala, pose, cara, extra, sombra, clase, attrs }
   */
  function personaje(cfg, op = {}) {
    const piel = PIELES[cfg.piel] || PIELES[0];
    const ropa = ROPAS[cfg.ropa] || ROPAS[0];
    const pose = op.pose || 'parado';
    const cara = op.cara || cfg.cara || 'feliz';
    const s = op.escala !== undefined ? op.escala : 1;
    const x = op.x || 0, y = op.y || 0;
    const clases = ['personaje', 'pose-' + pose];
    if (op.clase) clases.push(op.clase);
    const cfgDibujo = op.extra !== undefined || op.pelo !== undefined || op.cara !== undefined
      ? Object.assign({}, cfg, op.extra !== undefined ? { extra: op.extra } : {}, op.pelo !== undefined ? { pelo: op.pelo } : {})
      : cfg;
    let cuerpo;
    if (pose === 'sentado') cuerpo = cuerpoSentado(piel, PELOS[cfg.colorPelo] || PELOS[0], ropa, cfgDibujo, cara);
    else cuerpo = cuerpoDePie(piel, PELOS[cfg.colorPelo] || PELOS[0], ropa, cfgDibujo, pose, cara);
    const sombra = op.sombra === false || pose === 'sentado' ? '' : `<ellipse cx="120" cy="410" rx="84" ry="14" fill="#1E1830" opacity=".14"/>`;
    return `<g class="${clases.join(' ')}" transform="translate(${x} ${y}) scale(${s})" ${op.attrs || ''}>${sombra}<g class="cuerpo">${cuerpo}</g></g>`;
  }

  // ---------------------------------------------------------------- props reutilizables
  function nube(x, y, s = 1, fill = '#FFFFFF', op = 0.95) {
    return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" opacity="${op}">
      <ellipse cx="0" cy="0" rx="56" ry="28"/><circle cx="-30" cy="-12" r="27"/><circle cx="6" cy="-24" r="34"/><circle cx="40" cy="-8" r="24"/>
    </g>`;
  }

  function planta(x, y, s = 1, maceta = '#FF8B6B', hojas = '#57B85C') {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="4" rx="46" ry="10" fill="#1E1830" opacity=".12"/>
      <path d="M0 -84 C-6 -130 -40 -150 -62 -150 C-58 -118 -34 -92 0 -84 Z" fill="${hojas}"/>
      <path d="M0 -84 C6 -136 40 -162 66 -160 C60 -122 36 -94 0 -84 Z" fill="${oscurecer(hojas, 0.12)}"/>
      <path d="M0 -92 C-2 -146 -10 -178 -22 -202 C2 -190 14 -154 0 -92 Z" fill="${aclarar(hojas, 0.1)}"/>
      <path d="M0 -92 C10 -140 34 -176 56 -192 C46 -158 28 -118 0 -92 Z" fill="${hojas}"/>
      <path d="M-42 -54 L42 -54 L32 0 C30 8 22 10 14 10 L-14 10 C-22 10 -30 8 -32 0 Z" fill="${maceta}"/>
      <rect x="-48" y="-64" width="96" height="20" rx="10" fill="${aclarar(maceta, 0.15)}"/>
      <circle cx="-12" cy="-20" r="6" fill="#fff" opacity=".35"/><circle cx="10" cy="-8" r="4" fill="#fff" opacity=".35"/>
    </g>`;
  }

  function gatito(x, y, s = 1) {
    const naranja = '#FF9F43', osc = '#E07C22', crema = '#FFE9CF';
    return `<g class="gato-zona" role="button" tabindex="0" aria-label="Acariciar al gatito" transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="4" rx="52" ry="11" fill="#1E1830" opacity=".12"/>
      <path class="cola-gato" d="M36 -6 Q94 10 88 -42 Q84 -66 66 -64" stroke="${naranja}" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M-36 4 Q-50 -38 -26 -66 Q0 -86 26 -66 Q50 -38 36 4 Z" fill="${naranja}"/>
      <path d="M-16 -10 Q0 6 16 -10" stroke="${osc}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".6"/>
      <g class="anim-vaiven-suave" style="transform-origin: 50% 100%">
        <path d="M-36 -84 L-40 -128 L-10 -106 Z" fill="${naranja}" stroke="${naranja}" stroke-width="10" stroke-linejoin="round"/>
        <path d="M36 -84 L40 -128 L10 -106 Z" fill="${naranja}" stroke="${naranja}" stroke-width="10" stroke-linejoin="round"/>
        <path d="M-32 -96 L-34 -116 L-18 -104 Z" fill="#FFC3D4"/><path d="M32 -96 L34 -116 L18 -104 Z" fill="#FFC3D4"/>
        <ellipse cx="0" cy="-84" rx="44" ry="38" fill="${naranja}"/>
        <ellipse cx="0" cy="-66" rx="20" ry="15" fill="${crema}"/>
        <g class="ojos-gato">
          <ellipse cx="-17" cy="-90" rx="6" ry="8" fill="#2B2233"/><circle cx="-19" cy="-93" r="2.2" fill="#fff"/>
          <ellipse cx="17" cy="-90" rx="6" ry="8" fill="#2B2233"/><circle cx="15" cy="-93" r="2.2" fill="#fff"/>
        </g>
        <path d="M-6 -78 Q0 -73 6 -78" stroke="#7A3B3B" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M0 -77 L0 -71 M0 -71 Q-7 -66 -12 -70 M0 -71 Q7 -66 12 -70" stroke="#7A3B3B" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M-28 -72 L-52 -76 M-28 -65 L-52 -61 M28 -72 L52 -76 M28 -65 L52 -61" stroke="${osc}" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
        <path d="M-8 -112 L-2 -120 M0 -114 L2 -123 M8 -112 L10 -121" stroke="${osc}" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>`;
  }

  // ---------------------------------------------------------------- iconos de interfaz (24x24)
  const ICONOS = {
    casa: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    flecha: '<path d="M14.5 5 7.5 12l7 7"/>',
    nota: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="16.5" cy="16" r="2.8"/>',
    silencio: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="16.5" cy="16" r="2.8"/><path d="M4 4l16 16"/>',
    pantalla: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    tijeras: '<circle cx="6" cy="7" r="2.6"/><circle cx="6" cy="17" r="2.6"/><path d="M8.2 8.5 20 17M8.2 15.5 20 7"/>',
    paleta: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.6-1.6-1.8-1.6-3.2 0-1 .8-1.7 2-1.7h2.2a4 4 0 0 0 3.9-4C20.5 6 16.7 3.5 12 3.5Z"/><circle cx="7.8" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="10.2" cy="7.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.6" cy="7.3" r="1.1" fill="currentColor" stroke="none"/>',
    sonrisa: '<circle cx="12" cy="12" r="8.5"/><path d="M8.2 13.6c1 2 2.3 2.9 3.8 2.9s2.8-.9 3.8-2.9"/><circle cx="9" cy="9.8" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.8" r="1" fill="currentColor" stroke="none"/>',
    corona: '<path d="M4 17.5 3 7l5 4 4-6 4 6 5-4-1 10.5Z"/><path d="M5 20h14"/>',
    gancho: '<path d="M12 7.5a2.5 2.5 0 1 1 2.5-2.5"/><path d="M12 7.5V12l8.5 6.5a1 1 0 0 1-.6 1.8H4.1a1 1 0 0 1-.6-1.8L12 12"/>',
    gota: '<path d="M12 3.5c3 4.2 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.8 6-11Z"/>',
    estrella: '<path d="m12 3.5 2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.8l6-.7Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    basura: '<path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7M10.5 10.5v5.5M13.5 10.5v5.5"/>',
    varita: '<path d="M4.5 19.5 15 9M17 3.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9ZM6 5.5l.6 1.6 1.6.6-1.6.6L6 10l-.6-1.7-1.6-.6 1.6-.6Z"/>',
    secador: '<path d="M3.5 7.5h9.5a4.5 4.5 0 0 1 0 9H9.5l-1 4h-3l1-4H3.5Z"/><circle cx="15" cy="8.2" r=".8" fill="currentColor" stroke="none"/><circle cx="16.5" cy="10.5" r=".8" fill="currentColor" stroke="none"/>',
    camara: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z"/><circle cx="12" cy="13.3" r="3.4"/>',
    cuchara: '<ellipse cx="15.4" cy="8.4" rx="5.2" ry="8.8" transform="rotate(45 15.4 8.4)"/><path d="M10.6 14 5 19.6" stroke-width="3"/>',
    cono: '<path d="M7.5 9.5h9L13 21.5h-2Z"/><circle cx="8.5" cy="7.5" r="3"/><circle cx="12" cy="5.5" r="3.2"/><circle cx="15.5" cy="7.5" r="3"/>',
    vaso: '<path d="M6 5h12l-1.5 14.5h-9Z"/><path d="M7 10h10"/>',
    copa: '<path d="M6 4h12c0 4.5-2.2 7.5-6 8-3.8-.5-6-3.5-6-8ZM12 12v6M7.5 20.5h9"/>',
    dado: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    corazon: '<path d="M12 20s-7.5-4.6-7.5-9.7A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9C19.5 15.4 12 20 12 20Z"/>',
    radio: '<rect x="3.5" y="8" width="17" height="12" rx="3"/><circle cx="8.5" cy="14" r="2.6"/><path d="M13.5 12h4M13.5 15.5h4M15 8 18.5 4"/>',
    tv: '<rect x="3" y="5.5" width="18" height="12.5" rx="3"/><path d="M8.5 21h7M12 18v3"/>',
    lampara: '<path d="M7 10.5 10 4h4l3 6.5ZM12 10.5V19M8 20.5h8"/>',
    ventana: '<rect x="4.5" y="4.5" width="15" height="15" rx="2.5"/><path d="M12 4.5v15M4.5 12h15"/>',
    galleta: '<circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="9.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="10.5" cy="15" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="15.5" r="1.1" fill="currentColor" stroke="none"/>',
    gato: '<path d="M5 10 4 4l5 3.2h6L20 4l-1 6v5a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5Z"/><circle cx="9.3" cy="12.5" r="1" fill="currentColor" stroke="none"/><circle cx="14.7" cy="12.5" r="1" fill="currentColor" stroke="none"/><path d="M10.5 15.5q1.5 1.3 3 0"/>',
    salon: '<circle cx="12" cy="8" r="4.5"/><path d="M5 21c.6-4.2 3.2-6.5 7-6.5s6.4 2.3 7 6.5"/>',
    helado: '<path d="M7.5 10h9l-3.5 10h-2Z"/><circle cx="9" cy="7.5" r="3.2"/><circle cx="15" cy="7.5" r="3.2"/><circle cx="12" cy="5" r="3"/>',
    foto: '<rect x="3.5" y="6" width="17" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.2"/><path d="M8 6l1.3-2h5.4L16 6"/>',
    lapiz: '<path d="M4 20l1.2-4.2L16.6 4.4a2.1 2.1 0 0 1 3 3L8.2 18.8Z"/><path d="M14.6 6.4l3 3"/>',
    altavoz: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5Z"/><path d="M16.5 9a4.2 4.2 0 0 1 0 6M19 6.5a7.8 7.8 0 0 1 0 11"/>',
    copiar: '<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h2"/>',
    voltear: '<path d="M12 3v18" stroke-dasharray="3 3"/><path d="M9 7 4 12l5 5ZM15 7l5 5-5 5Z"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
    pincel: '<rect x="3.5" y="4" width="13" height="7" rx="2.5"/><path d="M16.5 6.5H20V11h-7.5v3"/><rect x="10.5" y="14" width="4" height="7" rx="2"/>',
    sol: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
    luna: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8.2 8.2 0 1 0 10 10Z"/>',
    play: '<path d="M7 4.5v15l12-7.5Z"/>',
    regalo: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M3.5 6.5h17V10h-17ZM12 6.5v13.5M12 6.5C10 2 5.5 3 6.4 5.5 7 7 10 6.5 12 6.5Zm0 0c2-4.5 6.5-3.5 5.6-1C17 7 14 6.5 12 6.5Z"/>',
    fiesta: '<path d="M4.5 19.5l4.5-11 6.5 6.5Z"/><path d="M13 4.5c1.8 0 3 1.2 3 3M16.5 2.5c2.6 0 4.8 2 5 4.8M14.5 9.5l1.5-1.5M17.5 11.5l2-2"/>',
    nota2: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.8"/><circle cx="16.5" cy="16" r="2.8"/>',
    camara2: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z"/><circle cx="12" cy="13.3" r="3.4"/>',
    piso: '<path d="M4 20V8l8-5 8 5v12"/><path d="M4 12h16M4 16h16M9 3.6V20M15 3.6V20"/>',
    lluvia: '<path d="M7 15a4.5 4.5 0 0 1-.6-8.96A5.5 5.5 0 0 1 17.2 7.5 3.8 3.8 0 0 1 17 15Z"/><path d="M8.5 18l-1 3M12.5 18l-1 3M16.5 18l-1 3"/>',
    nieve: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
    equis: '<path d="M6 6l12 12M18 6 6 18"/>',
    libro: '<path d="M4 5.5c3-1.2 5.5-1.2 8 .8 2.5-2 5-2 8-.8V19c-3-1.2-5.5-1.2-8 .8-2.5-2-5-2-8-.8Z"/><path d="M12 6.3v13.5"/>',
    escudo: '<path d="M12 3 19 6v5.5c0 4.4-3 7.6-7 9.5-4-1.9-7-5.1-7-9.5V6Z"/><path d="m9 12 2 2 4-4"/>',
    billete: '<rect x="3" y="6.5" width="18" height="11" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.4 9.6v.01M17.6 14.4v.01"/>',
    surtidor: '<rect x="4" y="4" width="10" height="16" rx="2"/><path d="M7 8h4M7 11h4"/><path d="M14 10h2.2a1.6 1.6 0 0 1 1.6 1.6v5.2a1.6 1.6 0 0 0 3.2 0V9.4l-2.4-2.9"/><path d="M4 20h10"/>',
    almacen: '<path d="M4 8 12 4l8 4v8l-8 4-8-4Z"/><path d="M4 8l8 4 8-4M12 12v8"/>',
    bolsa: '<path d="M5.5 8h13l1.2 12H4.3Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    centro: '<path d="M4 20V9h16v11"/><path d="M3 9l1.6-4h14.8L21 9M9 20v-4h6v4"/><path d="M8 12h.01M15.5 12h.01"/>',
    camiseta: '<path d="M8 4 4 6.5 6 10l2-1v11h8V9l2 1 2-3.5L16 4a4 4 0 0 1-8 0Z"/>',
    comida: '<path d="M4 10a8 8 0 0 1 16 0Z"/><path d="M4 13h16M4 15.5h16a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 15.5Z"/>',
    mapa: '<path d="M3 6.5 9 4l6 2.5 6-2.5v13L15 19.5 9 17l-6 2.5Z"/><path d="M9 4v13M15 6.5v13"/>',
  };
  function icono(nombre, tam = 28, color = 'currentColor', extra = '') {
    return `<svg class="icono" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONOS[nombre] || ''}</svg>`;
  }
  // versión SVG anidado con tamaño y posición (para usar dentro del escenario SVG)
  function iconoSVG(nombre, x, y, tam, color, extra = '') {
    return `<svg x="${x}" y="${y}" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONOS[nombre] || ''}</svg>`;
  }

  // ---------------------------------------------------------------- exportar
  CC.Arte = {
    COLORES, PIELES, PELOS, ROPAS, ESTILOS_PELO, NOMBRES_PELO, ESTILOS_ROPA, NOMBRES_ROPA, EXTRAS, NOMBRES_EXTRAS, CARAS, NOMBRES_CARAS, CREW_INICIAL,
    mezcla, oscurecer, aclarar, corazon, estrella, estrellaPuntos,
    cabezaSVG, mini, personaje, nube, planta, gatito, icono, iconoSVG, ICONOS,
    peloAtras, peloFrente, extraSVG, caraSVG, baseCabeza,
  };
})();
