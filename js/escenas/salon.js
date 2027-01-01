/* Violeta's World — Escena: Salón Mágico (pelo, caras, extras y ropa) */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos;
  const C = A.COLORES;
  const esperar = CC.util.esperar;

  const CX = 1000, ESC = 1.05, CY = 222;
  const CHAR_X = CX - 120 * ESC;

  let raizRef = null, editorRef = null, idxCliente = 0;
  let modoSecador = false, soplando = false;

  function cfgActual() { return CC.estado.crew[idxCliente]; }

  function charHTML(cfg, extraClase = '') {
    return A.personaje(cfg, { x: CHAR_X, y: CY, escala: ESC, pose: 'peluqueria', sombra: false, clase: ('respira ' + extraClase).trim() });
  }

  function chipsHTML() {
    let s = '';
    CC.estado.crew.forEach((cfg, i) => {
      const x = 168 + i * 82, y = 80, sel = i === idxCliente;
      s += `<g class="chip-cliente" data-cliente="${i}" role="button" tabindex="0" aria-label="Probar con ${cfg.nombre}" transform="translate(${x} ${y})">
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

  function accionesHTML() {
    return `
      ${CC.botonUI({ x: 1184, y: 686, r: 42, fill: '#8A6BE0', labio: '#6648BF', icono: 'varita', accion: 'sorpresa', etiqueta: 'Cambio sorpresa' })}
      <g class="boton-ui" data-accion="secador" role="button" tabindex="0" aria-label="Secador de pelo" transform="translate(1280 686)">
        <g class="btn-cuerpo">
          <circle cy="5" r="42" fill="#178F84"/>
          <circle r="42" fill="${modoSecador ? '#FFC83D' : '#2EC4B6'}" stroke="${modoSecador ? '#FFFDF8' : 'none'}" stroke-width="6"/>
          ${iconoSecador(modoSecador ? C.tinta : '#FFFDF8', modoSecador ? '#FFC83D' : '#178F84')}
        </g>
      </g>
      <g class="boton-ui" data-accion="listo" role="button" tabindex="0" aria-label="¡Listo!" transform="translate(1366 650)">
        <g class="btn-cuerpo">
          <rect x="0" y="8" width="178" height="70" rx="35" fill="#57A44A"/>
          <rect x="0" y="0" width="178" height="70" rx="35" fill="#74C365" stroke="#FFFDF8" stroke-width="5"/>
          ${A.iconoSVG('camara', 24, 18, 34, '#FFFDF8')}
          <text x="108" y="46" text-anchor="middle" font-size="33" font-weight="600" fill="#FFFDF8">¡Listo!</text>
        </g>
      </g>`;
  }

  function iconoSecador(color, punto) {
    return `<g transform="translate(-24 -23)">
      <g transform="translate(23 23) rotate(-18)">
        <path d="M-15 -7 L-7 -11 L-7 11 L-15 7 Z" fill="${color}"/>
        <rect x="-8" y="-11" width="25" height="22" rx="11" fill="${color}"/>
        <path d="M-3 10 L-7 24 L1 24 L5 10 Z" fill="${color}"/>
        <circle cx="7" cy="0" r="4" fill="${punto}"/>
      </g>
    </g>`;
  }

  const SECADOR_HTML = (() => {
    return `<g transform="rotate(-14)">
      <path d="M-8 10 L-30 44" stroke="#E0A31C" stroke-width="16" stroke-linecap="round"/>
      <rect x="-32" y="-24" width="62" height="46" rx="23" fill="#FFC83D"/>
      <rect x="-40" y="-30" width="34" height="58" rx="15" fill="#FF6B57"/>
      <rect x="-48" y="-22" width="14" height="42" rx="6" fill="#E8503F"/>
      <circle cx="14" cy="-4" r="8" fill="#FFF7E8"/><circle cx="14" cy="-4" r="3.5" fill="#2E2545"/>
      <path d="M-58 -16 L-78 -20 M-58 0 L-80 0 M-58 14 L-78 18" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity=".9"/>
    </g>`;
  })();

  // ---------------------------------------------------------------- pintar partes dinámicas
  function pintarCliente(anim = 'pop') {
    const cont = raizRef && raizRef.querySelector('#cliente-salon');
    if (!cont) return;
    cont.innerHTML = charHTML(cfgActual(), anim);
  }
  function pintarChips() {
    const c = raizRef && raizRef.querySelector('#chips-salon');
    if (c) c.innerHTML = chipsHTML();
  }
  function pintarAcciones() {
    const c = raizRef && raizRef.querySelector('#acciones-salon');
    if (c) c.innerHTML = accionesHTML();
  }
  function etapa() { return raizRef && raizRef.querySelector('.escena-salon'); }

  function chispasPelo(n = 8) {
    Fx.estrellitas(CX - 150, 270, Math.ceil(n / 2));
    Fx.estrellitas(CX + 150, 270, Math.floor(n / 2));
  }

  function cambiarCliente(i) {
    if (i === idxCliente) return;
    detenerSoplado();
    idxCliente = i;
    S.pop(1.1);
    pintarCliente('pop');
    pintarChips();
    if (editorRef) editorRef.actualizar();
  }

  function sorpresa() {
    const r = (n) => Math.floor(Math.random() * n);
    const cambios = {
      pelo: r(A.ESTILOS_PELO.length), colorPelo: r(A.PELOS.length), ropa: r(A.ROPAS.length),
      estiloRopa: A.ESTILOS_ROPA[r(3)], extra: A.EXTRAS[r(A.EXTRAS.length)], cara: A.CARAS[r(A.CARAS.length)],
    };
    CC.cambiarCrew(idxCliente, cambios);
    S.magia();
    pintarCliente('pop');
    pintarChips();
    if (editorRef) editorRef.actualizar();
    Fx.estrellitas(CX, 290, 18, ['#FFC83D', '#FF8FB8', '#2EC4B6', '#FFFDF8', '#8A6BE0']);
    Fx.confeti(CX, 230, 22);
  }

  function listo() {
    if (modoSecador) activarSecador(false);
    detenerSoplado();
    S.foto();
    S.exito();
    const flash = raizRef.querySelector('#flash');
    if (flash) {
      const a = CC.util.anim(flash, [{ opacity: 0 }, { opacity: 0.85, offset: 0.15 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
      if (a) a.onfinish = () => flash.setAttribute('opacity', '0');
    }
    esperar(160, () => {
      Fx.confeti(CX, 270, 70);
      Fx.estrellitas(CX, 300, 14);
      const frases = ['¡Guapa!', '¡Qué lindo!', '¡Espectacular!', '¡Brillas!', '¡Wow!'];
      const frase = frases[Math.floor(Math.random() * frases.length)];
      Fx.burbuja(CX + 60, 220, frase, { icono: 'corazon', iconoColor: '#FF5C86', dur: 1900 });
      const pj = raizRef.querySelector('#cliente-salon .personaje');
      if (pj) {
        pj.classList.remove('respira');
        pj.classList.add('salta');
        esperar(620, () => { pj.classList.remove('salta'); pj.classList.add('respira'); });
      }
      Fx.corazones(CX, 330, 6);
    });
  }

  // ---------------------------------------------------------------- secador
  function activarSecador(si) {
    modoSecador = si;
    if (!si) detenerSoplado();
    const e = etapa();
    if (e) e.classList.toggle('modo-secador', si);
    const fl = raizRef && raizRef.querySelector('#herramienta-flotante');
    if (fl) fl.setAttribute('opacity', si ? '1' : '0');
    pintarAcciones();
    S.tap();
  }
  function empezarSoplado() {
    if (!modoSecador || soplando) return;
    soplando = true;
    S.secadorSi();
    const pj = raizRef.querySelector('#cliente-salon .personaje');
    if (pj) { pj.classList.remove('respira', 'pop', 'salta'); pj.classList.add('soplado'); }
    const e = etapa();
    if (e) e.classList.add('modo-soplado');
  }
  function detenerSoplado() {
    if (!soplando) return;
    soplando = false;
    S.secadorNo();
    const pj = raizRef && raizRef.querySelector('#cliente-salon .personaje');
    if (pj) { pj.classList.remove('soplado'); pj.classList.add('respira'); }
    const e = etapa();
    if (e) e.classList.remove('modo-soplado');
  }
  function moverHerramienta(p) {
    const fl = raizRef && raizRef.querySelector('#herramienta-flotante');
    if (!fl) return;
    const visible = modoSecador && !(p.y > 632 || p.y < 130 && p.x > 1300);
    fl.setAttribute('opacity', visible ? '1' : '0');
    fl.setAttribute('transform', `translate(${p.x} ${p.y})`);
  }

  // ---------------------------------------------------------------- arte de la escena
  function arteSalon() {
    // azulejos del piso
    let piso = `<rect x="0" y="668" width="1600" height="232" fill="#FFF0E0"/>`;
    for (let r = 0; r < 4; r++) {
      for (let c = -1; c < 17; c++) {
        if ((r + c) % 2 === 0) {
          const x = c * 100 + (r % 2 ? 50 : 0), y = 668 + r * 58;
          piso += `<rect x="${x}" y="${y}" width="100" height="58" fill="#FFE3D2"/>`;
        }
      }
    }
    // focos del espejo
    let focos = '';
    for (let k = 0; k < 12; k++) {
      const ang = (k * 30 + 15) * Math.PI / 180;
      const x = 1000 + Math.cos(ang) * 190, y = 330 + Math.sin(ang) * 220;
      focos += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="#FFF7E8"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#FFE08A"/>`;
    }
    // rayas del papel
    let rayas = '';
    for (let x = 0; x < 1600; x += 88) rayas += `<rect x="${x}" y="0" width="36" height="660" fill="#FFD2E1"/>`;

    return `
      <rect width="1600" height="900" fill="#FFDCE8"/>
      ${rayas}
      <rect x="0" y="560" width="1600" height="108" fill="#FFF3E4"/>
      <rect x="0" y="552" width="1600" height="14" rx="7" fill="#F6E2CC"/>
      <rect x="0" y="652" width="1600" height="16" fill="#F4BBD0"/>
      ${piso}
      <ellipse cx="${CX}" cy="792" rx="370" ry="62" fill="#FFC1D6"/>
      <ellipse cx="${CX}" cy="792" rx="316" ry="48" fill="none" stroke="#FFD9E5" stroke-width="10" stroke-dasharray="2 26" stroke-linecap="round"/>

      <!-- Ventana -->
      <defs>
        <clipPath id="clip-ventana"><rect x="128" y="132" width="284" height="448" rx="142"/></clipPath>
        <clipPath id="clip-cli"><circle cx="0" cy="0" r="29"/></clipPath>
      </defs>
      <g transform="translate(0 42)">
      <rect x="106" y="110" width="328" height="470" rx="164" fill="#FFF7E8"/>
      <g clip-path="url(#clip-ventana)">
        <rect x="128" y="132" width="284" height="448" fill="#8FD7F2"/>
        <rect x="128" y="470" width="284" height="120" fill="#A9E2F5"/>
        <circle cx="356" cy="212" r="38" fill="#FFD65C"/><circle cx="356" cy="212" r="52" fill="#FFE08A" opacity=".4"/>
        <g class="anim-flotar"><g transform="translate(206 236)">${A.nube(0, 0, 0.5)}</g></g>
        <g class="anim-flotar" style="animation-delay:-2s"><g transform="translate(320 330)">${A.nube(0, 0, 0.4, '#FFFFFF', 0.85)}</g></g>
        <path d="M120 560 Q210 490 300 520 T430 512 L430 590 L120 590 Z" fill="#8CD47F"/>
        <path d="M120 590 Q230 540 330 566 T430 556 L430 590 Z" fill="#6FCB6A"/>
        <rect x="264" y="132" width="12" height="448" fill="#FFF7E8"/>
        <rect x="128" y="336" width="284" height="12" fill="#FFF7E8"/>
      </g>
      <!-- Cortinas -->
      <g>
        <path d="M96 96 C150 96 168 150 166 220 C164 300 178 380 150 570 L104 570 Z" fill="#FF8FB8"/>
        <path d="M112 110 Q136 200 128 360 M130 112 Q148 220 140 420" stroke="#E36C98" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
        <rect x="92" y="86" width="368" height="16" rx="8" fill="#FFC83D"/>
        <circle cx="88" cy="94" r="15" fill="#FFC83D"/><circle cx="464" cy="94" r="15" fill="#FFC83D"/>
      </g>
      <g>
        <path d="M444 96 C390 96 372 150 374 220 C376 300 362 380 390 570 L436 570 Z" fill="#FF8FB8"/>
        <path d="M428 110 Q404 200 412 360 M410 112 Q392 220 400 420" stroke="#E36C98" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
      </g>
      <rect x="90" y="566" width="360" height="26" rx="13" fill="#FFF7E8"/>
      <rect x="102" y="588" width="336" height="12" rx="6" fill="#E9D5BC"/>
      </g>

      <!-- Lámparas colgantes -->
      <g>
        <rect x="686" y="0" width="8" height="66" rx="4" fill="#B9895F"/>
        <path d="M650 118 Q654 72 690 66 Q726 72 730 118 Z" fill="#FFC83D"/>
        <rect x="644" y="112" width="92" height="16" rx="8" fill="#E0A31C"/>
        <circle cx="690" cy="134" r="15" fill="#FFF3C4"/><circle cx="690" cy="134" r="8" fill="#FFE08A"/>
      </g>
      <g>
        <rect x="1276" y="0" width="8" height="54" rx="4" fill="#B9895F"/>
        <path d="M1240 104 Q1244 58 1280 52 Q1316 58 1320 104 Z" fill="#2EC4B6"/>
        <rect x="1234" y="98" width="92" height="16" rx="8" fill="#1B9F93"/>
        <circle cx="1280" cy="120" r="15" fill="#D8F8F2"/><circle cx="1280" cy="120" r="8" fill="#9FE9E0"/>
      </g>

      <!-- Cuadro y estante decorativo -->
      <g transform="rotate(3 614 226)">
        <rect x="552" y="158" width="124" height="140" rx="22" fill="#D9C4A3"/>
        <rect x="552" y="150" width="124" height="140" rx="22" fill="#FFF7E8"/>
        <rect x="566" y="164" width="96" height="112" rx="14" fill="#CDEFE3"/>
        <path d="M590 208 L590 240 M640 208 L640 240" stroke="${C.tinta}" stroke-width="0"/>
        ${A.iconoSVG('tijeras', 584, 186, 60, C.tinta)}
        ${A.estrella(636, 254, 8, '#FFC83D')}
      </g>
      <g>
        <rect x="548" y="404" width="188" height="18" rx="9" fill="#E0A31C"/>
        <rect x="548" y="398" width="188" height="18" rx="9" fill="#FFC83D"/>
        <rect x="576" y="372" width="30" height="30" rx="10" fill="#FF8FB8"/><rect x="582" y="360" width="18" height="14" rx="5" fill="#FFC83D"/>
        <rect x="618" y="364" width="26" height="38" rx="9" fill="#8A6BE0"/><rect x="623" y="354" width="16" height="12" rx="5" fill="#FFF7E8"/>
        <rect x="656" y="376" width="34" height="26" rx="10" fill="#2EC4B6"/><rect x="662" y="366" width="22" height="12" rx="6" fill="#FFF7E8"/>
        <circle cx="712" cy="384" r="14" fill="#FFC83D"/><circle cx="712" cy="370" r="8" fill="#74C365"/><circle cx="700" cy="378" r="8" fill="#74C365"/><circle cx="724" cy="378" r="8" fill="#74C365"/>
      </g>

      <!-- Mueble auxiliar -->
      <g>
        <ellipse cx="552" cy="652" rx="86" ry="10" fill="#1E1830" opacity=".08"/>
        <rect x="470" y="598" width="164" height="110" rx="26" fill="#1FA598"/>
        <rect x="470" y="590" width="164" height="108" rx="26" fill="#7FE0D6"/>
        <rect x="488" y="614" width="128" height="28" rx="12" fill="#B9F1EA"/>
        <rect x="488" y="650" width="128" height="26" rx="12" fill="#B9F1EA"/>
        <circle cx="552" cy="628" r="6.5" fill="#1FA598"/><circle cx="552" cy="663" r="6" fill="#1FA598"/>
        <rect x="480" y="574" width="70" height="20" rx="9" fill="#FF8FB8"/><rect x="486" y="558" width="58" height="18" rx="9" fill="#FFF7E8"/><rect x="492" y="544" width="46" height="16" rx="8" fill="#FFC83D"/>
        <rect x="566" y="552" width="28" height="42" rx="10" fill="#8A6BE0"/><rect x="572" y="538" width="16" height="16" rx="6" fill="#FFC83D"/>
        <rect x="602" y="566" width="13" height="28" rx="6.5" fill="#FF6B57"/><rect x="609" y="558" width="18" height="9" rx="4.5" fill="#FFF7E8"/>
        <circle cx="552" cy="655" r="0"/>
      </g>
      <g transform="translate(0 -30)">
      <!-- Tocador: espejo -->
      <ellipse cx="1000" cy="330" rx="250" ry="280" fill="#FFE9F1"/>
      <ellipse cx="1000" cy="330" rx="208" ry="238" fill="#FFC83D"/>
      <ellipse cx="1000" cy="330" rx="190" ry="220" fill="none" stroke="#FFE08A" stroke-width="8" opacity=".8"/>
      ${focos}
      <ellipse cx="1000" cy="330" rx="172" ry="200" fill="#D6F2F5"/>
      <ellipse cx="1000" cy="390" rx="172" ry="140" fill="#C2EBF0" opacity=".75"/>
      <path d="M888 252 L958 172 M864 332 L986 190 M1082 468 L1140 394" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity=".55"/>
      <circle cx="1136" cy="206" r="11" fill="#FFFFFF" opacity=".7"/>

      <!-- Sillón -->
      <rect x="880" y="302" width="240" height="356" rx="74" fill="#E8503F"/>
      <rect x="886" y="296" width="228" height="350" rx="70" fill="#FF6B57"/>
      <rect x="908" y="318" width="184" height="296" rx="56" fill="#FF7D6C"/>
      <circle cx="950" cy="372" r="7" fill="#E8503F" opacity=".5"/><circle cx="1050" cy="372" r="7" fill="#E8503F" opacity=".5"/>
      <circle cx="950" cy="470" r="7" fill="#E8503F" opacity=".5"/><circle cx="1050" cy="470" r="7" fill="#E8503F" opacity=".5"/>
      <ellipse cx="1000" cy="812" rx="162" ry="30" fill="#178F84"/>
      <ellipse cx="1000" cy="798" rx="162" ry="30" fill="#2EC4B6"/>
      <ellipse cx="1000" cy="794" rx="122" ry="20" fill="#6FDCD2" opacity=".55"/>
      <rect x="974" y="700" width="52" height="98" rx="16" fill="#E0A31C"/>
      <rect x="978" y="700" width="44" height="94" rx="14" fill="#FFC83D"/>
      <rect x="842" y="634" width="316" height="92" rx="42" fill="#E8503F"/>
      <rect x="842" y="622" width="316" height="88" rx="42" fill="#FF6B57"/>
      <path d="M876 646 Q1000 660 1124 646" stroke="#FF9384" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>
      <rect x="826" y="606" width="40" height="74" rx="18" fill="#E0A31C"/>
      <rect x="1134" y="606" width="40" height="74" rx="18" fill="#E0A31C"/>
      <rect x="794" y="578" width="128" height="40" rx="20" fill="#E0A31C"/>
      <rect x="794" y="566" width="128" height="40" rx="20" fill="#FFC83D"/>
      <rect x="1078" y="578" width="128" height="40" rx="20" fill="#E0A31C"/>
      <rect x="1078" y="566" width="128" height="40" rx="20" fill="#FFC83D"/>
      </g>

      ${A.planta(1404, 792, 1.22, '#FF8FB8')}
      <g>
        <ellipse cx="520" cy="792" rx="52" ry="10" fill="#1E1830" opacity=".1"/>
      </g>`;
  }

  const VIENTO = `
    <g id="viento" pointer-events="none">
      <path d="M868 300 q-26 -12 -48 2 M852 344 q-32 4 -52 -8 M884 392 q-24 14 -46 10" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M1132 300 q26 -12 48 2 M1148 344 q32 4 52 -8 M1116 392 q24 14 46 10" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round"/>
      <g fill="#FFE08A">
        <circle cx="858" cy="262" r="7"/><circle cx="1146" cy="252" r="8"/><circle cx="1178" cy="372" r="6"/><circle cx="828" cy="374" r="6"/>
      </g>
    </g>`;

  // ---------------------------------------------------------------- montaje
  CC.registrar('salon', {
    montar(raiz, params) {
      CC.fondo('#FFDCE8');
      raizRef = raiz;
      idxCliente = (params && Number.isInteger(params.cliente)) ? params.cliente : 0;
      if (idxCliente < 0 || idxCliente >= CC.estado.crew.length) idxCliente = 0;
      modoSecador = false; soplando = false;

      raiz.innerHTML = `
      <g class="escena-salon">
        <g class="zona-juego">
          ${arteSalon()}
          <g id="cliente-salon">${charHTML(cfgActual(), 'pop')}</g>
          <g transform="translate(0 -30)">${VIENTO}</g>
        </g>
        <g id="chips-salon">${chipsHTML()}</g>
        <g class="editor-salon"></g>
        <g id="acciones-salon">${accionesHTML()}</g>
        <g id="herramienta-flotante" opacity="0" pointer-events="none">${SECADOR_HTML}</g>
        <rect id="flash" width="1600" height="900" fill="#FFFDF8" opacity="0" pointer-events="none"/>
        ${CC.htmlGrano(0.45)}
        ${CC.htmlControles({ volver: true })}
      </g>`;

      editorRef = CC.Editor.crear(raiz.querySelector('.editor-salon'), {
        obtener: cfgActual,
        cambiar(cambios) {
          CC.cambiarCrew(idxCliente, cambios);
          if ('pelo' in cambios) { S.pop(0.95 + Math.random() * 0.35); }
          else if ('colorPelo' in cambios) { S.chispa(); }
          else if ('cara' in cambios) { S.quien(); }
          else if ('extra' in cambios) { S.pop(1.35); }
          else { S.pop(1.2); }
          pintarCliente('pop');
          pintarChips();
          if (!('cara' in cambios)) chispasPelo(6);
        },
      });

      // delegación de clics de la escena
      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        const chip = CC.cerca(e, '[data-cliente]');
        if (chip) { cambiarCliente(Number(chip.getAttribute('data-cliente'))); return; }
        const acc = CC.cerca(e, '[data-accion]');
        if (acc) {
          const a = acc.getAttribute('data-accion');
          if (a === 'sorpresa') { detenerSoplado(); sorpresa(); }
          else if (a === 'secador') activarSecador(!modoSecador);
          else if (a === 'listo') listo();
          return;
        }
        // con el secador activo: mantener pulsado en la zona de juego para soplar
        if (modoSecador && CC.cerca(e, '.zona-juego')) {
          const p = CC.punto(e);
          moverHerramienta({ x: p.x + 34, y: p.y - 34 });
          empezarSoplado();
        }
      });
      CC.util.escuchar(window, 'pointermove', (e) => {
        if (!modoSecador) return;
        const p = CC.punto(e);
        moverHerramienta({ x: p.x + 34, y: p.y - 34 });
        if (soplando && p.y > 640) detenerSoplado();
      });
      CC.util.escuchar(window, 'pointerup', () => detenerSoplado());
      CC.util.escuchar(window, 'pointercancel', () => detenerSoplado());
      CC.util.escuchar(window, 'blur', () => detenerSoplado());

      S.musica('dulce');
    },
    desmontar() {
      detenerSoplado();
      modoSecador = false; soplando = false; idxCliente = 0;
      editorRef = null; raizRef = null;
    },
  });
})();
