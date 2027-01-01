/* Violeta's World — Estrellas plateadas y doradas: cómo se ganan, saldo, canjes y rarezas */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, C = A.COLORES;

  // Rarezas: de común (1 estrella) a mega cool (5 estrellas)
  const RAREZAS = {
    comun:    { id: 'comun',    nombre: 'Común',    nivel: 1, color: '#6E768C', fondo: '#E6E9F0' },
    raro:     { id: 'raro',     nombre: 'Raro',     nivel: 2, color: '#2F8FD0', fondo: '#D6EEFF' },
    especial: { id: 'especial', nombre: 'Especial', nivel: 3, color: '#7A55D6', fondo: '#E9E0FB' },
    super:    { id: 'super',    nombre: 'Súper',    nivel: 4, color: '#D9701A', fondo: '#FFE6CC' },
    mega:     { id: 'mega',     nombre: 'Mega cool', nivel: 5, color: '#D92E76', fondo: '#FFD9EA' },
  };

  const lector = () => CC.estado.lector || (CC.estado.lector = { nombre: '', leidos: [], mayus: false, medallas: [], pintadas: {}, voz: true, desbloqueos: [], gastos: { p: 0, d: 0 } });
  function listo() {
    const L = lector();
    if (!Array.isArray(L.desbloqueos)) L.desbloqueos = [];
    if (!L.gastos || typeof L.gastos !== 'object' || Array.isArray(L.gastos)) L.gastos = { p: 0, d: 0 };
    if (!Number.isFinite(L.gastos.p) || L.gastos.p < 0) L.gastos.p = 0;
    if (!Number.isFinite(L.gastos.d) || L.gastos.d < 0) L.gastos.d = 0;
    return L;
  }

  // Cuántas estrellas ganó en total (se calcula solo desde el progreso, así los guardados viejos las reciben retroactivas):
  //  - cada cuento leído: 1 plateada + 1 dorada
  //  - cada medalla de minijuego: 2 plateadas + 1 dorada
  //  - cada dibujo completado: 1 plateada, y 1 dorada extra cada 5 dibujos completados
  function ganadas() {
    const L = listo();
    const comp = (CC.Colorear && CC.Colorear.estrellasPintadas) ? CC.Colorear.estrellasPintadas() : 0;
    const leidos = (L.leidos || []).length, med = (L.medallas || []).length;
    return { p: leidos + med * 2 + comp, d: leidos + med + Math.floor(comp / 5), comp };
  }
  function saldo() {
    const L = listo(), g = ganadas();
    return { p: Math.max(0, g.p - L.gastos.p), d: Math.max(0, g.d - L.gastos.d) };
  }
  function desbloqueado(id) { return listo().desbloqueos.indexOf(id) >= 0; }
  // Prendas, accesorios, colores y peinados: los originales siempre están disponibles; los nuevos solo si se canjearon.
  const ROPA_ORIGINAL = {
    estilo: ['camiseta', 'vestido', 'overol', 'pijama', 'superheroe', 'brujita'],
    extra: ['ninguno', 'corona', 'lazo', 'flor', 'gafas', 'gafasSol', 'orejasGato', 'estrellas', 'unicornio', 'gorroNavidad', 'gorroBruja', 'antifaz'],
    color: ['coral', 'amarillo', 'turquesa', 'azul', 'uva', 'rosa', 'verde', 'naranja'],
    peloColor: ['negro', 'castano', 'cobrizo', 'rubio', 'rosa', 'turquesa', 'violeta', 'lila', 'azul', 'rojo', 'gris'],
    pelo: ['bob', 'coletas', 'mono', 'rizado', 'corto', 'largo', 'chongos', 'trenzas'],
  };
  const ROPA_IDS_ORIGINALES = [];
  Object.keys(ROPA_ORIGINAL).forEach(k => ROPA_ORIGINAL[k].forEach(v => ROPA_IDS_ORIGINALES.push('ropa:' + k + ':' + v)));
  function ropaDesbloqueada(id) { return ROPA_IDS_ORIGINALES.indexOf(id) >= 0 || desbloqueado(id); }
  function puede(precio) { const s = saldo(); return s.p >= (precio.p || 0) && s.d >= (precio.d || 0); }
  function falta(precio) { const s = saldo(); return { p: Math.max(0, (precio.p || 0) - s.p), d: Math.max(0, (precio.d || 0) - s.d) }; }
  function gastar(precio) {
    if (!puede(precio)) return false;
    const L = listo(); L.gastos.p += (precio.p || 0); L.gastos.d += (precio.d || 0); CC.guardar(); return true;
  }
  function canjear(id, precio) {
    if (desbloqueado(id)) return true;
    if (!gastar(precio)) return false;
    listo().desbloqueos.push(id); CC.guardar(); return true;
  }
  function textoPrecio(precio) {
    const t = [];
    if (precio.p) t.push(precio.p + ' plateada' + (precio.p === 1 ? '' : 's'));
    if (precio.d) t.push(precio.d + ' dorada' + (precio.d === 1 ? '' : 's'));
    return t.join(' y ') || 'gratis';
  }
  function textoFalta(precio) {
    const f = falta(precio), t = [];
    if (f.p) t.push(f.p + ' plateada' + (f.p === 1 ? '' : 's'));
    if (f.d) t.push(f.d + ' dorada' + (f.d === 1 ? '' : 's'));
    return t.join(' y ');
  }

  // ---------------------------------------------------------------- piezas gráficas reutilizables
  // estrella plateada (plateada = gris azulada) o dorada
  function estrellaSVG(tipo, x, y, r, extra) {
    if (tipo === 'd') return A.estrella(x, y, r, '#FFC83D', 'stroke="#D69C14" stroke-width="' + Math.max(2, r * 0.2).toFixed(1) + '" stroke-linejoin="round" ' + (extra || ''));
    return `<g transform="translate(${x} ${y})"><path d="${A.estrellaPuntos(0, 0, r)}" fill="#D3DBE9" stroke="#8792AB" stroke-width="${Math.max(2, r * 0.2).toFixed(1)}" stroke-linejoin="round"/><path d="${A.estrellaPuntos(0, 0, r * 0.45)}" fill="#F2F5FA" opacity=".85" ${extra || ''}/></g>`;
  }
  // fila con los precios (plateadas y doradas) centrada en (x, y)
  function precioSVG(x, y, precio, fs, colTxt) {
    fs = fs || 22; colTxt = colTxt || C.tinta;
    const p = precio.p || 0, d = precio.d || 0, r = fs * 0.62;
    const wp = p ? r * 2.2 + fs * 0.6 * String(p).length + 6 : 0, wd = d ? r * 2.2 + fs * 0.6 * String(d).length + 6 : 0;
    const total = wp + wd + (p && d ? 10 : 0);
    let cx = x - total / 2, s = '';
    if (p) { s += estrellaSVG('p', cx + r * 1.1, y, r) + `<text x="${(cx + r * 2.2 + 4).toFixed(1)}" y="${(y + fs * 0.34).toFixed(1)}" font-size="${fs}" font-weight="700" fill="${colTxt}">${p}</text>`; cx += wp + 10; }
    if (d) { s += estrellaSVG('d', cx + r * 1.1, y, r) + `<text x="${(cx + r * 2.2 + 4).toFixed(1)}" y="${(y + fs * 0.34).toFixed(1)}" font-size="${fs}" font-weight="700" fill="${colTxt}">${d}</text>`; }
    return s;
  }
  // píldora con las dos estrellas (saldo actual): ancho 300, alto 52, centrada en (x, y)
  function pildora(x, y, op) {
    op = op || {};
    const s = saldo(), w = op.ancho || 310, h = op.alto || 52, r = h / 2, lab = op.y === undefined ? 5 : 5;
    return `<g transform="translate(${x} ${y})" pointer-events="${op.activo ? 'auto' : 'none'}" ${op.accion ? `data-accion="${op.accion}" role="button" tabindex="0" aria-label="Tus estrellas: ${s.p} plateadas y ${s.d} doradas"` : ''}>
      <rect x="${-w / 2}" y="${-r + lab}" width="${w}" height="${h}" rx="${r}" fill="#D9C4A3"/>
      <rect x="${-w / 2}" y="${-r}" width="${w}" height="${h}" rx="${r}" fill="${op.fondo || '#FFFDF8'}"/>
      ${estrellaSVG('p', -w / 2 + 42, 0, 17)}<text x="${-w / 2 + 68}" y="9" font-size="27" font-weight="700" fill="${C.tinta}">${s.p}</text>
      ${estrellaSVG('d', w / 2 - 96, 0, 17)}<text x="${w / 2 - 70}" y="9" font-size="27" font-weight="700" fill="${C.tinta}">${s.d}</text>
    </g>`;
  }
  // etiqueta de rareza centrada en (x, y)
  function rarezaSVG(x, y, rareza, fs) {
    const R = RAREZAS[rareza] || RAREZAS.comun; fs = fs || 14;
    const w = Math.max(58, Math.round(R.nombre.length * fs * 0.62 + 24)), h = fs + 10;
    return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${R.fondo}"/><text x="0" y="${(fs * 0.36).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${R.color}">${R.nombre}</text></g>`;
  }

  CC.Estrellas = { RAREZAS, ROPA_ORIGINAL, ropaDesbloqueada, lector, listo, ganadas, saldo, desbloqueado, puede, falta, gastar, canjear, textoPrecio, textoFalta, estrellaSVG, precioSVG, pildora, rarezaSVG };
})();
