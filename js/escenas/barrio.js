/* Casita Chispa — Escena: El Barrio (mapa principal) + Vestidor */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos;
  const C = A.COLORES;

  // ---------------------------------------------------------------- piezas de edificios
  function toldo(x, y, w, h, colBar, colA, colB, n, texto, colorTexto) {
    const sw = w / n;
    let s = `<rect x="${x + 5}" y="${y + 8}" width="${w}" height="${h}" rx="16" fill="#1E1830" opacity=".09"/>`;
    for (let i = 0; i < n; i++) {
      const sx = x + i * sw;
      const col = i % 2 ? colB : colA;
      s += `<path d="M${sx} ${y} h${sw + 0.6} v${h - sw / 2} a${sw / 2} ${sw / 2} 0 0 1 -${sw} 0 Z" fill="${col}"/>`;
    }
    s += `<rect x="${x - 8}" y="${y - 12}" width="${w + 16}" height="36" rx="18" fill="${colBar}"/>`;
    if (texto) s += `<text x="${x + w / 2}" y="${y + 13}" text-anchor="middle" font-size="31" font-weight="600" fill="${colorTexto}">${texto}</text>`;
    return s;
  }

  function lazo(x, y, s = 1, col = '#FF6B8B', luz = '#FFB6D2', osc = '#E8507E') {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-4 6 C-18 -22 -48 -26 -46 0 C-44 24 -18 24 -4 6 Z" fill="${col}"/>
      <path d="M4 6 C18 -22 48 -26 46 0 C44 24 18 24 4 6 Z" fill="${col}"/>
      <path d="M-34 -2 Q-24 -10 -14 -2 M34 -2 Q24 -10 14 -2" stroke="${luz}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="-10" y="-8" width="20" height="28" rx="9" fill="${osc}"/>
      <circle cx="0" cy="6" r="5" fill="${luz}" opacity=".7"/>
    </g>`;
  }

  function casa() {
    return `
      <ellipse cx="0" cy="692" rx="220" ry="18" fill="#1E1830" opacity=".10"/>
      <g class="anim-flotar-lento">
        <circle cx="128" cy="246" r="13" fill="#FFFDF8" opacity=".85"/>
        <circle cx="146" cy="214" r="18" fill="#FFFDF8" opacity=".8"/>
        <circle cx="170" cy="174" r="24" fill="#FFFDF8" opacity=".7"/>
      </g>
      <rect x="86" y="294" width="50" height="100" rx="12" fill="#8A6BE0"/>
      <rect x="78" y="284" width="66" height="24" rx="12" fill="#A88FEF"/>
      <rect x="-168" y="440" width="336" height="250" rx="28" fill="#FFF1D6"/>
      <path d="M126 440 h42 v250 h-42 Z" fill="#F3DDB9" opacity=".5"/>
      <path d="M-212 462 L-46 302 Q0 262 46 302 L212 462 Q226 478 204 478 L-204 478 Q-226 478 -212 462 Z" fill="#FF6B57"/>
      <path d="M-158 438 L-40 324" stroke="#FF9384" stroke-width="14" stroke-linecap="round" opacity=".7"/>
      <rect x="-216" y="458" width="432" height="36" rx="18" fill="#E8503F"/>
      <circle cx="0" cy="396" r="38" fill="#FFF7E8"/><circle cx="0" cy="396" r="27" fill="#8FD7F2"/>
      <rect x="-3.5" y="369" width="7" height="54" fill="#FFF7E8"/><rect x="-27" y="392.5" width="54" height="7" fill="#FFF7E8"/>
      <g transform="rotate(-2 0 322)">
        <rect x="-102" y="299" width="204" height="54" rx="27" fill="#D9C4A3"/>
        <rect x="-102" y="293" width="204" height="54" rx="27" fill="#FFF7E8"/>
        <text x="0" y="331" text-anchor="middle" font-size="32" font-weight="600" fill="${C.tinta}">Mi Casa</text>
      </g>
      <path d="M-52 690 L-52 574 Q-52 522 0 522 Q52 522 52 574 L52 690 Z" fill="#2EC4B6"/>
      <path d="M-52 690 L-52 574 Q-52 522 0 522 Q52 522 52 574 L14 574 Q14 532 -18 530 Z" fill="#4FD3C6" opacity=".55"/>
      <circle cx="0" cy="580" r="24" fill="#CFF1F3"/><rect x="-3" y="556" width="6" height="48" fill="#FFF7E8"/><rect x="-24" y="577" width="48" height="6" fill="#FFF7E8"/>
      <circle cx="32" cy="636" r="7.5" fill="#FFC83D"/>
      <g>
        <rect x="-146" y="524" width="66" height="80" rx="18" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="10"/>
        <path d="M-113 528 V600 M-142 564 H-84" stroke="#FFF7E8" stroke-width="6"/>
        <rect x="-154" y="602" width="82" height="20" rx="10" fill="#FF9F43"/>
        <circle cx="-138" cy="596" r="10" fill="#74C365"/><circle cx="-114" cy="592" r="11" fill="#74C365"/><circle cx="-92" cy="596" r="9" fill="#74C365"/>
        <circle cx="-136" cy="590" r="6" fill="#FF8FB8"/><circle cx="-114" cy="585" r="7" fill="#FFC83D"/><circle cx="-92" cy="590" r="5.5" fill="#FF6B57"/>
      </g>
      <g>
        <rect x="80" y="524" width="66" height="80" rx="18" fill="#8FD7F2" stroke="#FFF7E8" stroke-width="10"/>
        <path d="M113 528 V600 M84 564 H142" stroke="#FFF7E8" stroke-width="6"/>
        <rect x="72" y="602" width="82" height="20" rx="10" fill="#FF9F43"/>
        <circle cx="88" cy="596" r="10" fill="#74C365"/><circle cx="112" cy="592" r="11" fill="#74C365"/><circle cx="134" cy="596" r="9" fill="#74C365"/>
        <circle cx="90" cy="590" r="6" fill="#FFC83D"/><circle cx="112" cy="585" r="7" fill="#FF8FB8"/><circle cx="134" cy="590" r="5.5" fill="#FF6B57"/>
      </g>
      <g fill="#57B85C">
        <circle cx="-162" cy="674" r="27"/><circle cx="-198" cy="678" r="21"/><circle cx="-128" cy="682" r="17"/>
        <circle cx="164" cy="674" r="27"/><circle cx="198" cy="678" r="21"/><circle cx="130" cy="682" r="17"/>
      </g>
      <g fill="#7FD37B"><circle cx="-170" cy="662" r="9"/><circle cx="156" cy="662" r="9"/><circle cx="-192" cy="668" r="7"/><circle cx="194" cy="668" r="7"/></g>`;
  }

  function salon() {
    return `
      <ellipse cx="0" cy="692" rx="208" ry="18" fill="#1E1830" opacity=".10"/>
      <rect x="-16" y="252" width="32" height="50" rx="10" fill="#E0A31C"/>
      <g class="anim-vaiven-suave">
        <circle cx="0" cy="198" r="82" fill="#FFC83D"/>
        <circle cx="0" cy="198" r="62" fill="#CFF1F3"/>
        <path d="M-42 172 L-14 144 M-30 196 L4 162 M22 226 L42 206" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".75"/>
        ${lazo(0, 118, 0.8)}
        ${A.estrella(62, 136, 15, '#FFF7E8', 'class="anim-latir"')}
      </g>
      <rect x="-176" y="314" width="352" height="376" rx="30" fill="#FFE1EA"/>
      <rect x="-176" y="650" width="352" height="40" rx="20" fill="#FFD1E0"/>
      <rect x="-190" y="296" width="380" height="42" rx="21" fill="#E36C98"/>
      <rect x="-190" y="288" width="380" height="42" rx="21" fill="#FF8FB8"/>
      <text x="0" y="320" text-anchor="middle" font-size="31" font-weight="600" fill="#FFFDF8">Salón Mágico</text>
      ${toldo(-186, 356, 372, 98, '#FF6B57', '#FFF7E8', '#FF8FB8', 8)}
      ${A.corazon(-138, 462, 12, '#FFB6D2')}${A.estrella(142, 466, 13, '#FFD45C')}
      <g>
        <rect x="-148" y="478" width="96" height="122" rx="26" fill="#FFF7E8"/>
        <rect x="-137" y="489" width="74" height="100" rx="18" fill="#CFF1F3"/>
        <path d="M-128 502 L-106 502" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>
        <circle cx="-100" cy="540" r="21" fill="#F9C9A2"/>
        <path d="M-123 542 C-123 506 -77 506 -77 542 C-86 531 -95 529 -104 531 C-112 533 -118 537 -123 542 Z" fill="#FF7FB0"/>
        <circle cx="-108" cy="543" r="2.8" fill="#2B2233"/><circle cx="-92" cy="543" r="2.8" fill="#2B2233"/>
        <path d="M-106 551 Q-100 556 -94 551" stroke="#7A3342" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <ellipse cx="-112" cy="550" rx="4" ry="2.5" fill="#FF6F95" opacity=".55"/><ellipse cx="-88" cy="550" rx="4" ry="2.5" fill="#FF6F95" opacity=".55"/>
        <path d="M-124 590 Q-124 572 -100 570 Q-76 572 -76 590 Z" fill="#FF8FB8"/>
        <rect x="-154" y="594" width="108" height="17" rx="8.5" fill="#FFF7E8"/>
      </g>
      <g>
        <rect x="54" y="478" width="96" height="122" rx="26" fill="#FFF7E8"/>
        <rect x="65" y="489" width="74" height="100" rx="18" fill="#CFF1F3"/>
        <path d="M74 500 L96 500" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>
        <rect x="72" y="560" width="60" height="5" rx="2.5" fill="#FFF7E8"/>
        <rect x="72" y="520" width="60" height="5" rx="2.5" fill="#FFF7E8"/>
        <rect x="76" y="534" width="17" height="26" rx="6" fill="#FF6B57"/><rect x="80" y="528" width="9" height="8" rx="3" fill="#FFC83D"/>
        <rect x="98" y="540" width="16" height="20" rx="6" fill="#8A6BE0"/><rect x="101" y="534" width="10" height="8" rx="3" fill="#FFC83D"/>
        <rect x="118" y="530" width="16" height="30" rx="6" fill="#2EC4B6"/><rect x="121" y="524" width="10" height="8" rx="3" fill="#FFC83D"/>
        <rect x="78" y="574" width="18" height="15" rx="5" fill="#FFC83D"/><rect x="102" y="572" width="22" height="17" rx="6" fill="#FF8FB8"/>
        <rect x="50" y="594" width="104" height="17" rx="8.5" fill="#FFF7E8"/>
      </g>
      <path d="M-48 690 V570 Q-48 524 0 524 Q48 524 48 570 V690 Z" fill="#FFC83D"/>
      <path d="M-48 690 V570 Q-48 524 0 524 Q48 524 48 570 L16 570 Q16 536 -16 534 Z" fill="#FFDD77" opacity=".6"/>
      <rect x="-25" y="558" width="50" height="66" rx="20" fill="#CFF1F3"/>
      <path d="M-14 572 L4 572" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <circle cx="27" cy="634" r="7.5" fill="${C.tinta}"/>
      ${A.planta(-214, 690, 0.84, '#5AB8F0')}
      ${A.planta(214, 690, 0.84, '#FFC83D')}`;
  }

  function heladeria() {
    return `
      <ellipse cx="0" cy="692" rx="206" ry="18" fill="#1E1830" opacity=".10"/>
      <rect x="-184" y="324" width="368" height="44" rx="18" fill="#1B9F93"/>
      <rect x="-184" y="318" width="368" height="44" rx="18" fill="#2EC4B6"/>
      <g class="anim-flotar-lento">
        <path d="M-48 250 L0 346 L48 250 Z" fill="#E7A65A"/>
        <path d="M-30 262 L-4 322 M0 258 L0 322 M30 262 L4 322 M-14 250 L16 296 M14 250 L-16 296" stroke="#C9853F" stroke-width="5" stroke-linecap="round"/>
        <circle cx="-36" cy="230" r="42" fill="#9FE3D5"/>
        <circle cx="36" cy="228" r="42" fill="#FFD66B"/>
        <circle cx="0" cy="188" r="50" fill="#FF8FB8"/>
        <path d="M-44 216 Q-24 202 0 202" stroke="#FFB6D2" stroke-width="8" fill="none" stroke-linecap="round"/>
        <path d="M-58 238 Q-44 226 -26 226" stroke="#CBF5EE" stroke-width="8" fill="none" stroke-linecap="round"/>
        <path d="M16 238 Q30 226 50 228" stroke="#FFE9A8" stroke-width="8" fill="none" stroke-linecap="round"/>
        <circle cx="22" cy="178" r="5" fill="#E8505B"/><circle cx="-20" cy="196" r="5" fill="#E8505B"/><circle cx="-12" cy="168" r="4" fill="#E8505B"/>
        <circle cx="-50" cy="244" r="4.5" fill="#C9853F"/><circle cx="52" cy="246" r="4.5" fill="#C9853F"/><circle cx="-22" cy="244" r="5" fill="#C9853F"/><circle cx="26" cy="252" r="5" fill="#C9853F"/>
        <circle cx="0" cy="132" r="13" fill="#E8505B"/>
        <path d="M3 122 Q8 104 22 100" stroke="#57A44A" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      </g>
      <rect x="-172" y="336" width="344" height="354" rx="28" fill="#CDEFE3"/>
      <rect x="-172" y="652" width="344" height="38" rx="19" fill="#B7E4D5"/>
      ${toldo(-182, 396, 364, 98, '#1FA598', '#FFF7E8', '#FF8FB8', 8, 'Heladería', '#FFFDF8')}
      ${A.corazon(-140, 362, 11, '#FF9FC1')}${A.estrella(142, 364, 12, '#FFD45C')}
      <g>
        <rect x="-150" y="508" width="170" height="118" rx="26" fill="#FFF7E8"/>
        <rect x="-139" y="519" width="148" height="96" rx="18" fill="#CFF1F3"/>
        <path d="M-128 532 L-106 532" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>
        <rect x="-130" y="588" width="130" height="20" rx="8" fill="#FFD9B8"/>
        <g>
          <rect x="-126" y="566" width="34" height="26" rx="8" fill="#FF8FB8"/><ellipse cx="-109" cy="566" rx="17" ry="6" fill="#FFB6D2"/><circle cx="-109" cy="550" r="14" fill="#FFB6D2"/>
          <rect x="-84" y="566" width="34" height="26" rx="8" fill="#FFC83D"/><ellipse cx="-67" cy="566" rx="17" ry="6" fill="#FFE08A"/><circle cx="-67" cy="550" r="14" fill="#FFE08A"/>
          <rect x="-42" y="566" width="34" height="26" rx="8" fill="#2EC4B6"/><ellipse cx="-25" cy="566" rx="17" ry="6" fill="#7FE0D6"/><circle cx="-25" cy="550" r="14" fill="#7FE0D6"/>
          <circle cx="-111" cy="546" r="2.6" fill="#E8505B"/><circle cx="-64" cy="547" r="2.6" fill="#C9853F"/><circle cx="-28" cy="546" r="2.6" fill="#57A44A"/>
        </g>
      </g>
      <path d="M40 690 V588 Q40 536 88 536 Q136 536 136 588 V690 Z" fill="#FF6B57"/>
      <path d="M40 690 V588 Q40 536 88 536 Q136 536 136 588 L108 588 Q108 552 78 550 Z" fill="#FF8B7B" opacity=".6"/>
      <circle cx="88" cy="588" r="24" fill="#CFF1F3" stroke="#FFF7E8" stroke-width="7"/>
      <path d="M76 580 L90 580" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <circle cx="120" cy="644" r="7.5" fill="#FFC83D"/>
      ${A.planta(-206, 690, 0.8, '#FF8FB8')}
      ${A.planta(206, 690, 0.8, '#2EC4B6')}`;
  }

  // ---------------------------------------------------------------- escena
  let raizRef = null, overlay = null, editorRef = null, idxEdit = -1, previewTimer = null;

  function dibujarCrew() {
    const cont = raizRef && raizRef.querySelector('#crew-hub');
    if (!cont) return;
    const centros = [178, 366, 554, 742];
    let s = '';
    CC.estado.crew.forEach((cfg, i) => {
      const cx = centros[i], y = 693;
            s += `<g class="crew-miembro" data-editar="${i}" role="button" tabindex="0" aria-label="Cambiar el look de ${cfg.nombre}" transform="translate(${cx} 0)">
        <ellipse cx="0" cy="890" rx="66" ry="12" fill="#1E1830" opacity=".13"/>
        ${A.personaje(cfg, { x: -120 * 0.47, y: 693, escala: 0.47, pose: 'parado', sombra: false, clase: 'respira', attrs: `style="--retraso:${i * -0.45}s"` })}
        <g class="badge-lapiz" transform="translate(50 704)">
          <g class="btn-cuerpo">
            <circle cy="4" r="21" fill="#D69C14"/>
            <circle r="21" fill="#FFC83D" stroke="#FFFDF8" stroke-width="4"/>
            ${A.iconoSVG('lapiz', -12, -12, 24, C.tinta)}
          </g>
        </g>
      </g>`;
    });
    cont.innerHTML = s;
  }

  function abrirVestidor(i) {
    if (overlay) return;
    idxEdit = i;
    S.pop(1.1);
    const cfg = CC.estado.crew[i];
    const tope = document.getElementById('tope');
    overlay = CC.el('g', { class: 'vestidor' });
    overlay.innerHTML = `
      <rect width="1600" height="900" fill="#FFF0D2"/>
      <g opacity=".6">
        ${Array.from({ length: 12 }, (_, k) => { const a = (k * 30 - 90) * Math.PI / 180; return `<path d="M800 430 L${800 + Math.cos(a - 0.11) * 1100} ${430 + Math.sin(a - 0.11) * 1100} L${800 + Math.cos(a + 0.11) * 1100} ${430 + Math.sin(a + 0.11) * 1100} Z" fill="#FFE6B3"/>`; }).join('')}
      </g>
      ${CC.htmlGrano(0.45)}
      <circle cx="800" cy="356" r="250" fill="#FFE3A9"/>
      <circle cx="800" cy="356" r="220" fill="none" stroke="#FFF3D6" stroke-width="10" stroke-dasharray="4 26" stroke-linecap="round"/>
      ${A.estrella(470, 238, 28, '#FFC83D', 'class="anim-latir"')}
      ${A.estrella(1130, 292, 22, '#FF8FB8', 'class="anim-latir"')}
      ${A.corazon(1168, 156, 20, '#FF8FB8')}
      ${A.estrella(430, 506, 19, '#2EC4B6')}
      ${A.corazon(446, 610, 15, '#FFC83D')}
      ${A.corazon(1180, 540, 16, '#2EC4B6')}
      ${A.estrella(1236, 420, 16, '#FFC83D')}
      <ellipse cx="800" cy="600" rx="182" ry="28" fill="#D69C14"/>
      <ellipse cx="800" cy="592" rx="182" ry="28" fill="#FFD45C"/>
      <ellipse cx="800" cy="588" rx="144" ry="18" fill="#FFE08A" opacity=".7"/>
      <g id="vestidor-preview"></g>
      <g class="pill" transform="translate(800 66)">
        <rect x="-108" y="4" width="216" height="56" rx="28" fill="#E0CBA7"/>
        <rect x="-108" y="-2" width="216" height="56" rx="28" fill="#FFFDF8"/>
        ${A.iconoSVG('lapiz', -82, 10, 28, C.tinta)}
        <text x="10" y="36" text-anchor="middle" font-size="32" font-weight="600" fill="${C.tinta}">${cfg.nombre}</text>
      </g>
      ${CC.botonUI({ x: 78, y: 78, r: 44, fill: '#FF6B57', labio: '#C8432F', icono: 'flecha', colorIcono: '#FFFDF8', accion: 'vestidor-cerrar', etiqueta: 'Listo, volver al barrio' })}
      <g class="editor-vestidor"></g>
      ${CC.botonUI({ x: 1186, y: 684, r: 44, fill: '#8A6BE0', labio: '#6648BF', icono: 'dado', colorIcono: '#FFFDF8', accion: 'vestidor-azar', etiqueta: 'Cambio al azar' })}
      <g class="boton-ui" data-accion="vestidor-cerrar" role="button" tabindex="0" aria-label="Listo" transform="translate(1364 648)">
        <g class="btn-cuerpo">
          <rect x="0" y="8" width="180" height="70" rx="35" fill="#57A44A"/>
          <rect x="0" y="0" width="180" height="70" rx="35" fill="#74C365" stroke="#FFFDF8" stroke-width="5"/>
          ${A.iconoSVG('check', 26, 18, 34, '#FFFDF8')}
          <text x="108" y="46" text-anchor="middle" font-size="34" font-weight="600" fill="#FFFDF8">¡Listo!</text>
        </g>
      </g>`;
    tope.appendChild(overlay);
    pintarPreview();
    editorRef = CC.Editor.crear(overlay.querySelector('.editor-vestidor'), {
      obtener: () => CC.estado.crew[idxEdit],
      cambiar: (cambios) => {
        CC.cambiarCrew(idxEdit, cambios);
        if ('pelo' in cambios || 'extra' in cambios) S.pop(0.9 + Math.random() * 0.4);
        else if ('estiloRopa' in cambios || 'ropa' in cambios || 'piel' in cambios) S.pop(1.25);
        else if ('cara' in cambios) { S.quien(); }
        else S.clic();
        pintarPreview();
      },
      tabInicial: 'pelo',
    });
    CC.util.escuchar(overlay, 'pointerdown', (e) => {
      const b = CC.cerca(e, '[data-accion]');
      if (!b) return;
      const acc = b.getAttribute('data-accion');
      if (acc === 'vestidor-cerrar') cerrarVestidor();
      else if (acc === 'vestidor-azar') {
        const r = (n) => Math.floor(Math.random() * n);
        const cambios = { pelo: r(A.ESTILOS_PELO.length), colorPelo: r(A.PELOS.length), ropa: r(A.ROPAS.length), estiloRopa: A.ESTILOS_ROPA[r(3)], extra: A.EXTRAS[r(A.EXTRAS.length)], cara: A.CARAS[r(A.CARAS.length)] };
        CC.cambiarCrew(idxEdit, cambios);
        S.magia();
        pintarPreview();
        if (editorRef) editorRef.actualizar();
      }
    });
  }

  function pintarPreview() {
    const cont = overlay && overlay.querySelector('#vestidor-preview');
    if (!cont) return;
    const cfg = CC.estado.crew[idxEdit];
    cont.innerHTML = A.personaje(cfg, { x: 800 - 120 * 1.12, y: 126, escala: 1.12, pose: 'parado', sombra: false, clase: 'pop' });
  }

  function cerrarVestidor() {
    if (!overlay) return;
    overlay.remove();
    overlay = null; editorRef = null;
    const i = idxEdit; idxEdit = -1;
    dibujarCrew();
    S.yupi();
    const centros = [178, 366, 554, 742];
    Fx.estrellitas(centros[i], 766, 12);
    Fx.corazones(centros[i], 756, 4);
  }

  // ---------------------------------------------------------------- montaje
  CC.registrar('barrio', {
    montar(raiz) {
      raizRef = raiz;
      const crewHTML = CC.estado.crew.map((cfg, i) => {
        const cx = [178, 366, 554, 742][i];
        return `<g class="crew-miembro" data-editar="${i}" role="button" tabindex="0" aria-label="Cambiar el look de ${cfg.nombre}" transform="translate(${cx} 0)">
          <ellipse cx="0" cy="890" rx="66" ry="12" fill="#1E1830" opacity=".13"/>
          ${A.personaje(cfg, { x: -120 * 0.47, y: 693, escala: 0.47, pose: 'parado', sombra: false, clase: 'respira', attrs: `style="--retraso:${i * -0.45}s"` })}
          <g class="badge-lapiz" transform="translate(50 704)">
            <g class="btn-cuerpo">
              <circle cy="4" r="21" fill="#D69C14"/>
              <circle r="21" fill="#FFC83D" stroke="#FFFDF8" stroke-width="4"/>
              ${A.iconoSVG('lapiz', -12, -12, 24, C.tinta)}
            </g>
          </g>
        </g>`;
      }).join('');

      raiz.innerHTML = `
      <g class="escena-barrio">
        <rect width="1600" height="900" fill="#8FD7F2"/>
        <rect y="560" width="1600" height="140" fill="#A9E2F5" opacity=".5"/>
        <g class="anim-girar-lento" style="transform-origin: 1240px 168px">
          ${Array.from({ length: 12 }, (_, k) => { const a = k * 30 * Math.PI / 180; return `<rect x="${1234}" y="${58}" width="12" height="30" rx="6" fill="#FFE08A" transform="rotate(${k * 30} 1240 168)"/>`; }).join('')}
        </g>
        <circle cx="1240" cy="168" r="78" fill="#FFD65C"/>
        <circle cx="1240" cy="168" r="58" fill="#FFE08A" opacity=".55"/>
        <g class="anim-flotar"><g transform="translate(104 306)">${A.nube(0, 0, 0.56, '#FFFFFF', 0.9)}</g></g>
        <g class="anim-flotar" style="animation-delay:-2.2s"><g transform="translate(580 240)">${A.nube(0, 0, 0.58)}</g></g>
        <g class="anim-flotar" style="animation-delay:-3.4s"><g transform="translate(1062 262)">${A.nube(0, 0, 0.52, '#FFFFFF', 0.85)}</g></g>
        <g stroke="#2E2545" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55">
          <path d="M902 136 q9 -10 18 0 q9 -10 18 0"/><path d="M958 170 q7 -8 14 0 q7 -8 14 0"/>
        </g>
        <path d="M0 640 Q200 560 430 612 T880 602 T1330 608 T1600 590 L1600 710 L0 710 Z" fill="#B4E699"/>
        <path d="M0 668 Q280 606 560 654 T1120 650 T1600 660 L1600 720 L0 720 Z" fill="#8CD47F"/>
        <g>
          <rect x="556" y="596" width="16" height="70" rx="8" fill="#A9794C"/>
          <circle cx="564" cy="574" r="42" fill="#57B85C"/><circle cx="536" cy="596" r="28" fill="#6FCB6A"/><circle cx="594" cy="594" r="30" fill="#6FCB6A"/>
          <rect x="1062" y="590" width="16" height="76" rx="8" fill="#A9794C"/>
          <circle cx="1070" cy="566" r="44" fill="#57B85C"/><circle cx="1040" cy="588" r="28" fill="#6FCB6A"/><circle cx="1100" cy="588" r="30" fill="#6FCB6A"/>
        </g>
        <g class="edificio" data-escena="casa" role="button" tabindex="0" aria-label="Entrar a Mi Casa" transform="translate(300 0)"><g class="edificio-in">${casa()}</g></g>
        <g class="edificio" data-escena="salon" role="button" tabindex="0" aria-label="Entrar al Salón Mágico" transform="translate(800 0)"><g class="edificio-in">${salon()}</g></g>
        <g class="edificio" data-escena="heladeria" role="button" tabindex="0" aria-label="Entrar a la Heladería" transform="translate(1300 0)"><g class="edificio-in">${heladeria()}</g></g>

        <rect x="0" y="690" width="1600" height="210" fill="#FFD9AE"/>
        <path d="M0 748 Q400 726 800 744 T1600 738 L1600 900 L0 900 Z" fill="#FFE9CC"/>
        <g stroke="#F2CFA1" stroke-width="5" stroke-linecap="round" opacity=".8">
          <path d="M60 812 h90 M90 868 h70 M900 790 h80 M1520 820 h50 M1010 878 h60"/>
        </g>
        <g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9">
          ${A.corazon(1010, 806, 21, 'none', 1, 'stroke="#FF9FBC" stroke-width="6"')}
          ${A.estrella(1104, 780, 22, 'none', 'stroke="#FFD45C" stroke-width="6"')}
          <g fill="none" stroke-width="7">
            <path d="M1086 886 A44 44 0 0 1 1174 886" stroke="#FF8FB8"/>
            <path d="M1098 886 A32 32 0 0 1 1162 886" stroke="#FFD45C"/>
            <path d="M1110 886 A20 20 0 0 1 1150 886" stroke="#7FD3C4"/>
          </g>
        </g>
        <g id="crew-hub">${crewHTML}</g>
        ${A.gatito(1310, 860, 0.95)}
        <g>
          <circle cx="1460" cy="862" r="34" fill="#57B85C"/><circle cx="1512" cy="872" r="26" fill="#6FCB6A"/><circle cx="1420" cy="876" r="22" fill="#6FCB6A"/>
          <circle cx="1452" cy="842" r="10" fill="#FF8FB8"/><circle cx="1452" cy="842" r="4" fill="#FFE08A"/>
          <circle cx="1484" cy="856" r="9" fill="#FFC83D"/><circle cx="1484" cy="856" r="3.5" fill="#FFF7E8"/>
          <circle cx="1424" cy="862" r="8" fill="#8A6BE0"/><circle cx="1424" cy="862" r="3" fill="#FFF7E8"/>
        </g>

        <g transform="translate(62 146)">
          <text x="5" y="8" font-size="100" font-weight="700" fill="#1E1830" opacity=".16" stroke="#1E1830" stroke-width="16" stroke-linejoin="round" paint-order="stroke">Casita Chispa</text>
          <text x="0" y="0" font-size="100" font-weight="700" stroke="#FFF7E8" stroke-width="18" stroke-linejoin="round" paint-order="stroke"><tspan fill="#FF6B57">Casita</tspan><tspan dx="16" fill="#FFC83D">Chispa</tspan></text>
        </g>
        <g transform="translate(66 174)">
          <rect x="0" y="6" width="552" height="54" rx="27" fill="#D9C4A3"/>
          <rect x="0" y="0" width="552" height="54" rx="27" fill="#FFF7E8"/>
          ${A.iconoSVG('lapiz', 22, 13, 28, C.tinta)}
          <text x="62" y="37" font-size="26" font-weight="500" fill="${C.tinta}">Toca un personaje para cambiar su look</text>
        </g>
        ${CC.htmlGrano(0.5)}
        ${CC.htmlControles({})}
      </g>`;

      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (overlay) return;
        const ed = CC.cerca(e, '[data-escena]');
        if (ed) {
          const p = CC.punto(e);
          S.tap();
          CC.ir(ed.getAttribute('data-escena'), { x: p.x, y: p.y });
          return;
        }
        const per = CC.cerca(e, '[data-editar]');
        if (per) {
          S.tap();
          abrirVestidor(Number(per.getAttribute('data-editar')));
          return;
        }
        const gato = CC.cerca(e, '.gato-zona');
        if (gato) { S.maullido(); Fx.corazones(1310, 760, 4); }
      });
      // tocando al gatito (sin mover el foco)
      S.musica('barrio');
    },
    desmontar() {
      if (overlay) { overlay.remove(); overlay = null; }
      editorRef = null; idxEdit = -1; raizRef = null;
      if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
    },
  });
})();
