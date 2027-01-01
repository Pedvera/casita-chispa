/* Violeta's World — Tienda de Estrellas: canje de dibujos, ropas, mascotas y personajes K-Pop con estrellas plateadas y doradas */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos, E = CC.Estrellas;
  const C = A.COLORES;
  const POR_PAGINA = 8;

  // Catálogo de artículos que se agregan a la tienda (ropas, mascotas y personajes K-Pop).
  // Cada ítem: { id, nombre, rareza: 'comun'|'raro'|'especial'|'super'|'mega', precio: { p, d }, dibujo: () => svg (contenido SVG en coordenadas 800x560, sin <svg> externo), grupo?, categoria? }
  const CATALOGO = { ropas: [], mascotas: [], kpop: [] };

  // ---- Ropas, accesorios, colores y peinados (arte 100 % original del Vestidor)
  function personaSVG(cfg, op) {
    op = op || {};
    const s = op.escala || 1.04;
    const base = { piel: 1, pelo: 1, colorPelo: 1, ropa: 0, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'feliz' };
    return `<circle cx="400" cy="286" r="232" fill="#FFF1D2"/><ellipse cx="400" cy="512" rx="210" ry="22" fill="#F0DAB2"/>` +
      A.personaje(Object.assign(base, cfg), { x: 400 - 120 * s, y: 58, escala: s, sombra: false });
  }
  function cabezaMiniSVG(cfg) {
    const base = { piel: 1, pelo: 1, colorPelo: 1, ropa: 0, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'feliz' };
    return `<circle cx="400" cy="286" r="232" fill="#FFF1D2"/><ellipse cx="400" cy="512" rx="210" ry="22" fill="#F0DAB2"/>` +
      A.mini(Object.assign(base, cfg), { x: 150, y: 34, ancho: 500, alto: 512 });
  }
  CATALOGO.ropas = [
    { id: 'ropa:estilo:deportivo', nombre: 'Conjunto deportivo', rareza: 'raro', precio: { p: 2, d: 0 }, categoria: 'Estilo',
      dibujo: () => personaSVG({ estiloRopa: 'deportivo', ropa: 8, pelo: 8, colorPelo: 7, extra: 'auriculares', cara: 'risa' }) },
    { id: 'ropa:estilo:chaqueta', nombre: 'Chaqueta de brillos', rareza: 'especial', precio: { p: 1, d: 2 }, categoria: 'Estilo',
      dibujo: () => personaSVG({ estiloRopa: 'chaqueta', ropa: 9, pelo: 9, colorPelo: 6, extra: 'vincha', cara: 'guino' }) },
    { id: 'ropa:extra:auriculares', nombre: 'Auriculares', rareza: 'comun', precio: { p: 1, d: 0 }, categoria: 'Accesorio',
      dibujo: () => cabezaMiniSVG({ piel: 1, pelo: 0, colorPelo: 5, extra: 'auriculares', cara: 'risa' }) },
    { id: 'ropa:extra:vincha', nombre: 'Vincha con estrella', rareza: 'comun', precio: { p: 0, d: 1 }, categoria: 'Accesorio',
      dibujo: () => cabezaMiniSVG({ piel: 0, pelo: 1, colorPelo: 3, extra: 'vincha', cara: 'feliz' }) },
    { id: 'ropa:color:fucsia', nombre: 'Color fucsia neón', rareza: 'comun', precio: { p: 1, d: 0 }, categoria: 'Color',
      dibujo: () => personaSVG({ ropa: 8, estiloRopa: 'camiseta', pelo: 1, colorPelo: 3, extra: 'lazo', cara: 'risa' }) },
    { id: 'ropa:color:dorado', nombre: 'Color dorado', rareza: 'raro', precio: { p: 0, d: 2 }, categoria: 'Color',
      dibujo: () => personaSVG({ ropa: 9, estiloRopa: 'vestido', pelo: 9, colorPelo: 1, extra: 'corona', cara: 'feliz' }) },
    { id: 'ropa:color:plateado', nombre: 'Color plateado', rareza: 'raro', precio: { p: 2, d: 0 }, categoria: 'Color',
      dibujo: () => personaSVG({ ropa: 10, estiloRopa: 'camiseta', pelo: 0, colorPelo: 0, extra: 'estrellas', cara: 'guino' }) },
    { id: 'ropa:color:negro', nombre: 'Color negro', rareza: 'comun', precio: { p: 0, d: 1 }, categoria: 'Color',
      dibujo: () => personaSVG({ ropa: 11, estiloRopa: 'camiseta', pelo: 2, colorPelo: 0, extra: 'ninguno', cara: 'feliz' }) },
    { id: 'ropa:pelo:coletaAlta', nombre: 'Peinado coleta alta', rareza: 'raro', precio: { p: 2, d: 0 }, categoria: 'Peinado',
      dibujo: () => personaSVG({ pelo: 8, colorPelo: 4, ropa: 4, estiloRopa: 'vestido', extra: 'ninguno', cara: 'risa' }) },
    { id: 'ropa:pelo:ondas', nombre: 'Peinado ondas', rareza: 'especial', precio: { p: 2, d: 1 }, categoria: 'Peinado',
      dibujo: () => personaSVG({ pelo: 9, colorPelo: 6, ropa: 2, estiloRopa: 'vestido', extra: 'flor', cara: 'feliz' }) },
    // lote 2
    { id: 'ropa:estilo:princesa', nombre: 'Vestido de princesa', rareza: 'super', precio: { p: 3, d: 1 }, categoria: 'Estilo',
      dibujo: () => personaSVG({ estiloRopa: 'princesa', ropa: 5, pelo: 9, colorPelo: 3, extra: 'corona', cara: 'feliz' }) },
    { id: 'ropa:estilo:astronauta', nombre: 'Traje de astronauta', rareza: 'mega', precio: { p: 2, d: 3 }, categoria: 'Estilo',
      dibujo: () => personaSVG({ estiloRopa: 'astronauta', ropa: 4, pelo: 8, colorPelo: 0, extra: 'ninguno', cara: 'risa' }) },
    { id: 'ropa:extra:coronaFlores', nombre: 'Corona de flores', rareza: 'raro', precio: { p: 0, d: 2 }, categoria: 'Accesorio',
      dibujo: () => cabezaMiniSVG({ piel: 1, pelo: 5, colorPelo: 1, extra: 'coronaFlores', cara: 'feliz' }) },
  ];

  // ---- Mascotas nuevas (arte original en js/muebles.js; en Mi Casa aparecen solo al canjearlas)
  function mascotaSVG(id, escala, baseY) {
    const M = CC.Muebles;
    let arte = '';
    try { arte = (M && M.ARTE && M.ARTE[id]) ? M.ARTE[id]({}) : ''; } catch (err) { arte = ''; }
    return `<circle cx="400" cy="284" r="238" fill="#FFF1D2"/><ellipse cx="400" cy="514" rx="196" ry="20" fill="#F0DAB2"/>` +
      `<g transform="translate(400 ${baseY || 500}) scale(${escala || 2.3})">${arte}</g>`;
  }
  CATALOGO.mascotas = [
    { id: 'mascota:panda', nombre: 'Panda', rareza: 'especial', precio: { p: 2, d: 1 }, categoria: 'Mascota', dibujo: () => mascotaSVG('panda', 2.4, 502) },
    { id: 'mascota:zorro', nombre: 'Zorro', rareza: 'raro', precio: { p: 2, d: 0 }, categoria: 'Mascota', dibujo: () => mascotaSVG('zorro', 2.2, 500) },
    { id: 'mascota:dinoBebe', nombre: 'Dino bebé', rareza: 'raro', precio: { p: 0, d: 2 }, categoria: 'Mascota', dibujo: () => mascotaSVG('dinoBebe', 2.3, 498) },
    { id: 'mascota:unicornio', nombre: 'Unicornio', rareza: 'mega', precio: { p: 3, d: 2 }, categoria: 'Mascota', dibujo: () => mascotaSVG('unicornio', 2.15, 508) },
    { id: 'mascota:koala', nombre: 'Koala', rareza: 'raro', precio: { p: 1, d: 1 }, categoria: 'Mascota', dibujo: () => mascotaSVG('koala', 2.4, 502) },
    { id: 'mascota:pinguino', nombre: 'Pingüino', rareza: 'comun', precio: { p: 0, d: 1 }, categoria: 'Mascota', dibujo: () => mascotaSVG('pinguino', 2.5, 500) },
    // lote 2
    { id: 'mascota:erizo', nombre: 'Erizo', rareza: 'comun', precio: { p: 1, d: 0 }, categoria: 'Mascota', dibujo: () => mascotaSVG('erizo', 2.7, 500) },
    { id: 'mascota:buho', nombre: 'Búho', rareza: 'raro', precio: { p: 0, d: 2 }, categoria: 'Mascota', dibujo: () => mascotaSVG('buho', 2.6, 502) },
    { id: 'mascota:tortuga', nombre: 'Tortuga', rareza: 'especial', precio: { p: 2, d: 1 }, categoria: 'Mascota', dibujo: () => mascotaSVG('tortuga', 2.5, 500) },
    { id: 'mascota:dragonBebe', nombre: 'Dragón bebé', rareza: 'mega', precio: { p: 0, d: 5 }, categoria: 'Mascota', dibujo: () => mascotaSVG('dragonBebe', 2.3, 500) },
  ];

  // ---- Personajes K-Pop: caricaturas originales definidas en js/kpop.js (se aplican desde el Vestidor → Grupos)
  function kpopSVG(m) {
    const s = 1.04, col = m.color || '#FF6FA5';
    return `<circle cx="400" cy="286" r="238" fill="#FFF1D2"/>` +
      `<circle cx="400" cy="286" r="214" fill="none" stroke="${col}" stroke-width="10" stroke-dasharray="4 20" stroke-linecap="round"/>` +
      `<ellipse cx="400" cy="514" rx="200" ry="20" fill="#F0DAB2"/>` +
      A.personaje(m.cfg, { x: 400 - 120 * s, y: 58, escala: s, sombra: false });
  }

  const SECCIONES = [
    { id: 'dibujos', nombre: 'Dibujos', col: '#FF6FA5', col2: '#D94E86', msg: '' },
    { id: 'ropas', nombre: 'Ropas', col: '#8A6BE0', col2: '#6648BF', msg: 'Muy pronto: ropas, peinados y accesorios nuevos para canjear' },
    { id: 'mascotas', nombre: 'Mascotas', col: '#2EC4B6', col2: '#178F84', msg: 'Muy pronto: mascotitas nuevas para canjear y llevar a tu casa' },
    { id: 'kpop', nombre: 'K-Pop', col: '#FFC83D', col2: '#D69C14', msg: 'Muy pronto: personajes de KATSEYE y más grupos de K-Pop' },
  ];

  let raizRef = null, sec = 'dibujos', pagina = 0, confirmar = null;

  function itemsDe(id) {
    if (id === 'dibujos') {
      const COL = CC.Colorear;
      if (!COL) return [];
      return COL.paginas.filter(pg => !pg.gratis).map(pg => ({
        id: 'dibujo:' + pg.id, tipo: 'dibujo', ref: pg, nombre: pg.titulo, rareza: pg.rareza || 'comun', precio: COL.precioDe(pg),
        preview: () => COL.contenido(pg), abierto: () => COL.abierto(pg),
      }));
    }
    if (id === 'kpop') {
      // Los personajes salen de CC.Kpop (js/kpop.js), agrupados por grupo; también se pueden sumar ítems a mano en CATALOGO.kpop.
      const k = (CC.Kpop && CC.Kpop.miembros) ? CC.Kpop.miembros().map(m => ({
        id: m.id, tipo: 'kpop', ref: m, nombre: m.nombre, grupo: m.grupo, grupoNombre: m.grupoNombre, color: m.color,
        rareza: m.rareza, precio: m.precio, preview: () => kpopSVG(m), abierto: () => E.desbloqueado(m.id),
      })) : [];
      const extra = (CATALOGO.kpop || []).map(it => Object.assign({}, it, { tipo: 'kpop', preview: it.dibujo, abierto: () => E.desbloqueado(it.id) }));
      return k.concat(extra);
    }
    return (CATALOGO[id] || []).map(it => Object.assign({}, it, { tipo: id, preview: it.dibujo, abierto: () => E.desbloqueado(it.id) }));
  }

  function tarjeta(it, i, cx, top) {
    const pr = it.precio || { p: 0, d: 0 }, R = E.RAREZAS[it.rareza || 'comun'] || E.RAREZAS.comun, ab = it.abierto(), alcanza = E.puede(pr);
    const largo = it.nombre.length > 15;
    let s = `<g class="cuento-card" data-accion="item" data-val="${i}" role="button" tabindex="0" aria-label="${it.nombre}: ${ab ? 'ya es tuyo' : 'canjear por ' + E.textoPrecio(pr)}" transform="translate(${cx} ${top})">
      <rect x="-158" y="5" width="316" height="290" rx="26" fill="#E0C7A0" opacity=".55"/>
      <rect x="-158" y="0" width="316" height="286" rx="26" fill="#FFFDF8"/>
      <path d="M-158 26 A26 26 0 0 1 -132 0 H132 A26 26 0 0 1 158 26 V40 H-158 Z" fill="${ab ? '#57A44A' : R.fondo}"/>
      <text x="0" y="27" text-anchor="middle" font-size="${largo ? 17 : 20}" font-weight="700" fill="${ab ? '#FFFDF8' : R.color}">${it.nombre}</text>
      <g transform="translate(-100 48)"><svg x="0" y="0" width="200" height="124" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid meet"><rect x="0" y="0" width="800" height="560" rx="40" fill="#FFF7E8"/>${it.preview()}</svg></g>`;
    if (ab) {
      const btn = it.tipo === 'dibujo' ? 'Pintar' : it.tipo === 'kpop' ? '¡Es tuyo!' : '¡Es tuyo!';
      s += `<g transform="translate(0 222)"><rect x="-88" y="-16" width="176" height="46" rx="23" fill="#3E8A33"/><rect x="-88" y="-21" width="176" height="44" rx="22" fill="#74C365" stroke="#FFFDF8" stroke-width="4"/><text x="0" y="8" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFDF8">${btn}</text></g>
        <text x="0" y="264" text-anchor="middle" font-size="15" font-weight="600" fill="#3E8A33">Ya es tuyo</text>`;
    } else {
      if (!alcanza) s += `<g transform="translate(0 110)" opacity=".95"><circle r="28" fill="#FFFDF8" stroke="#C9C2D8" stroke-width="4"/><rect x="-12" y="-5" width="24" height="20" rx="5" fill="#C9C2D8"/><path d="M-7 -5 V-12 Q-7 -21 0 -21 Q7 -21 7 -12 V-5" stroke="#C9C2D8" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
      s += E.rarezaSVG(0, 192, it.rareza || 'comun', 13);
      s += E.precioSVG(0, 218, pr, 21, C.tinta);
      s += `<g transform="translate(0 250)"><rect x="-86" y="-15" width="172" height="42" rx="21" fill="${alcanza ? '#D69C14' : '#BDB6CE'}"/><rect x="-86" y="-20" width="172" height="40" rx="20" fill="${alcanza ? '#FFC83D' : '#E6E1EF'}" stroke="#FFFDF8" stroke-width="4"/><text x="0" y="6" text-anchor="middle" font-size="${alcanza ? 22 : 17}" font-weight="700" fill="${alcanza ? C.tinta : '#716A8C'}">${alcanza ? 'Canjear' : 'Faltan estrellas'}</text></g>`;
    }
    return s + '</g>';
  }

  function vista() {
    const S0 = SECCIONES.find(x => x.id === sec) || SECCIONES[0];
    const items = itemsDe(S0.id), totalPag = Math.max(1, Math.ceil(items.length / POR_PAGINA));
    pagina = Math.max(0, Math.min(totalPag - 1, pagina));
    let s = `<rect width="1600" height="900" fill="#FFF6E3"/>
      <g opacity=".5">${Array.from({ length: 16 }, (_, k) => { const a = (k * 22.5 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#FFEAB8"/>`; }).join('')}</g>
      <text x="650" y="60" text-anchor="middle" font-size="48" font-weight="700" fill="#E0871A" stroke="#FFFDF8" stroke-width="11" stroke-linejoin="round" paint-order="stroke">Tienda de Estrellas</text>
      <text x="650" y="92" text-anchor="middle" font-size="21" font-weight="600" fill="${C.tinta}" opacity=".75">Canjeá tus estrellas plateadas y doradas por premios</text>
      ${E.pildora(1090, 76, { fondo: '#FFFDF8' })}
      <g data-accion="atras" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="40" fill="#C8432F"/><circle r="40" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -22, -22, 44, '#FFFDF8')}</g></g>`;
    // secciones
    SECCIONES.forEach((sc, k) => {
      const act = sc.id === sec, cx = 330 + k * 250, w = 220;
      s += `<g data-accion="sec" data-val="${sc.id}" role="tab" aria-selected="${act}" tabindex="0" aria-label="Sección ${sc.nombre}" transform="translate(${cx} 140)"><g class="btn-cuerpo">
        <rect x="${-w / 2}" y="-15" width="${w}" height="46" rx="23" fill="${act ? sc.col2 : '#E0CBA7'}"/>
        <rect x="${-w / 2}" y="-21" width="${w}" height="44" rx="22" fill="${act ? sc.col : '#FFFDF8'}" ${act ? '' : 'stroke="#FFFDF8" stroke-width="4"'}/>
        <text x="0" y="7" text-anchor="middle" font-size="${sc.nombre === 'Mascotas' ? 23 : 25}" font-weight="700" fill="${act && sc.col !== '#FFC83D' ? '#FFFDF8' : C.tinta}">${sc.nombre}</text></g></g>`;
    });
    if (!items.length) {
      s += `<g transform="translate(800 440)"><circle r="74" fill="#FFF1D9"/>${E.estrellaSVG('d', 0, -6, 40)}<text x="0" y="132" text-anchor="middle" font-size="34" font-weight="700" fill="${C.tinta}">¡Muy pronto!</text><text x="0" y="170" text-anchor="middle" font-size="23" font-weight="500" fill="#7A5F52">${S0.msg}</text></g>`;
    } else {
      const xs = [292, 632, 972, 1312];
      items.slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA).forEach((it, k) => { s += tarjeta(it, pagina * POR_PAGINA + k, xs[k % 4], k < 4 ? 192 : 496); });
      if (totalPag > 1) {
        s += `<g data-accion="pag" data-val="-1" role="button" tabindex="0" aria-label="Página anterior" transform="translate(62 470)"><g class="btn-cuerpo"><circle cy="6" r="34" fill="#D9AE68"/><circle r="34" fill="#FFFDF8" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -16, -16, 32, '#D69C14')}</g></g>
          <g data-accion="pag" data-val="1" role="button" tabindex="0" aria-label="Página siguiente" transform="translate(1538 470)"><g class="btn-cuerpo"><circle cy="6" r="34" fill="#D9AE68"/><circle r="34" fill="#FFFDF8" stroke="#FFFDF8" stroke-width="5"/><g transform="rotate(180)">${A.iconoSVG('flecha', -16, -16, 32, '#D69C14')}</g></g></g>`;
      }
      s += `<text x="800" y="824" text-anchor="middle" font-size="22" font-weight="600" fill="#9A7B55">Página ${pagina + 1} de ${totalPag} · ${items.length} artículos</text>`;
    }
    return s;
  }

  function modalHTML() {
    if (!confirmar) return '';
    const it = confirmar.item, pr = it.precio || { p: 0, d: 0 };
    return `<g class="col-modal" transform="translate(800 450)">
      <rect x="-900" y="-500" width="1800" height="1000" fill="#1E1830" opacity=".45" data-accion="no"/>
      <rect x="-250" y="-198" width="500" height="396" rx="36" fill="#D9BFA0"/>
      <rect x="-250" y="-204" width="500" height="396" rx="36" fill="#FFFDF8"/>
      <g transform="translate(-136 -188)"><svg x="0" y="0" width="272" height="152" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid meet"><rect width="800" height="560" rx="40" fill="#FFF7E8"/>${it.preview()}</svg></g>
      <text x="0" y="-8" text-anchor="middle" font-size="26" font-weight="700" fill="${C.tinta}">¿Canjear “${it.nombre}”?</text>
      ${E.rarezaSVG(0, 18, it.rareza || 'comun', 14)}
      ${E.precioSVG(0, 54, pr, 24, C.tinta)}
      <g data-accion="si" role="button" tabindex="0" aria-label="Sí, canjear" transform="translate(-112 126)"><g class="btn-cuerpo"><rect x="-90" y="-14" width="180" height="54" rx="27" fill="#57A44A"/><rect x="-90" y="-20" width="180" height="52" rx="26" fill="#74C365" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="13" text-anchor="middle" font-size="24" font-weight="700" fill="#FFFDF8">Sí, canjear</text></g></g>
      <g data-accion="no" role="button" tabindex="0" aria-label="Mejor no" transform="translate(112 126)"><g class="btn-cuerpo"><rect x="-90" y="-14" width="180" height="54" rx="27" fill="#B9B2CC"/><rect x="-90" y="-20" width="180" height="52" rx="26" fill="#E6E1EF" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="13" text-anchor="middle" font-size="24" font-weight="700" fill="#5B5480">Mejor no</text></g></g>
      <text x="0" y="176" text-anchor="middle" font-size="15" font-weight="600" fill="#9A7B55">Tenés ${E.saldo().p} plateadas y ${E.saldo().d} doradas</text>
    </g>`;
  }

  function pintar() {
    const v = raizRef && raizRef.querySelector('#tienda-vista');
    if (v) v.innerHTML = vista() + modalHTML();
  }

  function confirmarCanje() {
    if (!confirmar) return;
    const it = confirmar.item; confirmar = null;
    if (E.canjear(it.id, it.precio || { p: 0, d: 0 })) {
      S.exito(); S.yupi(); Fx.confeti(800, 300, 50); Fx.estrellitas(800, 300, 12);
      const frase = `¡Canjeaste “${it.nombre}”!`;
      Fx.burbuja(800, 250, frase + (it.tipo === 'kpop' || it.tipo === 'ropas' ? ' Ya podés usarlo en el Vestidor' : it.tipo === 'dibujo' ? ' Ya podés pintarlo' : it.tipo === 'mascotas' ? ' Ya podés ponerlo en Mi Casa' : ''), { fs: 28, dur: 2200 });
    } else S.nada();
    pintar();
  }

  CC.registrar('tienda', {
    montar(raiz) {
      raizRef = raiz; sec = 'dibujos'; pagina = 0; confirmar = null;
      CC.fondo('#FFF6E3');
      raiz.innerHTML = `<g class="escena-tienda"><g id="tienda-vista"></g>${CC.htmlGrano(0.4)}${CC.htmlControles({ menu: false })}</g>`;
      pintar();
      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (confirmar) {
          const bm = CC.cerca(e, '[data-accion]'), am = bm && bm.getAttribute('data-accion');
          if (am === 'si') confirmarCanje();
          else if (am === 'no') { confirmar = null; S.tap(); pintar(); }
          return;
        }
        const acc = CC.cerca(e, '[data-accion]'); if (!acc) return;
        const a = acc.getAttribute('data-accion'), val = acc.getAttribute('data-val');
        if (a === 'sec') { sec = val || 'dibujos'; pagina = 0; S.tap(); pintar(); }
        else if (a === 'pag') {
          const totalPag = Math.max(1, Math.ceil(itemsDe(sec).length / POR_PAGINA));
          pagina = ((pagina + Number(val)) % totalPag + totalPag) % totalPag; S.tap(); pintar();
        } else if (a === 'item') {
          const items = itemsDe(sec), it = items[Number(val)]; if (!it) return;
          if (it.abierto()) {
            if (it.tipo === 'dibujo') { S.pop(1.1); CC.ir('colorear', { x: 800, y: 450, color: '#FFF3F8' }); }
            else { S.tap(); Fx.burbuja(800, 250, it.tipo === 'kpop' ? '¡Ya es tuyo! Usalo en el Vestidor → Grupos' : it.tipo === 'ropas' ? '¡Ya es tuyo! Usalo en el Vestidor' : it.tipo === 'mascotas' ? '¡Ya es tuyo! Ponelo en Mi Casa' : '¡Ya es tuyo!', { fs: 28, dur: 1600 }); }
            return;
          }
          if (E.puede(it.precio)) { confirmar = { item: it }; S.tap(); pintar(); }
          else {
            S.nada();
            Fx.burbuja(800, 250, `Faltan ${E.textoFalta(it.precio)} para “${it.nombre}”`, { fs: 28, dur: 2000 });
          }
        } else if (a === 'atras') { S.tap(); CC.ir('cuentos', { x: 78, y: 78, color: '#FFF3DC' }); }
      });
      S.musica('cajita');
    },
    desmontar() { raizRef = null; sec = 'dibujos'; confirmar = null; },
  });

  // para que otras etapas puedan sumar artículos a la tienda
  CC.Tienda = { catalogo: CATALOGO, secciones: SECCIONES };
})();
