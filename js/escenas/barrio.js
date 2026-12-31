/* Violeta's World — Escena: El Barrio (mapa principal) + Vestidor */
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

  function escuela() {
    return `
      <ellipse cx="0" cy="692" rx="212" ry="18" fill="#1E1830" opacity=".10"/>
      <circle cx="0" cy="214" r="66" fill="#FFC83D"/><circle cx="0" cy="214" r="48" fill="#FFF7E8"/>
      <g fill="#2E2545"><circle cx="0" cy="180" r="4"/><circle cx="32" cy="214" r="4"/><circle cx="0" cy="248" r="4"/><circle cx="-32" cy="214" r="4"/></g>
      <path d="M0 214 V188 M0 214 L18 226" stroke="#2E2545" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="140" r="9" fill="#E0A31C"/>
      <rect x="-10" y="276" width="20" height="30" fill="#C9965C"/>
      <rect x="-182" y="318" width="364" height="372" rx="28" fill="#FFF1D6"/>
      <rect x="128" y="318" width="54" height="372" rx="24" fill="#F3DDB9" opacity=".55"/>
      <rect x="-196" y="300" width="392" height="42" rx="21" fill="#E0A31C"/><rect x="-196" y="294" width="392" height="42" rx="21" fill="#FFC83D"/>
      <text x="0" y="326" text-anchor="middle" font-size="31" font-weight="600" fill="#2E2545">Escuela</text>
      <path d="M-52 690 V574 Q-52 522 0 522 Q52 522 52 574 V690 Z" fill="#FF6B57"/>
      <rect x="-27" y="560" width="22" height="94" rx="10" fill="#CFF1F3"/><rect x="5" y="560" width="22" height="94" rx="10" fill="#CFF1F3"/>
      <circle cx="-10" cy="624" r="4.5" fill="#FFC83D"/><circle cx="10" cy="624" r="4.5" fill="#FFC83D"/>
      <g><rect x="-158" y="452" width="86" height="104" rx="22" fill="#FFF7E8"/><rect x="-148" y="462" width="66" height="84" rx="16" fill="#8FD7F2"/><path d="M-115 464 V544 M-146 504 H-84" stroke="#FFF7E8" stroke-width="7"/></g>
      <g><rect x="72" y="452" width="86" height="104" rx="22" fill="#FFF7E8"/><rect x="82" y="462" width="66" height="84" rx="16" fill="#8FD7F2"/><path d="M115 464 V544 M84 504 H146" stroke="#FFF7E8" stroke-width="7"/></g>
      <g><rect x="-154" y="562" width="78" height="20" rx="10" fill="#FF9F43"/><circle cx="-138" cy="558" r="10" fill="#74C365"/><circle cx="-114" cy="554" r="11" fill="#74C365"/><circle cx="-94" cy="558" r="9" fill="#74C365"/><circle cx="-136" cy="552" r="6" fill="#FF8FB8"/><circle cx="-114" cy="547" r="7" fill="#FFC83D"/><circle cx="-94" cy="552" r="5.5" fill="#FF6B57"/></g>
      <g><rect x="76" y="562" width="78" height="20" rx="10" fill="#FF9F43"/><circle cx="92" cy="558" r="10" fill="#74C365"/><circle cx="116" cy="554" r="11" fill="#74C365"/><circle cx="136" cy="558" r="9" fill="#74C365"/><circle cx="94" cy="552" r="6" fill="#FFC83D"/><circle cx="116" cy="547" r="7" fill="#FF8FB8"/><circle cx="136" cy="552" r="5.5" fill="#FF6B57"/></g>
      <rect x="60" y="316" width="8" height="66" fill="#C9965C"/><path d="M68 318 L112 330 L68 344 Z" fill="#FF6B57"/>
      ${A.planta(-192, 690, 0.8, '#FF8FB8')}${A.planta(192, 690, 0.8, '#2EC4B6')}`;
  }

  // ---------------------------------------------------------------- escena
  // ---------------------------------------------------------------- minimapa circular del mundo redondo
  // Cada punto es un edificio ubicado por su posición (bx) alrededor del anillo de 9600 px.
  const MAPA = [
    { x: 404, col: '#FF6B57', nom: 'Mi Casa' }, { x: 1000, col: '#FF8FB8', nom: 'Salón Mágico' }, { x: 1556, col: '#2EC4B6', nom: 'Heladería' },
    { x: 2150, col: '#FFC83D', nom: 'Escuela' }, { x: 2700, col: '#FF6B57', nom: 'Hospital' }, { x: 3270, col: '#FF8FB8', nom: 'Supermercado' },
    { x: 4040, col: '#8A6BE0', nom: 'Biblioteca' }, { x: 4600, col: '#4A78C8', nom: 'Comisaría' }, { x: 5200, col: '#3E8E7E', nom: 'Banco' },
    { x: 5770, col: '#FF9F43', nom: 'Gasolinera' }, { x: 6340, col: '#2EC4B6', nom: 'Minimercado' }, { x: 6920, col: '#FF9F43', nom: 'Almacén' },
    { x: 7520, col: '#8A6BE0', nom: 'Centro Comercial' }, { x: 8100, col: '#FF6B9E', nom: 'Tienda de ropa' }, { x: 8690, col: '#FFC83D', nom: 'Comida rápida' },
  ];
  const R_ANILLO = 70, MM_X = 1470, MM_Y = 766;
  let rafCamViaje = null;
  const mapaVisible = () => !(CC.estado.mundo && CC.estado.mundo.mapa === false);

  function minimapaHTML() {
    let s = `<g class="minimapa-caja" transform="translate(${MM_X} ${MM_Y})"${mapaVisible() ? '' : ' display="none"'}>
      <circle cx="0" cy="5" r="86" fill="#E0CBA7"/>
      <circle r="86" fill="#FFF7E8"/>
      <circle r="${R_ANILLO}" fill="#FFF1DC" stroke="#FFE08A" stroke-width="11"/>
      <circle r="${R_ANILLO}" fill="none" stroke="#FFFDF8" stroke-width="2.5" opacity=".55"/>
      <g pointer-events="none"><circle r="23" fill="#FFF7E8" stroke="#FFC83D" stroke-width="4"/>${A.iconoSVG('casa', -13, -13, 26, C.tinta)}</g>`;
    MAPA.forEach((m, i) => {
      const ang = (m.x / L_MUNDO) * Math.PI * 2 - Math.PI / 2;
      s += `<g class="mm-edif" data-mapa="${i}" role="button" tabindex="0" aria-label="Viajar a ${m.nom}" transform="translate(${(Math.cos(ang) * R_ANILLO).toFixed(1)} ${(Math.sin(ang) * R_ANILLO).toFixed(1)})"><circle r="18" fill="transparent"/><circle class="mm-punto" r="8.5" fill="${m.col}" stroke="#FFFDF8" stroke-width="3.5"/></g>`;
    });
    s += `<g id="mm-cam" pointer-events="none"><circle r="14" fill="#2E2545"/><circle r="8" fill="#FFF7E8"/><circle r="3.4" fill="#FF6B57"/></g>
    </g>`;
    return s;
  }
  function indiceMasCercano(x) {
    let mejor = 0, dm = Infinity;
    MAPA.forEach((m, i) => { let d = Math.abs(m.x - x); if (d > L_MUNDO / 2) d = L_MUNDO - d; if (d < dm) { dm = d; mejor = i; } });
    return mejor;
  }
  function toggleMapa() {
    const m = CC.estado.mundo || (CC.estado.mundo = { noche: false, clima: 0, mapa: true });
    m.mapa = !mapaVisible(); CC.guardar();
    const caja = raizRef && raizRef.querySelector('.minimapa-caja');
    if (caja) { if (m.mapa) caja.removeAttribute('display'); else caja.setAttribute('display', 'none'); }
    S.tap();
  }
  function viajarA(i) {
    const m = MAPA[i]; if (!m || entrando) return;
    S.tap(); S.whoosh(); bordeCam = 0;
    const destinoBase = ((m.x - 800) % L_MUNDO + L_MUNDO) % L_MUNDO;
    const actual = ((camX % L_MUNDO) + L_MUNDO) % L_MUNDO;
    let delta = (((destinoBase - actual) % L_MUNDO) + L_MUNDO) % L_MUNDO;
    if (delta > L_MUNDO / 2) delta -= L_MUNDO;
    const desde = camX, hasta = camX + delta, t0 = performance.now(), dur = Math.max(450, Math.min(1200, 420 + Math.abs(delta) * 0.16));
    if (rafCamViaje) cancelAnimationFrame(rafCamViaje);
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      camX = desde + (hasta - desde) * e; aplicarCam();
      if (k < 1) rafCamViaje = requestAnimationFrame(paso);
      else { rafCamViaje = null; camX = ((camX % L_MUNDO) + L_MUNDO) % L_MUNDO; aplicarCam(); Fx.burbuja(800, 250, m.nom, { fs: 32, dur: 1300 }); S.pop(1.3); }
    };
    rafCamViaje = requestAnimationFrame(paso);
  }

  let raizRef = null, overlay = null, editorRef = null, idxEdit = -1, previewTimer = null;

  const L_MUNDO = 9600;
  let camX = 0, bordeCam = 0, rafCam = null, arrastreCam = null, entrando = false;

  function fichasCrew() {
    const centros = [384, 572, 760, 948];
    let s = '';
    CC.estado.crew.forEach((cfg, i) => {
      const cx = centros[i];
      s += `<g class="crew-miembro" data-editar="${i}" role="button" tabindex="0" aria-label="Cambiar el look de ${cfg.nombre}" transform="translate(${cx} 0)">
        <ellipse cx="0" cy="890" rx="66" ry="12" fill="#1E1830" opacity=".13"/>
        ${A.personaje(cfg, { x: -120 * 0.47, y: 693, escala: 0.47, pose: 'parado', sombra: false, clase: 'respira', attrs: `style="--retraso:${i * -0.45}s"` })}
        <g class="badge-lapiz" transform="translate(50 704)"><g class="btn-cuerpo"><circle cy="4" r="21" fill="#D69C14"/><circle r="21" fill="#FFC83D" stroke="#FFFDF8" stroke-width="4"/>${A.iconoSVG('lapiz', -12, -12, 24, C.tinta)}</g></g>
      </g>`;
    });
    return s;
  }
  function dibujarCrew() {
    if (!raizRef) return;
    raizRef.querySelectorAll('.crew-hub').forEach(c => { c.innerHTML = fichasCrew(); });
  }

  function abrirVestidor(i) {
    if (overlay) return;
    idxEdit = i;
    S.pop(1.1);
    const cfg = CC.estado.crew[i];
    const tope = document.getElementById('tope');
    overlay = CC.el('g', { class: 'vestidor' });
    overlay.innerHTML = `
      <rect x="-600" y="-400" width="2800" height="1700" fill="#FFF0D2"/>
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
      <g class="pill" transform="translate(248 68)">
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

  // ---------------------------------------------------------------- mundo explorable
  function arbolHub(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="-70" width="18" height="76" rx="9" fill="#A9794C"/><circle cx="0" cy="-106" r="46" fill="#57B85C"/><circle cx="-32" cy="-80" r="30" fill="#6FCB6A"/><circle cx="32" cy="-80" r="32" fill="#6FCB6A"/><circle cx="-8" cy="-132" r="22" fill="#7FD37B"/></g>`;
  }
  function farolHub(x, y) {
    return `<g transform="translate(${x} ${y})"><rect x="-6" y="-190" width="12" height="190" rx="6" fill="#6C5CA8"/><rect x="-20" y="-8" width="40" height="12" rx="6" fill="#5B4B96"/><path d="M-24 -238 H24 L16 -276 H-16 Z" fill="#6C5CA8"/><rect x="-15" y="-238" width="30" height="38" rx="8" fill="#FFF3C4"/><path d="M-15 -224 H15 M-15 -210 H15" stroke="#8A7BC8" stroke-width="4"/></g>`;
  }
  function mundoHTML() {
    const fuente = `<g transform="translate(3640 700)">
      <ellipse cx="0" cy="14" rx="150" ry="28" fill="#1E1830" opacity=".10"/>
      <ellipse cx="0" cy="2" rx="146" ry="30" fill="#BFC6D8"/><ellipse cx="0" cy="-4" rx="140" ry="28" fill="#FFF7E8"/>
      <ellipse cx="0" cy="-8" rx="112" ry="20" fill="#5AB8F0"/><ellipse cx="0" cy="-8" rx="112" ry="20" fill="none" stroke="#7FD3F0" stroke-width="6" opacity=".7"/>
      <rect x="-14" y="-92" width="28" height="84" rx="10" fill="#FFF7E8"/><ellipse cx="0" cy="-96" rx="62" ry="14" fill="#FFF7E8"/><ellipse cx="0" cy="-100" rx="50" ry="9" fill="#5AB8F0"/>
      <path d="M0 -104 Q-10 -132 0 -150 M-20 -100 Q-34 -122 -22 -136 M20 -100 Q34 -122 22 -136" stroke="#9FE0FF" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="-30" cy="-158" r="6" fill="#CFF1F3"/><circle cx="28" cy="-150" r="5" fill="#CFF1F3"/></g>`;
    const banco = `<g transform="translate(3350 876)"><ellipse cx="0" cy="6" rx="76" ry="9" fill="#1E1830" opacity=".1"/><rect x="-70" y="-46" width="140" height="18" rx="9" fill="#C9965C"/><rect x="-70" y="-74" width="140" height="16" rx="8" fill="#E7B07A"/><rect x="-60" y="-76" width="12" height="72" rx="6" fill="#B98A55"/><rect x="48" y="-76" width="12" height="72" rx="6" fill="#B98A55"/></g>`;
    return `
      <path d="M0 640 Q250 560 520 612 T1040 602 T1560 608 T2080 596 T2700 608 T3400 602 T4000 640 L4000 710 L0 710 Z" fill="#B4E699"/>
      <path d="M0 668 Q320 606 640 654 T1280 650 T1920 654 T2600 650 T3300 654 T4000 668 L4000 720 L0 720 Z" fill="#8CD47F"/>
      ${arbolHub(1700, 686, 0.95)}${arbolHub(2460, 690, 1.0)}${arbolHub(3260, 690, 1.05)}${arbolHub(3940, 690, 1.1)}
      ${farolHub(1080, 768)}${farolHub(1900, 768)}${farolHub(3930, 768)}
      ${fuente}${banco}
      <g class="edificio" data-escena="casa" role="button" tabindex="0" aria-label="Entrar a Mi Casa" transform="translate(480 0)"><g class="edificio-in">${casa()}</g></g>
      <g class="edificio" data-escena="salon" role="button" tabindex="0" aria-label="Entrar al Salón Mágico" transform="translate(1350 0)"><g class="edificio-in">${salon()}</g></g>
      <g class="edificio" data-escena="heladeria" role="button" tabindex="0" aria-label="Entrar a la Heladería" transform="translate(2180 0)"><g class="edificio-in">${heladeria()}</g></g>
      <g class="edificio" data-escena="casa" data-edificio="escuela" role="button" tabindex="0" aria-label="Entrar a la Escuela" transform="translate(2960 0)"><g class="edificio-in">${escuela()}</g></g>
      <rect x="0" y="690" width="4000" height="210" fill="#FFD9AE"/>
      <path d="M0 748 Q400 726 800 744 T1600 738 T2400 742 T3200 746 T4000 748 L4000 900 L0 900 Z" fill="#FFE9CC"/>
      <g stroke="#F2CFA1" stroke-width="5" stroke-linecap="round" opacity=".8"><path d="M900 790 h80 M1520 820 h50 M1010 878 h60 M1800 830 h70 M2000 880 h60 M2600 806 h90 M3300 870 h70 M980 860 h50 M3100 830 h60"/></g>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9">
        ${A.corazon(1010, 826, 21, 'none', 1, 'stroke="#FF9FBC" stroke-width="6"')}
        ${A.estrella(1100, 800, 22, 'none', 'stroke="#FFD45C" stroke-width="6"')}
        <g fill="none" stroke-width="7"><path d="M1036 886 A44 44 0 0 1 1124 886" stroke="#FF8FB8"/><path d="M1048 886 A32 32 0 0 1 1112 886" stroke="#FFD45C"/><path d="M1060 886 A20 20 0 0 1 1100 886" stroke="#7FD3C4"/></g>
        ${A.corazon(1960, 824, 18, 'none', 1, 'stroke="#B9A2F2" stroke-width="6"')}
        ${A.estrella(2440, 846, 22, 'none', 'stroke="#7FD3C4" stroke-width="6"')}
      </g>
      <g class="crew-hub">${fichasCrew()}</g>
      <g data-gato-hub="1" role="button" tabindex="0" aria-label="Acariciar al gatito">${A.gatito(1640, 864, 0.95)}</g>
      <g transform="translate(2400 866)"><circle cx="0" cy="0" r="34" fill="#57B85C"/><circle cx="52" cy="8" r="26" fill="#6FCB6A"/><circle cx="-40" cy="10" r="22" fill="#6FCB6A"/><circle cx="-8" cy="-18" r="10" fill="#FF8FB8"/><circle cx="-8" cy="-18" r="4" fill="#FFE08A"/><circle cx="24" cy="-6" r="9" fill="#FFC83D"/></g>
`;
  }
  function aplicarCam() {
    if (!raizRef) return;
    const base = ((camX % L_MUNDO) + L_MUNDO) % L_MUNDO;
    raizRef.querySelectorAll('.mundo-copia').forEach((g, k) => { g.setAttribute('transform', `translate(${((k - 1) * L_MUNDO - base).toFixed(1)} 0)`); });
    // parallax: skyline de ciudad (lejos, más lento) y colinas con arbolitos (medio)
    const ANCHO_FONDO = 1600, offLejos = (base * 0.18) % ANCHO_FONDO, offMedio = (base * 0.42) % ANCHO_FONDO;
    raizRef.querySelectorAll('.capa-lejos').forEach((g, k) => { g.setAttribute('transform', `translate(${(k * ANCHO_FONDO - ANCHO_FONDO - offLejos).toFixed(1)} 0)`); });
    raizRef.querySelectorAll('.capa-medio').forEach((g, k) => { g.setAttribute('transform', `translate(${(k * ANCHO_FONDO - ANCHO_FONDO - offMedio).toFixed(1)} 0)`); });
    // minimapa circular: marcador de posición de la cámara y edificio más cercano al centro
    const camM = raizRef.querySelector('#mm-cam');
    if (camM) {
      const ang = (base / L_MUNDO) * Math.PI * 2 - Math.PI / 2;
      camM.setAttribute('transform', `translate(${(Math.cos(ang) * R_ANILLO).toFixed(1)} ${(Math.sin(ang) * R_ANILLO).toFixed(1)})`);
      const cerca = indiceMasCercano((base + 800) % L_MUNDO);
      raizRef.querySelectorAll('.mm-punto').forEach((c, i) => c.setAttribute('r', i === cerca ? '11' : '8.5'));
    }
  }
  function moverCam(dir) {
    const desde = camX, hasta = desde + dir * 640;
    S.whoosh(); const t0 = performance.now();
    const paso = (t) => { const k = Math.min(1, (t - t0) / 430), e = 1 - Math.pow(1 - k, 3); camX = desde + (hasta - desde) * e; aplicarCam(); if (k < 1) requestAnimationFrame(paso); else { camX = ((camX % L_MUNDO) + L_MUNDO) % L_MUNDO; aplicarCam(); } };
    requestAnimationFrame(paso);
  }
  function bucleCam() {
    if (bordeCam && raizRef && !overlay && !arrastreCam) { camX += bordeCam * 9; aplicarCam(); }
    rafCam = requestAnimationFrame(bucleCam);
  }
  function alMover(e) {
    const p = CC.punto(e);
    let b = 0;
    const v = CC.vista || { x0: 0, x1: 1600 };
    if (!overlay && e.pointerType !== 'touch' && p.y > 128 && p.y < 890) { if (p.x < v.x0 + 70) b = -1; else if (p.x > v.x1 - 70) b = 1; }
    bordeCam = b;
    if (!arrastreCam || overlay) return;
    if (!arrastreCam.movido && Math.abs(p.x - arrastreCam.sx0) > 8) arrastreCam.movido = true;
    if (arrastreCam.movido) { camX = arrastreCam.cam0 - (p.x - arrastreCam.sx0); aplicarCam(); }
  }
  function alSoltar() {
    if (!arrastreCam) return;
    camX = ((camX % L_MUNDO) + L_MUNDO) % L_MUNDO; arrastreCam = null; aplicarCam();
  }

  // ---------------------------------------------------------------- cielo: noche y clima
  const ICONO_CLIMA_B = ['sol', 'lluvia', 'nieve'];
  const NOMBRE_CLIMA_B = ['¡Sol!', '¡Lluvia!', '¡Nieve!'];
  const SIGUE_CLIMA_B = ['Poner lluvia', 'Poner nieve', 'Poner sol'];
  function climaBarrioHTML() {
    let s = '<g class="lluvia">';
    for (let i = 0; i < 26; i++) {
      const x = (i * 67 + 24) % 1780, dl = -(((i * 37) % 100) / 100 * 1.2), dur = 0.7 + ((i * 29) % 40) / 100;
      s += `<g class="gota" style="animation-delay:${dl.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s"><line x1="${x}" y1="-60" x2="${x - 16}" y2="-16" stroke="#E3F2FF" stroke-width="5" stroke-linecap="round" opacity=".8"/><line x1="${x + 34}" y1="-160" x2="${x + 18}" y2="-116" stroke="#E3F2FF" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>`;
    }
    s += '</g><g class="nieve">';
    for (let i = 0; i < 36; i++) {
      const x = (i * 73 + 40) % 1740, dl = -(((i * 41) % 100) / 100 * 4), dur = 3.2 + ((i * 17) % 30) / 10, r = 4 + (i % 4) * 2;
      s += `<g class="copo" style="animation-delay:${dl.toFixed(2)}s;animation-duration:${dur.toFixed(2)}s"><circle cx="${x}" cy="-30" r="${r}" fill="#FFFFFF" opacity=".92"/></g>`;
    }
    return s + '</g>';
  }
  function botonesCieloHTML() {
    const m = CC.estado.mundo || { noche: false, clima: 0 }, cl = m.clima || 0;
    return CC.botonUI({ x: 1100, y: 74, r: 34, fill: '#FFF7E8', labio: '#D9C4A3', icono: m.noche ? 'sol' : 'luna', accion: 'noche', etiqueta: m.noche ? 'Cambiar a día' : 'Cambiar a noche' }) +
      CC.botonUI({ x: 1184, y: 74, r: 34, fill: '#FFF7E8', labio: '#D9C4A3', icono: ICONO_CLIMA_B[cl], accion: 'clima', etiqueta: SIGUE_CLIMA_B[cl] });
  }
  function pintarBotonesCielo() { const c = raizRef && raizRef.querySelector('#botones-cielo'); if (c) c.innerHTML = botonesCieloHTML(); }
  function aplicarCieloBarrio() {
    const e = raizRef && raizRef.querySelector('.escena-barrio'); if (!e) return;
    const m = CC.estado.mundo || { noche: false, clima: 0 };
    e.classList.toggle('barrio-noche', !!m.noche);
    e.classList.toggle('clima-lluvia', m.clima === 1);
    e.classList.toggle('clima-nieve', m.clima === 2);
  }
  function toggleNocheB() {
    const m = CC.estado.mundo; m.noche = !m.noche; CC.guardar(); aplicarCieloBarrio(); pintarBotonesCielo(); CC.fondo(m.noche ? '#24356A' : '#8FD7F2');
    if (m.noche) { S.reloj(); S.bostezo(); } else { S.campana(); S.reloj(); }
  }
  function cambiarClimaB() {
    const m = CC.estado.mundo; m.clima = ((m.clima || 0) + 1) % 3; CC.guardar(); aplicarCieloBarrio(); pintarBotonesCielo();
    if (m.clima === 1) { S.whoosh(); S.burbujas(); } else if (m.clima === 2) { S.campana(); S.chispa(); } else { S.campana(); S.yupi(); }
    Fx.burbuja(1050, 520, NOMBRE_CLIMA_B[m.clima], { fs: 32, dur: 1300 });
  }

  // ---------------------------------------------------------------- montaje
  CC.registrar('barrio', {
    montar(raiz, params) {
      raizRef = raiz; camX = 0; bordeCam = 0; arrastreCam = null; entrando = false;
      const mm = CC.estado.mundo || { noche: false, clima: 0 };
      CC.fondo(mm.noche ? '#24356A' : '#8FD7F2');
      const copias = [0, 1, 2].map(() => `<g class="mundo-copia">${CC.BarrioIso ? CC.BarrioIso.html() : mundoHTML()}</g>`).join('');
      raiz.innerHTML = `
      <g class="escena-barrio${mm.noche ? ' barrio-noche' : ''}${mm.clima === 1 ? ' clima-lluvia' : mm.clima === 2 ? ' clima-nieve' : ''}">
        <defs>
          <linearGradient id="grad-cielo-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#5FBBEF"/><stop offset=".42" stop-color="#8FD7F2"/><stop offset=".7" stop-color="#C4ECF8"/><stop offset="1" stop-color="#E3F6FB"/>
          </linearGradient>
        </defs>
        <rect x="-600" y="0" width="2800" height="900" fill="url(#grad-cielo-b)"/>
        <g class="anim-girar-lento" style="transform-origin: 1240px 168px">
          ${Array.from({ length: 12 }, (_, k) => `<rect x="1234" y="58" width="12" height="30" rx="6" fill="#FFE08A" transform="rotate(${k * 30} 1240 168)"/>`).join('')}
        </g>
        <g class="sol-barrio"><circle cx="1240" cy="168" r="78" fill="#FFD65C"/><circle cx="1240" cy="168" r="58" fill="#FFE08A" opacity=".55"/></g>
        <g class="anim-flotar"><g transform="translate(104 306)">${A.nube(0, 0, 0.56, '#FFFFFF', 0.9)}</g></g>
        <g class="anim-flotar" style="animation-delay:-2.2s"><g transform="translate(610 150)">${A.nube(0, 0, 0.58)}</g></g>
        <g class="anim-flotar" style="animation-delay:-3.4s"><g transform="translate(1062 262)">${A.nube(0, 0, 0.52, '#FFFFFF', 0.85)}</g></g>
        <g id="fondo-lejos">${[0, 1, 2].map(() => `<g class="capa-lejos">${CC.BarrioIso && CC.BarrioIso.skyline ? CC.BarrioIso.skyline() : ''}</g>`).join('')}</g>
        <g id="fondo-medio">${[0, 1, 2].map(() => `<g class="capa-medio">${CC.BarrioIso && CC.BarrioIso.colinas ? CC.BarrioIso.colinas() : ''}</g>`).join('')}</g>
        <rect id="cielo-noche" x="-600" y="0" width="2800" height="1000" fill="#27356A"/>
        <g id="estrellas-barrio" fill="#FFF3C4">${Array.from({ length: 34 }, (_, k) => `<circle cx="${(k * 173 + 40) % 1560}" cy="${30 + ((k * 97) % 430)}" r="${2 + (k % 3)}"/>`).join('')}</g>
        <g class="luna-barrio"><circle cx="1240" cy="168" r="62" fill="#FFF3C4"/><circle cx="1214" cy="152" r="54" fill="#27356A"/><circle cx="1300" cy="210" r="10" fill="#FFE08A"/></g>
        <g id="capa-mundo">${copias}</g>
        <rect class="piso-nieve" x="-600" y="688" width="2800" height="612" fill="#FFFFFF"/>
        <rect class="filtro-lluvia" x="-600" y="-300" width="2800" height="1500" fill="#2B3A55"/>
        <rect id="filtro-noche-b" x="-600" y="-300" width="2800" height="1500" fill="#1B1F4A"/>
        <g id="clima-barrio">${climaBarrioHTML()}</g>
        <g transform="translate(62 34)">
          <rect x="2" y="7" width="376" height="64" rx="32" fill="#D9C4A3"/><rect x="0" y="0" width="376" height="64" rx="32" fill="#FFF7E8"/>
          <text x="188" y="44" text-anchor="middle" font-size="41" font-weight="700" stroke="#FFF7E8" stroke-width="6" stroke-linejoin="round" paint-order="stroke"><tspan fill="#FF6B57">Violeta's</tspan><tspan dx="9" fill="#E0A31C">World</tspan></text>
        </g>
        <g transform="translate(64 112)">
          <rect x="0" y="5" width="512" height="44" rx="22" fill="#D9C4A3"/><rect x="0" y="0" width="512" height="44" rx="22" fill="#FFF7E8"/>
          ${A.iconoSVG('lapiz', 20, 9, 26, C.tinta)}
          <text x="56" y="30" font-size="23" font-weight="500" fill="${C.tinta}">Toca un personaje para cambiar su look</text>
        </g>
        <g transform="translate(800 860)">
          <rect x="-250" y="-22" width="500" height="44" rx="22" fill="#FFF7E8" opacity=".94"/>
          ${A.iconoSVG('flecha', -224, -12, 26, C.tinta)}
          <text x="0" y="8" text-anchor="middle" font-size="23" font-weight="500" fill="${C.tinta}">Deslizá el barrio para recorrerlo</text>
          <g transform="rotate(180 211 1)">${A.iconoSVG('flecha', 198, -12, 26, C.tinta)}</g>
        </g>
        ${CC.htmlGrano(0.5)}
        ${CC.botonUI({ x: 592, y: 74, r: 30, fill: '#FFF7E8', labio: '#D9C4A3', contenido: A.iconoSVG('flecha', -15, -15, 30, C.tinta), accion: 'cam', datos: 'data-val="-1"', etiqueta: 'Recorrer a la izquierda' })}
        ${CC.botonUI({ x: 1030, y: 74, r: 30, fill: '#FFF7E8', labio: '#D9C4A3', contenido: `<g transform="rotate(180)">${A.iconoSVG('flecha', -15, -15, 30, C.tinta)}</g>`, accion: 'cam', datos: 'data-val="1"', etiqueta: 'Recorrer a la derecha' })}
        <g id="botones-cielo">${botonesCieloHTML()}</g>
        <g id="cartel-zona" transform="translate(22 824)" pointer-events="none">
          <rect x="0" y="6" width="300" height="62" rx="24" fill="#D9C4A3"/>
          <rect x="0" y="0" width="300" height="62" rx="24" fill="#FFF7E8"/>
          <circle cx="36" cy="31" r="23" fill="#FF8FB8"/>
          <g transform="translate(36 31)"><path d="M-12 2 L0 -9 L12 2" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-9" y="1" width="18" height="11" rx="3" fill="#FFFDF8"/><rect x="-3" y="5" width="6" height="7" rx="2" fill="#FF8FB8"/></g>
          <text x="70" y="29" font-size="25" font-weight="700" fill="${C.tinta}">Barrio Violeta</text>
          <text x="70" y="49" font-size="14" font-weight="600" fill="#9A7B55">Mundo redondo · 15 lugares</text>
        </g>
        ${CC.htmlControles({})}
        <g id="minimapa">${minimapaHTML()}</g>
        ${CC.botonUI({ x: 1552, y: 862, r: 26, fill: '#FFF7E8', labio: '#D9C4A3', icono: 'mapa', accion: 'mapa', etiqueta: 'Mostrar u ocultar el minimapa del mundo redondo' })}
      </g>`;
      aplicarCam();
      dibujarCrew();

      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (overlay || entrando) return;
        if (e.button !== undefined && e.button !== 0) return;
        const acc = CC.cerca(e, '[data-accion]');
        if (acc) {
          const a = acc.getAttribute('data-accion');
          if (a === 'cam') moverCam(Number(acc.getAttribute('data-val')) || 1);
          else if (a === 'noche') toggleNocheB();
          else if (a === 'clima') cambiarClimaB();
          else if (a === 'mapa') toggleMapa();
          return;
        }
        const mm = CC.cerca(e, '[data-mapa]');
        if (mm) { viajarA(Number(mm.getAttribute('data-mapa'))); return; }
        const ed = CC.cerca(e, '[data-escena]');
        if (ed) {
          if (entrando) return;
          entrando = true;
          const pp = CC.punto(e), inner = ed.querySelector('.edificio-in');
          ed.classList.add('entrando');
          S.tap(); S.woosh();
          let hecho = false;
          const entrar = () => { if (hecho) return; hecho = true; const edId = ed.getAttribute('data-edificio'); CC.ir(ed.getAttribute('data-escena'), { x: pp.x, y: pp.y, params: edId ? { edificio: edId } : undefined }); };
          if (inner) {
            inner.style.transformBox = 'fill-box'; inner.style.transformOrigin = '50% 100%';
            const a = CC.util.anim(inner, [{ transform: 'scale(1) translateY(0)' }, { transform: 'scale(1.04) translateY(-6px)', offset: 0.35 }, { transform: 'scale(1.32) translateY(34px)' }], { duration: 470, easing: 'cubic-bezier(.32,.72,.3,1)', fill: 'forwards' });
            if (a) a.onfinish = entrar;
          }
          CC.util.esperar(600, entrar);
          return;
        }
        const per = CC.cerca(e, '[data-editar]');
        if (per) { S.tap(); abrirVestidor(Number(per.getAttribute('data-editar'))); return; }
        const gato = CC.cerca(e, '[data-gato-hub]');
        if (gato) { S.maullido(); const pp = CC.punto(e); Fx.corazones(pp.x, pp.y - 40, 4); return; }
        const pp = CC.punto(e);
        arrastreCam = { sx0: pp.x, cam0: camX, movido: false };
      });
      CC.util.escuchar(raiz, 'wheel', (e) => { e.preventDefault(); bordeCam = 0; camX += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.2; aplicarCam(); }, { passive: false });
      CC.util.escuchar(window, 'pointermove', alMover);
      CC.util.escuchar(window, 'pointerup', alSoltar);
      CC.util.escuchar(window, 'pointercancel', alSoltar);
      CC.util.escuchar(document.documentElement, 'mouseleave', () => { bordeCam = 0; });
      rafCam = requestAnimationFrame(bucleCam);
      S.musica('barrio');
    },
    desmontar() {
      if (rafCam) { cancelAnimationFrame(rafCam); rafCam = null; }
      if (rafCamViaje) { cancelAnimationFrame(rafCamViaje); rafCamViaje = null; }
      arrastreCam = null; bordeCam = 0; camX = 0; entrando = false;
      if (overlay) { overlay.remove(); overlay = null; }
      editorRef = null; idxEdit = -1; raizRef = null;
      if (previewTimer) { clearTimeout(previewTimer); previewTimer = null; }
    },
  });
})();
