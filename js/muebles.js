/* Violeta's World — Catálogo de muebles y objetos para el constructor de la casa.
   Cada objeto se dibuja en coordenadas locales: base en (0,0), crece hacia arriba (y negativa). */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, C = A.COLORES;
  const E = A.estrella, K = A.corazon;
  const sombra = (rx, ry, cy = 4) => `<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1E1830" opacity=".12"/>`;

  // ---------------------------------------------------------------- TV (canales en coordenadas locales)
  function tvPantalla(canal) {
    if (canal === 0) {
      return `<g class="tv-gato">
        <rect x="-122" y="-503" width="244" height="194" fill="#FFB84D"/><rect x="-122" y="-384" width="244" height="75" fill="#F29C2C"/>
        <circle cx="-90" cy="-474" r="15" fill="#FFE9A8" opacity=".9"/>
        <g>
          <path d="M-46 -430 L-50 -474 L-14 -454 Z" fill="#FF9F43" stroke="#FF9F43" stroke-width="10" stroke-linejoin="round"/>
          <path d="M46 -430 L50 -474 L14 -454 Z" fill="#FF9F43" stroke="#FF9F43" stroke-width="10" stroke-linejoin="round"/>
          <ellipse cx="0" cy="-414" rx="52" ry="43" fill="#FF9F43"/>
          <ellipse cx="0" cy="-396" rx="25" ry="17" fill="#FFE9CF"/>
          <circle cx="-20" cy="-422" r="6.3" fill="#2B2233"/><circle cx="20" cy="-422" r="6.3" fill="#2B2233"/>
          <circle cx="-22" cy="-424" r="2.2" fill="#fff"/><circle cx="18" cy="-424" r="2.2" fill="#fff"/>
          <path d="M-8 -406 Q0 -400 8 -406" stroke="#7A3B3B" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          <path d="M-28 -404 L-52 -408 M-28 -396 L-52 -392 M28 -404 L52 -408 M28 -396 L52 -392" stroke="#E07C22" stroke-width="3.4" stroke-linecap="round"/>
        </g>
        <g class="tv-pelota"><circle cx="0" cy="-328" r="12" fill="#E8505B"/><path d="M-9 -334 Q0 -327 9 -334" stroke="#FFF7E8" stroke-width="3.5" fill="none"/></g>
      </g>`;
    }
    if (canal === 1) {
      return `<g class="tv-cohete">
        <rect x="-122" y="-503" width="244" height="194" fill="#2B3A67"/>
        <g fill="#FFF7E8"><circle cx="-92" cy="-478" r="3"/><circle cx="-40" cy="-456" r="2.2"/><circle cx="-66" cy="-490" r="2"/><circle cx="82" cy="-474" r="3"/><circle cx="104" cy="-440" r="2"/><circle cx="58" cy="-490" r="2"/><circle cx="-104" cy="-430" r="2"/><circle cx="90" cy="-356" r="2.5"/></g>
        <path d="M-100 -470 l0 -12 M-106 -476 l12 0 M86 -450 l0 -10 M81 -455 l10 0" stroke="#FFE08A" stroke-width="3" stroke-linecap="round"/>
        <circle cx="-92" cy="-330" r="28" fill="#8A6BE0"/><ellipse cx="-92" cy="-330" rx="44" ry="10" fill="none" stroke="#FFC83D" stroke-width="6" transform="rotate(-18 -92 -330)"/>
        <g class="tv-cohete-movil"><g transform="translate(10 -406) rotate(20)">
          <path class="tv-llama" d="M-13 -64 Q0 -114 13 -64 Z" fill="#FFC83D"/><path d="M-7 -64 Q0 -92 7 -64 Z" fill="#FF6B57"/>
          <path d="M-22 -82 L-42 -106 L-20 -100 Z" fill="#FF6B57"/><path d="M22 -82 L42 -106 L20 -100 Z" fill="#FF6B57"/>
          <path d="M0 -20 Q32 -52 26 -110 L-26 -110 Q-32 -52 0 -20 Z" fill="#FFF7E8"/>
          <path d="M0 -20 Q16 -36 22 -54 Q10 -48 0 -48 Q-10 -48 -22 -54 Q-16 -36 0 -20 Z" fill="#FF6B57"/>
          <circle cx="0" cy="-88" r="12" fill="#5AB8F0" stroke="#2E2545" stroke-width="5"/><circle cx="-4" cy="-92" r="3" fill="#fff" opacity=".8"/>
        </g></g>
      </g>`;
    }
    if (canal === 2) {
      return `<g class="tv-baile">
        <rect x="-122" y="-503" width="244" height="194" fill="#FF8FB8"/>
        <circle cx="0" cy="-406" r="82" fill="#FFB6D2" opacity=".55"/><rect x="-122" y="-338" width="244" height="30" fill="#E36C98"/>
        ${E(-72, -370, 32, '#2EC4B6', 'class="tv-b1"')}
        <g class="tv-b2"><circle cx="4" cy="-412" r="34" fill="#FFD45C"/><circle cx="-7" cy="-418" r="5" fill="#2B2233"/><circle cx="15" cy="-418" r="5" fill="#2B2233"/><path d="M-9 -402 Q4 -390 16 -402" stroke="#7A3B3B" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-17" cy="-406" r="6" fill="#FF6F95" opacity=".5"/><circle cx="25" cy="-406" r="6" fill="#FF6F95" opacity=".5"/></g>
        <g class="tv-b3"><path d="M68 -334 L76 -382 Q78 -396 92 -392 L92 -334 Z" fill="#8A6BE0"/><circle cx="82" cy="-364" r="4" fill="#fff"/></g>
        <g class="tv-notas" fill="#FFF7E8"><g transform="translate(-100 -480)"><ellipse rx="7" ry="5" transform="rotate(-20)"/><rect x="5" y="-24" width="4" height="24" rx="2"/><path d="M9 -24 Q20 -22 20 -10 Q15 -17 9 -17 Z"/></g><g transform="translate(84 -470)"><ellipse rx="7" ry="5" transform="rotate(-20)"/><rect x="5" y="-24" width="4" height="24" rx="2"/><path d="M9 -24 Q20 -22 20 -10 Q15 -17 9 -17 Z"/></g></g>
      </g>`;
    }
    return `<g class="tv-off"><rect x="-122" y="-503" width="244" height="194" fill="#39314F"/>
      <path d="M-96 -309 L-24 -503 M-24 -309 L48 -503 M48 -309 L120 -503" stroke="#FFFFFF" stroke-width="16" opacity=".05"/>
      <g transform="translate(0 -408)" fill="none" stroke="#6E6584" stroke-width="7" stroke-linecap="round"><path d="M0 -24 V-6"/><path d="M20 -16 A26 26 0 1 1 -20 -16"/></g></g>`;
  }

  // ---------------------------------------------------------------- arte de cada objeto
  const ARTE = {
    // ===== MUEBLES =====
    sofa: () => `${sombra(286, 22, 6)}
      <rect x="-214" y="-26" width="26" height="40" rx="8" fill="#B98A55"/><rect x="188" y="-26" width="26" height="40" rx="8" fill="#B98A55"/>
      <rect x="-232" y="-298" width="464" height="272" rx="78" fill="#E8503F"/><rect x="-218" y="-288" width="436" height="242" rx="66" fill="#FF6B57"/>
      <rect x="-202" y="-272" width="196" height="186" rx="50" fill="#FF7D6C"/><rect x="6" y="-272" width="196" height="186" rx="50" fill="#FF7D6C"/>
      <circle cx="-104" cy="-208" r="7" fill="#E8503F" opacity=".45"/><circle cx="104" cy="-208" r="7" fill="#E8503F" opacity=".45"/>
      <g transform="translate(-138 -158) rotate(-10)"><rect x="-46" y="-46" width="92" height="92" rx="26" fill="#2EC4B6"/>${E(0, 0, 26, '#FFF7E8')}</g>
      <circle cx="144" cy="-176" r="42" fill="#FFC83D"/><circle cx="130" cy="-186" r="7" fill="#FFE08A"/><circle cx="156" cy="-164" r="6" fill="#FFE08A"/><circle cx="148" cy="-192" r="4" fill="#FFE08A"/>
      <rect x="-270" y="-188" width="78" height="190" rx="37" fill="#E8503F"/><path d="M-250 -168 Q-238 -172 -228 -168" stroke="#FF8B7B" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="192" y="-188" width="78" height="190" rx="37" fill="#E8503F"/><path d="M228 -168 Q238 -172 250 -168" stroke="#FF8B7B" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="-224" y="-100" width="448" height="98" rx="44" fill="#E8503F"/>
      <rect x="-200" y="-114" width="198" height="78" rx="38" fill="#FF8B7B"/><rect x="2" y="-114" width="198" height="78" rx="38" fill="#FF8B7B"/>
      <path d="M-166 -90 Q-102 -82 -38 -90 M38 -90 Q102 -82 166 -90" stroke="#FFB0A4" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`,
    sillon: () => `${sombra(106, 13, 5)}
      <rect x="-82" y="-18" width="20" height="28" rx="8" fill="#B98A55"/><rect x="62" y="-18" width="20" height="28" rx="8" fill="#B98A55"/>
      <rect x="-98" y="-228" width="196" height="190" rx="62" fill="#6C4FC2"/><rect x="-84" y="-216" width="168" height="150" rx="52" fill="#8A6BE0"/>
      <circle cx="0" cy="-176" r="13" fill="#FFE08A"/>${E(0, -128, 17, '#FFF7E8', 'opacity=".85"')}
      <rect x="-102" y="-96" width="204" height="90" rx="34" fill="#6C4FC2"/>
      <rect x="-86" y="-108" width="172" height="72" rx="30" fill="#A88FEF"/><path d="M-54 -84 Q0 -74 54 -84" stroke="#D2BEF7" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect x="-112" y="-140" width="46" height="140" rx="23" fill="#6C4FC2"/><rect x="66" y="-140" width="46" height="140" rx="23" fill="#6C4FC2"/>
      <rect x="-112" y="-140" width="46" height="136" rx="23" fill="#8A6BE0" opacity=".45"/><rect x="66" y="-140" width="46" height="136" rx="23" fill="#8A6BE0" opacity=".45"/>`,
    cama: () => `${sombra(196, 15, 5)}
      <rect x="-172" y="-22" width="24" height="30" rx="8" fill="#B98A55"/><rect x="148" y="-22" width="24" height="30" rx="8" fill="#B98A55"/>
      <rect x="-196" y="-286" width="392" height="168" rx="46" fill="#E0A31C"/><rect x="-196" y="-292" width="392" height="164" rx="46" fill="#FFC83D"/>
      <rect x="-172" y="-268" width="344" height="116" rx="34" fill="#FFD45C"/><circle cx="-120" cy="-236" r="7" fill="#E0A31C" opacity=".6"/><circle cx="120" cy="-236" r="7" fill="#E0A31C" opacity=".6"/>
      <rect x="-190" y="-108" width="380" height="108" rx="26" fill="#C9965C"/>
      <rect x="-180" y="-156" width="360" height="76" rx="28" fill="#FFF7E8"/><path d="M-150 -128 Q0 -140 150 -128" stroke="#EFE2CF" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-180 -122 L78 -122 C86 -122 90 -116 90 -108 L90 -90 C90 -84 84 -80 76 -80 L-164 -80 C-174 -80 -180 -86 -180 -96 Z" fill="#2EC4B6"/>
      <path d="M-176 -112 C-120 -98 -60 -104 -10 -98 C30 -94 62 -100 86 -100" stroke="#7FE0D6" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/>
      <circle cx="-120" cy="-104" r="6" fill="#FFF7E8"/><circle cx="-60" cy="-112" r="5" fill="#FFF7E8"/><circle cx="8" cy="-106" r="6" fill="#FFF7E8"/><circle cx="54" cy="-116" r="5" fill="#FFF7E8"/>
      <g transform="rotate(-8 132 -150)"><rect x="88" y="-176" width="88" height="48" rx="23" fill="#FF8FB8"/><path d="M104 -162 Q130 -170 160 -162" stroke="#FFB6D2" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
    mesa: () => `${sombra(102, 13, 18)}
      <rect x="-84" y="-40" width="16" height="58" rx="7" fill="#B98A55"/><rect x="68" y="-40" width="16" height="58" rx="7" fill="#B98A55"/>
      <ellipse cx="0" cy="-42" rx="112" ry="26" fill="#B98A55"/><ellipse cx="0" cy="-52" rx="112" ry="26" fill="#E7B07A"/>
      <ellipse cx="-22" cy="-60" rx="64" ry="11" fill="#F3C694" opacity=".7"/>
      <ellipse cx="52" cy="-62" rx="26" ry="9" fill="#FFF1DC"/><circle cx="52" cy="-72" r="12" fill="#FF8FB8"/><circle cx="52" cy="-72" r="5" fill="#FFE08A"/><path d="M45 -60 h14 l-2 14 h-10 Z" fill="#2EC4B6"/>`,
    mesaGalletas: () => `${sombra(102, 13, 20)}
      <rect x="-84" y="-38" width="16" height="58" rx="7" fill="#B98A55"/><rect x="68" y="-38" width="16" height="58" rx="7" fill="#B98A55"/>
      <ellipse cx="0" cy="-42" rx="112" ry="26" fill="#B98A55"/><ellipse cx="0" cy="-52" rx="112" ry="26" fill="#E7B07A"/>
      <ellipse cx="0" cy="-56" rx="72" ry="18" fill="#E3CFAE"/><ellipse cx="0" cy="-62" rx="72" ry="18" fill="#FFF7E8"/>
      ${[[-40, -66, 19], [-8, -55, 19], [26, -66, 19], [-2, -78, 19]].map(c => `<g transform="translate(${c[0]} ${c[1]})"><circle r="${c[2]}" fill="#DFA96C"/><circle r="${c[2] - 2}" fill="none" stroke="#C98F55" stroke-width="3" opacity=".7"/><circle cx="-6" cy="-5" r="3.2" fill="#85502F"/><circle cx="6" cy="-2" r="3" fill="#85502F"/><circle cx="-1" cy="7" r="2.8" fill="#85502F"/><circle cx="7" cy="-9" r="2.6" fill="#85502F"/></g>`).join('')}`,
    silla: () => `${sombra(76, 10, 6)}
      <rect x="-56" y="-76" width="17" height="84" rx="7" fill="#C9965C"/><rect x="39" y="-76" width="17" height="84" rx="7" fill="#C9965C"/><path d="M-47 -20 H47" stroke="#B98A55" stroke-width="7" stroke-linecap="round"/>
      <rect x="-64" y="-244" width="128" height="160" rx="38" fill="#E36C98"/><rect x="-64" y="-250" width="128" height="156" rx="38" fill="#FF8FB8"/>
      <rect x="-44" y="-228" width="88" height="104" rx="26" fill="#FFB6D2"/>${E(0, -176, 20, '#FFF7E8')}
      <rect x="-72" y="-120" width="144" height="46" rx="20" fill="#E36C98"/><rect x="-72" y="-128" width="144" height="44" rx="20" fill="#FF8FB8"/><rect x="-54" y="-116" width="108" height="26" rx="13" fill="#FFB6D2"/>`,
    tele: (it) => {
      const canal = it && it.canal ? it.canal : 0;
      return `${sombra(176, 18, 5)}
      <rect x="-142" y="-18" width="24" height="28" rx="8" fill="#B98A55"/><rect x="118" y="-18" width="24" height="28" rx="8" fill="#B98A55"/>
      <rect x="-166" y="-170" width="332" height="154" rx="28" fill="#E0A31C"/><rect x="-166" y="-180" width="332" height="152" rx="28" fill="#FFD45C"/>
      <rect x="-144" y="-158" width="138" height="100" rx="20" fill="#FFE08A"/><rect x="6" y="-158" width="138" height="100" rx="20" fill="#FFE08A"/>
      <circle cx="-26" cy="-108" r="8" fill="#E0A31C"/><circle cx="26" cy="-108" r="8" fill="#E0A31C"/>
      <rect x="-140" y="-524" width="280" height="234" rx="28" fill="#241C3B"/><rect x="-132" y="-516" width="264" height="218" rx="22" fill="#2E2545"/>
      <g clip-path="url(#clip-tv-item)">${tvPantalla(canal)}</g>
      <circle cx="0" cy="-299" r="4.5" fill="${canal === 3 ? '#6E6584' : '#74C365'}"/><rect x="-22" y="-302" width="10" height="6" rx="3" fill="#4B4170"/>
      <rect x="-130" y="-514" width="260" height="24" rx="12" fill="#FFFFFF" opacity=".07"/>
      <defs><clipPath id="clip-tv-item"><rect x="-122" y="-503" width="244" height="194" rx="16"/></clipPath></defs>`;
    },
    nevera: () => `${sombra(94, 12, 5)}
      <rect x="-70" y="-8" width="22" height="14" rx="6" fill="#3B3350"/><rect x="48" y="-8" width="22" height="14" rx="6" fill="#3B3350"/>
      <rect x="-88" y="-344" width="176" height="340" rx="30" fill="#63D3C7"/><rect x="-88" y="-344" width="176" height="340" rx="30" fill="#7FE0D6"/>
      <path d="M-88 -196 H88" stroke="#1FA598" stroke-width="7"/>
      <rect x="56" y="-320" width="14" height="86" rx="7" fill="#FFF7E8"/><rect x="56" y="-170" width="14" height="96" rx="7" fill="#FFF7E8"/>
      <path d="M-68 -310 Q-50 -330 -22 -328" stroke="#FFFFFF" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>
      ${K(-40, -254, 13, '#FF8FB8')}${E(8, -238, 12, '#FFC83D')}${K(20, -130, 11, '#FF6B57')}${E(-30, -116, 10, '#FFC83D')}
      <circle cx="-42" cy="-64" r="10" fill="#5AB8F0"/><circle cx="10" cy="-74" r="8" fill="#FF8FB8"/>`,
    cocina: () => `${sombra(110, 12, 5)}
      <rect x="-86" y="-12" width="22" height="18" rx="7" fill="#3B3350"/><rect x="64" y="-12" width="22" height="18" rx="7" fill="#3B3350"/>
      <rect x="-104" y="-272" width="208" height="264" rx="24" fill="#E8503F"/><rect x="-104" y="-276" width="208" height="258" rx="24" fill="#FF8B7B"/>
      <rect x="-80" y="-168" width="160" height="122" rx="22" fill="#FFF7E8"/><rect x="-58" y="-146" width="116" height="70" rx="16" fill="#CFF1F3"/><path d="M-36 -136 L-6 -136" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>
      <rect x="-66" y="-178" width="132" height="11" rx="5.5" fill="#E0A31C"/>
      <ellipse cx="-44" cy="-252" rx="30" ry="11" fill="#3B3350"/><ellipse cx="42" cy="-252" rx="30" ry="11" fill="#3B3350"/><ellipse cx="-44" cy="-254" rx="20" ry="6" fill="#5B4F78"/><ellipse cx="42" cy="-254" rx="20" ry="6" fill="#5B4F78"/>
      <circle cx="-76" cy="-214" r="8" fill="#FFF7E8"/><circle cx="-52" cy="-214" r="8" fill="#FFF7E8"/>
      <rect x="-58" y="-312" width="88" height="46" rx="14" fill="#1FA598"/><rect x="-58" y="-320" width="88" height="34" rx="14" fill="#2EC4B6"/><rect x="-70" y="-326" width="112" height="14" rx="7" fill="#7FE0D6"/><circle cx="12" cy="-334" r="8" fill="#FFC83D"/>
      <g class="vapor"><path d="M-34 -338 Q-44 -356 -34 -372 M-8 -340 Q-18 -360 -8 -380 M18 -338 Q8 -356 18 -372" stroke="#FFFDF8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/></g>`,
    lampara: () => `${sombra(64, 14, 4)}
      <ellipse cx="0" cy="-6" rx="56" ry="15" fill="#B98A55"/><ellipse cx="0" cy="-14" rx="56" ry="15" fill="#D9A76C"/>
      <rect x="-9" y="-268" width="18" height="256" rx="9" fill="#C9965C"/><rect x="-5" y="-264" width="6" height="248" rx="3" fill="#E7BD8A" opacity=".8"/>
      <path class="sombra-lampara" d="M-44 -394 L44 -394 L98 -278 Q102 -262 84 -262 L-84 -262 Q-102 -262 -98 -278 Z" fill="#FFC83D"/>
      <path d="M-38 -382 L-54 -276" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".35"/>
      <rect x="-96" y="-286" width="192" height="18" rx="9" fill="#E0A31C"/><circle class="bombilla" cx="0" cy="-246" r="15" fill="#FFE9A8"/>`,
    planta: () => `${sombra(56, 10, 3)}
      <g fill="#57B85C"><path d="M-4 -66 Q-10 -130 -48 -150 Q-44 -100 -4 -66 Z"/><path d="M4 -66 Q12 -140 52 -156 Q46 -100 4 -66 Z"/></g>
      <path d="M0 -70 Q-6 -130 -24 -170" stroke="#57B85C" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M0 -70 Q8 -120 26 -160" stroke="#57B85C" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="-34" cy="-118" rx="22" ry="10" fill="#6FCB6A" transform="rotate(-34 -34 -118)"/><ellipse cx="38" cy="-120" rx="22" ry="10" fill="#57B85C" transform="rotate(34 38 -120)"/>
      <g fill="#6FCB6A"><circle cx="-24" cy="-172" r="8"/><circle cx="26" cy="-162" r="8"/></g>
      <g class="flores">${[-24, 26, 2].map((x, i) => { const y = [-184, -174, -206][i], col = ['#FF8FB8', '#FFC83D', '#B9A2F2'][i], cen = ['#FFC83D', '#FF6B57', '#FFE08A'][i]; let f = `<g transform="translate(${x} ${y})">`; for (let k = 0; k < 5; k++) { const a = k * 72 * Math.PI / 180; f += `<circle cx="${(Math.cos(a) * 12).toFixed(1)}" cy="${(Math.sin(a) * 12).toFixed(1)}" r="9.5" fill="${col}"/>`; } return f + `<circle r="8" fill="${cen}"/></g>`; }).join('')}</g>
      <path d="M-42 -68 L42 -68 L32 -4 Q30 4 20 4 L-20 4 Q-30 4 -32 -4 Z" fill="#FF8B6B"/><rect x="-48" y="-78" width="96" height="20" rx="10" fill="#FFA48A"/>
      <circle cx="-14" cy="-34" r="6" fill="#fff" opacity=".3"/>`,
    estante: () => `<rect x="-134" y="-22" width="268" height="20" rx="10" fill="#C9965C"/><rect x="-134" y="-28" width="268" height="20" rx="10" fill="#FFC83D"/>
      <path d="M-110 -8 L-118 18 M110 -8 L118 18" stroke="#C9965C" stroke-width="8" stroke-linecap="round"/>
      <g transform="translate(-92 -28)"><path d="M0 0 Q-4 -18 -12 -26 M0 0 Q4 -20 14 -26 M0 0 Q-12 -12 -22 -10" stroke="#57B85C" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="-18" y="-16" width="36" height="18" rx="7" fill="#FF8FB8"/></g>
      <g><rect x="-48" y="-24" width="16" height="32" rx="4" fill="#2EC4B6"/><rect x="-30" y="-30" width="16" height="38" rx="4" fill="#FF8FB8"/><rect x="-12" y="-20" width="15" height="28" rx="4" fill="#FFC83D"/><rect x="6" y="-28" width="15" height="36" rx="4" fill="#8A6BE0"/></g>
      <g transform="translate(88 -28) rotate(4)"><rect x="-26" y="-64" width="52" height="64" rx="9" fill="#FFF7E8"/><rect x="-18" y="-55" width="36" height="46" rx="5" fill="#CDEFE3"/>${K(0, -30, 11, '#FF6B8B')}</g>`,
    radio: () => `<path d="M22 -84 L52 -114" stroke="#2E2545" stroke-width="6" stroke-linecap="round"/>
      <rect x="-68" y="-84" width="136" height="86" rx="22" fill="#E36C98"/><rect x="-68" y="-90" width="136" height="84" rx="22" fill="#FF8FB8"/>
      <rect x="-54" y="-80" width="108" height="10" rx="5" fill="#FFFFFF" opacity=".25"/>
      <circle cx="-34" cy="-48" r="25" fill="#FFF7E8"/><g class="onda"><circle cx="-34" cy="-48" r="16" fill="none" stroke="#FF8FB8" stroke-width="5"/><circle cx="-34" cy="-48" r="6" fill="#2E2545"/></g>
      <rect x="6" y="-70" width="44" height="18" rx="8" fill="#FFF7E8"/><circle cx="17" cy="-61" r="4" fill="#2E2545"/><circle cx="30" cy="-61" r="4" fill="#2E2545"/>
      <circle cx="20" cy="-34" r="7" fill="#7A6A8C" class="luz-radio"/><circle cx="42" cy="-34" r="7" fill="#2E2545"/><rect x="-4" y="-24" width="54" height="8" rx="4" fill="#E36C98"/>`,
    alfombra: () => `<ellipse cx="0" cy="8" rx="470" ry="100" fill="#1E1830" opacity=".10"/>
      <ellipse cx="0" cy="0" rx="470" ry="100" fill="#2EC4B6"/><ellipse cx="0" cy="0" rx="470" ry="100" fill="none" stroke="#1FA598" stroke-width="8" opacity=".6"/>
      <ellipse cx="0" cy="0" rx="394" ry="78" fill="#57D3C7"/><ellipse cx="0" cy="0" rx="342" ry="64" fill="none" stroke="#FFF7E8" stroke-width="7" stroke-dasharray="2 24" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="250" ry="42" fill="#7FE0D6" opacity=".6"/>`,
    ventana: () => {
      const estrellas = [[-120, -310, 2.5], [-70, -280, 2], [-30, -320, 3], [30, -298, 2], [70, -322, 2.4], [112, -270, 2], [-102, -238, 2.6], [52, -234, 2.2], [-14, -256, 1.8], [-64, -220, 1.8], [92, -218, 2.4], [-130, -190, 2]];
      return `<defs><clipPath id="clip-ventana-item"><rect x="-152" y="-352" width="304" height="300" rx="28"/></clipPath></defs>
      <rect x="-170" y="-370" width="340" height="336" rx="42" fill="#FFF7E8"/>
      <g clip-path="url(#clip-ventana-item)">
        <g class="vista-dia">
          <rect x="-152" y="-352" width="304" height="300" fill="#8FD7F2"/>
          <circle cx="94" cy="-280" r="36" fill="#FFD65C"/><circle cx="94" cy="-280" r="52" fill="#FFE08A" opacity=".4"/>
          <g class="anim-flotar"><g transform="translate(-74 -262)">${A.nube(0, 0, 0.52)}</g></g>
          <path d="M-152 -90 Q-50 -154 60 -122 T152 -138 L152 -52 L-152 -52 Z" fill="#8CD47F"/>
          <path d="M-152 -52 Q-50 -96 60 -78 T152 -88 L152 -52 Z" fill="#6FCB6A"/>
          <rect x="-150" y="-350" width="12" height="298" fill="#FFF7E8"/><rect x="-152" y="-178" width="304" height="12" fill="#FFF7E8"/>
        </g>
        <g class="vista-noche">
          <rect x="-152" y="-352" width="304" height="300" fill="#27356A"/>
          ${estrellas.map(e => `<circle cx="${e[0]}" cy="${e[1]}" r="${e[2]}" fill="#FFF3C4"/>`).join('')}
          <circle cx="88" cy="-274" r="38" fill="#FFF3C4"/><circle cx="72" cy="-284" r="34" fill="#27356A"/>
          <path d="M-152 -90 Q-50 -134 60 -108 T152 -122 L152 -52 L-152 -52 Z" fill="#2F4D70"/>
          <path d="M-152 -52 Q-50 -88 60 -72 T152 -82 L152 -52 Z" fill="#243E5C"/>
          <rect x="-150" y="-350" width="12" height="298" fill="#3B4B7C"/><rect x="-152" y="-178" width="304" height="12" fill="#3B4B7C"/>
        </g>
        <g class="vista-lluvia"><rect x="-152" y="-352" width="304" height="300" fill="#5B6B8C" opacity=".45"/>
          <g stroke="#E6F2FF" stroke-width="5" stroke-linecap="round" opacity=".85">${Array.from({ length: 16 }, (_, k) => `<path d="M${-140 + (k % 8) * 38 + (k > 7 ? 16 : 0)} ${-336 + ((k * 53) % 230)} l-10 26"/>`).join('')}</g></g>
        <g class="vista-nieve"><rect x="-152" y="-352" width="304" height="300" fill="#BFD8EE" opacity=".35"/>
          <g fill="#FFFFFF">${Array.from({ length: 22 }, (_, k) => `<circle cx="${-140 + ((k * 67) % 280)}" cy="${-340 + ((k * 97) % 270)}" r="${4 + (k % 3)}"/>`).join('')}</g></g>
      </g>
      <rect x="-190" y="-42" width="380" height="26" rx="13" fill="#FFF7E8"/><rect x="-176" y="-22" width="352" height="12" rx="6" fill="#E6D2B0"/>
      <rect x="-184" y="-382" width="368" height="16" rx="8" fill="#FFC83D"/><circle cx="-190" cy="-374" r="14" fill="#FFC83D"/><circle cx="190" cy="-374" r="14" fill="#FFC83D"/>
      <path d="M-182 -366 C-140 -366 -124 -310 -126 -238 C-128 -166 -116 -90 -142 -8 L-182 -8 Z" fill="#2EC4B6"/>
      <path d="M180 -366 C138 -366 122 -310 124 -238 C126 -166 114 -90 140 -8 L180 -8 Z" fill="#2EC4B6"/>
      <path d="M-164 -352 Q-142 -270 -150 -138 M164 -352 Q142 -270 150 -138" stroke="#1FA598" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`;
    },

    // ===== NAVIDAD =====
    arbol: () => `${sombra(100, 14, 4)}
      <rect x="-20" y="-34" width="40" height="38" rx="8" fill="#A9794C"/><rect x="-44" y="-34" width="88" height="40" rx="15" fill="#E8503F"/>
      <g stroke-linejoin="round">
        <path d="M-118 -24 L0 -180 L118 -24 Z" fill="#2F9A5A" stroke="#2F9A5A" stroke-width="28"/>
        <path d="M-92 -136 L0 -270 L92 -136 Z" fill="#37A963" stroke="#37A963" stroke-width="26"/>
        <path d="M-64 -228 L0 -338 L64 -228 Z" fill="#2F9A5A" stroke="#2F9A5A" stroke-width="24"/>
      </g>
      <path d="M-70 -60 L-30 -110 M-10 -70 L24 -120 M54 -56 L80 -96 M-28 -164 L0 -200 M22 -162 L44 -196" stroke="#7FD37B" stroke-width="7" stroke-linecap="round" opacity=".55"/>
      <g class="luces">
        <circle cx="-56" cy="-70" r="7" fill="#FFE45C"/><circle cx="0" cy="-96" r="7" fill="#FF8FB8"/><circle cx="62" cy="-62" r="7" fill="#7FE0FF"/>
        <circle cx="32" cy="-52" r="6" fill="#FFE45C"/><circle cx="-30" cy="-112" r="6" fill="#FF8FB8"/><circle cx="36" cy="-170" r="7" fill="#FFE45C"/>
        <circle cx="-26" cy="-190" r="6" fill="#7FE0FF"/><circle cx="0" cy="-242" r="6" fill="#FF8FB8"/><circle cx="-78" cy="-44" r="6" fill="#7FE0FF"/>
      </g>
      <circle cx="-36" cy="-50" r="11" fill="#FF6B57"/><circle cx="46" cy="-108" r="10" fill="#FFC83D"/><circle cx="-4" cy="-148" r="12" fill="#FF8FB8"/><circle cx="60" cy="-30" r="9" fill="#8A6BE0"/><circle cx="-70" cy="-92" r="8" fill="#FFC83D"/><circle cx="-14" cy="-214" r="8" fill="#FF6B57"/>
      ${E(0, -360, 27, '#FFD45C', 'class="anim-latir"')}${E(0, -360, 15, '#FFF3B0')}`,
    chimenea: () => `${sombra(172, 16, 4)}
      <rect x="-140" y="-272" width="280" height="270" rx="16" fill="#E7D9C6"/>
      <g stroke="#CDBBA4" stroke-width="6" stroke-linecap="round" opacity=".8"><path d="M-140 -220 H140 M-140 -168 H-84 M84 -168 H140 M-140 -114 H-82 M82 -114 H140 M-140 -60 H-82 M82 -60 H140 M-110 -272 V-168 M-40 -272 V-168 M40 -272 V-168 M110 -272 V-168 M-112 -168 V-114 M112 -168 V-114 M-112 -60 V0 M112 -60 V0"/></g>
      <path d="M-80 0 V-118 Q-80 -180 0 -180 Q80 -180 80 -118 V0 Z" fill="#3B2A3A"/>
      <path d="M-80 -118 Q-80 -180 0 -180 Q80 -180 80 -118" fill="none" stroke="#C9965C" stroke-width="14" stroke-linejoin="round"/>
      <rect x="-58" y="-26" width="116" height="20" rx="10" fill="#8A5433"/><rect x="-38" y="-40" width="76" height="18" rx="9" fill="#A6663D"/>
      <g class="llamas"><path d="M-34 -26 Q-44 -72 -14 -104 Q-12 -70 4 -60 Q4 -92 26 -118 Q34 -76 36 -48 Q40 -32 34 -26 Z" fill="#FF9F43"/><path d="M-18 -26 Q-22 -56 -4 -76 Q0 -54 10 -48 Q14 -66 22 -74 Q26 -50 24 -26 Z" fill="#FFE45C"/></g>
      <rect x="-170" y="-306" width="340" height="36" rx="18" fill="#B98A55"/><rect x="-170" y="-314" width="340" height="34" rx="17" fill="#E7B07A"/>
      <rect x="-60" y="-294" width="120" height="10" rx="5" fill="#FFC83D" opacity=".0"/>
      <g class="calcetines">
        <g transform="translate(-104 -280)"><path d="M-16 0 H16 V36 Q16 46 28 50 Q40 54 38 66 Q34 76 18 74 L-14 70 Q-22 68 -22 58 V0 Z" fill="#FF6B57"/><rect x="-20" y="-6" width="40" height="16" rx="8" fill="#FFFDF8"/><path d="M-10 50 L-10 68" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>
        <g transform="translate(-52 -280)"><path d="M-16 0 H16 V36 Q16 46 28 50 Q40 54 38 66 Q34 76 18 74 L-14 70 Q-22 68 -22 58 V0 Z" fill="#2EC4B6"/><rect x="-20" y="-6" width="40" height="16" rx="8" fill="#FFFDF8"/><path d="M-10 50 L-10 68" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>
        <g transform="translate(60 -280) scale(.92)"><path d="M-16 0 H16 V36 Q16 46 28 50 Q40 54 38 66 Q34 76 18 74 L-14 70 Q-22 68 -22 58 V0 Z" fill="#8A6BE0"/><rect x="-20" y="-6" width="40" height="16" rx="8" fill="#FFFDF8"/><path d="M-10 50 L-10 68" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round" opacity=".6"/></g>
        <g transform="translate(112 -280) scale(.82)"><path d="M-16 0 H16 V36 Q16 46 28 50 Q40 54 38 66 Q34 76 18 74 L-14 70 Q-22 68 -22 58 V0 Z" fill="#FFC83D"/><rect x="-20" y="-6" width="40" height="16" rx="8" fill="#FFFDF8"/></g>
      </g>`,
    santa: () => `${sombra(64, 11, 5)}
      <rect x="-34" y="-34" width="30" height="38" rx="10" fill="#3B3350"/><rect x="6" y="-34" width="30" height="38" rx="10" fill="#3B3350"/>
      <rect x="-36" y="-34" width="46" height="20" rx="9" fill="#2E2545"/><rect x="2" y="-34" width="46" height="20" rx="9" fill="#2E2545"/>
      <path d="M-50 -128 Q-66 -102 -58 -70 L-26 -76 L-26 -120 Z" fill="#E8505B"/><circle cx="-54" cy="-64" r="14" fill="#FFFDF8"/>
      <path d="M50 -128 Q66 -102 58 -70 L26 -76 L26 -120 Z" fill="#E8505B"/><circle cx="54" cy="-64" r="14" fill="#FFFDF8"/>
      <path d="M-48 -64 Q-56 -132 -34 -170 L34 -170 Q56 -132 48 -64 Q40 -26 0 -26 Q-40 -26 -48 -64 Z" fill="#FF6B57"/>
      <path d="M-48 -78 Q0 -64 48 -78 L46 -58 Q0 -44 -46 -58 Z" fill="#2E2545"/><rect x="-11" y="-80" width="22" height="26" rx="6" fill="#FFC83D" stroke="#E0A31C" stroke-width="4"/>
      <circle cx="0" cy="-186" r="38" fill="#FFE2C9"/>
      <path d="M-34 -178 Q-40 -142 -16 -128 Q0 -118 16 -128 Q40 -142 34 -178 Q20 -160 0 -160 Q-20 -160 -34 -178 Z" fill="#FFFDF8"/>
      <path d="M-34 -196 Q-38 -244 0 -256 Q38 -244 34 -196 Z" fill="#E8505B"/><rect x="-38" y="-208" width="76" height="22" rx="11" fill="#FFFDF8"/><circle cx="24" cy="-252" r="14" fill="#FFFDF8"/>
      <circle cx="-14" cy="-188" r="4.5" fill="#2B2233"/><circle cx="14" cy="-188" r="4.5" fill="#2B2233"/><circle cx="0" cy="-178" r="7" fill="#FF9F8F"/><path d="M-12 -166 Q0 -158 12 -166" stroke="#7A3342" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M-34 -190 Q-42 -184 -38 -176 M34 -190 Q42 -184 38 -176" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>`,
    munecoNieve: () => `${sombra(66, 11, 4)}
      <path d="M-52 -128 L-96 -170 M-94 -166 L-104 -178 M-94 -166 L-82 -162 M-94 -166 L-92 -152" stroke="#A9794C" stroke-width="8" stroke-linecap="round"/>
      <path d="M52 -128 L96 -172 M94 -168 L104 -180 M94 -168 L82 -164 M94 -168 L92 -154" stroke="#A9794C" stroke-width="8" stroke-linecap="round"/>
      <circle cx="0" cy="-62" r="64" fill="#FFFDF8"/><path d="M44 -82 Q66 -52 54 -14 Q40 22 4 30 Q40 6 40 -28 Q38 -58 44 -82 Z" fill="#DCE6F2"/>
      <circle cx="0" cy="-144" r="48" fill="#FFFDF8"/><path d="M32 -164 Q52 -140 42 -110 Q28 -84 2 -78 Q30 -98 32 -124 Q30 -148 32 -164 Z" fill="#DCE6F2"/>
      <circle cx="0" cy="-68" r="6" fill="#3B3350"/><circle cx="0" cy="-46" r="6" fill="#3B3350"/><circle cx="0" cy="-24" r="6" fill="#3B3350"/>
      <path d="M-42 -148 Q0 -130 42 -148 L40 -130 Q0 -114 -40 -130 Z" fill="#2EC4B6"/><path d="M24 -128 Q34 -104 50 -100 L48 -84 Q26 -86 16 -122 Z" fill="#1FA598"/>
      <circle cx="0" cy="-208" r="36" fill="#FFFDF8"/><circle cx="-13" cy="-214" r="5" fill="#2B2233"/><circle cx="13" cy="-214" r="5" fill="#2B2233"/><path d="M0 -208 L24 -202 L0 -198 Z" fill="#FF9F43"/><path d="M-14 -190 Q0 -180 14 -190" stroke="#2B2233" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-4" cy="-194" r="2" fill="#2B2233"/><circle cx="4" cy="-194" r="2" fill="#2B2233"/><circle cx="-22" cy="-198" r="6" fill="#FF9FBC" opacity=".55"/><circle cx="22" cy="-198" r="6" fill="#FF9FBC" opacity=".55"/>
      <path d="M-30 -248 H30 L34 -290 H-34 Z" fill="#5AB8F0"/><rect x="-42" y="-250" width="84" height="12" rx="6" fill="#3694CF"/><path d="M-30 -256 Q0 -244 30 -256" stroke="#FFC83D" stroke-width="8" fill="none"/>`,
    regalos: () => `${sombra(118, 13, 4)}
      <rect x="-96" y="-86" width="96" height="88" rx="12" fill="#FF8FB8"/><rect x="-96" y="-86" width="96" height="20" fill="#FFB6D2"/><rect x="-56" y="-86" width="16" height="88" fill="#FFE9A8"/><path d="M-48 -98 Q-72 -122 -84 -102 Q-82 -86 -60 -86 Z M-48 -98 Q-24 -122 -12 -102 Q-14 -86 -36 -86 Z" fill="#FFC83D"/><circle cx="-48" cy="-96" r="8" fill="#E0A31C"/>
      <rect x="2" y="-74" width="92" height="76" rx="12" fill="#2EC4B6"/><rect x="2" y="-74" width="92" height="18" fill="#7FE0D6"/><rect x="40" y="-74" width="16" height="76" fill="#FFF7E8"/><path d="M48 -86 Q26 -108 14 -90 Q16 -74 38 -74 Z M48 -86 Q70 -108 82 -90 Q80 -74 58 -74 Z" fill="#FFF7E8"/>
      <rect x="-58" y="-152" width="86" height="68" rx="12" fill="#FFD45C"/><rect x="-58" y="-152" width="86" height="16" fill="#FFE9A8"/><rect x="-23" y="-152" width="16" height="68" fill="#FF6B57"/><path d="M-15 -162 Q-36 -184 -48 -168 Q-46 -152 -24 -152 Z M-15 -162 Q6 -184 18 -168 Q16 -152 -6 -152 Z" fill="#FF6B57"/>
      ${E(104, -104, 12, '#FFE08A', 'class="anim-latir"')}`,
    trineo: () => `${sombra(126, 13, 5)}
      <path d="M-118 -30 Q-132 -6 -104 -4 L104 -4 Q126 -4 128 -26" stroke="#8A5433" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M-112 -40 H108 L96 4 H-96 Z" fill="#E8503F"/><path d="M-112 -40 H108 L104 -24 H-108 Z" fill="#FF6B57"/>
      <path d="M-92 -66 Q-104 -40 -76 -40 L60 -40 Q88 -40 76 -66 Z" fill="#FFC83D"/><path d="M-40 -52 Q-48 -34 -28 -34 L10 -34 Q30 -34 22 -52 Z" fill="#2EC4B6"/>
      <rect x="-84" y="-118" width="64" height="54" rx="10" fill="#8A6BE0"/><rect x="-60" y="-118" width="14" height="54" fill="#FFE9A8"/><rect x="-84" y="-98" width="64" height="13" fill="#FFE9A8"/>
      <rect x="-8" y="-98" width="58" height="36" rx="9" fill="#FF8FB8"/><rect x="16" y="-98" width="12" height="36" fill="#FFF7E8"/><rect x="-8" y="-86" width="58" height="10" fill="#FFF7E8"/>
      <path d="M-78 -120 Q-70 -140 -58 -140 Q-46 -140 -38 -120" stroke="#FFC83D" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-26 -92 L128 -150" stroke="#A9794C" stroke-width="7" stroke-linecap="round"/>`,
    coronaNav: () => `<path d="M0 -148 Q-22 -166 -2 -182 Q18 -166 0 -148 Z" fill="#FFC83D"/>
      <circle cx="0" cy="-78" r="54" fill="none" stroke="#2F9A5A" stroke-width="28"/>
      <g fill="#37A963">${Array.from({ length: 9 }, (_, k) => { const a = k * 40 * Math.PI / 180; return `<circle cx="${(Math.cos(a) * 54).toFixed(1)}" cy="${(-78 + Math.sin(a) * 54).toFixed(1)}" r="13"/>`; }).join('')}</g>
      <g class="luces">${Array.from({ length: 7 }, (_, k) => { const a = (k * 48 + 20) * Math.PI / 180; return `<circle cx="${(Math.cos(a) * 54).toFixed(1)}" cy="${(-78 + Math.sin(a) * 54).toFixed(1)}" r="6" fill="${['#FFE45C', '#FF8FB8', '#7FE0FF'][k % 3]}"/>`; }).join('')}</g>
      <g fill="#E8505B"><circle cx="-14" cy="-22" r="6"/><circle cx="0" cy="-14" r="6"/><circle cx="14" cy="-22" r="6"/></g>
      <path d="M0 -12 Q-36 -24 -44 0 Q-36 22 0 8 Z" fill="#FFC83D"/><path d="M0 -12 Q36 -24 44 0 Q36 22 0 8 Z" fill="#FFC83D"/><circle cx="0" cy="-2" r="9" fill="#E0A31C"/>`,
    guirnalda: () => {
      const focos = [[-192, -94, '#FFE45C'], [-146, -68, '#FF8FB8'], [-100, -56, '#7FE0FF'], [-52, -62, '#FFE45C'], [0, -78, '#B9A2F2'], [52, -62, '#FF8FB8'], [100, -56, '#FFE45C'], [146, -68, '#7FE0FF'], [192, -94, '#FF8FB8']];
      return `<path d="M-214 -120 Q-108 -38 0 -92 Q108 -38 214 -120" stroke="#1FA598" stroke-width="6" fill="none" stroke-linecap="round"/>
      <g class="luces">${focos.map(f => `<g><rect x="${f[0] - 5}" y="${f[1]}" width="10" height="10" rx="3" fill="#3B3350"/><circle cx="${f[0]}" cy="${f[1] + 16}" r="11" fill="${f[2]}"/><circle cx="${f[0] - 3}" cy="${f[1] + 13}" r="3.5" fill="#fff" opacity=".6"/></g>`).join('')}</g>`;
    },

    // ===== HALLOWEEN =====
    calabaza: () => `${sombra(74, 11, 4)}
      <path d="M-8 -100 Q-16 -124 4 -138 Q14 -122 10 -100 Z" fill="#57A44A"/>
      <ellipse cx="-46" cy="-56" rx="38" ry="48" fill="#F08A24"/><ellipse cx="46" cy="-56" rx="38" ry="48" fill="#F08A24"/>
      <ellipse cx="0" cy="-58" rx="60" ry="54" fill="#FF9F43"/>
      <path d="M-44 -96 Q-56 -58 -44 -18 M44 -96 Q56 -58 44 -18" stroke="#E8831F" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>
      <g class="brillo" fill="#3B2238"><path d="M-34 -72 L-14 -64 L-30 -52 Z"/><path d="M34 -72 L14 -64 L30 -52 Z"/><path d="M0 -56 L-8 -44 L8 -44 Z"/><path d="M-36 -34 Q-18 -24 -6 -32 Q0 -22 6 -32 Q18 -24 36 -34 Q22 -8 0 -10 Q-22 -8 -36 -34 Z"/></g>
      <path d="M-26 -98 Q-10 -108 8 -104" stroke="#FFB978" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`,
    fantasma: () => `<g class="fantasma-in">
      <ellipse cx="0" cy="-4" rx="52" ry="12" fill="#1E1830" opacity=".1"/>
      <path d="M-50 0 Q-74 -44 -54 -104 Q-46 -158 0 -176 Q46 -158 54 -104 Q74 -44 50 0 Q36 -14 22 0 Q8 -14 -6 0 Q-22 -14 -36 0 Q-44 -8 -50 0 Z" fill="#FFFDF8"/>
      <path d="M40 -34 Q60 -74 48 -116 Q40 -148 10 -166 Q40 -138 42 -100 Q46 -62 40 -34 Z" fill="#D9D4EE" opacity=".8"/>
      <ellipse cx="-15" cy="-102" rx="7.5" ry="11" fill="#2B2233"/><ellipse cx="15" cy="-102" rx="7.5" ry="11" fill="#2B2233"/>
      <ellipse cx="0" cy="-70" rx="10" ry="13" fill="#2B2233"/><ellipse cx="0" cy="-64" rx="5" ry="4" fill="#FF8FB8"/>
      <ellipse cx="-27" cy="-77" rx="9" ry="6" fill="#FF9FBC" opacity=".5"/><ellipse cx="27" cy="-77" rx="9" ry="6" fill="#FF9FBC" opacity=".5"/>
      <path d="M-54 -82 Q-80 -86 -86 -62 Q-66 -58 -52 -66 Z" fill="#FFFDF8"/><path d="M54 -82 Q80 -86 86 -62 Q66 -58 52 -66 Z" fill="#FFFDF8"/>
    </g>`,
    tumba: () => `${sombra(72, 11, 4)}
      <ellipse cx="0" cy="-4" rx="80" ry="18" fill="#7A8F6B"/><ellipse cx="0" cy="-8" rx="70" ry="13" fill="#8FA37E"/>
      <path d="M-52 0 V-112 Q-52 -182 0 -182 Q52 -182 52 -112 V0 Z" fill="#A7A4BD"/>
      <path d="M-52 0 V-112 Q-52 -182 0 -182 Q52 -182 52 -112 V-182 Q0 -182 0 -182 Z" fill="#BDBAD2" opacity=".6"/>
      <path d="M-34 -118 Q-30 -152 0 -158 Q30 -152 34 -118" fill="none" stroke="#C9C6DC" stroke-width="6" stroke-linecap="round"/>
      <text x="0" y="-62" text-anchor="middle" font-size="34" font-weight="700" fill="#6B6884">RIP</text>
      <path d="M-34 -36 Q-20 -46 -10 -38 M10 -36 Q24 -46 36 -34" stroke="#6E8B5E" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="46" cy="-14" r="9" fill="#FF8FB8"/><circle cx="46" cy="-14" r="4" fill="#FFE08A"/>`,
    escoba: () => `${sombra(44, 8, 2)}
      <path d="M26 -2 L-22 -236" stroke="#A9794C" stroke-width="11" stroke-linecap="round"/>
      <path d="M-26 -238 Q-44 -252 -36 -262" stroke="#C9965C" stroke-width="10" fill="none" stroke-linecap="round"/>
      <g transform="rotate(12 26 -40)"><path d="M2 -40 L54 -40 L70 0 L-8 0 Z" fill="#E7B25A"/><path d="M16 -40 L10 0 M30 -40 L34 0 M44 -40 L56 0" stroke="#C9853F" stroke-width="6" stroke-linecap="round"/><rect x="-4" y="-50" width="66" height="16" rx="8" fill="#FF6B57"/></g>
      <g class="luces"><circle cx="50" cy="-84" r="6" fill="#FFE08A"/><circle cx="66" cy="-116" r="5" fill="#FFE08A"/><circle cx="38" cy="-64" r="4" fill="#FFE08A"/></g>`,
    gatoNegro: () => `${sombra(46, 9, 3)}
      <path class="cola-gato" d="M32 -6 Q84 6 78 -42 Q74 -64 58 -60" stroke="#3B3350" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M-34 2 Q-48 -38 -24 -64 Q0 -82 24 -64 Q48 -38 34 2 Z" fill="#3B3350"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <path d="M-32 -82 L-36 -126 L-8 -104 Z" fill="#3B3350" stroke="#3B3350" stroke-width="10" stroke-linejoin="round"/><path d="M32 -82 L36 -126 L8 -104 Z" fill="#3B3350" stroke="#3B3350" stroke-width="10" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-84" rx="42" ry="36" fill="#3B3350"/>
        <ellipse cx="-16" cy="-88" rx="9" ry="11" fill="#FFD45C"/><ellipse cx="16" cy="-88" rx="9" ry="11" fill="#FFD45C"/><ellipse cx="-16" cy="-88" rx="3" ry="9" fill="#2B2233"/><ellipse cx="16" cy="-88" rx="3" ry="9" fill="#2B2233"/>
        <path d="M-5 -74 L0 -70 L5 -74 Z" fill="#FF8FB8"/><path d="M0 -70 Q-6 -64 -10 -68 M0 -70 Q6 -64 10 -68" stroke="#8A82A8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M-26 -72 L-48 -76 M-26 -65 L-48 -61 M26 -72 L48 -76 M26 -65 L48 -61" stroke="#8A82A8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      </g>`,
    telarana: () => `<g stroke="#EDEAF8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".95">
        <path d="M0 -146 L0 -250 M0 -146 L94 -214 M0 -146 L-94 -214 M0 -146 L112 -92 M0 -146 L-112 -92 M0 -146 L70 -46 M0 -146 L-70 -46"/>
        <path d="M-30 -178 Q0 -164 30 -178 M-52 -200 Q0 -178 52 -200 M-76 -226 Q0 -196 76 -226"/>
        <path d="M-48 -150 Q0 -132 48 -150 M-80 -128 Q0 -104 80 -128 M-108 -100 Q0 -74 108 -100"/>
        <path d="M-14 -196 L-36 -142 M14 -196 L36 -142 M-38 -226 L-62 -114 M38 -226 L62 -114"/>
      </g>
      <path d="M14 -140 V-96" stroke="#D9D4EE" stroke-width="4"/>
      <g class="arana-in" style="transform-box:fill-box"><ellipse cx="14" cy="-86" rx="13" ry="15" fill="#3B3350"/><circle cx="14" cy="-102" r="9" fill="#3B3350"/><circle cx="10" cy="-105" r="2.4" fill="#FFE45C"/><circle cx="18" cy="-105" r="2.4" fill="#FFE45C"/>
        <path d="M4 -90 L-14 -100 L-20 -88 M4 -82 L-14 -80 L-20 -68 M24 -90 L42 -100 L48 -88 M24 -82 L42 -80 L48 -68" stroke="#3B3350" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>`,
    caldero: () => `${sombra(74, 11, 4)}
      <g class="burbujas" fill="#9BF07F"><circle cx="-20" cy="-112" r="10"/><circle cx="10" cy="-130" r="13"/><circle cx="34" cy="-110" r="8"/><circle cx="-2" cy="-154" r="9"/><circle cx="22" cy="-166" r="6"/></g>
      <path d="M-62 -28 L-70 -6 M62 -28 L70 -6 M-24 -10 L-28 4 M24 -10 L28 4" stroke="#3B2F52" stroke-width="12" stroke-linecap="round"/>
      <path d="M-80 -114 Q-72 -8 0 -4 Q72 -8 80 -114 Z" fill="#3B2F52"/><path d="M-58 -98 Q-52 -30 -12 -16 Q-46 -36 -50 -86 Z" fill="#5A4A80" opacity=".7"/>
      <ellipse cx="0" cy="-114" rx="82" ry="20" fill="#5A4A80"/><ellipse cx="0" cy="-112" rx="68" ry="14" fill="#8FE86F"/>
      <ellipse cx="-24" cy="-116" rx="14" ry="5" fill="#C4FFA8" opacity=".8"/><circle cx="30" cy="-114" r="6" fill="#C4FFA8" opacity=".8"/>
      <path d="M-86 -96 Q-112 -92 -100 -64" stroke="#5A4A80" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M86 -96 Q112 -92 100 -64" stroke="#5A4A80" stroke-width="10" fill="none" stroke-linecap="round"/>`,
    monstruo: () => `${sombra(58, 11, 5)}
      <rect x="-40" y="-26" width="34" height="32" rx="12" fill="#3B3350"/><rect x="6" y="-26" width="34" height="32" rx="12" fill="#3B3350"/>
      <path d="M-52 -44 L52 -44 L62 -8 L38 -18 L26 -4 L12 -20 L0 -4 L-12 -20 L-26 -4 L-38 -18 L-62 -8 Z" fill="#6C4FC2"/>
      <rect x="-44" y="-154" width="88" height="116" rx="30" fill="#7FD37B"/><rect x="-44" y="-154" width="88" height="30" rx="15" fill="#3B3350" opacity=".85"/>
      <path d="M-14 -132 L-6 -104 L-22 -104 Z M14 -132 L6 -104 L22 -104 Z" fill="#6C4FC2" opacity=".7"/>
      <rect x="-62" y="-128" width="18" height="12" rx="6" fill="#9AA0B5"/><rect x="44" y="-128" width="18" height="12" rx="6" fill="#9AA0B5"/>
      <rect x="-52" y="-208" width="104" height="68" rx="30" fill="#8FE08A"/><rect x="-48" y="-214" width="96" height="28" rx="14" fill="#3B3350"/>
      <circle cx="-20" cy="-182" r="8" fill="#FFFDF8"/><circle cx="20" cy="-182" r="8" fill="#FFFDF8"/><circle cx="-18" cy="-182" r="3.5" fill="#2B2233"/><circle cx="22" cy="-182" r="3.5" fill="#2B2233"/>
      <path d="M-16 -160 Q0 -150 16 -160" stroke="#3B3350" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-7" y="-163" width="6" height="8" rx="2" fill="#FFFDF8"/><rect x="3" y="-163" width="6" height="8" rx="2" fill="#FFFDF8"/>
      <path d="M-40 -84 Q-68 -66 -62 -40 M40 -84 Q68 -66 62 -40" stroke="#8FE08A" stroke-width="20" stroke-linecap="round"/><circle cx="-62" cy="-38" r="13" fill="#8FE08A"/><circle cx="62" cy="-38" r="13" fill="#8FE08A"/>`,

    // ===== MASCOTAS =====
    casitaPerro: () => `${sombra(112, 13, 4)}
      <rect x="-96" y="-150" width="192" height="150" rx="14" fill="#F3DDB9"/>
      <g stroke="#E0C8A0" stroke-width="5" opacity=".8"><path d="M-96 -110 H96 M-96 -70 H-44 M44 -70 H96 M-96 -30 H-44 M44 -30 H96"/></g>
      <path d="M-52 0 V-72 Q-52 -118 0 -118 Q52 -118 52 -72 V0 Z" fill="#3B2A3A"/><path d="M-34 0 V-66 Q-34 -96 0 -96 Q34 -96 34 -66 V0 Z" fill="#55344F"/>
      <path d="M-128 -142 L0 -244 L128 -142 Q138 -134 124 -130 L-124 -130 Q-138 -134 -128 -142 Z" fill="#E8503F"/>
      <path d="M-100 -148 L0 -228 L100 -148 Z" fill="#FF6B57"/><circle cx="-4" cy="-196" r="16" fill="#FFC83D"/><circle cx="-4" cy="-196" r="7" fill="#FFF7E8"/>
      <g transform="translate(0 -138)"><rect x="-26" y="-10" width="52" height="20" rx="10" fill="#FFF7E8"/><circle cx="-26" cy="-6" r="8" fill="#FFF7E8"/><circle cx="-26" cy="6" r="8" fill="#FFF7E8"/><circle cx="26" cy="-6" r="8" fill="#FFF7E8"/><circle cx="26" cy="6" r="8" fill="#FFF7E8"/></g>`,
    perrito: () => `${sombra(54, 9, 4)}
      <path class="cola-gato" d="M36 -8 Q76 -4 70 -48" stroke="#E7A85C" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M-36 2 Q-52 -36 -26 -64 Q0 -82 26 -64 Q52 -36 36 2 Z" fill="#E7A85C"/><ellipse cx="0" cy="-32" rx="22" ry="28" fill="#FFE9CF"/>
      <path d="M-14 -6 Q-34 0 -34 8 M14 -6 Q34 0 34 8" stroke="#C98F55" stroke-width="12" stroke-linecap="round" opacity=".7"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <path d="M-26 -119 C-60 -126 -76 -96 -68 -58 C-65 -45 -51 -44 -47 -56 C-42 -78 -40 -100 -30 -110 Z" fill="#B9793F"/><path d="M26 -119 C60 -126 76 -96 68 -58 C65 -45 51 -44 47 -56 C42 -78 40 -100 30 -110 Z" fill="#B9793F"/>
        <ellipse cx="0" cy="-88" rx="44" ry="38" fill="#E7A85C"/>
        <ellipse cx="0" cy="-72" rx="21" ry="16" fill="#FFE9CF"/>
        <circle cx="-17" cy="-94" r="6" fill="#2B2233"/><circle cx="17" cy="-94" r="6" fill="#2B2233"/><circle cx="-19" cy="-96" r="2.2" fill="#fff"/><circle cx="15" cy="-96" r="2.2" fill="#fff"/>
        <path d="M-7 -82 Q0 -78 7 -82 Q4 -72 0 -72 Q-4 -72 -7 -82 Z" fill="#2B2233"/>
        <path d="M0 -72 V-66 M0 -66 Q-8 -60 -12 -66 M0 -66 Q8 -60 12 -66" stroke="#7A3B3B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M4 -62 Q12 -44 2 -46 Q-4 -48 2 -56 Z" fill="#FF8FB8"/>
        <circle cx="-26" cy="-74" r="7" fill="#FF9FBC" opacity=".45"/><circle cx="26" cy="-74" r="7" fill="#FF9FBC" opacity=".45"/>
      </g>`,
    gatito: () => A.gatito(0, 0, 1),
    conejito: () => `${sombra(46, 9, 4)}
      <circle cx="36" cy="-26" r="13" fill="#FFFDF8"/><circle cx="40" cy="-30" r="6" fill="#FFE9F0" opacity=".6"/>
      <ellipse cx="0" cy="-48" rx="42" ry="48" fill="#FFFBF6"/><ellipse cx="0" cy="-34" rx="24" ry="26" fill="#FFE9F0" opacity=".55"/>
      <ellipse cx="-24" cy="-4" rx="18" ry="9" fill="#FFFBF6"/><ellipse cx="24" cy="-4" rx="18" ry="9" fill="#FFFBF6"/><path d="M-34 -4 h10 M-36 -1 h10 M24 -4 h10 M26 -1 h10" stroke="#F3B6C8" stroke-width="3" stroke-linecap="round"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <g transform="rotate(-10 -14 -150)"><ellipse cx="-14" cy="-158" rx="12" ry="42" fill="#FFFBF6"/><ellipse cx="-14" cy="-158" rx="6" ry="30" fill="#FFC3D4"/></g>
        <g transform="rotate(10 14 -150)"><ellipse cx="14" cy="-156" rx="12" ry="42" fill="#FFFBF6"/><ellipse cx="14" cy="-156" rx="6" ry="30" fill="#FFC3D4"/></g>
        <ellipse cx="0" cy="-100" rx="38" ry="34" fill="#FFFBF6"/>
        <circle cx="-14" cy="-106" r="5.8" fill="#2B2233"/><circle cx="14" cy="-106" r="5.8" fill="#2B2233"/><circle cx="-16" cy="-108" r="2.2" fill="#fff"/><circle cx="12" cy="-108" r="2.2" fill="#fff"/>
        <path d="M-6 -96 L6 -96 L0 -89 Z" fill="#FF8FB8"/><path d="M0 -89 Q-6 -82 -11 -86 M0 -89 Q6 -82 11 -86" stroke="#B0707F" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="-24" cy="-92" r="7" fill="#FF9FBC" opacity=".5"/><circle cx="24" cy="-92" r="7" fill="#FF9FBC" opacity=".5"/>
      </g>`,
    pecera: () => `${sombra(52, 9, 3)}
      <rect x="-46" y="-42" width="92" height="40" rx="14" fill="#B98A55"/><rect x="-40" y="-46" width="80" height="14" rx="7" fill="#D9A76C"/>
      <rect x="-20" y="-62" width="40" height="20" rx="6" fill="#C9965C"/>
      <circle cx="0" cy="-128" r="64" fill="#D6F2F5" opacity=".9"/>
      <path d="M-58 -112 Q0 -86 58 -112 Q44 -70 0 -66 Q-44 -70 -58 -112 Z" fill="#7FD3F0" opacity=".85"/>
      <g class="pez-in" style="transform-box:fill-box"><ellipse cx="-6" cy="-124" rx="21" ry="13" fill="#FF9F43"/><path d="M-24 -124 L-40 -136 L-38 -112 Z" fill="#FF8B2B"/><circle cx="4" cy="-128" r="3" fill="#2B2233"/><path d="M-8 -134 Q-2 -140 6 -136" stroke="#FFD45C" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g fill="none" stroke="#9FE3D5" stroke-width="5" stroke-linecap="round"><path d="M-28 -90 Q-34 -102 -28 -112 M-38 -90 V-88"/></g>
      <circle cx="26" cy="-90" r="6" fill="#57B85C"/><circle cx="36" cy="-82" r="6" fill="#6FCB6A"/>
      <circle cx="34" cy="-152" r="6" fill="none" stroke="#B9E9F2" stroke-width="4"/><circle cx="44" cy="-168" r="4" fill="none" stroke="#B9E9F2" stroke-width="3.5"/>
      <path d="M-40 -160 Q-24 -182 0 -186" stroke="#FFFFFF" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/>
      <ellipse cx="0" cy="-190" rx="44" ry="11" fill="#EAF8F9"/><ellipse cx="0" cy="-191" rx="34" ry="7" fill="#BFE6EC"/>`,
    rascador: () => `${sombra(86, 12, 4)}
      <rect x="-82" y="-24" width="164" height="26" rx="13" fill="#C9965C"/><rect x="-82" y="-30" width="164" height="22" rx="11" fill="#E7B07A"/>
      <rect x="-14" y="-176" width="30" height="150" rx="8" fill="#E7D2B4"/><path d="M-8 -160 h18 M-8 -142 h18 M-8 -124 h18 M-8 -106 h18 M-8 -88 h18 M-8 -70 h18 M-8 -52 h18" stroke="#CDB48E" stroke-width="5" stroke-linecap="round"/>
      <rect x="-64" y="-198" width="124" height="26" rx="13" fill="#E36C98"/><rect x="-64" y="-204" width="124" height="24" rx="12" fill="#FF8FB8"/>
      <rect x="26" y="-282" width="26" height="86" rx="8" fill="#E7D2B4"/><path d="M32 -270 h14 M32 -254 h14 M32 -238 h14 M32 -222 h14 M32 -206 h14" stroke="#CDB48E" stroke-width="5" stroke-linecap="round"/>
      <rect x="-24" y="-322" width="100" height="54" rx="20" fill="#E0A31C"/><rect x="-24" y="-330" width="100" height="52" rx="20" fill="#FFC83D"/><ellipse cx="26" cy="-300" rx="24" ry="18" fill="#3B2A3A"/><path d="M-6 -306 h14" stroke="#FFE08A" stroke-width="6" stroke-linecap="round"/><circle cx="58" cy="-318" r="8" fill="#FF8FB8"/>
      <g><path d="M-34 -198 V-236" stroke="#FFF7E8" stroke-width="4"/><ellipse cx="-34" cy="-242" rx="14" ry="10" fill="#FFC83D"/><circle cx="-42" cy="-244" r="5" fill="#FF8FB8"/></g>`,
    camaMascota: () => `${sombra(104, 12, 4)}
      <rect x="-106" y="-52" width="212" height="52" rx="26" fill="#1FA598"/>
      <rect x="-106" y="-58" width="212" height="52" rx="26" fill="#2EC4B6"/>
      <ellipse cx="0" cy="-44" rx="80" ry="26" fill="#0F1B2D" opacity="0"/>
      <ellipse cx="0" cy="-42" rx="82" ry="25" fill="#7FE0D6"/><ellipse cx="0" cy="-46" rx="76" ry="22" fill="#FFF7E8"/>
      <g fill="#FF8FB8"><circle cx="-44" cy="-48" r="5"/><circle cx="-14" cy="-42" r="4"/><circle cx="20" cy="-50" r="5"/><circle cx="48" cy="-42" r="4"/></g>
      ${K(0, -36, 9, '#FFC83D')}`,
    comedero: () => `${sombra(94, 9, 3)}
      <rect x="-94" y="-18" width="188" height="18" rx="9" fill="#FF9FC1"/>
      <path d="M-72 0 Q-80 -34 -42 -34 Q-4 -34 -12 0 Z" fill="#E0A31C"/><path d="M-72 0 Q-80 -34 -42 -34 Q-22 -34 -16 -22 Q-40 -20 -44 0 Z" fill="#FFC83D"/>
      <g fill="#C9853F"><circle cx="-56" cy="-22" r="5"/><circle cx="-40" cy="-26" r="5"/><circle cx="-26" cy="-20" r="4.5"/><circle cx="-46" cy="-14" r="4.5"/></g>
      <path d="M14 0 Q6 -34 44 -34 Q82 -34 74 0 Z" fill="#3694CF"/><path d="M14 0 Q6 -34 44 -34 Q64 -34 70 -22 Q46 -20 42 0 Z" fill="#5AB8F0"/><ellipse cx="44" cy="-16" rx="20" ry="6" fill="#9FE0FF" opacity=".8"/>
      <g transform="translate(0 -58) rotate(-14)"><rect x="-18" y="-5" width="36" height="10" rx="5" fill="#FFF7E8"/><circle cx="-18" cy="-7" r="7" fill="#FFF7E8"/><circle cx="-18" cy="7" r="7" fill="#FFF7E8"/><circle cx="18" cy="-7" r="7" fill="#FFF7E8"/><circle cx="18" cy="7" r="7" fill="#FFF7E8"/></g>`,

    // ===== FIESTA =====
    torta: () => `${sombra(84, 11, 4)}
      <ellipse cx="0" cy="-8" rx="88" ry="16" fill="#C9965C"/><ellipse cx="0" cy="-16" rx="88" ry="16" fill="#FFF7E8"/>
      <rect x="-8" y="-44" width="16" height="28" fill="#E7D2B4"/>
      <rect x="-80" y="-108" width="160" height="72" rx="20" fill="#FFB6D2"/><rect x="-80" y="-108" width="160" height="22" rx="11" fill="#FFF7E8"/>
      <g fill="#FFF7E8"><circle cx="-66" cy="-86" r="9"/><circle cx="-44" cy="-84" r="9"/><circle cx="-22" cy="-86" r="9"/><circle cx="0" cy="-84" r="9"/><circle cx="22" cy="-86" r="9"/><circle cx="44" cy="-84" r="9"/><circle cx="66" cy="-86" r="9"/></g>
      <rect x="-54" y="-170" width="108" height="66" rx="18" fill="#FF8FB8"/><rect x="-54" y="-170" width="108" height="20" rx="10" fill="#FFF7E8"/>
      <g fill="#FFF7E8"><circle cx="-40" cy="-150" r="8"/><circle cx="-20" cy="-148" r="8"/><circle cx="0" cy="-150" r="8"/><circle cx="20" cy="-148" r="8"/><circle cx="40" cy="-150" r="8"/></g>
      <g fill="#FFF3B0"><circle cx="-30" cy="-128" r="4"/><circle cx="4" cy="-120" r="4"/><circle cx="32" cy="-130" r="4"/><circle cx="-8" cy="-104" r="4"/><circle cx="34" cy="-92" r="4"/><circle cx="-46" cy="-98" r="4"/></g>
      <g class="velas"><rect x="-28" y="-212" width="9" height="44" rx="4" fill="#2EC4B6"/><rect x="-4" y="-222" width="9" height="54" rx="4" fill="#FFC83D"/><rect x="20" y="-212" width="9" height="44" rx="4" fill="#8A6BE0"/>
        <g class="anim-latir"><ellipse cx="-23.5" cy="-222" rx="6" ry="10" fill="#FFC83D"/><ellipse cx="-23.5" cy="-220" rx="3" ry="5" fill="#FFF7E8"/></g>
        <g class="anim-latir" style="animation-delay:-.5s"><ellipse cx="0.5" cy="-232" rx="6" ry="10" fill="#FFC83D"/><ellipse cx="0.5" cy="-230" rx="3" ry="5" fill="#FFF7E8"/></g>
        <g class="anim-latir" style="animation-delay:-.9s"><ellipse cx="24.5" cy="-222" rx="6" ry="10" fill="#FFC83D"/><ellipse cx="24.5" cy="-220" rx="3" ry="5" fill="#FFF7E8"/></g></g>`,
    globos: () => `${sombra(40, 8, 2)}
      <path d="M0 0 Q-26 -76 -44 -154 M0 0 Q6 -90 36 -180 M0 0 Q-4 -60 4 -128" stroke="#9A8FB8" stroke-width="4" fill="none"/>
      <g class="globos-in" style="transform-box:fill-box">
        <ellipse cx="-48" cy="-202" rx="36" ry="44" fill="#FF6B57"/><path d="M-62 -226 Q-52 -240 -34 -238" stroke="#FFB0A4" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-54 -158 L-48 -148 L-42 -158 Z" fill="#E8503F"/>
        <ellipse cx="38" cy="-228" rx="36" ry="44" fill="#2EC4B6"/><path d="M24 -252 Q34 -266 52 -264" stroke="#9FE9E0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="M32 -184 L38 -174 L44 -184 Z" fill="#1FA598"/>
        <ellipse cx="4" cy="-168" rx="34" ry="42" fill="#FFC83D"/><path d="M-10 -192 Q0 -206 18 -204" stroke="#FFF3B0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><path d="M-2 -126 L4 -116 L10 -126 Z" fill="#E0A31C"/>
      </g>`,
    pinata: () => `${sombra(50, 9, 3)}
      <path d="M6 0 L-18 -208" stroke="#C9965C" stroke-width="11" stroke-linecap="round"/>
      <path d="M-18 -208 Q-26 -238 -42 -240" stroke="#9A8FB8" stroke-width="4" fill="none"/>
      <g class="pinata-in" style="transform-box:fill-box">
        <g transform="translate(-46 -196) rotate(-8)">
          <path d="M0 -58 L17 -20 L58 -18 L26 8 L36 50 L0 28 L-36 50 L-26 8 L-58 -18 L-17 -20 Z" fill="#FF8FB8" stroke="#E36C98" stroke-width="6" stroke-linejoin="round"/>
          <path d="M0 -42 L12 -16 L40 -14 L18 2 L24 30 L0 14 L-24 30 L-18 2 L-40 -14 L-12 -16 Z" fill="#FFB6D2" opacity=".7"/>
          <g stroke-width="6" stroke-linecap="round">${[[-30, 10, 26, 38, '#FFC83D'], [-12, 16, 12, 44, '#2EC4B6'], [8, 16, -6, 44, '#8A6BE0'], [26, 10, -22, 38, '#FFC83D'], [-6, -26, -4, -40, '#2EC4B6'], [14, -20, 22, -34, '#FFC83D']].map(l => `<path d="M${l[0]} ${l[1]} L${l[2]} ${l[3]}" stroke="${l[4]}"/>`).join('')}</g>
          <circle cx="-12" cy="-6" r="4" fill="#2B2233"/><circle cx="12" cy="-6" r="4" fill="#2B2233"/><path d="M-8 4 Q0 10 8 4" stroke="#7A3B3B" stroke-width="4" fill="none" stroke-linecap="round"/>
        </g>
      </g>`,
    banderines: () => {
      const cols = ['#FF6B57', '#FFC83D', '#2EC4B6', '#FF8FB8', '#8A6BE0', '#5AB8F0', '#74C365', '#FF9F43', '#FF6B57'];
      const xs = [-200, -150, -100, -50, 0, 50, 100, 150, 200];
      const ys = [-96, -70, -58, -62, -78, -62, -58, -70, -96];
      return `<path d="M-214 -110 Q-108 -40 0 -80 Q108 -40 214 -110" stroke="#C9965C" stroke-width="6" fill="none" stroke-linecap="round"/>
      <g class="banderas">${xs.map((x, i) => `<path d="M${x - 24} ${ys[i]} L${x + 24} ${ys[i]} L${x} ${ys[i] + 52} Z" fill="${cols[i]}" stroke="${cols[i]}" stroke-width="6" stroke-linejoin="round"/>`).join('')}</g>`;
    },
    parlante: () => `${sombra(64, 11, 4)}
      <rect x="-62" y="-238" width="124" height="236" rx="24" fill="#3B3350"/><rect x="-54" y="-230" width="108" height="220" rx="18" fill="#4A4166"/>
      <circle cx="0" cy="-164" r="42" fill="#2B2340"/><circle cx="0" cy="-164" r="30" fill="#8A6BE0"/><circle cx="0" cy="-164" r="14" fill="#2B2340"/><circle cx="0" cy="-164" r="6" fill="#FF8FB8"/>
      <circle cx="0" cy="-84" r="24" fill="#2B2340"/><circle cx="0" cy="-84" r="13" fill="#5AB8F0"/><circle cx="0" cy="-84" r="5" fill="#2B2340"/>
      <g class="luces"><circle cx="-30" cy="-212" r="6" fill="#FF6B57"/><circle cx="-10" cy="-212" r="6" fill="#FFC83D"/><circle cx="10" cy="-212" r="6" fill="#2EC4B6"/><circle cx="30" cy="-212" r="6" fill="#FF8FB8"/></g>
      <circle cx="46" cy="-40" r="6" fill="#74C365" class="luz-radio"/>`,
    // ===== PATIO Y ASCENSOR =====
    ascensor: () => `<ellipse cx="0" cy="4" rx="150" ry="14" fill="#1E1830" opacity=".12"/>
      <rect x="-138" y="-452" width="276" height="456" rx="30" fill="#5B4B96"/><rect x="-138" y="-456" width="276" height="452" rx="30" fill="#8A7BC8"/>
      <rect x="-104" y="-424" width="208" height="412" rx="18" fill="#463A74"/>
      <g class="ascensor-puertas">
        <g class="ascensor-puerta-izq"><rect x="-98" y="-416" width="97" height="400" rx="10" fill="#FFD45C"/><rect x="-88" y="-404" width="70" height="150" rx="10" fill="#FFE08A" opacity=".55"/><circle cx="-14" cy="-210" r="5" fill="#C9965C"/></g>
        <g class="ascensor-puerta-der"><rect x="1" y="-416" width="97" height="400" rx="10" fill="#FFD45C"/><rect x="16" y="-404" width="70" height="150" rx="10" fill="#FFE08A" opacity=".55"/><circle cx="14" cy="-210" r="5" fill="#C9965C"/></g>
      </g>
      <rect x="-128" y="-478" width="256" height="36" rx="14" fill="#FFC83D"/>
      <path d="M-46 -468 l-12 14 h24 Z" fill="#2E2545"/><circle cx="-8" cy="-460" r="9" fill="#74C365"/><circle cx="22" cy="-460" r="6" fill="#2E2545"/>
      <circle cx="50" cy="-186" r="24" fill="#463A74"/><circle cx="50" cy="-186" r="18" fill="#FF6B57"/><path d="M50 -198 V-174 M42 -186 H58" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round" opacity="0"/>
      <rect x="-138" y="-14" width="276" height="18" rx="9" fill="#6C5CA8"/>`,
    puerta: () => `<ellipse cx="0" cy="4" rx="74" ry="10" fill="#1E1830" opacity=".12"/>
      <rect x="-48" y="2" width="96" height="16" rx="7" fill="#FFC83D"/>
      <path d="M-62 0 V-236 Q-62 -286 0 -286 Q62 -286 62 -236 V0 Z" fill="#FFF7E8"/>
      <path d="M-46 0 V-238 Q-46 -268 0 -268 Q46 -268 46 -238 V0 Z" fill="#2EC4B6"/>
      <rect x="-28" y="-236" width="56" height="86" rx="18" fill="#CFF1F3"/><path d="M-16 -224 L4 -224 M8 -212 L-2 -212" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/>
      ${K(0, -122, 13, '#FFF7E8')}<circle cx="30" cy="-84" r="6.5" fill="#FFC83D"/>
      <path d="M-62 -286 Q0 -306 62 -286" stroke="#FFC83D" stroke-width="10" fill="none" stroke-linecap="round"/>
      <circle cx="0" cy="-298" r="9" fill="#FFC83D"/>`,
    hamaca: () => `${sombra(150, 14, 4)}
      <rect x="-156" y="-214" width="22" height="214" rx="10" fill="#B98A55"/><rect x="134" y="-214" width="22" height="214" rx="10" fill="#B98A55"/>
      <path d="M-146 -198 Q-112 -150 -92 -132 M146 -198 Q112 -150 92 -132" stroke="#E7D2B4" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M-134 -168 Q-72 -64 0 -68 Q72 -64 134 -168 Q64 -118 0 -118 Q-64 -118 -134 -168 Z" fill="#FF8FB8"/>
      <path d="M-108 -128 Q0 -78 108 -128 M-84 -150 Q0 -108 84 -150" stroke="#FFB6D2" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M-134 -168 Q-72 -64 0 -68 Q72 -64 134 -168" fill="none" stroke="#E36C98" stroke-width="6" stroke-linecap="round"/>`,
    pileta: () => `${sombra(176, 16, 4)}
      <path d="M-172 -74 Q-166 -6 0 -4 Q166 -6 172 -74 Z" fill="#E36C98"/>
      <ellipse cx="0" cy="-74" rx="172" ry="64" fill="#FF8FB8"/>
      <ellipse cx="0" cy="-78" rx="146" ry="50" fill="#2F9FDB"/>
      <ellipse cx="0" cy="-78" rx="146" ry="50" fill="none" stroke="#7FD3F0" stroke-width="7" opacity=".7"/>
      <path d="M-98 -92 Q-64 -108 -30 -100 M18 -66 Q52 -80 92 -70" stroke="#CFF1F3" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>
      <ellipse cx="-58" cy="-86" rx="24" ry="12" fill="none" stroke="#FFC83D" stroke-width="10"/>
      <g><ellipse cx="40" cy="-92" rx="20" ry="15" fill="#FFD45C"/><circle cx="60" cy="-106" r="12" fill="#FFD45C"/><path d="M70 -108 L86 -104 L70 -99 Z" fill="#FF9F43"/><circle cx="63" cy="-109" r="2.6" fill="#2B2233"/></g>
      <path d="M-136 -60 L-136 -96 M-120 -52 L-120 -88 M-104 -48 L-104 -84 M104 -48 L104 -84 M120 -52 L120 -88 M136 -60 L136 -96" stroke="#FFB6D2" stroke-width="12" stroke-linecap="round" opacity=".8"/>`,
    parrilla: () => `${sombra(88, 12, 4)}
      <path d="M-56 -86 L-78 -8 M56 -86 L78 -8 M-30 -80 L-54 -18 M30 -80 L54 -18" stroke="#3B3350" stroke-width="10" stroke-linecap="round"/>
      <circle cx="-74" cy="-8" r="11" fill="#3B3350"/><circle cx="74" cy="-8" r="11" fill="#3B3350"/>
      <path d="M-86 -150 Q-86 -64 0 -60 Q86 -64 86 -150 Z" fill="#3B3350"/><path d="M-66 -128 Q-60 -82 -20 -72" stroke="#5B4F78" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="0" cy="-150" rx="90" ry="20" fill="#5B4F78"/><ellipse cx="0" cy="-152" rx="74" ry="13" fill="#2B2233"/>
      <path d="M-58 -156 H58 M-50 -148 H50" stroke="#C9C2E0" stroke-width="5" stroke-linecap="round" opacity=".7"/>
      <path d="M-86 -150 Q-86 -214 0 -218 Q86 -214 86 -150" fill="#E8505F"/><path d="M-86 -150 Q-86 -214 0 -218 Q86 -214 86 -150" fill="none" stroke="#C8432F" stroke-width="10" stroke-linejoin="round"/>
      <rect x="-22" y="-236" width="44" height="14" rx="7" fill="#FFC83D"/>
      <g class="vapor"><path d="M-30 -190 Q-42 -212 -30 -232 M0 -194 Q-12 -218 0 -242 M30 -190 Q18 -212 30 -232" stroke="#FFFDF8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/></g>`,
    mesaJardin: () => `${sombra(120, 14, 4)}
      <rect x="-18" y="-300" width="36" height="276" rx="12" fill="#C9965C"/>
      <ellipse cx="0" cy="-4" rx="86" ry="16" fill="#8A5433"/><ellipse cx="0" cy="-12" rx="86" ry="16" fill="#B98A55"/>
      <ellipse cx="0" cy="-140" rx="122" ry="30" fill="#E3CFAE"/><ellipse cx="0" cy="-150" rx="122" ry="30" fill="#FFF7E8"/>
      <g transform="translate(0 -160)"><path d="M-142 0 Q-136 -86 0 -96 Q136 -86 142 0 Z" fill="#FF6B57"/>
        <path d="M-70 0 Q-62 -84 0 -96 Q-30 -80 -34 0 Z" fill="#FFF7E8"/><path d="M36 0 Q30 -82 0 -96 Q70 -80 76 0 Z" fill="#FFF7E8"/>
        <path d="M-142 0 H142" stroke="#E8503F" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-100" r="12" fill="#FFC83D"/></g>
      <rect x="-54" y="-178" width="22" height="30" rx="7" fill="#FF8FB8"/><path d="M-50 -178 L-54 -196 M-38 -178 L-34 -196" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="34" cy="-164" rx="26" ry="8" fill="#FFFDF8"/><circle cx="34" cy="-170" r="10" fill="#FFC83D"/><circle cx="34" cy="-170" r="4" fill="#FF8FB8"/>`,
    reposera: () => `${sombra(96, 12, 4)}
      <path d="M-96 -8 L44 -8 M-78 -8 L48 -142 M-24 -8 L98 -118" stroke="#C9965C" stroke-width="11" stroke-linecap="round"/>
      <path d="M-72 -58 L-8 -148 L102 -124 L40 -44 Z" fill="#2EC4B6"/>
      <path d="M-52 -82 L84 -108 M-32 -56 L62 -74 M-12 -126 L24 -46" stroke="#7FE0D6" stroke-width="9" stroke-linecap="round" opacity=".85"/>
      <path d="M-96 -8 H44 M-78 -8 L-24 -4 M-24 -8 L-12 -4" stroke="#B98A55" stroke-width="9" stroke-linecap="round"/>`,
    columpio: () => `${sombra(120, 14, 4)}
      <path d="M-100 0 L-44 -304 M100 0 L44 -304 M-100 0 L-84 -30 M100 0 L84 -30" stroke="#B98A55" stroke-width="14" stroke-linecap="round"/>
      <rect x="-62" y="-316" width="124" height="20" rx="10" fill="#C9965C"/>
      <g class="columpio-in"><path d="M-48 -300 L-60 -124 M48 -300 L60 -124" stroke="#E7D2B4" stroke-width="6" stroke-linecap="round"/>
        <rect x="-86" y="-128" width="172" height="22" rx="11" fill="#E0A31C"/><rect x="-86" y="-134" width="172" height="22" rx="11" fill="#FFC83D"/>
        <path d="M-62 -108 Q0 -86 62 -108" stroke="#E7D2B4" stroke-width="6" fill="none" stroke-linecap="round"/></g>`,
    farol: () => `${sombra(34, 8, 2)}
      <ellipse cx="0" cy="-4" rx="32" ry="10" fill="#5B4B96"/><rect x="-7" y="-304" width="14" height="300" rx="7" fill="#6C5CA8"/>
      <path d="M-30 -352 L30 -352 L20 -396 L-20 -396 Z" fill="#6C5CA8"/><rect x="-4" y="-404" width="8" height="14" rx="4" fill="#FFC83D"/>
      <rect class="faro-luz" x="-20" y="-350" width="40" height="48" rx="10" fill="#C9C2E0"/>
      <path d="M-20 -334 H20 M-20 -318 H20 M0 -350 V-302" stroke="#5B4B96" stroke-width="5" opacity=".7"/><rect x="-26" y="-304" width="52" height="12" rx="6" fill="#6C5CA8"/>`,
    hamburguesa: () => `${sombra(40, 8, 2)}
      <ellipse cx="0" cy="-8" rx="46" ry="12" fill="#FFF7E8"/><ellipse cx="0" cy="-10" rx="38" ry="8" fill="#F3E3C8"/>
      <path d="M-36 -30 Q-38 -64 0 -66 Q38 -64 36 -30 Z" fill="#E7B07A"/>
      <rect x="-40" y="-34" width="80" height="11" rx="5.5" fill="#57B85C"/><rect x="-38" y="-44" width="76" height="9" rx="4.5" fill="#FFC83D"/>
      <rect x="-38" y="-25" width="76" height="15" rx="7" fill="#8A5433"/>
      <path d="M-36 -22 Q-38 -4 0 -2 Q38 -4 36 -22 Z" fill="#E7B07A"/>
      <circle cx="-14" cy="-44" r="2.4" fill="#FFF7E8"/><circle cx="8" cy="-48" r="2.4" fill="#FFF7E8"/><circle cx="22" cy="-40" r="2.2" fill="#FFF7E8"/>`,
    refresco: () => `${sombra(30, 7, 2)}
      <path d="M-26 -8 L-32 -96 H32 L26 -8 Q24 0 16 0 H-16 Q-24 0 -26 -8 Z" fill="#FF8FB8"/>
      <path d="M-30 -74 H30 L28 -48 H-28 Z" fill="#FFF7E8"/>
      <ellipse cx="0" cy="-96" rx="32" ry="9" fill="#FFB6D2"/><ellipse cx="0" cy="-94" rx="25" ry="6" fill="#C94F7C"/>
      <path d="M6 -96 L20 -150" stroke="#FF6B57" stroke-width="8" stroke-linecap="round"/><path d="M22 -152 L30 -138" stroke="#FF6B57" stroke-width="8" stroke-linecap="round"/>
      <circle cx="-12" cy="-30" r="4" fill="#fff" opacity=".4"/><circle cx="8" cy="-56" r="5" fill="#fff" opacity=".3"/>`,
    // ===== ESCUELA =====
    pizarron: () => `<rect x="-190" y="-238" width="380" height="238" rx="16" fill="#C9965C"/><rect x="-174" y="-222" width="348" height="206" rx="8" fill="#2F6B55"/>
      <g fill="none" stroke="#FFF7E8" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M-140 -178 h110"/><path d="M-140 -146 h210"/><path d="M-140 -114 h90"/><path d="M-24 -114 h140"/></g>
      <text x="96" y="-160" text-anchor="middle" font-size="46" font-weight="700" fill="#FFE08A">1+1=2</text>
      ${K(-118, -66, 13, '#FFB6D2')}${E(70, -82, 15, '#FFE08A')}
      <rect x="-176" y="-14" width="352" height="16" rx="8" fill="#B98A55"/><rect x="-130" y="-24" width="40" height="10" rx="5" fill="#FFF7E8"/><rect x="-82" y="-24" width="30" height="10" rx="5" fill="#FF8FB8"/>`,
    cartelera: () => `<rect x="-150" y="-200" width="300" height="200" rx="16" fill="#C9965C"/><rect x="-136" y="-186" width="272" height="172" rx="10" fill="#E8B87A"/>
      <g transform="rotate(-4 -70 -120)"><rect x="-112" y="-168" width="84" height="92" rx="6" fill="#FFF7E8"/><path d="M-98 -146 h56 M-98 -130 h56 M-98 -114 h40" stroke="#B9B2CC" stroke-width="6" stroke-linecap="round"/><circle cx="-70" cy="-172" r="7" fill="#FF6B57"/></g>
      <g transform="rotate(5 40 -110)"><rect x="2" y="-160" width="86" height="86" rx="6" fill="#FFE9F0"/><path d="M16 -138 h56 M16 -122 h44 M16 -106 h52" stroke="#E36C98" stroke-width="6" stroke-linecap="round" opacity=".7"/><circle cx="44" cy="-164" r="7" fill="#2EC4B6"/></g>
      <g transform="rotate(3 -40 -50)"><rect x="-86" y="-86" width="96" height="56" rx="6" fill="#CDEFE3"/><circle cx="-38" cy="-58" r="16" fill="#FFC83D"/>${E(-64, -58, 9, '#FF8FB8')}</g>
      <g transform="rotate(-5 76 -52)"><rect x="42" y="-76" width="72" height="48" rx="6" fill="#FFF3C4"/><path d="M54 -62 h48 M54 -48 h34" stroke="#C9965C" stroke-width="6" stroke-linecap="round"/></g>`,
    reloj: () => `<circle cx="0" cy="-62" r="56" fill="#FFC83D"/><circle cx="0" cy="-62" r="44" fill="#FFF7E8"/>
      <g fill="#2E2545"><circle cx="0" cy="-98" r="4"/><circle cx="36" cy="-62" r="4"/><circle cx="0" cy="-26" r="4"/><circle cx="-36" cy="-62" r="4"/></g>
      <path d="M0 -62 V-86 M0 -62 L22 -50" stroke="#2E2545" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-62" r="6" fill="#FF6B57"/><circle cx="0" cy="-132" r="8" fill="#E0A31C"/>`,
    pupitre: () => `${sombra(76, 10, 4)}
      <rect x="-36" y="-196" width="72" height="96" rx="18" fill="#E36C98"/><rect x="-28" y="-188" width="56" height="70" rx="12" fill="#FFB6D2"/><rect x="-34" y="-104" width="68" height="24" rx="10" fill="#6C4FC2"/><path d="M-26 -82 L-30 -6 M26 -82 L30 -6" stroke="#8A6BE0" stroke-width="10" stroke-linecap="round"/>
      <rect x="-72" y="-118" width="144" height="22" rx="9" fill="#C9965C"/><rect x="-72" y="-126" width="144" height="22" rx="9" fill="#E7B07A"/>
      <rect x="-58" y="-104" width="116" height="44" rx="10" fill="#B98A55"/><rect x="-52" y="-98" width="104" height="32" rx="8" fill="#D9A76C"/><circle cx="0" cy="-82" r="6" fill="#FFF7E8"/>
      <rect x="-66" y="-108" width="22" height="14" rx="5" fill="#FF6B57"/><path d="M-64 -112 L-52 -100" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/>
      <rect x="-66" y="-82" width="12" height="84" rx="6" fill="#C9965C"/><rect x="54" y="-82" width="12" height="84" rx="6" fill="#C9965C"/>`,
    globo: () => `${sombra(44, 8, 3)}
      <ellipse cx="0" cy="-6" rx="40" ry="11" fill="#C9965C"/><ellipse cx="0" cy="-12" rx="40" ry="11" fill="#D9A76C"/><rect x="-6" y="-72" width="12" height="62" rx="6" fill="#C9965C"/>
      <path d="M0 -70 Q-50 -80 -46 -122" stroke="#C9965C" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="0" cy="-134" r="58" fill="#5AB8F0"/>
      <path d="M-44 -146 Q-30 -168 -8 -182 Q-22 -156 -18 -128 Q-38 -130 -44 -146 Z" fill="#74C365"/><path d="M14 -156 Q38 -150 46 -128 Q32 -122 16 -128 Q10 -142 14 -156 Z" fill="#74C365"/><path d="M-22 -104 Q0 -98 24 -112 Q22 -92 4 -86 Q-14 -88 -22 -104 Z" fill="#74C365"/>
      <circle cx="-2" cy="-128" r="54" fill="none" stroke="#8FD7F2" stroke-width="6" opacity=".7"/><path d="M-28 -160 Q-10 -172 8 -166" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round" opacity=".6"/>`,
    libros: () => `${sombra(64, 9, 3)}
      <rect x="-64" y="-22" width="128" height="24" rx="7" fill="#5AB8F0"/><rect x="-58" y="-20" width="12" height="20" rx="4" fill="#FFF7E8"/>
      <rect x="-56" y="-46" width="118" height="24" rx="7" fill="#FF8FB8"/><rect x="-48" y="-44" width="10" height="20" rx="4" fill="#FFF7E8"/>
      <rect x="-60" y="-70" width="116" height="24" rx="7" fill="#FFC83D"/><rect x="40" y="-68" width="10" height="20" rx="4" fill="#FFF7E8"/>
      <rect x="-50" y="-94" width="104" height="24" rx="7" fill="#8A6BE0"/><rect x="-42" y="-92" width="10" height="20" rx="4" fill="#FFF7E8"/>
      <g transform="rotate(10 58 -52)"><rect x="44" y="-96" width="26" height="92" rx="7" fill="#2EC4B6"/><rect x="48" y="-92" width="8" height="80" rx="4" fill="#FFF7E8"/></g>`,
    mochila: () => `${sombra(46, 9, 4)}
      <path d="M-26 -122 Q-26 -152 0 -152 Q26 -152 26 -122" stroke="#C8432F" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M-44 -24 Q-54 -84 -36 -128 Q-22 -146 0 -146 Q22 -146 36 -128 Q54 -84 44 -24 Q42 0 24 0 L-24 0 Q-42 0 -44 -24 Z" fill="#FF6B57"/>
      <path d="M-40 -72 Q0 -84 40 -72" stroke="#FF9384" stroke-width="8" fill="none" stroke-linecap="round"/>
      <rect x="-28" y="-52" width="56" height="42" rx="12" fill="#FF8B7B"/><path d="M-16 -34 H16" stroke="#FFF7E8" stroke-width="6" stroke-linecap="round"/>
      <path d="M-34 -120 Q-52 -100 -48 -66 M34 -120 Q52 -100 48 -66" stroke="#E8503F" stroke-width="9" fill="none" stroke-linecap="round"/>${E(0, -108, 11, '#FFE08A')}`,
    // ===== HOSPITAL =====
    camilla: () => `${sombra(104, 12, 4)}
      <rect x="-80" y="-46" width="12" height="42" rx="5" fill="#9AA0B5"/><rect x="68" y="-46" width="12" height="42" rx="5" fill="#9AA0B5"/>
      <circle cx="-72" cy="-6" r="10" fill="#3B3350"/><circle cx="72" cy="-6" r="10" fill="#3B3350"/>
      <rect x="-98" y="-60" width="196" height="16" rx="8" fill="#C9C2E0"/><rect x="-94" y="-86" width="188" height="34" rx="14" fill="#FFF7E8"/>
      <rect x="-84" y="-108" width="58" height="30" rx="13" fill="#CFF1F3"/><path d="M-8 -86 H86 C92 -86 94 -80 92 -72 L82 -56 C80 -52 76 -50 70 -50 L-8 -50 Z" fill="#5AB8F0"/>
      <rect x="34" y="-82" width="26" height="8" rx="4" fill="#FFF7E8"/><rect x="43" y="-91" width="8" height="26" rx="4" fill="#FFF7E8"/>`,
    botiquin: () => `<rect x="-72" y="-152" width="144" height="152" rx="16" fill="#E3ECF2"/><rect x="-72" y="-158" width="144" height="148" rx="16" fill="#FFFFFF"/>
      <path d="M0 -150 V-14" stroke="#D6E2EA" stroke-width="5"/><circle cx="-14" cy="-80" r="6" fill="#9AA0B5"/><circle cx="14" cy="-80" r="6" fill="#9AA0B5"/>
      <rect x="-30" y="-124" width="60" height="18" rx="5" fill="#FF6B57"/><rect x="-6" y="-148" width="12" height="66" rx="5" fill="#FF6B57"/>`,
    cruz: () => `<circle r="58" fill="#FFF7E8" stroke="#FFC83D" stroke-width="6"/><rect x="-34" y="-12" width="68" height="24" rx="9" fill="#FF6B57"/><rect x="-12" y="-34" width="24" height="68" rx="9" fill="#FF6B57"/>`,
    sillasEspera: () => `${sombra(98, 11, 4)}
      <rect x="-92" y="-56" width="184" height="18" rx="8" fill="#3694CF"/><rect x="-96" y="-160" width="192" height="86" rx="24" fill="#EFE9DD" opacity="0"/>
      <rect x="-96" y="-156" width="88" height="92" rx="24" fill="#5AB8F0"/><rect x="8" y="-156" width="88" height="92" rx="24" fill="#5AB8F0"/>
      <rect x="-86" y="-144" width="68" height="56" rx="18" fill="#8DD2F7"/><rect x="18" y="-144" width="68" height="56" rx="18" fill="#8DD2F7"/>
      <rect x="-88" y="-70" width="80" height="22" rx="10" fill="#3694CF"/><rect x="8" y="-70" width="80" height="22" rx="10" fill="#3694CF"/>
      <rect x="-78" y="-50" width="10" height="52" rx="5" fill="#9AA0B5"/><rect x="68" y="-50" width="10" height="52" rx="5" fill="#9AA0B5"/><rect x="-5" y="-50" width="10" height="52" rx="5" fill="#9AA0B5"/>`,
    mesitaBotiquin: () => `${sombra(84, 10, 4)}
      <rect x="-64" y="-52" width="12" height="56" rx="5" fill="#C9965C"/><rect x="52" y="-52" width="12" height="56" rx="5" fill="#C9965C"/>
      <ellipse cx="0" cy="-54" rx="82" ry="20" fill="#E0A31C"/><ellipse cx="0" cy="-64" rx="82" ry="20" fill="#FFD45C"/>
      <rect x="-58" y="-112" width="26" height="44" rx="8" fill="#FF6B57"/><rect x="-54" y="-122" width="18" height="14" rx="5" fill="#FFF7E8"/>
      <rect x="-14" y="-104" width="24" height="36" rx="8" fill="#2EC4B6"/><rect x="-10" y="-114" width="16" height="14" rx="5" fill="#FFF7E8"/>
      <ellipse cx="38" cy="-76" rx="18" ry="12" fill="#FFF7E8"/><path d="M20 -82 Q38 -98 56 -82" fill="#FFC83D"/><rect x="34" y="-86" width="8" height="20" rx="3" fill="#FF6B57"/>`,
    osito: () => `${sombra(44, 8, 3)}
      <circle cx="-32" cy="-112" r="14" fill="#B9793F"/><circle cx="32" cy="-112" r="14" fill="#B9793F"/><circle cx="-32" cy="-112" r="7" fill="#E7B07A"/><circle cx="32" cy="-112" r="7" fill="#E7B07A"/>
      <ellipse cx="0" cy="-42" rx="42" ry="46" fill="#D9A066"/><ellipse cx="0" cy="-38" rx="24" ry="28" fill="#FFE9CF"/>
      <circle cx="-40" cy="-52" r="16" fill="#D9A066"/><circle cx="40" cy="-52" r="16" fill="#D9A066"/><circle cx="-26" cy="-4" r="16" fill="#D9A066"/><circle cx="26" cy="-4" r="16" fill="#D9A066"/>
      <circle cx="-26" cy="-4" r="8" fill="#FFE9CF"/><circle cx="26" cy="-4" r="8" fill="#FFE9CF"/>
      <circle cx="0" cy="-98" r="34" fill="#D9A066"/><ellipse cx="0" cy="-86" rx="16" ry="12" fill="#FFE9CF"/>
      <circle cx="-12" cy="-104" r="4.5" fill="#2B2233"/><circle cx="12" cy="-104" r="4.5" fill="#2B2233"/><ellipse cx="0" cy="-92" rx="6" ry="4.5" fill="#2B2233"/>
      <path d="M0 -88 V-82 M0 -82 Q-6 -77 -10 -81 M0 -82 Q6 -77 10 -81" stroke="#5B3A29" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M-8 -68 H8" stroke="#FF6B57" stroke-width="8" stroke-linecap="round"/>`,
    // ===== SUPERMERCADO =====
    gondola: () => `${sombra(116, 13, 4)}
      <rect x="-112" y="-196" width="224" height="196" rx="16" fill="#E7D2B4"/><rect x="-112" y="-204" width="224" height="196" rx="16" fill="#FFF7E8"/>
      <rect x="-112" y="-204" width="224" height="40" rx="16" fill="#FF8FB8"/><text x="0" y="-177" text-anchor="middle" font-size="24" font-weight="700" fill="#FFFDF8">OFERTAS</text>
      <g><rect x="-94" y="-150" width="40" height="38" rx="8" fill="#FF6B57"/><rect x="-46" y="-158" width="34" height="46" rx="8" fill="#5AB8F0"/><rect x="-4" y="-146" width="44" height="34" rx="8" fill="#FFC83D"/><rect x="48" y="-156" width="40" height="44" rx="8" fill="#74C365"/></g>
      <rect x="-100" y="-108" width="200" height="10" rx="5" fill="#FFC83D"/>
      <g><circle cx="-74" cy="-76" r="18" fill="#FF8FB8"/><rect x="-48" y="-94" width="40" height="36" rx="8" fill="#2EC4B6"/><rect x="0" y="-90" width="34" height="32" rx="8" fill="#FF9F43"/><rect x="42" y="-98" width="44" height="40" rx="8" fill="#8A6BE0"/></g>
      <rect x="-100" y="-42" width="200" height="10" rx="5" fill="#FFC83D"/>
      <g><rect x="-86" y="-26" width="52" height="20" rx="6" fill="#FFC83D"/><circle cx="-14" cy="-16" r="12" fill="#FF6B57"/><rect x="10" y="-30" width="36" height="24" rx="6" fill="#5AB8F0"/><circle cx="72" cy="-16" r="12" fill="#74C365"/></g>`,
    caja: () => `${sombra(96, 12, 4)}
      <rect x="-92" y="-98" width="184" height="98" rx="18" fill="#E36C98"/><rect x="-92" y="-106" width="184" height="94" rx="18" fill="#FF8FB8"/>
      <rect x="-80" y="-114" width="160" height="16" rx="8" fill="#FFF7E8"/>
      <g><rect x="-48" y="-164" width="76" height="52" rx="10" fill="#3694CF"/><rect x="-48" y="-168" width="76" height="50" rx="10" fill="#5AB8F0"/><rect x="-38" y="-158" width="40" height="20" rx="5" fill="#CFF1F3"/><circle cx="-30" cy="-130" r="4" fill="#FFF7E8"/><circle cx="-14" cy="-130" r="4" fill="#FFF7E8"/><circle cx="2" cy="-130" r="4" fill="#FFF7E8"/><circle cx="18" cy="-130" r="4" fill="#FFC83D"/></g>
      <rect x="44" y="-150" width="38" height="42" rx="8" fill="#FFC83D"/><path d="M52 -138 h22 M52 -126 h14" stroke="#C9965C" stroke-width="5" stroke-linecap="round"/>
      <circle cx="-60" cy="-62" r="13" fill="#FFC83D"/><path d="M-68 -62 h16 M-60 -70 v16" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/>`,
    carrito: () => `${sombra(54, 9, 3)}
      <path d="M-58 -142 H-38 L-24 -44 H56 L68 -112 H-30" fill="none" stroke="#9AA0B5" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-58 -142 L-72 -152" stroke="#FF6B57" stroke-width="11" stroke-linecap="round"/>
      <path d="M-30 -112 H68 L58 -54 H-22 Z" fill="#E3ECF2"/><path d="M-26 -112 L-18 -54 M-6 -112 L0 -54 M14 -112 L18 -54 M34 -112 L36 -54 M54 -112 L52 -54 M-28 -92 H64 M-24 -72 H60" stroke="#9AA0B5" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      <circle cx="-14" cy="-22" r="12" fill="#3B3350"/><circle cx="-14" cy="-22" r="5" fill="#C9C2E0"/><circle cx="42" cy="-22" r="12" fill="#3B3350"/><circle cx="42" cy="-22" r="5" fill="#C9C2E0"/>
      <rect x="30" y="-134" width="38" height="20" rx="7" fill="#FFC83D"/><circle cx="49" cy="-146" r="8" fill="#FF6B57"/>`,
    frutas: () => `${sombra(96, 12, 4)}
      <path d="M-92 -72 L92 -72 L82 0 L-82 0 Z" fill="#E7B07A"/><rect x="-98" y="-82" width="196" height="22" rx="10" fill="#C9965C"/>
      <g><circle cx="-58" cy="-96" r="19" fill="#FF6B57"/><circle cx="-22" cy="-98" r="19" fill="#FF9F43"/><circle cx="16" cy="-94" r="20" fill="#FFC83D"/><circle cx="54" cy="-98" r="18" fill="#74C365"/><circle cx="34" cy="-108" r="16" fill="#FF6B57"/><circle cx="-40" cy="-112" r="16" fill="#FFC83D"/></g>
      <path d="M-66 -112 q6 -8 14 -4 M8 -108 q6 -8 14 -4" stroke="#57A44A" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="-60" y="-34" width="120" height="20" rx="8" fill="#FFF7E8"/><text x="0" y="-18" text-anchor="middle" font-size="16" font-weight="700" fill="#FF6B57">FRUTAS</text>`,
    heladeraBebidas: () => `${sombra(84, 12, 4)}
      <rect x="-84" y="-266" width="168" height="266" rx="20" fill="#D6E2EA"/><rect x="-84" y="-272" width="168" height="264" rx="20" fill="#FFFFFF"/>
      <rect x="-68" y="-252" width="136" height="222" rx="14" fill="#CFF1F3"/><rect x="-68" y="-150" width="136" height="8" fill="#E3F7F7"/><rect x="-68" y="-66" width="136" height="8" fill="#E3F7F7"/>
      <g><rect x="-54" y="-236" width="20" height="56" rx="7" fill="#FF6B57"/><rect x="-26" y="-228" width="20" height="48" rx="7" fill="#FFC83D"/><rect x="2" y="-240" width="20" height="60" rx="7" fill="#2EC4B6"/><rect x="30" y="-230" width="20" height="50" rx="7" fill="#8A6BE0"/>
        <rect x="-54" y="-136" width="20" height="56" rx="7" fill="#5AB8F0"/><rect x="-26" y="-128" width="20" height="48" rx="7" fill="#FF8FB8"/><rect x="2" y="-140" width="20" height="60" rx="7" fill="#FF9F43"/><rect x="30" y="-130" width="20" height="50" rx="7" fill="#74C365"/>
        <rect x="-54" y="-52" width="20" height="52" rx="7" fill="#FFC83D"/><rect x="-26" y="-48" width="20" height="48" rx="7" fill="#2EC4B6"/><rect x="2" y="-54" width="20" height="54" rx="7" fill="#FF6B57"/><rect x="30" y="-48" width="20" height="48" rx="7" fill="#8A6BE0"/></g>
      <rect x="48" y="-206" width="9" height="90" rx="4.5" fill="#9AA0B5"/><path d="M-58 -244 L-22 -244" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>`,
    canasta: () => `${sombra(46, 8, 3)}
      <path d="M-52 -74 H52 L42 0 H-42 Z" fill="#FF8FB8"/><path d="M-52 -74 H52 L42 0 H-42 Z" fill="none" stroke="#E36C98" stroke-width="5"/>
      <path d="M-30 -74 L-24 0 M-6 -74 L-4 0 M18 -74 L16 0 M40 -74 L34 0 M-48 -50 H48 M-44 -24 H44" stroke="#FFB6D2" stroke-width="5" opacity=".8"/>
      <path d="M-40 -74 Q-36 -128 0 -128 Q36 -128 40 -74" stroke="#E36C98" stroke-width="9" fill="none" stroke-linecap="round"/>
      <rect x="-16" y="-96" width="32" height="20" rx="6" fill="#FFC83D"/>`,
    // ===== BIBLIOTECA =====
    librero: () => `${sombra(112, 13, 4)}
      <rect x="-108" y="-240" width="216" height="240" rx="16" fill="#A9794C"/><rect x="-108" y="-246" width="216" height="236" rx="16" fill="#C9965C"/>
      <rect x="-92" y="-228" width="184" height="62" rx="6" fill="#5B3A29"/><rect x="-92" y="-156" width="184" height="62" rx="6" fill="#5B3A29"/><rect x="-92" y="-84" width="184" height="62" rx="6" fill="#5B3A29"/>
      <g><rect x="-84" y="-216" width="16" height="50" rx="3" fill="#FF6B57"/><rect x="-66" y="-208" width="14" height="42" rx="3" fill="#FFC83D"/><rect x="-50" y="-220" width="18" height="54" rx="3" fill="#2EC4B6"/><rect x="-30" y="-210" width="14" height="44" rx="3" fill="#8A6BE0"/><rect x="-14" y="-218" width="16" height="52" rx="3" fill="#FF8FB8"/><rect x="6" y="-206" width="15" height="40" rx="3" fill="#5AB8F0"/><rect x="24" y="-216" width="18" height="50" rx="3" fill="#74C365"/><rect x="46" y="-210" width="14" height="44" rx="3" fill="#FF9F43"/><rect x="64" y="-220" width="18" height="54" rx="3" fill="#FF6B57"/></g>
      <g><rect x="-84" y="-146" width="16" height="52" rx="3" fill="#5AB8F0"/><rect x="-66" y="-136" width="16" height="42" rx="3" fill="#FF8FB8"/><rect x="-48" y="-148" width="15" height="54" rx="3" fill="#FFC83D"/><rect x="-31" y="-138" width="16" height="44" rx="3" fill="#8A6BE0"/><rect x="-13" y="-146" width="15" height="52" rx="3" fill="#74C365"/><rect x="4" y="-140" width="16" height="46" rx="3" fill="#FF6B57"/><rect x="22" y="-148" width="18" height="54" rx="3" fill="#2EC4B6"/><rect x="42" y="-138" width="16" height="44" rx="3" fill="#FF9F43"/><rect x="60" y="-144" width="16" height="50" rx="3" fill="#FFC83D"/></g>
      <g><rect x="-84" y="-74" width="18" height="52" rx="3" fill="#FF9F43"/><rect x="-64" y="-66" width="16" height="44" rx="3" fill="#2EC4B6"/><rect x="-46" y="-76" width="16" height="54" rx="3" fill="#FF8FB8"/><rect x="-28" y="-68" width="16" height="46" rx="3" fill="#FFC83D"/><rect x="-10" y="-76" width="18" height="54" rx="3" fill="#5AB8F0"/><rect x="10" y="-66" width="16" height="44" rx="3" fill="#FF6B57"/><rect x="28" y="-74" width="16" height="52" rx="3" fill="#8A6BE0"/><rect x="46" y="-68" width="18" height="46" rx="3" fill="#74C365"/><rect x="66" y="-74" width="14" height="52" rx="3" fill="#FFC83D"/></g>`,
    mostradorPrestamo: () => `${sombra(104, 13, 4)}
      <rect x="-98" y="-112" width="196" height="112" rx="20" fill="#B98A55"/><rect x="-98" y="-120" width="196" height="108" rx="20" fill="#E7B07A"/>
      <rect x="-82" y="-100" width="76" height="70" rx="12" fill="#F3C694"/><rect x="6" y="-100" width="76" height="70" rx="12" fill="#F3C694"/><circle cx="-52" cy="-64" r="6" fill="#C9965C"/><circle cx="52" cy="-64" r="6" fill="#C9965C"/>
      <rect x="-106" y="-136" width="212" height="22" rx="11" fill="#C9965C"/><rect x="-106" y="-142" width="212" height="22" rx="11" fill="#FFD9A8"/>
      <g><rect x="-84" y="-176" width="70" height="14" rx="6" fill="#FF6B57"/><rect x="-80" y="-190" width="62" height="14" rx="6" fill="#5AB8F0"/><rect x="-74" y="-204" width="54" height="14" rx="6" fill="#FFC83D"/></g>
      <ellipse cx="56" cy="-158" rx="22" ry="10" fill="#FFC83D"/><rect x="50" y="-180" width="12" height="22" rx="6" fill="#E0A31C"/><circle cx="56" cy="-186" r="7" fill="#E0A31C"/><circle cx="50" cy="-160" r="5" fill="#FFF7E8"/>`,
    mesaLectura: () => `${sombra(98, 12, 4)}
      <rect x="-74" y="-56" width="16" height="60" rx="7" fill="#B98A55"/><rect x="58" y="-56" width="16" height="60" rx="7" fill="#B98A55"/>
      <ellipse cx="0" cy="-58" rx="108" ry="26" fill="#B98A55"/><ellipse cx="0" cy="-68" rx="108" ry="26" fill="#E7B07A"/>
      <g transform="translate(-28 -80)"><path d="M-42 0 L0 -12 L0 8 L-42 20 Z" fill="#FFF7E8"/><path d="M42 0 L0 -12 L0 8 L42 20 Z" fill="#FFFDF8"/><path d="M-4 -12 L4 -12 L4 8 L-4 8 Z" fill="#5AB8F0"/><path d="M-34 -2 h22 M-34 6 h22 M14 -2 h22 M14 6 h22" stroke="#B9B2CC" stroke-width="3.5" stroke-linecap="round"/></g>
      <g transform="translate(54 -116)"><path d="M-12 22 L0 -22 L12 22 Z" fill="#FFC83D"/><rect x="-4" y="20" width="8" height="14" rx="3" fill="#8A6BE0"/><ellipse cx="0" cy="36" rx="20" ry="7" fill="#FF8FB8"/></g>`,
    puff: () => `${sombra(66, 11, 5)}
      <ellipse cx="0" cy="-34" rx="64" ry="38" fill="#C94F7C"/><ellipse cx="0" cy="-48" rx="64" ry="38" fill="#FF8FB8"/>
      <ellipse cx="0" cy="-56" rx="44" ry="22" fill="#FFB6D2"/><path d="M-40 -52 Q0 -72 40 -52" stroke="#FFD3E3" stroke-width="6" fill="none" stroke-linecap="round"/>
      ${A.estrella(-22, -62, 9, '#FFF7E8')}${A.estrella(24, -48, 8, '#FFF7E8')}`,
    cuadroLibro: () => `<rect x="-96" y="-128" width="192" height="128" rx="18" fill="#B98A55"/><rect x="-96" y="-136" width="192" height="126" rx="18" fill="#FFD9A8"/>
      <rect x="-80" y="-122" width="160" height="98" rx="12" fill="#FFF7E8"/>
      <g transform="translate(0 -74)"><path d="M-52 8 L0 -6 L0 20 L-52 34 Z" fill="#FFE9F0"/><path d="M52 8 L0 -6 L0 20 L52 34 Z" fill="#FFF3D6"/><path d="M-5 -6 L5 -6 L5 20 L-5 20 Z" fill="#8A6BE0"/><path d="M-42 6 h26 M-42 16 h26 M16 6 h26 M16 16 h26" stroke="#C9B2CC" stroke-width="4" stroke-linecap="round"/></g>
      ${A.estrella(-58, -46, 9, '#FFC83D')}${A.corazon(62, -46, 8, '#FF8FB8')}`,
    // ===== COMISARÍA =====
    escudo: () => `<path d="M0 -130 L74 -104 V-54 Q74 0 0 26 Q-74 0 -74 -54 V-104 Z" fill="#4A78C8" stroke="#FFF7E8" stroke-width="8"/>
      ${A.estrella(0, -56, 34, '#FFC83D', 'stroke="#E0A31C" stroke-width="5" stroke-linejoin="round"')}
      <path d="M-50 -92 Q-24 -104 0 -102" stroke="#8FB6F0" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`,
    celda: () => `<rect x="-104" y="-150" width="208" height="150" rx="12" fill="#8B93A8"/><rect x="-92" y="-140" width="184" height="132" rx="8" fill="#3B4157"/>
      <g stroke="#C9CEDC" stroke-width="9" stroke-linecap="round"><path d="M-66 -140 V-8 M-33 -140 V-8 M0 -140 V-8 M33 -140 V-8 M66 -140 V-8"/></g>
      <rect x="-96" y="-146" width="192" height="14" rx="7" fill="#C9CEDC"/><rect x="-104" y="-14" width="208" height="16" rx="8" fill="#6E768C"/>
      <rect x="54" y="-84" width="26" height="34" rx="8" fill="#FFC83D"/><circle cx="67" cy="-72" r="5" fill="#8B93A8"/>`,
    escritorioPoli: () => `${sombra(98, 12, 4)}
      <rect x="-92" y="-108" width="184" height="108" rx="18" fill="#3694CF"/><rect x="-92" y="-116" width="184" height="104" rx="18" fill="#5AB8F0"/>
      <rect x="-80" y="-98" width="72" height="46" rx="10" fill="#CFF1F3"/>${A.estrella(-44, -75, 14, '#FFC83D')}
      <rect x="4" y="-98" width="72" height="46" rx="10" fill="#8DD2F7"/><circle cx="40" cy="-75" r="13" fill="#4A78C8"/>${A.estrella(40, -75, 7, '#FFC83D')}
      <rect x="-104" y="-128" width="208" height="22" rx="11" fill="#E0A31C"/><rect x="-104" y="-134" width="208" height="22" rx="11" fill="#FFC83D"/>
      <g><rect x="-70" y="-190" width="84" height="56" rx="10" fill="#3B3350"/><rect x="-62" y="-182" width="68" height="40" rx="6" fill="#CFF1F3"/><rect x="-10" y="-136" width="20" height="8" fill="#3B3350"/><path d="M-48 -170 h30 M-48 -158 h20" stroke="#5AB8F0" stroke-width="5" stroke-linecap="round"/></g>
      <g><rect x="34" y="-164" width="44" height="30" rx="8" fill="#FF6B57"/><circle cx="56" cy="-149" r="9" fill="#FFF7E8"/><path d="M48 -138 L40 -122 M64 -138 L72 -122" stroke="#3B3350" stroke-width="6" stroke-linecap="round"/><rect x="46" y="-174" width="20" height="12" rx="5" fill="#3B3350"/></g>`,
    patrulla: () => `${sombra(104, 13, 6)}
      <ellipse cx="0" cy="-38" rx="108" ry="40" fill="#E3ECF2"/><path d="M-104 -42 Q-108 -78 -72 -84 L60 -84 Q102 -78 104 -42 Q100 -18 0 -16 Q-100 -18 -104 -42 Z" fill="#FFF7E8"/>
      <path d="M-104 -42 Q-106 -58 -92 -66 L-92 -36 Q-98 -36 -104 -42 Z" fill="#5AB8F0"/><path d="M104 -42 Q106 -58 92 -66 L92 -36 Q98 -36 104 -42 Z" fill="#5AB8F0"/>
      <path d="M-60 -84 L-46 -118 Q-42 -124 -34 -124 L34 -124 Q42 -124 46 -118 L60 -84 Z" fill="#FFF7E8"/><path d="M-42 -90 L-33 -114 L-4 -114 L-4 -90 Z" fill="#CFF1F3"/><path d="M6 -90 L6 -114 L33 -114 L42 -90 Z" fill="#CFF1F3"/>
      <rect x="-104" y="-52" width="208" height="16" rx="8" fill="#4A78C8"/><path d="M-64 -44 H64" stroke="#FFC83D" stroke-width="8" stroke-linecap="round" opacity="0"/>
      <circle cx="52" cy="-42" r="13" fill="#5AB8F0"/><rect x="-70" y="-50" width="24" height="16" rx="6" fill="#FFC83D"/>
      <g><rect x="-26" y="-152" width="52" height="18" rx="7" fill="#3B3350"/><circle cx="-12" cy="-160" r="14" fill="#FF6B57"/><circle cx="12" cy="-160" r="14" fill="#5AB8F0"/><circle cx="-12" cy="-160" r="6" fill="#FFB0A4"/><circle cx="12" cy="-160" r="6" fill="#CFF1F3"/></g>
      ${A.estrella(62, -66, 12, '#FFC83D')}
      <circle cx="-62" cy="-14" r="20" fill="#3B3350"/><circle cx="-62" cy="-14" r="9" fill="#C9CEDC"/><circle cx="62" cy="-14" r="20" fill="#3B3350"/><circle cx="62" cy="-14" r="9" fill="#C9CEDC"/>`,
    // ===== BANCO =====
    mostradorBanco: () => `${sombra(104, 13, 4)}
      <rect x="-98" y="-116" width="196" height="116" rx="18" fill="#2E8B7E"/><rect x="-98" y="-124" width="196" height="112" rx="18" fill="#3FA796"/>
      <rect x="-82" y="-102" width="68" height="72" rx="12" fill="#7FD3C6"/><rect x="2" y="-102" width="68" height="72" rx="12" fill="#7FD3C6"/>
      <circle cx="-48" cy="-66" r="6" fill="#2E8B7E"/><circle cx="36" cy="-66" r="6" fill="#2E8B7E"/>
      <rect x="-110" y="-142" width="220" height="24" rx="12" fill="#D9C4A3"/><rect x="-110" y="-148" width="220" height="24" rx="12" fill="#FFF1D9"/>
      <g><rect x="-86" y="-190" width="64" height="44" rx="10" fill="#3B3350"/><rect x="-78" y="-182" width="48" height="28" rx="5" fill="#CFF1F3"/><path d="M-70 -170 h26 M-70 -160 h18" stroke="#3FA796" stroke-width="4" stroke-linecap="round"/></g>
      <g><circle cx="58" cy="-170" r="20" fill="#FFC83D" stroke="#FFF7E8" stroke-width="5"/><text x="58" y="-162" text-anchor="middle" font-size="23" font-weight="700" fill="#9A6A00">$</text></g>
      <g><rect x="-12" y="-160" width="44" height="12" rx="6" fill="#FFC83D"/><circle cx="10" cy="-164" r="9" fill="#FFF7E8" stroke="#E0A31C" stroke-width="4"/></g>`,
    cajero: () => `${sombra(66, 10, 4)}
      <rect x="-62" y="-280" width="124" height="280" rx="20" fill="#2E8B7E"/><rect x="-62" y="-286" width="124" height="276" rx="20" fill="#3FA796"/>
      <rect x="-46" y="-268" width="92" height="54" rx="10" fill="#FFF7E8"/><rect x="-38" y="-260" width="76" height="38" rx="6" fill="#CFF1F3"/>
      <path d="M-28 -246 h34 M-28 -234 h22" stroke="#2E8B7E" stroke-width="5" stroke-linecap="round"/>
      <g fill="#FFF1D9"><rect x="-44" y="-196" width="22" height="16" rx="5"/><rect x="-11" y="-196" width="22" height="16" rx="5"/><rect x="22" y="-196" width="22" height="16" rx="5"/><rect x="-44" y="-170" width="22" height="16" rx="5"/><rect x="-11" y="-170" width="22" height="16" rx="5"/><rect x="22" y="-170" width="22" height="16" rx="5"/></g>
      <rect x="-40" y="-132" width="80" height="10" rx="5" fill="#1F5F57"/><rect x="-16" y="-156" width="32" height="28" rx="5" fill="#FFC83D"/><path d="M-8 -142 h16" stroke="#9A6A00" stroke-width="4" stroke-linecap="round"/>
      <rect x="-30" y="-100" width="60" height="12" rx="6" fill="#1F5F57"/><rect x="-40" y="-54" width="80" height="12" rx="6" fill="#FFC83D"/>
      <circle cx="0" cy="-22" r="5" fill="#1F5F57"/>`,
    boveda: () => `${sombra(110, 13, 4)}
      <rect x="-104" y="-232" width="208" height="232" rx="14" fill="#8B93A8"/><rect x="-104" y="-238" width="208" height="232" rx="14" fill="#AEB5C7"/>
      <circle cx="0" cy="-124" r="86" fill="#6E768C"/><circle cx="0" cy="-124" r="76" fill="#C9CEDC"/><circle cx="0" cy="-124" r="58" fill="#9AA2B6"/>
      <circle cx="0" cy="-124" r="46" fill="#DCE0EA"/><circle cx="0" cy="-124" r="14" fill="#6E768C"/>
      <g stroke="#6E768C" stroke-width="10" stroke-linecap="round"><path d="M-30 -124 H30 M0 -154 V-94 M-21 -145 L21 -103 M21 -145 L-21 -103"/></g>
      <circle cx="0" cy="-30" r="9" fill="#5AB8F0"/><circle cx="-64" cy="-192" r="7" fill="#E3ECF2"/><circle cx="64" cy="-192" r="7" fill="#E3ECF2"/>
      <rect x="-96" y="-8" width="192" height="14" rx="7" fill="#6E768C"/>`,
    escritorioBanco: () => `${sombra(100, 12, 4)}
      <rect x="-90" y="-106" width="180" height="106" rx="16" fill="#B98A55"/><rect x="-90" y="-114" width="180" height="104" rx="16" fill="#D9A96B"/>
      <rect x="-76" y="-96" width="66" height="52" rx="10" fill="#F3D3A6"/><rect x="4" y="-96" width="66" height="52" rx="10" fill="#F3D3A6"/>
      <circle cx="-43" cy="-70" r="5" fill="#B98A55"/><circle cx="37" cy="-70" r="5" fill="#B98A55"/>
      <rect x="-102" y="-128" width="204" height="22" rx="11" fill="#8E6A3F"/><rect x="-102" y="-134" width="204" height="22" rx="11" fill="#C9965C"/>
      <g><rect x="-72" y="-176" width="8" height="44" rx="4" fill="#9AA0B5"/><path d="M-92 -172 L-68 -202 L-44 -172 Z" fill="#FFC83D"/><circle cx="-68" cy="-168" r="9" fill="#FFF1D9"/></g>
      <g><rect x="4" y="-152" width="62" height="20" rx="5" fill="#FFFDF8" transform="rotate(-6 35 -142)"/><path d="M14 -142 h34 M14 -134 h24" stroke="#B9B2CC" stroke-width="3.5" stroke-linecap="round"/></g>
      <g><rect x="36" y="-124" width="34" height="12" rx="6" fill="#FFC83D"/><ellipse cx="53" cy="-136" rx="14" ry="7" fill="#FFE08A"/></g>`,
    sillasBanco: () => `${sombra(98, 11, 4)}
      <rect x="-90" y="-56" width="180" height="18" rx="8" fill="#2E8B7E"/>
      <rect x="-96" y="-156" width="88" height="92" rx="24" fill="#3FA796"/><rect x="8" y="-156" width="88" height="92" rx="24" fill="#3FA796"/>
      <rect x="-86" y="-144" width="68" height="56" rx="18" fill="#7FD3C6"/><rect x="18" y="-144" width="68" height="56" rx="18" fill="#7FD3C6"/>
      <rect x="-88" y="-70" width="80" height="22" rx="10" fill="#2E8B7E"/><rect x="8" y="-70" width="80" height="22" rx="10" fill="#2E8B7E"/>
      <rect x="-78" y="-50" width="10" height="52" rx="5" fill="#9AA0B5"/><rect x="68" y="-50" width="10" height="52" rx="5" fill="#9AA0B5"/><rect x="-5" y="-50" width="10" height="52" rx="5" fill="#9AA0B5"/>
      <circle cx="0" cy="-98" r="10" fill="#FFC83D"/><path d="M-4 -98 h8 M0 -102 v8" stroke="#FFF7E8" stroke-width="3" stroke-linecap="round"/>`,
    cartelDinero: () => `<rect x="-66" y="-118" width="132" height="118" rx="18" fill="#8E6A3F"/><rect x="-66" y="-126" width="132" height="118" rx="18" fill="#D9A96B"/>
      <rect x="-52" y="-112" width="104" height="90" rx="12" fill="#FFF7E8"/>
      <circle cx="0" cy="-67" r="34" fill="#FFC83D" stroke="#E0A31C" stroke-width="6"/><circle cx="0" cy="-67" r="24" fill="none" stroke="#E0A31C" stroke-width="4"/>
      <text x="0" y="-54" text-anchor="middle" font-size="38" font-weight="700" fill="#9A6A00">$</text>`,
    monedas: () => `${sombra(56, 8, 3)}
      <ellipse cx="-8" cy="-8" rx="46" ry="12" fill="#D69C14"/><ellipse cx="-8" cy="-16" rx="46" ry="12" fill="#FFC83D"/>
      <ellipse cx="-8" cy="-26" rx="46" ry="12" fill="#D69C14"/><ellipse cx="-8" cy="-34" rx="46" ry="12" fill="#FFD45C"/>
      <ellipse cx="-8" cy="-44" rx="46" ry="12" fill="#D69C14"/><ellipse cx="-8" cy="-52" rx="46" ry="12" fill="#FFE08A"/>
      <ellipse cx="-8" cy="-52" rx="24" ry="6" fill="none" stroke="#E0A31C" stroke-width="4"/>
      <g><ellipse cx="44" cy="-10" rx="22" ry="7" fill="#D69C14"/><ellipse cx="44" cy="-17" rx="22" ry="7" fill="#FFC83D"/><ellipse cx="44" cy="-17" rx="11" ry="3" fill="none" stroke="#E0A31C" stroke-width="3"/></g>`,
    // ===== GASOLINERA =====
    surtidor: () => `${sombra(70, 10, 4)}
      <rect x="-58" y="-280" width="116" height="280" rx="20" fill="#E8503F"/><rect x="-58" y="-286" width="116" height="278" rx="20" fill="#FF6B57"/>
      <rect x="-44" y="-272" width="88" height="40" rx="9" fill="#FFC83D"/><text x="0" y="-243" text-anchor="middle" font-size="23" font-weight="700" fill="#7A3B1A">NAFTA</text>
      <rect x="-44" y="-222" width="88" height="58" rx="10" fill="#FFF7E8"/><rect x="-36" y="-214" width="72" height="42" rx="6" fill="#CFF1F3"/>
      <path d="M-26 -200 h30 M-26 -188 h20" stroke="#3694CF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="-24" cy="-136" r="10" fill="#FFC83D"/><circle cx="0" cy="-136" r="10" fill="#FFF7E8"/><circle cx="24" cy="-136" r="10" fill="#FFC83D"/>
      <rect x="-44" y="-112" width="88" height="20" rx="8" fill="#FFF7E8"/><path d="M-20 -102 h40" stroke="#FF6B57" stroke-width="6" stroke-linecap="round"/>
      <rect x="-46" y="-34" width="92" height="20" rx="8" fill="#C8432F"/>
      <path d="M58 -170 Q112 -170 112 -120 L112 -70 Q112 -40 92 -40" stroke="#3B3350" stroke-width="11" fill="none" stroke-linecap="round"/>
      <g transform="translate(92 -40)"><rect x="-13" y="-14" width="26" height="34" rx="7" fill="#FFC83D"/><rect x="-6" y="-28" width="12" height="18" rx="4" fill="#3B3350"/><path d="M-4 18 L4 40" stroke="#3B3350" stroke-width="7" stroke-linecap="round"/></g>`,
    bidones: () => `${sombra(62, 9, 3)}
      <g><rect x="-62" y="-96" width="52" height="96" rx="12" fill="#2F6FB5"/><rect x="-62" y="-104" width="52" height="96" rx="12" fill="#3B8AD9"/><rect x="-50" y="-124" width="28" height="24" rx="7" fill="#2F6FB5"/><rect x="-56" y="-84" width="40" height="12" rx="6" fill="#7FC0F2"/><path d="M-44 -50 h16 M-44 -38 h16" stroke="#CFF1F3" stroke-width="5" stroke-linecap="round"/></g>
      <g><rect x="6" y="-76" width="54" height="76" rx="12" fill="#C8432F"/><rect x="6" y="-84" width="54" height="76" rx="12" fill="#FF6B57"/><rect x="18" y="-102" width="28" height="22" rx="7" fill="#C8432F"/><rect x="12" y="-64" width="42" height="12" rx="6" fill="#FFB0A4"/><path d="M24 -34 h18" stroke="#FFE0DB" stroke-width="5" stroke-linecap="round"/></g>`,
    estanteAceite: () => `${sombra(112, 13, 4)}
      <rect x="-104" y="-204" width="208" height="204" rx="14" fill="#9AA0B5"/><rect x="-104" y="-210" width="208" height="204" rx="14" fill="#C9CEDC"/>
      <rect x="-92" y="-196" width="184" height="50" rx="8" fill="#5B6478"/><rect x="-92" y="-130" width="184" height="50" rx="8" fill="#5B6478"/><rect x="-92" y="-64" width="184" height="52" rx="8" fill="#5B6478"/>
      <g><rect x="-82" y="-188" width="26" height="42" rx="7" fill="#FFC83D"/><rect x="-76" y="-196" width="14" height="12" rx="4" fill="#E0A31C"/><rect x="-46" y="-184" width="26" height="38" rx="7" fill="#FF9F43"/><rect x="-40" y="-192" width="14" height="12" rx="4" fill="#E07C22"/><rect x="-10" y="-188" width="26" height="42" rx="7" fill="#FF6B57"/><rect x="-4" y="-196" width="14" height="12" rx="4" fill="#C8432F"/><rect x="26" y="-182" width="26" height="36" rx="7" fill="#74C365"/><rect x="32" y="-190" width="14" height="12" rx="4" fill="#57A44A"/><rect x="60" y="-186" width="26" height="40" rx="7" fill="#5AB8F0"/><rect x="66" y="-194" width="14" height="12" rx="4" fill="#3694CF"/></g>
      <g><rect x="-82" y="-122" width="30" height="42" rx="8" fill="#FF9F43"/><rect x="-76" y="-130" width="18" height="12" rx="4" fill="#E07C22"/><rect x="-44" y="-118" width="30" height="38" rx="8" fill="#FFC83D"/><rect x="-38" y="-126" width="18" height="12" rx="4" fill="#E0A31C"/><rect x="-6" y="-122" width="30" height="42" rx="8" fill="#74C365"/><rect x="30" y="-116" width="30" height="36" rx="8" fill="#FF6B57"/><rect x="36" y="-124" width="18" height="12" rx="4" fill="#C8432F"/><rect x="64" y="-120" width="24" height="40" rx="8" fill="#8A6BE0"/></g>
      <g><rect x="-82" y="-56" width="34" height="44" rx="9" fill="#5AB8F0"/><rect x="-44" y="-52" width="34" height="40" rx="9" fill="#FFC83D"/><rect x="-6" y="-58" width="34" height="46" rx="9" fill="#FF6B57"/><rect x="32" y="-50" width="34" height="38" rx="9" fill="#74C365"/><rect x="70" y="-56" width="20" height="44" rx="8" fill="#FF9F43"/></g>`,
    cajaGas: () => `${sombra(96, 12, 4)}
      <rect x="-92" y="-98" width="184" height="98" rx="18" fill="#C8432F"/><rect x="-92" y="-106" width="184" height="94" rx="18" fill="#FF6B57"/>
      <rect x="-80" y="-114" width="160" height="16" rx="8" fill="#FFE0DB"/>
      <g><rect x="-48" y="-164" width="76" height="52" rx="10" fill="#2F6FB5"/><rect x="-48" y="-168" width="76" height="50" rx="10" fill="#3B8AD9"/><rect x="-38" y="-158" width="40" height="20" rx="5" fill="#CFF1F3"/><circle cx="-30" cy="-130" r="4" fill="#FFF7E8"/><circle cx="-14" cy="-130" r="4" fill="#FFF7E8"/><circle cx="2" cy="-130" r="4" fill="#FFF7E8"/><circle cx="18" cy="-130" r="4" fill="#FFC83D"/></g>
      <rect x="44" y="-150" width="38" height="42" rx="8" fill="#FFC83D"/><path d="M52 -138 h22 M52 -126 h14" stroke="#C9965C" stroke-width="5" stroke-linecap="round"/>
      <circle cx="-60" cy="-60" r="14" fill="#FFC83D"/><path d="M-66 -60 h12 M-60 -66 v12" stroke="#C8432F" stroke-width="4" stroke-linecap="round"/>`,
    cartelNafta: () => `<rect x="-80" y="-130" width="160" height="130" rx="20" fill="#C8432F"/><rect x="-80" y="-138" width="160" height="128" rx="20" fill="#FF6B57"/>
      <rect x="-68" y="-126" width="136" height="70" rx="14" fill="#FFF7E8"/>
      <path d="M0 -118 C14 -98 28 -82 28 -66 A28 28 0 0 1 -28 -66 C-28 -82 -14 -98 0 -118 Z" fill="#FFC83D" stroke="#E0A31C" stroke-width="5"/>
      <path d="M-12 -64 Q-10 -78 0 -84" stroke="#FFF7E8" stroke-width="6" fill="none" stroke-linecap="round"/>
      <text x="0" y="-22" text-anchor="middle" font-size="25" font-weight="700" fill="#FFFDF8">NAFTA</text>`,
    cubiertas: () => `${sombra(64, 9, 3)}
      <g><ellipse cx="0" cy="-18" rx="60" ry="22" fill="#3B3350"/><ellipse cx="0" cy="-26" rx="60" ry="22" fill="#5B6478"/><ellipse cx="0" cy="-26" rx="26" ry="9" fill="#2E2545"/></g>
      <g><ellipse cx="0" cy="-52" rx="58" ry="21" fill="#3B3350"/><ellipse cx="0" cy="-60" rx="58" ry="21" fill="#6E768C"/><ellipse cx="0" cy="-60" rx="25" ry="8.5" fill="#2E2545"/></g>
      <g><ellipse cx="0" cy="-86" rx="56" ry="20" fill="#3B3350"/><ellipse cx="0" cy="-94" rx="56" ry="20" fill="#8B93A8"/><ellipse cx="0" cy="-94" rx="24" ry="8" fill="#2E2545"/></g>
      <g transform="translate(48 -8)"><ellipse cx="0" cy="-6" rx="26" ry="10" fill="#2E2545"/><ellipse cx="0" cy="-12" rx="26" ry="10" fill="#5B6478"/><ellipse cx="0" cy="-12" rx="10" ry="4" fill="#2E2545"/></g>`,
    // ===== MINIMERCADO =====
    gondolaMini: () => `${sombra(100, 12, 4)}
      <rect x="-96" y="-176" width="192" height="176" rx="16" fill="#CFE9D8"/><rect x="-96" y="-182" width="192" height="176" rx="16" fill="#F4FBF0"/>
      <rect x="-96" y="-182" width="192" height="38" rx="16" fill="#2EC4B6"/><text x="0" y="-156" text-anchor="middle" font-size="21" font-weight="700" fill="#FFFDF8">MINI PRECIOS</text>
      <g><rect x="-82" y="-134" width="36" height="36" rx="8" fill="#FF9F43"/><rect x="-40" y="-140" width="30" height="42" rx="8" fill="#5AB8F0"/><rect x="-4" y="-130" width="40" height="32" rx="8" fill="#FFC83D"/><rect x="42" y="-138" width="38" height="40" rx="8" fill="#74C365"/></g>
      <rect x="-86" y="-96" width="172" height="9" rx="4.5" fill="#2EC4B6"/>
      <g><circle cx="-62" cy="-68" r="16" fill="#FF6B57"/><rect x="-38" y="-84" width="36" height="32" rx="8" fill="#8A6BE0"/><rect x="4" y="-80" width="30" height="28" rx="8" fill="#FF8FB8"/><rect x="40" y="-86" width="38" height="34" rx="8" fill="#FFC83D"/></g>
      <rect x="-86" y="-40" width="172" height="9" rx="4.5" fill="#2EC4B6"/>
      <g><rect x="-76" y="-26" width="46" height="18" rx="6" fill="#FFC83D"/><circle cx="-8" cy="-16" r="11" fill="#FF6B57"/><rect x="14" y="-28" width="34" height="22" rx="6" fill="#5AB8F0"/><circle cx="66" cy="-16" r="11" fill="#74C365"/></g>`,
    exhibidorPan: () => `${sombra(94, 12, 4)}
      <rect x="-88" y="-168" width="176" height="168" rx="16" fill="#B98A55"/><rect x="-88" y="-174" width="176" height="168" rx="16" fill="#D9A96B"/>
      <rect x="-88" y="-174" width="176" height="36" rx="16" fill="#FF9F43"/><text x="0" y="-149" text-anchor="middle" font-size="21" font-weight="700" fill="#FFFDF8">PAN FRESCO</text>
      <rect x="-78" y="-92" width="156" height="10" rx="5" fill="#9E7443"/>
      <g><ellipse cx="-46" cy="-112" rx="26" ry="19" fill="#E7A65A"/><path d="M-60 -118 l8 -6 M-46 -118 l8 -6 M-32 -118 l8 -6" stroke="#B97A36" stroke-width="4" stroke-linecap="round"/><ellipse cx="10" cy="-110" rx="24" ry="21" fill="#F0B968"/><circle cx="4" cy="-114" r="3" fill="#C98F55"/><circle cx="16" cy="-108" r="3" fill="#C98F55"/><ellipse cx="56" cy="-112" rx="22" ry="17" fill="#E7A65A"/><path d="M44 -118 l8 -6 M58 -118 l8 -6" stroke="#B97A36" stroke-width="4" stroke-linecap="round"/></g>
      <g><ellipse cx="-52" cy="-22" rx="22" ry="20" fill="#F0B968"/><path d="M-62 -28 q10 -8 20 0 M-62 -16 q10 -8 20 0" stroke="#C98F55" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-20" rx="24" ry="17" fill="#E7A65A"/><ellipse cx="44" cy="-22" rx="22" ry="20" fill="#F0B968"/><circle cx="38" cy="-28" r="3" fill="#C98F55"/><circle cx="50" cy="-20" r="3" fill="#C98F55"/></g>`,
    heladeraMini: () => `${sombra(84, 12, 4)}
      <rect x="-84" y="-266" width="168" height="266" rx="20" fill="#BFD8EC"/><rect x="-84" y="-272" width="168" height="264" rx="20" fill="#FFFFFF"/>
      <rect x="-68" y="-252" width="136" height="222" rx="14" fill="#D9EEFB"/><rect x="-68" y="-150" width="136" height="8" fill="#F1FAFF"/><rect x="-68" y="-66" width="136" height="8" fill="#F1FAFF"/>
      <g>
        <rect x="-54" y="-236" width="34" height="66" rx="6" fill="#5AB8F0"/><path d="M-54 -232 L-37 -246 L-20 -232 Z" fill="#3694CF"/><rect x="-46" y="-208" width="18" height="20" rx="4" fill="#FFF7E8"/>
        <rect x="-10" y="-228" width="34" height="58" rx="6" fill="#FF8FB8"/><path d="M-10 -224 L7 -238 L24 -224 Z" fill="#E36C98"/><rect x="-2" y="-202" width="18" height="18" rx="4" fill="#FFF7E8"/>
        <rect x="34" y="-232" width="26" height="62" rx="8" fill="#FFC83D"/><rect x="36" y="-244" width="22" height="14" rx="5" fill="#5AB8F0"/><circle cx="47" cy="-204" r="8" fill="#FFF7E8"/>
        <rect x="-54" y="-138" width="38" height="52" rx="9" fill="#FF9F43"/><rect x="-50" y="-144" width="30" height="12" rx="5" fill="#E07C22"/><circle cx="-35" cy="-112" r="11" fill="#FFF7E8"/><circle cx="-35" cy="-112" r="5" fill="#FF8FB8"/>
        <rect x="-10" y="-136" width="38" height="50" rx="9" fill="#74C365"/><rect x="-6" y="-142" width="30" height="12" rx="5" fill="#57A44A"/><circle cx="9" cy="-111" r="11" fill="#FFF7E8"/><circle cx="9" cy="-111" r="5" fill="#8A6BE0"/>
        <rect x="34" y="-132" width="26" height="46" rx="7" fill="#FF8FB8"/><circle cx="47" cy="-110" r="8" fill="#FFF7E8"/>
        <rect x="-52" y="-52" width="56" height="40" rx="10" fill="#FFE08A"/><rect x="-46" y="-58" width="44" height="12" rx="5" fill="#FFC83D"/><text x="-24" y="-26" text-anchor="middle" font-size="17" font-weight="700" fill="#9A6A00">QUESO</text>
        <rect x="12" y="-50" width="50" height="38" rx="10" fill="#CFF1F3"/><rect x="18" y="-56" width="38" height="12" rx="5" fill="#8FD7F2"/><text x="37" y="-25" text-anchor="middle" font-size="15" font-weight="700" fill="#2F8FD0">LECHE</text>
      </g>
      <rect x="48" y="-212" width="9" height="86" rx="4.5" fill="#9AA0B5"/><path d="M-58 -246 L-22 -246" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>`,
    cajaMini: () => `${sombra(96, 12, 4)}
      <rect x="-92" y="-98" width="184" height="98" rx="18" fill="#178F84"/><rect x="-92" y="-106" width="184" height="94" rx="18" fill="#2EC4B6"/>
      <rect x="-80" y="-114" width="160" height="16" rx="8" fill="#FFF7E8"/>
      <g><rect x="-48" y="-164" width="76" height="52" rx="10" fill="#3694CF"/><rect x="-48" y="-168" width="76" height="50" rx="10" fill="#5AB8F0"/><rect x="-38" y="-158" width="40" height="20" rx="5" fill="#CFF1F3"/><circle cx="-30" cy="-130" r="4" fill="#FFF7E8"/><circle cx="-14" cy="-130" r="4" fill="#FFF7E8"/><circle cx="2" cy="-130" r="4" fill="#FFF7E8"/><circle cx="18" cy="-130" r="4" fill="#FFC83D"/></g>
      <rect x="44" y="-150" width="38" height="42" rx="8" fill="#FFC83D"/><path d="M52 -138 h22 M52 -126 h14" stroke="#C9965C" stroke-width="5" stroke-linecap="round"/>
      <g><rect x="-74" y="-78" width="34" height="30" rx="7" fill="#FFF7E8"/><path d="M-74 -66 h34 M-74 -56 h34" stroke="#FF8FB8" stroke-width="4"/><path d="M-66 -78 q6 -10 12 0" stroke="#FF8FB8" stroke-width="4" fill="none"/></g>
      <circle cx="22" cy="-62" r="15" fill="#FFC83D"/><text x="22" y="-55" text-anchor="middle" font-size="19" font-weight="700" fill="#9A6A00">$</text>`,
    canastaMini: () => `${sombra(46, 8, 3)}
      <circle cx="-14" cy="-72" r="18" fill="#FF6B57"/><circle cx="16" cy="-76" r="16" fill="#74C365"/><path d="M-22 -80 q6 -6 12 -2" stroke="#FFB0A4" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M-40 -74 Q-36 -128 0 -128 Q36 -128 40 -74" stroke="#178F84" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M-52 -74 H52 L42 0 H-42 Z" fill="#2EC4B6"/><path d="M-52 -74 H52 L42 0 H-42 Z" fill="none" stroke="#178F84" stroke-width="5"/>
      <path d="M-30 -74 L-24 0 M-6 -74 L-4 0 M18 -74 L16 0 M40 -74 L34 0 M-48 -50 H48 M-44 -24 H44" stroke="#7FE0D6" stroke-width="5" opacity=".85"/>
      <rect x="-16" y="-90" width="32" height="18" rx="6" fill="#FFC83D"/>`,
    cartelOferta: () => `<rect x="-88" y="-126" width="176" height="126" rx="20" fill="#178F84"/><rect x="-88" y="-134" width="176" height="124" rx="20" fill="#2EC4B6"/>
      <rect x="-74" y="-122" width="148" height="100" rx="14" fill="#FFF7E8"/>
      <text x="0" y="-88" text-anchor="middle" font-size="27" font-weight="700" fill="#FF6B57">¡OFERTA!</text>
      <g><circle cx="-40" cy="-48" r="20" fill="#FFC83D" stroke="#E0A31C" stroke-width="5"/><text x="-40" y="-41" text-anchor="middle" font-size="20" font-weight="700" fill="#9A6A00">2x1</text><text x="30" y="-41" text-anchor="middle" font-size="23" font-weight="700" fill="#2EC4B6">-50%</text></g>`,
    fruteroMini: () => `${sombra(94, 12, 4)}
      <path d="M-90 -70 L90 -70 L80 0 L-80 0 Z" fill="#D9A96B"/><rect x="-96" y="-80" width="192" height="22" rx="10" fill="#B98A55"/>
      <g><circle cx="-58" cy="-94" r="19" fill="#FF6B57"/><circle cx="-22" cy="-96" r="19" fill="#FF9F43"/><circle cx="16" cy="-92" r="20" fill="#FFC83D"/><circle cx="54" cy="-96" r="18" fill="#74C365"/><circle cx="34" cy="-108" r="16" fill="#FF6B57"/><circle cx="-40" cy="-112" r="16" fill="#FFC83D"/></g>
      <path d="M-66 -110 q6 -8 14 -4 M8 -106 q6 -8 14 -4" stroke="#57A44A" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="-56" y="-34" width="112" height="20" rx="8" fill="#FFF7E8"/><text x="0" y="-18" text-anchor="middle" font-size="15" font-weight="700" fill="#2EC4B6">FRUTAS</text>`,
    // ===== ALMACÉN =====
    estanteriaAlmacen: () => `${sombra(126, 14, 4)}
      <rect x="-120" y="-240" width="240" height="240" rx="14" fill="#A9794C"/><rect x="-120" y="-246" width="240" height="240" rx="14" fill="#C9965C"/>
      <rect x="-106" y="-234" width="212" height="70" rx="6" fill="#8E6A3F"/><rect x="-106" y="-152" width="212" height="72" rx="6" fill="#8E6A3F"/><rect x="-106" y="-68" width="212" height="68" rx="6" fill="#8E6A3F"/>
      <g><rect x="-94" y="-212" width="56" height="48" rx="8" fill="#E7B07A"/><path d="M-94 -196 h56" stroke="#C9965C" stroke-width="6"/><rect x="-78" y="-206" width="24" height="10" rx="4" fill="#FFF1D9"/><rect x="-28" y="-204" width="64" height="40" rx="8" fill="#F3C694"/><path d="M-28 -188 h64" stroke="#D9A96B" stroke-width="6"/><rect x="46" y="-218" width="52" height="54" rx="8" fill="#E7B07A"/><path d="M72 -218 V-164 M46 -192 h52" stroke="#C9965C" stroke-width="6"/></g>
      <g><rect x="-94" y="-134" width="70" height="54" rx="8" fill="#F3C694"/><path d="M-59 -134 V-80" stroke="#D9A96B" stroke-width="6"/><rect x="-14" y="-128" width="52" height="48" rx="8" fill="#E7B07A"/><path d="M-14 -112 h52" stroke="#C9965C" stroke-width="6"/><circle cx="-30" cy="-104" r="9" fill="#FFF7E8"/><rect x="48" y="-130" width="50" height="50" rx="8" fill="#F3C694"/><path d="M48 -112 h50 M73 -130 v50" stroke="#D9A96B" stroke-width="6"/></g>
      <g><rect x="-94" y="-54" width="48" height="44" rx="8" fill="#E7B07A"/><path d="M-94 -40 h48" stroke="#C9965C" stroke-width="6"/><rect x="-36" y="-58" width="66" height="48" rx="8" fill="#F3C694"/><path d="M-3 -58 V-10 M-36 -36 h66" stroke="#C9965C" stroke-width="6"/><rect x="40" y="-50" width="42" height="40" rx="8" fill="#E7B07A"/><path d="M61 -50 V-10" stroke="#C9965C" stroke-width="6"/><rect x="88" y="-56" width="14" height="46" rx="5" fill="#FFC83D"/></g>`,
    cajasPila: () => `${sombra(96, 12, 4)}
      <g><rect x="-88" y="-70" width="86" height="70" rx="10" fill="#C9965C"/><rect x="-88" y="-76" width="86" height="68" rx="10" fill="#E7B07A"/><path d="M-45 -76 V-8" stroke="#C9965C" stroke-width="7"/><rect x="-58" y="-62" width="26" height="12" rx="4" fill="#FFF1D9" transform="rotate(-6 -45 -56)"/></g>
      <g><rect x="4" y="-64" width="84" height="64" rx="10" fill="#C9965C"/><rect x="4" y="-70" width="84" height="64" rx="10" fill="#F3C694"/><path d="M4 -46 H88" stroke="#D9A96B" stroke-width="6"/><circle cx="46" cy="-26" r="9" fill="#FFF7E8"/></g>
      <g><rect x="-46" y="-146" width="90" height="72" rx="10" fill="#C9965C"/><rect x="-46" y="-152" width="90" height="72" rx="10" fill="#E7B07A"/><path d="M-1 -152 V-80" stroke="#C9965C" stroke-width="7"/><path d="M-30 -134 l10 -8 M-14 -134 l10 -8" stroke="#C9965C" stroke-width="4" stroke-linecap="round"/></g>
      <g transform="rotate(-4 -60 -150)"><rect x="-92" y="-180" width="56" height="46" rx="8" fill="#F3C694"/><path d="M-64 -180 V-134" stroke="#D9A96B" stroke-width="6"/></g>`,
    bolsasHarina: () => `${sombra(78, 10, 3)}
      <g><path d="M-78 -8 Q-88 -60 -72 -104 Q-62 -128 -42 -120 Q-22 -128 -12 -104 Q4 -60 -6 -8 Z" fill="#F1E3C8"/><path d="M-72 -104 Q-42 -92 -12 -104" stroke="#D9C4A3" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="-70" y="-78" width="62" height="32" rx="8" fill="#FFF7E8"/><text x="-39" y="-56" text-anchor="middle" font-size="14" font-weight="700" fill="#B98A55">HARINA</text></g>
      <g><path d="M10 -6 Q0 -56 16 -96 Q26 -118 44 -110 Q62 -118 72 -96 Q88 -56 78 -6 Z" fill="#F6E9D2"/><path d="M16 -96 Q44 -84 72 -96" stroke="#D9C4A3" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="22" y="-72" width="58" height="30" rx="8" fill="#FFF7E8"/><text x="51" y="-51" text-anchor="middle" font-size="14" font-weight="700" fill="#B98A55">AZÚCAR</text></g>
      <path d="M-70 -112 Q-60 -126 -46 -118 Q-32 -126 -20 -114" stroke="#C9965C" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    balanza: () => `${sombra(70, 10, 4)}
      <rect x="-52" y="-44" width="104" height="44" rx="12" fill="#B98A55"/><rect x="-52" y="-52" width="104" height="44" rx="12" fill="#D9A96B"/>
      <rect x="-30" y="-44" width="60" height="22" rx="8" fill="#FFF7E8"/><path d="M-18 -33 h36" stroke="#B98A55" stroke-width="5" stroke-linecap="round"/>
      <rect x="-7" y="-150" width="14" height="102" rx="6" fill="#8E6A3F"/>
      <rect x="-84" y="-152" width="168" height="14" rx="7" fill="#8E6A3F"/><rect x="-84" y="-156" width="168" height="12" rx="6" fill="#C9965C"/>
      <circle cx="0" cy="-152" r="12" fill="#FFC83D" stroke="#E0A31C" stroke-width="4"/><path d="M0 -152 V-140" stroke="#9A6A00" stroke-width="4" stroke-linecap="round"/>
      <g stroke="#8E6A3F" stroke-width="4" stroke-linecap="round"><path d="M-72 -144 L-90 -96 M-72 -144 L-54 -96"/><path d="M72 -144 L54 -96 M72 -144 L90 -96"/></g>
      <path d="M-48 -96 Q-72 -76 -96 -96 Z" fill="#FFC83D" stroke="#E0A31C" stroke-width="4"/><path d="M48 -96 Q72 -76 96 -96 Z" fill="#FFC83D" stroke="#E0A31C" stroke-width="4"/>
      <g><circle cx="-72" cy="-104" r="14" fill="#FF6B57"/><circle cx="-60" cy="-106" r="12" fill="#FF9F43"/></g>
      <g><rect x="58" y="-116" width="28" height="20" rx="5" fill="#E7B07A"/><path d="M72 -116 V-96" stroke="#C9965C" stroke-width="4"/></g>`,
    mostradorAlmacen: () => `${sombra(106, 13, 4)}
      <rect x="-100" y="-116" width="200" height="116" rx="18" fill="#B98A55"/><rect x="-100" y="-124" width="200" height="112" rx="18" fill="#D9A96B"/>
      <rect x="-84" y="-104" width="70" height="74" rx="12" fill="#F3D3A6"/><rect x="4" y="-104" width="70" height="74" rx="12" fill="#F3D3A6"/>
      <circle cx="-49" cy="-67" r="6" fill="#B98A55"/><circle cx="39" cy="-67" r="6" fill="#B98A55"/>
      <rect x="-112" y="-142" width="224" height="24" rx="12" fill="#8E6A3F"/><rect x="-112" y="-148" width="224" height="24" rx="12" fill="#E7B07A"/>
      <g><rect x="-90" y="-196" width="52" height="48" rx="9" fill="#F1E3C8"/><path d="M-64 -196 V-148" stroke="#D9C4A3" stroke-width="6"/><rect x="-84" y="-178" width="42" height="18" rx="5" fill="#FFF7E8"/><text x="-63" y="-164" text-anchor="middle" font-size="12" font-weight="700" fill="#B98A55">ARROZ</text></g>
      <g><rect x="-30" y="-186" width="52" height="38" rx="8" fill="#C9965C"/><rect x="-30" y="-192" width="52" height="38" rx="8" fill="#E7B07A"/><circle cx="-4" cy="-170" r="9" fill="#FFF7E8"/></g>
      <g><rect x="38" y="-184" width="40" height="36" rx="7" fill="#FFC83D"/><rect x="44" y="-192" width="28" height="12" rx="5" fill="#E0A31C"/><text x="58" y="-158" text-anchor="middle" font-size="16" font-weight="700" fill="#9A6A00">$</text></g>
      <g><circle cx="92" cy="-168" r="20" fill="#FF8FB8" stroke="#FFF7E8" stroke-width="4"/><circle cx="92" cy="-168" r="8" fill="#FFF7E8"/></g>`,
    cartelAlmacen: () => `<rect x="-92" y="-124" width="184" height="124" rx="20" fill="#8E6A3F"/><rect x="-92" y="-132" width="184" height="122" rx="20" fill="#C9965C"/>
      <rect x="-78" y="-120" width="156" height="98" rx="14" fill="#FFF7E8"/>
      <text x="0" y="-86" text-anchor="middle" font-size="25" font-weight="700" fill="#B97A36">ALMACÉN</text>
      <g><path d="M-34 -44 h68 l-6 22 h-56 Z" fill="#E7B07A" stroke="#B98A55" stroke-width="4" stroke-linejoin="round"/><path d="M-22 -44 q0 -18 22 -18 q22 0 22 18" fill="none" stroke="#B98A55" stroke-width="5"/><path d="M-16 -44 l-4 22 M2 -44 v22 M20 -44 l4 22" stroke="#B98A55" stroke-width="4"/></g>`,
    cajonVerduras: () => `${sombra(94, 12, 4)}
      <g><circle cx="-62" cy="-96" r="20" fill="#74C365"/><circle cx="-40" cy="-92" r="18" fill="#57A44A"/><circle cx="-52" cy="-112" r="16" fill="#8FD47F"/>
         <rect x="-20" y="-118" width="20" height="46" rx="9" fill="#FF9F43" transform="rotate(18 -10 -95)"/><path d="M-6 -116 l10 -12 M0 -112 l12 -8" stroke="#57A44A" stroke-width="5" stroke-linecap="round"/>
         <rect x="18" y="-114" width="20" height="42" rx="9" fill="#FFB84D" transform="rotate(-14 28 -93)"/><path d="M32 -114 l-8 -12 M24 -110 l-12 -8" stroke="#57A44A" stroke-width="5" stroke-linecap="round"/>
         <circle cx="62" cy="-92" r="22" fill="#FF6B57"/><circle cx="62" cy="-110" r="14" fill="#FF8B7B"/><circle cx="62" cy="-112" r="5" fill="#57A44A"/></g>
      <path d="M-92 -76 L92 -76 L80 0 L-80 0 Z" fill="#D9A96B"/><path d="M-86 -56 H86 M-83 -32 H83 M-76 -14 H76" stroke="#B98A55" stroke-width="5" opacity=".7"/>
      <rect x="-58" y="-36" width="116" height="24" rx="8" fill="#FFF7E8"/><text x="0" y="-19" text-anchor="middle" font-size="15" font-weight="700" fill="#B97A36">VERDURAS</text>`,
    // ===== CENTRO COMERCIAL =====
    vitrina: () => `${sombra(104, 13, 4)}
      <rect x="-98" y="-56" width="196" height="56" rx="12" fill="#6C4FC2"/><rect x="-98" y="-64" width="196" height="56" rx="12" fill="#8A6BE0"/>
      <rect x="-90" y="-232" width="180" height="172" rx="14" fill="#D9F1FB" stroke="#FFF7E8" stroke-width="6"/>
      <path d="M-70 -214 L-34 -214 M-76 -74 H76" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".8"/>
      <g><path d="M-36 -92 Q-36 -136 -22 -150 Q0 -170 22 -150 Q36 -136 36 -92 Z" fill="#FF8FB8"/><circle cx="0" cy="-142" r="14" fill="#F9C9A2"/><path d="M-16 -142 Q0 -168 16 -142 Q8 -152 -16 -142 Z" fill="#8A4B2A"/><path d="M-36 -92 H36" stroke="#E36C98" stroke-width="6"/></g>
      <g><circle cx="62" cy="-110" r="22" fill="#FFC83D"/><path d="M40 -110 H84 M62 -132 V-88" stroke="#E0A31C" stroke-width="4"/></g>
      <rect x="-78" y="-104" width="16" height="26" rx="5" fill="#2EC4B6"/><rect x="-58" y="-110" width="14" height="32" rx="5" fill="#FFC83D"/>
      <rect x="-90" y="-254" width="180" height="26" rx="12" fill="#6648BF"/><text x="0" y="-235" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFDF8">NOVEDADES</text>`,
    bancaPlaza: () => `${sombra(112, 12, 4)}
      <rect x="-104" y="-52" width="208" height="18" rx="8" fill="#6648BF"/>
      <rect x="-110" y="-150" width="102" height="94" rx="24" fill="#8A6BE0"/><rect x="8" y="-150" width="102" height="94" rx="24" fill="#8A6BE0"/>
      <rect x="-100" y="-138" width="82" height="58" rx="18" fill="#B9A2F2"/><rect x="18" y="-138" width="82" height="58" rx="18" fill="#B9A2F2"/>
      <rect x="-104" y="-64" width="100" height="22" rx="10" fill="#6648BF"/><rect x="4" y="-64" width="100" height="22" rx="10" fill="#6648BF"/>
      <rect x="-94" y="-46" width="12" height="48" rx="5" fill="#9AA0B5"/><rect x="82" y="-46" width="12" height="48" rx="5" fill="#9AA0B5"/><rect x="-6" y="-46" width="12" height="48" rx="5" fill="#9AA0B5"/>
      <path d="M-82 -106 q20 -14 40 0" stroke="#E2D8FB" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="58" cy="-110" r="12" fill="#FFC83D"/><path d="M58 -116 V-104 M52 -110 H64" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/>`,
    macetaGrande: () => `${sombra(60, 10, 4)}
      <g><path d="M0 -140 Q-8 -200 -44 -238 M0 -140 Q4 -210 -16 -256 M0 -140 Q14 -196 40 -228 M0 -140 Q26 -180 52 -190" stroke="#57A44A" stroke-width="10" fill="none" stroke-linecap="round"/>
      <g fill="#57B85C"><circle cx="-44" cy="-238" r="26"/><circle cx="-16" cy="-256" r="28"/><circle cx="40" cy="-228" r="26"/><circle cx="52" cy="-190" r="18"/><circle cx="-36" cy="-200" r="20"/><circle cx="18" cy="-210" r="22"/></g>
      <g fill="#7FD37B"><circle cx="-50" cy="-246" r="10"/><circle cx="-20" cy="-268" r="11"/><circle cx="46" cy="-238" r="10"/><circle cx="16" cy="-220" r="8"/></g>
      <g fill="#FF8FB8"><circle cx="-30" cy="-214" r="7"/><circle cx="34" cy="-198" r="7"/><circle cx="6" cy="-242" r="6"/></g></g>
      <path d="M-56 -136 H56 L44 0 H-44 Z" fill="#E36C98"/><rect x="-64" y="-150" width="128" height="24" rx="12" fill="#FF8FB8"/><path d="M-40 -102 H40" stroke="#FFB6D2" stroke-width="7" stroke-linecap="round" opacity=".8"/>`,
    cartelCentro: () => `<rect x="-122" y="-122" width="244" height="122" rx="22" fill="#6648BF"/><rect x="-122" y="-130" width="244" height="120" rx="22" fill="#8A6BE0"/>
      <text x="0" y="-96" text-anchor="middle" font-size="23" font-weight="700" fill="#FFFDF8">CENTRO COMERCIAL</text>
      <g transform="translate(-78 -50)"><rect x="-22" y="-18" width="44" height="36" rx="8" fill="#FFF7E8"/><path d="M-22 -8 H22" stroke="#FF8FB8" stroke-width="6"/><rect x="-12" y="-2" width="10" height="14" rx="3" fill="#FF8FB8"/></g>
      <g transform="translate(0 -50)"><path d="M0 -22 L22 16 H-22 Z" fill="#FFF7E8"/><rect x="-6" y="2" width="12" height="12" rx="3" fill="#FFC83D"/></g>
      <g transform="translate(78 -50)"><circle r="20" fill="#FFF7E8"/><path d="M-12 0 Q0 -16 12 0 Q0 12 -12 0 Z" fill="#5AB8F0"/><circle cx="4" cy="-4" r="3" fill="#FFF7E8"/></g>`,
    kiosco: () => `${sombra(100, 13, 4)}
      <rect x="-92" y="-160" width="184" height="160" rx="16" fill="#FFE1EA"/><rect x="-92" y="-166" width="184" height="158" rx="16" fill="#FFF1F6"/>
      <rect x="-84" y="-150" width="168" height="44" rx="10" fill="#CFF1F3"/>
      <path d="M-52 -150 V-106 M4 -150 V-106 M56 -150 V-106" stroke="#FFF7E8" stroke-width="6"/>
      <g><rect x="-74" y="-142" width="14" height="30" rx="4" fill="#FF6B57"/><rect x="-56" y="-138" width="14" height="26" rx="4" fill="#FFC83D"/><rect x="-32" y="-144" width="14" height="32" rx="4" fill="#5AB8F0"/><rect x="-14" y="-140" width="14" height="28" rx="4" fill="#74C365"/><rect x="14" y="-146" width="14" height="34" rx="4" fill="#FF8FB8"/><rect x="32" y="-140" width="14" height="28" rx="4" fill="#8A6BE0"/><rect x="60" y="-142" width="14" height="30" rx="4" fill="#FF9F43"/></g>
      <g><circle cx="-50" cy="-78" r="13" fill="#FF8FB8"/><circle cx="-22" cy="-80" r="12" fill="#FFC83D"/><rect x="4" y="-90" width="24" height="24" rx="6" fill="#2EC4B6"/><circle cx="52" cy="-78" r="13" fill="#FF6B57"/></g>
      <rect x="-28" y="-58" width="56" height="58" rx="10" fill="#FF8FB8"/><rect x="-16" y="-48" width="32" height="26" rx="6" fill="#CFF1F3"/>
      <rect x="-104" y="-214" width="208" height="48" rx="16" fill="#FF8FB8"/>
      <g fill="#E36C98"><rect x="-86" y="-214" width="18" height="48"/><rect x="-50" y="-214" width="18" height="48"/><rect x="-14" y="-214" width="18" height="48"/><rect x="22" y="-214" width="18" height="48"/><rect x="58" y="-214" width="18" height="48"/></g>
      <rect x="-72" y="-202" width="144" height="36" rx="18" fill="#FFF7E8"/><text x="0" y="-177" text-anchor="middle" font-size="25" font-weight="700" fill="#E36C98">KIOSCO</text>`,
    puestoJuguetes: () => `${sombra(100, 13, 4)}
      <rect x="-96" y="-190" width="192" height="190" rx="16" fill="#C9965C"/><rect x="-96" y="-196" width="192" height="190" rx="16" fill="#E7B07A"/>
      <rect x="-82" y="-184" width="164" height="70" rx="8" fill="#8E6A3F"/><rect x="-82" y="-104" width="164" height="70" rx="8" fill="#8E6A3F"/>
      <g><rect x="-74" y="-172" width="40" height="50" rx="9" fill="#FF8FB8"/><path d="M-74 -154 h40 M-54 -172 v50" stroke="#E36C98" stroke-width="5"/><circle cx="-10" cy="-142" r="24" fill="#FF6B57"/><path d="M-34 -142 Q-10 -160 14 -142" stroke="#FFF7E8" stroke-width="6" fill="none"/><path d="M-10 -166 V-118" stroke="#FFF7E8" stroke-width="6"/><rect x="26" y="-180" width="38" height="48" rx="10" fill="#D9A066"/><circle cx="28" cy="-176" r="9" fill="#D9A066"/><circle cx="62" cy="-176" r="9" fill="#D9A066"/><circle cx="45" cy="-154" r="14" fill="#FFE9CF"/><circle cx="39" cy="-168" r="3" fill="#2B2233"/><circle cx="51" cy="-168" r="3" fill="#2B2233"/><circle cx="45" cy="-160" r="3.5" fill="#2B2233"/></g>
      <g><circle cx="-52" cy="-70" r="24" fill="#74C365"/><path d="M-76 -70 h48 M-52 -94 v48 M-70 -86 l36 32 M-34 -86 l-36 32" stroke="#FFF7E8" stroke-width="5"/><rect x="-8" y="-90" width="44" height="46" rx="10" fill="#8A6BE0"/><path d="M14 -90 V-44" stroke="#6648BF" stroke-width="6"/><rect x="48" y="-84" width="38" height="40" rx="9" fill="#FFC83D"/><circle cx="67" cy="-64" r="12" fill="#FFF7E8"/></g>
      <rect x="-104" y="-212" width="208" height="26" rx="12" fill="#2EC4B6"/><text x="0" y="-193" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFDF8">JUGUETES</text>`,
    fuenteCentro: () => `${sombra(84, 12, 4)}
      <ellipse cx="0" cy="-20" rx="80" ry="26" fill="#C9D0E0"/><ellipse cx="0" cy="-28" rx="80" ry="26" fill="#FFF7E8"/>
      <ellipse cx="0" cy="-30" rx="62" ry="18" fill="#5AB8F0"/><ellipse cx="0" cy="-30" rx="62" ry="18" fill="none" stroke="#7FD3F0" stroke-width="5" opacity=".8"/>
      <circle cx="-34" cy="-30" r="6" fill="#FFC83D"/><circle cx="30" cy="-27" r="5" fill="#FFC83D"/>
      <rect x="-10" y="-86" width="20" height="58" rx="8" fill="#FFF7E8"/><ellipse cx="0" cy="-90" rx="46" ry="14" fill="#FFF7E8"/><ellipse cx="0" cy="-92" rx="36" ry="9" fill="#5AB8F0"/>
      <rect x="-7" y="-136" width="14" height="44" rx="6" fill="#FFF7E8"/><ellipse cx="0" cy="-140" rx="28" ry="9" fill="#FFF7E8"/><ellipse cx="0" cy="-141" rx="21" ry="5" fill="#8FD7F2"/>
      <path d="M0 -146 Q-8 -170 0 -186 M-14 -144 Q-24 -160 -14 -172 M14 -144 Q24 -160 14 -172" stroke="#9FE0FF" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="-20" cy="-192" r="5" fill="#CFF1F3"/><circle cx="20" cy="-184" r="4" fill="#CFF1F3"/>`,
    // ===== TIENDA DE ROPA =====
    perchero: () => `${sombra(116, 13, 4)}
      <rect x="-108" y="-12" width="216" height="14" rx="7" fill="#B98A55"/>
      <rect x="-6" y="-262" width="12" height="256" rx="6" fill="#C9965C"/><rect x="-104" y="-264" width="208" height="12" rx="6" fill="#C9965C"/>
      <circle cx="-104" cy="-258" r="10" fill="#C9965C"/><circle cx="104" cy="-258" r="10" fill="#C9965C"/>
      <g stroke="#9AA0B5" stroke-width="5" fill="none" stroke-linecap="round"><path d="M-76 -250 Q-76 -238 -90 -234 M-20 -250 Q-20 -238 -34 -234 M28 -250 Q28 -238 14 -234 M76 -250 Q76 -238 62 -234"/></g>
      <g><path d="M-98 -212 L-90 -224 L-82 -212 L-70 -212 L-70 -128 L-110 -128 L-110 -212 Z" fill="#FF8FB8"/><circle cx="-90" cy="-176" r="6" fill="#FFF7E8"/></g>
      <g><path d="M-44 -208 L-34 -222 L-24 -208 L-12 -208 L-12 -120 L-56 -120 L-56 -208 Z" fill="#5AB8F0"/><path d="M-52 -190 H-16" stroke="#CFF1F3" stroke-width="5"/></g>
      <g><path d="M10 -214 L20 -228 L30 -214 L42 -214 L42 -132 L-2 -132 L-2 -214 Z" fill="#FFC83D"/><path d="M4 -178 H36" stroke="#FFE08A" stroke-width="6"/></g>
      <g><path d="M56 -206 L66 -220 L76 -206 L88 -206 L88 -124 L44 -124 L44 -206 Z" fill="#8A6BE0"/><circle cx="66" cy="-168" r="7" fill="#FFF7E8"/></g>`,
    maniqui: () => `${sombra(52, 9, 4)}
      <ellipse cx="0" cy="-10" rx="48" ry="14" fill="#8E6A3F"/><ellipse cx="0" cy="-16" rx="48" ry="14" fill="#B98A55"/><rect x="-6" y="-92" width="12" height="80" rx="5" fill="#C9965C"/>
      <circle cx="-14" cy="-206" r="6" fill="#E7C9A8"/><circle cx="14" cy="-206" r="6" fill="#E7C9A8"/><circle cx="0" cy="-222" r="15" fill="#F3DCC0"/><path d="M-17 -226 Q0 -246 17 -226 Q8 -234 -17 -226 Z" fill="#8A4B2A"/>
      <path d="M-30 -116 Q0 -128 30 -116 L36 -152 Q44 -190 28 -204 L-28 -204 Q-44 -190 -36 -152 Z" fill="#FF8FB8"/>
      <path d="M-30 -116 L-52 -188 L-64 -182 L-44 -100 Z" fill="#FF8FB8"/><path d="M30 -116 L52 -188 L64 -182 L44 -100 Z" fill="#FF8FB8"/>
      <path d="M-36 -152 Q0 -140 36 -152" stroke="#E36C98" stroke-width="6" fill="none"/>
      <path d="M-28 -112 H28 L42 -22 Q0 -8 -42 -22 Z" fill="#FFB6D2"/><path d="M-32 -86 H32 M-36 -56 H36" stroke="#FF8FB8" stroke-width="5" opacity=".85"/>
      <circle cx="0" cy="-102" r="13" fill="#E7C9A8"/>`,
    espejo: () => `${sombra(64, 10, 4)}
      <rect x="-70" y="-14" width="140" height="18" rx="9" fill="#B98A55"/>
      <rect x="-6" y="-170" width="12" height="160" rx="6" fill="#C9965C"/>
      <rect x="-64" y="-286" width="128" height="176" rx="64" fill="#B98A55"/><rect x="-64" y="-294" width="128" height="176" rx="64" fill="#E7B07A"/>
      <rect x="-50" y="-280" width="100" height="148" rx="50" fill="#BFE6F5"/>
      <path d="M-34 -258 L-8 -274 M-42 -216 L-18 -248 M-40 -172 L-14 -208" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity=".8"/>
      <circle cx="0" cy="-294" r="12" fill="#FFC83D" stroke="#E0A31C" stroke-width="4"/>
      <path d="M0 -294 q20 -20 30 -6 q-14 10 -30 6" fill="#FF6B57"/><path d="M0 -294 q-20 -20 -30 -6 q14 10 30 6" fill="#FF6B57"/>`,
    mostradorTienda: () => `${sombra(104, 13, 4)}
      <rect x="-98" y="-114" width="196" height="114" rx="18" fill="#E36C98"/><rect x="-98" y="-122" width="196" height="110" rx="18" fill="#FF8FB8"/>
      <rect x="-82" y="-102" width="72" height="72" rx="12" fill="#FFB6D2"/><rect x="6" y="-102" width="72" height="72" rx="12" fill="#FFB6D2"/>
      <path d="M-52 -90 v46 M-63 -67 h22 M18 -90 v46 M7 -67 h22" stroke="#FFF7E8" stroke-width="6" stroke-linecap="round"/>
      <rect x="-110" y="-140" width="220" height="24" rx="12" fill="#C94F7C"/><rect x="-110" y="-146" width="220" height="24" rx="12" fill="#FFF1D9"/>
      <g><path d="M-86 -146 L-74 -184 L-54 -184 L-66 -146 Z" fill="#FFC83D"/><path d="M-60 -184 q6 -14 18 -12" stroke="#E0A31C" stroke-width="5" fill="none" stroke-linecap="round"/></g>
      <g><rect x="-30" y="-196" width="66" height="50" rx="10" fill="#C94F7C"/><path d="M-16 -196 q0 -20 19 -20 q19 0 19 20" stroke="#FF8FB8" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="3" cy="-170" r="11" fill="#FFF7E8"/></g>
      <g><rect x="52" y="-172" width="46" height="16" rx="6" fill="#74C365"/><rect x="56" y="-186" width="38" height="16" rx="6" fill="#5AB8F0"/><rect x="60" y="-197" width="30" height="13" rx="6" fill="#FFC83D"/></g>`,
    zapatero: () => `${sombra(96, 12, 4)}
      <rect x="-90" y="-120" width="180" height="120" rx="14" fill="#B98A55"/><rect x="-90" y="-126" width="180" height="120" rx="14" fill="#D9A96B"/>
      <rect x="-80" y="-114" width="160" height="46" rx="8" fill="#8E6A3F"/><rect x="-80" y="-58" width="160" height="48" rx="8" fill="#8E6A3F"/>
      <g transform="translate(0 14)"><path d="M-72 -92 q4 -16 22 -16 q16 0 22 12 l10 4 v16 h-54 Z" fill="#FF6B57"/><path d="M-68 -84 h52" stroke="#FFF7E8" stroke-width="5"/><path d="M-24 -92 q4 -16 22 -16 q16 0 22 12 l10 4 v16 h-54 Z" fill="#5AB8F0"/><path d="M-20 -84 h52" stroke="#FFF7E8" stroke-width="5"/><path d="M28 -88 q6 -10 18 -8 q10 2 14 10 l8 4 v12 h-40 Z" fill="#FFC83D"/><path d="M30 -76 h38" stroke="#E0A31C" stroke-width="4"/></g>
      <g transform="translate(0 14)"><path d="M-72 -34 q4 -16 22 -16 q16 0 22 12 l10 4 v16 h-54 Z" fill="#74C365"/><path d="M-68 -26 h52" stroke="#FFF7E8" stroke-width="5"/><path d="M-24 -34 q4 -16 22 -16 q16 0 22 12 l10 4 v16 h-54 Z" fill="#FF8FB8"/><path d="M-20 -26 h52" stroke="#FFF7E8" stroke-width="5"/><path d="M28 -30 q6 -10 18 -8 q10 2 14 10 l8 4 v12 h-40 Z" fill="#8A6BE0"/><path d="M30 -18 h38" stroke="#6648BF" stroke-width="4"/></g>`,
    sombreros: () => `${sombra(56, 9, 4)}
      <rect x="-54" y="-12" width="108" height="16" rx="8" fill="#B98A55"/><rect x="-6" y="-200" width="12" height="192" rx="6" fill="#C9965C"/>
      <g transform="translate(0 -196)"><ellipse cx="0" cy="0" rx="52" ry="12" fill="#FFC83D"/><path d="M-28 0 Q-30 -34 0 -38 Q30 -34 28 0 Z" fill="#FFC83D"/><path d="M-26 -8 Q0 2 26 -8" stroke="#FF6B57" stroke-width="8" fill="none"/></g>
      <g transform="translate(0 -132)"><ellipse cx="0" cy="0" rx="44" ry="10" fill="#FF8FB8"/><path d="M-24 0 Q-26 -28 0 -32 Q26 -28 24 0 Z" fill="#FF8FB8"/><circle cx="0" cy="-14" r="7" fill="#FFF7E8"/></g>
      <g transform="translate(0 -76)"><ellipse cx="0" cy="0" rx="42" ry="10" fill="#5AB8F0"/><path d="M-24 0 Q-24 -26 0 -30 Q24 -26 24 0 Z" fill="#5AB8F0"/><path d="M-22 -6 Q0 2 22 -6" stroke="#FFF7E8" stroke-width="6" fill="none"/></g>
      <circle cx="0" cy="-218" r="10" fill="#FFC83D" stroke="#E0A31C" stroke-width="4"/>`,
    cartelTienda: () => `<rect x="-92" y="-124" width="184" height="124" rx="20" fill="#C94F7C"/><rect x="-92" y="-132" width="184" height="122" rx="20" fill="#FF8FB8"/>
      <rect x="-78" y="-120" width="156" height="98" rx="14" fill="#FFF7E8"/>
      <path d="M0 -116 q0 -10 10 -10 q10 0 10 9 q0 7 -10 11 v6" stroke="#E36C98" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M0 -100 L-40 -66 H40 Z" fill="#FFD3E3" stroke="#E36C98" stroke-width="5" stroke-linejoin="round"/>
      <text x="0" y="-34" text-anchor="middle" font-size="25" font-weight="700" fill="#E36C98">MODA</text>`,
    // ===== COMIDA RÁPIDA =====
    mostradorComida: () => `${sombra(116, 13, 4)}
      <rect x="-110" y="-118" width="220" height="118" rx="18" fill="#C8432F"/><rect x="-110" y="-126" width="220" height="114" rx="18" fill="#FF6B57"/>
      <rect x="-94" y="-106" width="82" height="76" rx="12" fill="#FFB0A4"/><rect x="4" y="-106" width="82" height="76" rx="12" fill="#FFB0A4"/>
      <path d="M-72 -96 h36 l-7 36 h-22 Z" fill="#FFC83D"/><path d="M-62 -84 l6 -6 M-52 -84 l6 -6" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="46" cy="-70" r="20" fill="#FFC83D"/><path d="M26 -74 H66 M46 -90 V-50" stroke="#E0A31C" stroke-width="4"/>
      <rect x="-122" y="-146" width="244" height="24" rx="12" fill="#D69C14"/><rect x="-122" y="-152" width="244" height="24" rx="12" fill="#FFC83D"/>
      <g><rect x="-100" y="-190" width="74" height="40" rx="10" fill="#3B3350"/><rect x="-92" y="-182" width="58" height="24" rx="5" fill="#CFF1F3"/><path d="M-84 -172 h26 M-84 -164 h16" stroke="#FF6B57" stroke-width="4" stroke-linecap="round"/></g>
      <g><ellipse cx="-2" cy="-164" rx="30" ry="12" fill="#E7B07A"/><rect x="-24" y="-176" width="44" height="14" rx="7" fill="#74C365"/><ellipse cx="-2" cy="-180" rx="26" ry="12" fill="#FF9F43"/><circle cx="-12" cy="-184" r="2.5" fill="#FFF7E8"/><circle cx="4" cy="-180" r="2.5" fill="#FFF7E8"/><circle cx="12" cy="-186" r="2.5" fill="#FFF7E8"/></g>
      <g><rect x="42" y="-196" width="44" height="54" rx="8" fill="#E8503F"/><rect x="46" y="-192" width="36" height="20" rx="5" fill="#FFF7E8"/><rect x="49" y="-186" width="11" height="11" rx="2" fill="#FF6B57"/><rect x="64" y="-186" width="11" height="11" rx="2" fill="#FF6B57"/><path d="M57 -172 V-162 M48 -162 Q58 -154 68 -162" stroke="#FFF7E8" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="52" y="-148" width="24" height="8" rx="4" fill="#FFC83D"/></g>`,
    mesaComida: () => `${sombra(108, 13, 8)}
      <rect x="-12" y="-70" width="24" height="64" rx="9" fill="#9AA0B5"/><ellipse cx="0" cy="-6" rx="52" ry="12" fill="#6E768C"/>
      <ellipse cx="0" cy="-78" rx="106" ry="30" fill="#D69C14"/><ellipse cx="0" cy="-88" rx="106" ry="30" fill="#FFC83D"/>
      <ellipse cx="-12" cy="-92" rx="70" ry="18" fill="#FFE08A" opacity=".7"/>
      <g transform="translate(-44 -106)"><rect x="-28" y="-8" width="56" height="12" rx="5" fill="#FFF7E8"/><ellipse cx="0" cy="-22" rx="26" ry="12" fill="#E7B07A"/><rect x="-20" y="-32" width="40" height="12" rx="6" fill="#74C365"/><ellipse cx="0" cy="-36" rx="23" ry="10" fill="#FF9F43"/></g>
      <g transform="translate(48 -110)"><path d="M-18 -32 h36 l-6 38 h-24 Z" fill="#FF6B57"/><path d="M-15 -16 h30" stroke="#FFF7E8" stroke-width="5"/><path d="M0 -36 l8 16 M10 -34 l6 14" stroke="#FFC83D" stroke-width="6" stroke-linecap="round"/></g>`,
    banqueta: () => `${sombra(48, 9, 4)}
      <rect x="-8" y="-90" width="16" height="86" rx="8" fill="#9AA0B5"/><ellipse cx="0" cy="-8" rx="44" ry="11" fill="#6E768C"/>
      <ellipse cx="0" cy="-88" rx="44" ry="14" fill="#C8432F"/><ellipse cx="0" cy="-98" rx="44" ry="14" fill="#FF6B57"/><ellipse cx="0" cy="-100" rx="28" ry="7" fill="#FF8B7B" opacity=".8"/>
      <ellipse cx="0" cy="-42" rx="22" ry="7" fill="none" stroke="#9AA0B5" stroke-width="5"/>`,
    cartelMenu: () => `<rect x="-118" y="-134" width="236" height="134" rx="22" fill="#C8432F"/><rect x="-118" y="-142" width="236" height="132" rx="22" fill="#FF6B57"/>
      <rect x="-104" y="-130" width="208" height="108" rx="14" fill="#FFF7E8"/>
      <text x="0" y="-108" text-anchor="middle" font-size="22" font-weight="700" fill="#C8432F">MENÚ</text>
      <g transform="translate(-74 -84)"><ellipse cx="0" cy="6" rx="20" ry="7" fill="#E7B07A"/><rect x="-16" y="-4" width="32" height="9" rx="4" fill="#74C365"/><ellipse cx="0" cy="-8" rx="20" ry="8" fill="#FF9F43"/></g>
      <text x="-44" y="-75" font-size="16" font-weight="700" fill="#9A6A00">Hamburguesa</text>
      <g transform="translate(-74 -46)"><path d="M-13 -8 h26 l-4 28 h-18 Z" fill="#FF6B57"/><path d="M-12 2 h24" stroke="#FFF7E8" stroke-width="4"/><path d="M-7 -12 l2 -14 M0 -12 v-16 M7 -12 l-2 -15 M12 -11 l4 -13" stroke="#FFC83D" stroke-width="4" stroke-linecap="round"/></g>
      <text x="-44" y="-37" font-size="16" font-weight="700" fill="#9A6A00">Papas fritas</text>`,
    freidora: () => `${sombra(80, 11, 4)}
      <rect x="-74" y="-200" width="148" height="200" rx="18" fill="#9AA0B5"/><rect x="-74" y="-206" width="148" height="198" rx="18" fill="#C9CEDC"/>
      <rect x="-60" y="-192" width="120" height="58" rx="10" fill="#3B3350"/><rect x="-50" y="-182" width="44" height="30" rx="6" fill="#FFC83D"/><path d="M-40 -172 h24 M-34 -162 h14" stroke="#9A6A00" stroke-width="5" stroke-linecap="round"/>
      <circle cx="30" cy="-172" r="10" fill="#FF6B57"/><circle cx="30" cy="-150" r="10" fill="#74C365"/>
      <rect x="-52" y="-112" width="104" height="22" rx="9" fill="#FFF7E8"/><circle cx="-34" cy="-101" r="6" fill="#FF6B57"/><circle cx="-14" cy="-101" r="6" fill="#FFC83D"/><circle cx="6" cy="-101" r="6" fill="#74C365"/><circle cx="26" cy="-101" r="6" fill="#5AB8F0"/>
      <rect x="-58" y="-68" width="116" height="52" rx="12" fill="#E3ECF2"/>
      <g><rect x="-44" y="-76" width="88" height="26" rx="8" fill="#FF6B57"/><path d="M-34 -70 h68" stroke="#FF8B7B" stroke-width="6" stroke-linecap="round"/>
         <g fill="#FFC83D"><rect x="-36" y="-104" width="9" height="34" rx="4" transform="rotate(-10 -32 -80)"/><rect x="-22" y="-108" width="9" height="38" rx="4" transform="rotate(-3 -18 -80)"/><rect x="-8" y="-108" width="9" height="38" rx="4" transform="rotate(3 -4 -80)"/><rect x="6" y="-106" width="9" height="36" rx="4" transform="rotate(9 10 -80)"/><rect x="20" y="-100" width="9" height="32" rx="4" transform="rotate(16 24 -80)"/></g></g>
      <rect x="-40" y="-26" width="80" height="12" rx="6" fill="#6E768C"/>`,
    dispensadorBebidas: () => `${sombra(84, 12, 4)}
      <rect x="-82" y="-268" width="164" height="268" rx="20" fill="#C8432F"/><rect x="-82" y="-274" width="164" height="268" rx="20" fill="#FF6B57"/>
      <rect x="-66" y="-258" width="132" height="44" rx="10" fill="#FFF7E8"/><text x="0" y="-227" text-anchor="middle" font-size="24" font-weight="700" fill="#FF6B57">BEBIDAS</text>
      <g><circle cx="-40" cy="-178" r="20" fill="#FFC83D"/><circle cx="0" cy="-178" r="20" fill="#74C365"/><circle cx="40" cy="-178" r="20" fill="#5AB8F0"/></g>
      <rect x="-47" y="-144" width="14" height="24" rx="5" fill="#FFF7E8"/><rect x="-7" y="-144" width="14" height="32" rx="5" fill="#FFF7E8"/><rect x="33" y="-144" width="14" height="24" rx="5" fill="#FFF7E8"/>
      <rect x="-66" y="-98" width="132" height="62" rx="12" fill="#3B3350"/><rect x="-54" y="-88" width="44" height="42" rx="8" fill="#CFF1F3"/><rect x="2" y="-88" width="52" height="42" rx="8" fill="#CFF1F3"/>
      <rect x="-70" y="-22" width="140" height="14" rx="7" fill="#C8432F"/><rect x="-22" y="-30" width="44" height="10" rx="5" fill="#C8432F"/>`,
    bandejaComida: () => `${sombra(92, 12, 4)}
      <ellipse cx="0" cy="-10" rx="88" ry="22" fill="#E0A31C"/><ellipse cx="0" cy="-18" rx="88" ry="22" fill="#FFC83D"/>
      <ellipse cx="0" cy="-20" rx="72" ry="16" fill="#FFE08A"/>
      <g transform="translate(-46 -42)"><ellipse cx="0" cy="2" rx="28" ry="12" fill="#E7B07A"/><rect x="-22" y="-10" width="44" height="14" rx="7" fill="#74C365"/><ellipse cx="0" cy="-12" rx="26" ry="12" fill="#FF9F43"/><circle cx="-10" cy="-16" r="2.5" fill="#FFF7E8"/><circle cx="6" cy="-12" r="2.5" fill="#FFF7E8"/><circle cx="14" cy="-18" r="2.5" fill="#FFF7E8"/></g>
      <g transform="translate(34 -44)"><path d="M-18 -14 L18 -22 L22 14 L-14 22 Z" fill="#E8503F"/><path d="M-10 -12 L10 -16 L12 12 L-8 16 Z" fill="#FF6B57"/><path d="M-8 0 L8 -4" stroke="#FFF7E8" stroke-width="5" stroke-linecap="round"/></g>
      <g transform="translate(70 -44)"><path d="M-10 -8 h20 l-4 34 h-12 Z" fill="#5AB8F0"/><path d="M-11 0 h22" stroke="#FFF7E8" stroke-width="5"/><ellipse cx="0" cy="-10" rx="12" ry="4" fill="#CFF1F3"/><path d="M4 -14 l6 -12" stroke="#FF6B57" stroke-width="4" stroke-linecap="round"/></g>`,
    // ===== MASCOTAS NUEVAS (se canjean en la Tienda de Estrellas) =====
    panda: () => `${sombra(58, 10, 4)}
      <ellipse cx="-40" cy="-22" rx="26" ry="30" fill="#2B2233" transform="rotate(14 -40 -22)"/>
      <ellipse cx="40" cy="-22" rx="26" ry="30" fill="#2B2233" transform="rotate(-14 40 -22)"/>
      <ellipse cx="-46" cy="-8" rx="20" ry="11" fill="#2B2233"/><ellipse cx="46" cy="-8" rx="20" ry="11" fill="#2B2233"/>
      <ellipse cx="0" cy="-52" rx="46" ry="54" fill="#FFFDF8"/>
      <ellipse cx="0" cy="-52" rx="28" ry="38" fill="#F3EEE6"/>
      <ellipse cx="-40" cy="-52" rx="15" ry="25" fill="#2B2233" transform="rotate(24 -40 -52)"/>
      <ellipse cx="40" cy="-52" rx="15" ry="25" fill="#2B2233" transform="rotate(-24 40 -52)"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <circle cx="-34" cy="-150" r="17" fill="#2B2233"/><circle cx="34" cy="-150" r="17" fill="#2B2233"/>
        <ellipse cx="0" cy="-114" rx="50" ry="44" fill="#FFFDF8"/>
        <ellipse cx="-20" cy="-118" rx="15" ry="18" fill="#2B2233" transform="rotate(-18 -20 -118)"/>
        <ellipse cx="20" cy="-118" rx="15" ry="18" fill="#2B2233" transform="rotate(18 20 -118)"/>
        <circle cx="-18" cy="-117" r="5.6" fill="#FFFDF8"/><circle cx="22" cy="-117" r="5.6" fill="#FFFDF8"/>
        <circle cx="-20" cy="-118" r="2.2" fill="#fff"/><circle cx="20" cy="-118" r="2.2" fill="#fff"/>
        <ellipse cx="0" cy="-98" rx="11" ry="8" fill="#2B2233"/>
        <path d="M0 -92 V-86 M0 -86 Q-8 -80 -13 -86 M0 -86 Q8 -80 13 -86" stroke="#2B2233" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-34" cy="-94" rx="9" ry="6" fill="#FF9FBC" opacity=".45"/><ellipse cx="34" cy="-94" rx="9" ry="6" fill="#FF9FBC" opacity=".45"/>
      </g>`,
    zorro: () => `${sombra(54, 9, 4)}
      <path d="M34 -14 Q92 -8 96 -62 Q98 -100 70 -112 Q74 -70 46 -50 Q30 -40 22 -30 Z" fill="#F08A3C"/>
      <path d="M70 -112 Q98 -100 96 -62 Q94 -44 82 -34 Q86 -70 66 -96 Z" fill="#FFF7E8"/>
      <ellipse cx="-26" cy="-8" rx="18" ry="9" fill="#5A3A2A"/><ellipse cx="26" cy="-8" rx="18" ry="9" fill="#5A3A2A"/>
      <path d="M-34 2 Q-50 -34 -24 -62 Q0 -78 24 -62 Q50 -34 34 2 Z" fill="#F08A3C"/>
      <ellipse cx="0" cy="-34" rx="20" ry="26" fill="#FFF7E8"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <path d="M-42 -104 L-48 -156 L-16 -128 Z" fill="#F08A3C" stroke="#F08A3C" stroke-width="8" stroke-linejoin="round"/>
        <path d="M42 -104 L48 -156 L16 -128 Z" fill="#F08A3C" stroke="#F08A3C" stroke-width="8" stroke-linejoin="round"/>
        <path d="M-42 -118 L-45 -144 L-28 -128 Z" fill="#5A3A2A"/><path d="M42 -118 L45 -144 L28 -128 Z" fill="#5A3A2A"/>
        <ellipse cx="0" cy="-98" rx="46" ry="40" fill="#F08A3C"/>
        <path d="M-46 -98 Q-40 -64 -10 -60 Q0 -70 10 -60 Q40 -64 46 -98 Q28 -80 0 -82 Q-28 -80 -46 -98 Z" fill="#FFF7E8"/>
        <circle cx="-18" cy="-104" r="6.2" fill="#2B2233"/><circle cx="18" cy="-104" r="6.2" fill="#2B2233"/><circle cx="-20" cy="-106" r="2.2" fill="#fff"/><circle cx="16" cy="-106" r="2.2" fill="#fff"/>
        <path d="M-8 -88 Q0 -84 8 -88 Q4 -78 0 -78 Q-4 -78 -8 -88 Z" fill="#2B2233"/>
        <path d="M0 -78 V-72 M0 -72 Q-8 -66 -12 -72 M0 -72 Q8 -66 12 -72" stroke="#7A3B3B" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-28" cy="-86" rx="8" ry="5.5" fill="#FF9FBC" opacity=".4"/><ellipse cx="28" cy="-86" rx="8" ry="5.5" fill="#FF9FBC" opacity=".4"/>
      </g>`,
    dinoBebe: () => `${sombra(52, 9, 4)}
      <path d="M30 -12 Q84 -10 96 -52 Q70 -40 44 -44 Z" fill="#74C365"/>
      <ellipse cx="-26" cy="-8" rx="19" ry="10" fill="#74C365"/><ellipse cx="26" cy="-8" rx="19" ry="10" fill="#74C365"/>
      <path d="M-26 -2 h9 M-28 1 h9 M17 -2 h9 M19 1 h9" stroke="#FFF7E8" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="0" cy="-58" rx="46" ry="52" fill="#74C365"/>
      <ellipse cx="0" cy="-50" rx="28" ry="34" fill="#CDEFB8"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <path d="M-36 -116 L-32 -156 L-8 -124 Z" fill="#FFC83D" stroke="#FFC83D" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-8 -122 L4 -162 L20 -124 Z" fill="#FFC83D" stroke="#FFC83D" stroke-width="5" stroke-linejoin="round"/>
        <path d="M22 -120 L42 -152 L44 -112 Z" fill="#FFC83D" stroke="#FFC83D" stroke-width="5" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-104" rx="50" ry="42" fill="#8FD47E"/>
        <ellipse cx="-20" cy="-108" rx="14" ry="16" fill="#FFFDF8"/><ellipse cx="20" cy="-108" rx="14" ry="16" fill="#FFFDF8"/>
        <circle cx="-18" cy="-106" r="7.5" fill="#2B2233"/><circle cx="22" cy="-106" r="7.5" fill="#2B2233"/>
        <circle cx="-20" cy="-109" r="2.6" fill="#fff"/><circle cx="20" cy="-109" r="2.6" fill="#fff"/>
        <ellipse cx="0" cy="-84" rx="18" ry="13" fill="#CDEFB8"/>
        <circle cx="-6" cy="-87" r="2.4" fill="#4E9A44"/><circle cx="6" cy="-87" r="2.4" fill="#4E9A44"/>
        <path d="M-10 -78 Q0 -70 10 -78" stroke="#4E9A44" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-34" cy="-88" rx="8" ry="5.5" fill="#FF9FBC" opacity=".45"/><ellipse cx="34" cy="-88" rx="8" ry="5.5" fill="#FF9FBC" opacity=".45"/>
      </g>`,
    unicornio: () => `${sombra(54, 10, 4)}
      <path d="M36 -10 Q86 -6 88 -50 Q90 -84 66 -96 Q72 -58 44 -42 Z" fill="#FF8FB8"/>
      <path d="M66 -96 Q90 -84 88 -50 Q86 -34 74 -26 Q80 -60 62 -82 Z" fill="#B9A2F2"/>
      <ellipse cx="-28" cy="-8" rx="17" ry="9" fill="#FFFBF6" stroke="#E4D4F0" stroke-width="3"/><ellipse cx="28" cy="-8" rx="17" ry="9" fill="#FFFBF6" stroke="#E4D4F0" stroke-width="3"/>
      <ellipse cx="0" cy="-58" rx="44" ry="52" fill="#FFFBF6"/>
      ${E(-26, -50, 7, '#FFC83D')}
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <path d="M-46 -98 Q-60 -70 -50 -34 Q-38 -50 -30 -60 Z" fill="#FF8FB8"/>
        <path d="M46 -98 Q60 -70 50 -34 Q38 -50 30 -60 Z" fill="#B9A2F2"/>
        <path d="M-26 -128 L-34 -172 Q-14 -152 -8 -128 Z" fill="#FFFBF6" stroke="#E4D4F0" stroke-width="3" stroke-linejoin="round"/>
        <path d="M26 -128 L34 -172 Q14 -152 8 -128 Z" fill="#FFFBF6" stroke="#E4D4F0" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-20 -140 L-26 -160 L-12 -146 Z" fill="#FFC3D4"/><path d="M20 -140 L26 -160 L12 -146 Z" fill="#FFC3D4"/>
        <ellipse cx="0" cy="-102" rx="46" ry="42" fill="#FFFBF6"/>
        <path d="M-40 -116 Q-34 -150 -2 -150 Q28 -150 38 -120 Q18 -138 -6 -136 Q-26 -132 -40 -116 Z" fill="#FF8FB8"/>
        <path d="M-2 -150 C-4 -178 8 -196 24 -200 C20 -176 16 -160 12 -148 Z" fill="#FFC83D" stroke="#E0A31C" stroke-width="3" stroke-linejoin="round"/>
        <path d="M4 -180 L10 -168 M8 -190 L16 -176" stroke="#FFF1B8" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="-18" cy="-104" r="6.4" fill="#2B2233"/><circle cx="18" cy="-104" r="6.4" fill="#2B2233"/><circle cx="-20" cy="-106" r="2.3" fill="#fff"/><circle cx="16" cy="-106" r="2.3" fill="#fff"/>
        <ellipse cx="0" cy="-80" rx="22" ry="17" fill="#FFE9F0"/>
        <circle cx="-7" cy="-82" r="2.4" fill="#D98AA8"/><circle cx="7" cy="-82" r="2.4" fill="#D98AA8"/>
        <path d="M-8 -74 Q0 -67 8 -74" stroke="#B0707F" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-32" cy="-90" rx="8" ry="5.5" fill="#FF9FBC" opacity=".45"/><ellipse cx="32" cy="-90" rx="8" ry="5.5" fill="#FF9FBC" opacity=".45"/>
      </g>`,
    koala: () => `${sombra(52, 9, 4)}
      <ellipse cx="-30" cy="-8" rx="20" ry="11" fill="#8E97A8"/><ellipse cx="30" cy="-8" rx="20" ry="11" fill="#8E97A8"/>
      <ellipse cx="0" cy="-58" rx="44" ry="52" fill="#9AA3B5"/>
      <ellipse cx="0" cy="-52" rx="27" ry="36" fill="#DDE2EC"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <circle cx="-44" cy="-140" r="24" fill="#9AA3B5"/><circle cx="44" cy="-140" r="24" fill="#9AA3B5"/>
        <circle cx="-44" cy="-140" r="14" fill="#F4D6DC"/><circle cx="44" cy="-140" r="14" fill="#F4D6DC"/>
        <ellipse cx="0" cy="-108" rx="48" ry="42" fill="#A7B0C1"/>
        <circle cx="-19" cy="-112" r="6.2" fill="#2B2233"/><circle cx="19" cy="-112" r="6.2" fill="#2B2233"/><circle cx="-21" cy="-114" r="2.2" fill="#fff"/><circle cx="17" cy="-114" r="2.2" fill="#fff"/>
        <ellipse cx="0" cy="-94" rx="14" ry="18" fill="#3B3445"/>
        <path d="M-7 -86 Q-2 -82 4 -86" stroke="#7E88A0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M0 -76 V-72 M0 -72 Q-8 -66 -12 -72 M0 -72 Q8 -66 12 -72" stroke="#5A4A5E" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-32" cy="-92" rx="8" ry="5.5" fill="#FF9FBC" opacity=".4"/><ellipse cx="32" cy="-92" rx="8" ry="5.5" fill="#FF9FBC" opacity=".4"/>
      </g>`,
    pinguino: () => `${sombra(48, 9, 4)}
      <ellipse cx="-24" cy="-6" rx="17" ry="8" fill="#FF9F43"/><ellipse cx="24" cy="-6" rx="17" ry="8" fill="#FF9F43"/>
      <path d="M-42 -80 Q-68 -56 -60 -22 Q-46 -28 -36 -44 Z" fill="#3B4A6B"/><path d="M42 -80 Q68 -56 60 -22 Q46 -28 36 -44 Z" fill="#3B4A6B"/>
      <ellipse cx="0" cy="-56" rx="44" ry="54" fill="#3B4A6B"/>
      <ellipse cx="0" cy="-50" rx="28" ry="40" fill="#FFFDF8"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <ellipse cx="0" cy="-108" rx="44" ry="40" fill="#3B4A6B"/>
        <ellipse cx="0" cy="-98" rx="32" ry="28" fill="#FFFDF8"/>
        <circle cx="-16" cy="-112" r="6.4" fill="#2B2233"/><circle cx="16" cy="-112" r="6.4" fill="#2B2233"/><circle cx="-18" cy="-114" r="2.3" fill="#fff"/><circle cx="14" cy="-114" r="2.3" fill="#fff"/>
        <path d="M-10 -98 L10 -98 L0 -84 Z" fill="#FF9F43" stroke="#E07C22" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="-30" cy="-92" rx="8" ry="5.5" fill="#FF9FBC" opacity=".4"/><ellipse cx="30" cy="-92" rx="8" ry="5.5" fill="#FF9FBC" opacity=".4"/>
      </g>
      <path d="M-36 -52 Q0 -40 36 -52 L38 -38 Q0 -26 -38 -38 Z" fill="#E8505B"/>
      <path d="M-38 -38 Q-46 -30 -38 -22 Q-32 -32 -34 -40 Z" fill="#E8505B"/>
      <path d="M-40 -36 L-44 -26 M-22 -32 L-24 -20 M0 -30 L0 -18 M22 -32 L24 -20 M40 -36 L44 -26" stroke="#FFD45C" stroke-width="4" stroke-linecap="round"/>`,
    erizo: () => `${sombra(56, 9, 4)}
      <ellipse cx="-22" cy="-4" rx="15" ry="8" fill="#F2B880"/><ellipse cx="22" cy="-4" rx="15" ry="8" fill="#F2B880"/>
      <path d="M-58 -8 Q-68 -46 -54 -72 L-48 -96 L-32 -80 L-24 -108 L-6 -88 L6 -114 L20 -90 L36 -108 L42 -84 L58 -94 L54 -66 Q68 -44 58 -8 Z" fill="#9A6440"/>
      <path d="M-38 -70 L-32 -80 L-24 -66 M-14 -80 L-6 -88 L2 -74 M14 -84 L20 -90 L30 -76 M40 -78 L42 -84 L52 -74" stroke="#7C4F32" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <ellipse cx="0" cy="-42" rx="40" ry="38" fill="#FFE3C2"/>
        <ellipse cx="0" cy="-32" rx="25" ry="23" fill="#FFF3E2" opacity=".7"/>
        <circle cx="-15" cy="-50" r="6.4" fill="#2B2233"/><circle cx="15" cy="-50" r="6.4" fill="#2B2233"/><circle cx="-17" cy="-52" r="2.3" fill="#fff"/><circle cx="13" cy="-52" r="2.3" fill="#fff"/>
        <ellipse cx="0" cy="-38" rx="13" ry="10" fill="#FFD3B0"/>
        <circle cx="0" cy="-42" r="6" fill="#3B2A2A"/><circle cx="-2" cy="-44" r="2" fill="#fff" opacity=".7"/>
        <path d="M0 -36 V-31 M0 -31 Q-7 -26 -11 -31 M0 -31 Q7 -26 11 -31" stroke="#7A4B3B" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <ellipse cx="-28" cy="-38" rx="8" ry="5.5" fill="#FF9FBC" opacity=".5"/><ellipse cx="28" cy="-38" rx="8" ry="5.5" fill="#FF9FBC" opacity=".5"/>
      </g>`,
    buho: () => `${sombra(46, 9, 4)}
      <path d="M-44 -96 L-58 -142 L-24 -120 Z" fill="#8A6242" stroke="#8A6242" stroke-width="6" stroke-linejoin="round"/>
      <path d="M44 -96 L58 -142 L24 -120 Z" fill="#8A6242" stroke="#8A6242" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="0" cy="-64" rx="48" ry="62" fill="#A6784E"/>
      <ellipse cx="-48" cy="-62" rx="16" ry="38" fill="#8A6242" transform="rotate(10 -48 -62)"/><ellipse cx="48" cy="-62" rx="16" ry="38" fill="#8A6242" transform="rotate(-10 48 -62)"/>
      <ellipse cx="0" cy="-56" rx="29" ry="40" fill="#FFE9CF"/>
      <path d="M-16 -50 q6 8 12 0 M-6 -38 q6 8 12 0 M-22 -30 q6 8 12 0 M8 -30 q6 8 12 0 M-12 -18 q6 8 12 0 M-4 -62 q6 8 12 0" stroke="#E0B98A" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <circle cx="-20" cy="-100" r="21" fill="#FFFDF8" stroke="#FFE08A" stroke-width="5"/><circle cx="20" cy="-100" r="21" fill="#FFFDF8" stroke="#FFE08A" stroke-width="5"/>
        <circle cx="-19" cy="-100" r="9.5" fill="#2B2233"/><circle cx="21" cy="-100" r="9.5" fill="#2B2233"/>
        <circle cx="-22" cy="-103" r="3.2" fill="#fff"/><circle cx="18" cy="-103" r="3.2" fill="#fff"/>
        <path d="M-9 -86 L9 -86 L0 -68 Z" fill="#FF9F43" stroke="#E07C22" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="-34" cy="-82" rx="7" ry="5" fill="#FF9FBC" opacity=".45"/><ellipse cx="34" cy="-82" rx="7" ry="5" fill="#FF9FBC" opacity=".45"/>
      </g>
      <ellipse cx="-14" cy="-5" rx="11" ry="6" fill="#FF9F43"/><ellipse cx="14" cy="-5" rx="11" ry="6" fill="#FF9F43"/>`,
    tortuga: () => `${sombra(60, 10, 4)}
      <ellipse cx="-46" cy="-6" rx="17" ry="9" fill="#8FD47E"/><ellipse cx="46" cy="-6" rx="17" ry="9" fill="#8FD47E"/>
      <path d="M-68 -32 Q-78 -94 -34 -118 Q0 -130 34 -118 Q78 -94 68 -32 Q0 -16 -68 -32 Z" fill="#57A44A"/>
      <path d="M-50 -58 Q-56 -90 -24 -104 Q0 -110 24 -104 Q56 -90 50 -58 Q0 -44 -50 -58 Z" fill="#74C365"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <ellipse cx="0" cy="-44" rx="34" ry="30" fill="#8FD47E"/>
        <ellipse cx="0" cy="-34" rx="22" ry="18" fill="#DFF3C8"/>
        <circle cx="-13" cy="-52" r="6.2" fill="#2B2233"/><circle cx="13" cy="-52" r="6.2" fill="#2B2233"/><circle cx="-15" cy="-54" r="2.2" fill="#fff"/><circle cx="11" cy="-54" r="2.2" fill="#fff"/>
        <path d="M-9 -39 Q0 -31 9 -39" stroke="#4E8A44" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-25" cy="-40" rx="7" ry="5" fill="#FF9FBC" opacity=".5"/><ellipse cx="25" cy="-40" rx="7" ry="5" fill="#FF9FBC" opacity=".5"/>
      </g>`,
    dragonBebe: () => `${sombra(52, 9, 4)}
      <path d="M30 -12 Q84 -10 96 -52 Q70 -40 44 -44 Z" fill="#FF8A5B"/>
      <path d="M88 -46 Q100 -58 94 -74 Q82 -62 88 -46 Z" fill="#FFC83D"/>
      <ellipse cx="-42" cy="-72" rx="22" ry="34" fill="#FFB37A" transform="rotate(-28 -42 -72)"/><ellipse cx="42" cy="-72" rx="22" ry="34" fill="#FFB37A" transform="rotate(28 42 -72)"/>
      <path d="M-52 -86 Q-64 -78 -58 -64 M52 -86 Q64 -78 58 -64" stroke="#FF7A45" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
      <ellipse cx="-26" cy="-8" rx="19" ry="10" fill="#FF8A5B"/><ellipse cx="26" cy="-8" rx="19" ry="10" fill="#FF8A5B"/>
      <path d="M-26 -2 h9 M-28 1 h9 M17 -2 h9 M19 1 h9" stroke="#FFF1B8" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="0" cy="-56" rx="46" ry="52" fill="#FF8A5B"/>
      <ellipse cx="0" cy="-50" rx="26" ry="34" fill="#FFE0C2"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <path d="M-28 -126 L-38 -164 L-10 -134 Z" fill="#FFF1B8" stroke="#E8CE86" stroke-width="3" stroke-linejoin="round"/>
        <path d="M28 -126 L38 -164 L10 -134 Z" fill="#FFF1B8" stroke="#E8CE86" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="0" cy="-104" rx="48" ry="42" fill="#FF9B6E"/>
        <ellipse cx="-19" cy="-110" rx="13" ry="15" fill="#FFFDF8"/><ellipse cx="19" cy="-110" rx="13" ry="15" fill="#FFFDF8"/>
        <circle cx="-18" cy="-108" r="7" fill="#2B2233"/><circle cx="20" cy="-108" r="7" fill="#2B2233"/><circle cx="-20" cy="-111" r="2.5" fill="#fff"/><circle cx="18" cy="-111" r="2.5" fill="#fff"/>
        <ellipse cx="0" cy="-86" rx="20" ry="14" fill="#FFE0C2"/>
        <circle cx="-6" cy="-90" r="2.4" fill="#C9623A"/><circle cx="6" cy="-90" r="2.4" fill="#C9623A"/>
        <path d="M-10 -80 Q0 -72 10 -80" stroke="#C9623A" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="-34" cy="-92" rx="8" ry="5.5" fill="#FF6B6B" opacity=".4"/><ellipse cx="34" cy="-92" rx="8" ry="5.5" fill="#FF6B6B" opacity=".4"/>
      </g>`,
    // ===== OBJETOS TEMÁTICOS DE LOS EDIFICIOS (Etapa 8) =====
    // --- escuela ---
    lockers: () => `${sombra(122, 12, 4)}
      <rect x="-116" y="-292" width="232" height="290" rx="14" fill="#9FD9D5"/><rect x="-116" y="-292" width="232" height="18" rx="9" fill="#C4ECE8"/>
      <rect x="-108" y="-276" width="70" height="268" rx="10" fill="#2EC4B6"/><rect x="-35" y="-276" width="70" height="268" rx="10" fill="#FFC83D"/><rect x="38" y="-276" width="70" height="268" rx="10" fill="#FF8FB8"/>
      <g fill="#FFF7E8" opacity=".55"><rect x="-96" y="-254" width="46" height="7" rx="3.5"/><rect x="-96" y="-240" width="46" height="7" rx="3.5"/><rect x="-96" y="-226" width="46" height="7" rx="3.5"/><rect x="-23" y="-254" width="46" height="7" rx="3.5"/><rect x="-23" y="-240" width="46" height="7" rx="3.5"/><rect x="-23" y="-226" width="46" height="7" rx="3.5"/><rect x="50" y="-254" width="46" height="7" rx="3.5"/><rect x="50" y="-240" width="46" height="7" rx="3.5"/><rect x="50" y="-226" width="46" height="7" rx="3.5"/></g>
      <rect x="-90" y="-200" width="34" height="26" rx="6" fill="#FFFDF8"/><rect x="-17" y="-200" width="34" height="26" rx="6" fill="#FFFDF8"/><rect x="56" y="-200" width="34" height="26" rx="6" fill="#FFFDF8"/>
      <text x="-73" y="-181" text-anchor="middle" font-size="17" font-weight="700" fill="#1B9A90">A</text><text x="0" y="-181" text-anchor="middle" font-size="17" font-weight="700" fill="#C9901C">B</text><text x="73" y="-181" text-anchor="middle" font-size="17" font-weight="700" fill="#D9548A">C</text>
      <circle cx="-46" cy="-120" r="7" fill="#FFF7E8"/><circle cx="27" cy="-120" r="7" fill="#FFF7E8"/><circle cx="100" cy="-120" r="7" fill="#FFF7E8"/>
      <rect x="-116" y="-14" width="232" height="14" rx="7" fill="#6FB6B1"/>`,
    mesaMaestra: () => `${sombra(114, 12, 4)}
      <rect x="-104" y="-96" width="208" height="84" rx="14" fill="#C98F55"/><rect x="-104" y="-110" width="208" height="26" rx="11" fill="#E8BC86"/>
      <rect x="-84" y="-80" width="70" height="48" rx="9" fill="#DBA56E"/><circle cx="-49" cy="-56" r="8" fill="#FFC83D"/><rect x="14" y="-80" width="70" height="48" rx="9" fill="#DBA56E"/><circle cx="49" cy="-56" r="8" fill="#FFC83D"/>
      <rect x="-112" y="-8" width="20" height="10" rx="5" fill="#A56C3A"/><rect x="92" y="-8" width="20" height="10" rx="5" fill="#A56C3A"/>
      <path d="M-34 -134 L34 -144 L38 -120 L-30 -110 Z" fill="#FFF3D9"/><text x="3" y="-123" text-anchor="middle" font-size="17" font-weight="700" fill="#B9834B">1.º A</text>
      <rect x="-100" y="-140" width="76" height="16" rx="6" fill="#5AB8F0"/><rect x="-92" y="-154" width="72" height="16" rx="6" fill="#FF8FB8"/>
      <circle cx="64" cy="-146" r="21" fill="#E8505B"/><path d="M64 -164 q4 -12 16 -12" stroke="#57A44A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M70 -172 q10 -2 14 5 q-10 5 -14 -5 Z" fill="#74C365"/><ellipse cx="57" cy="-154" rx="5" ry="3.4" fill="#fff" opacity=".8"/>
      <rect x="86" y="-140" width="34" height="30" rx="8" fill="#FFFDF8"/><path d="M120 -130 q14 2 0 12" fill="none" stroke="#FFFDF8" stroke-width="6"/>
      <path d="M60 -160 q6 -10 0 -18 M84 -160 q6 -10 0 -18" fill="none" stroke="#E3D9EA" stroke-width="5" stroke-linecap="round"/>`,
    abecedario: () => `<rect x="-156" y="-146" width="312" height="140" rx="18" fill="#FFFDF8"/><rect x="-148" y="-138" width="296" height="124" rx="12" fill="#FFF6E2"/>
      <text x="-104" y="-76" text-anchor="middle" font-size="54" font-weight="800" fill="#FF6B57">A</text><text x="-36" y="-76" text-anchor="middle" font-size="54" font-weight="800" fill="#FFC83D">B</text><text x="32" y="-76" text-anchor="middle" font-size="54" font-weight="800" fill="#2EC4B6">C</text><text x="100" y="-76" text-anchor="middle" font-size="54" font-weight="800" fill="#8A6BE0">D</text>
      ${E(-104, -34, 11, '#FFC83D')}${E(-36, -34, 11, '#FF8FB8')}${E(32, -34, 11, '#2EC4B6')}${E(100, -34, 11, '#8A6BE0')}
      <rect x="-150" y="-142" width="300" height="16" rx="8" fill="#FFD45C" opacity=".55"/>`,
    cuadernos: () => `${sombra(74, 10, 4)}
      <rect x="-66" y="-26" width="132" height="26" rx="8" fill="#5AB8F0"/><rect x="-58" y="-52" width="122" height="26" rx="8" fill="#FFC83D" transform="rotate(-3 -58 -52)"/><rect x="-62" y="-78" width="118" height="26" rx="8" fill="#FF8FB8" transform="rotate(4 -62 -78)"/><rect x="-56" y="-102" width="108" height="24" rx="8" fill="#74C365" transform="rotate(-2 -56 -102)"/>
      <g fill="#FFF7E8" opacity=".85"><rect x="-46" y="-20" width="44" height="6" rx="3"/><rect x="-40" y="-46" width="44" height="6" rx="3"/><rect x="-44" y="-72" width="40" height="6" rx="3"/><rect x="-40" y="-96" width="44" height="6" rx="3"/></g>
      <path d="M40 -100 l0 16 l9 -6 Z" fill="#E8505B"/>`,
    // --- hospital ---
    recepcion: () => `${sombra(128, 12, 4)}
      <rect x="-122" y="-94" width="244" height="86" rx="16" fill="#DDF3EE"/><rect x="-122" y="-70" width="244" height="14" fill="#BFE3DD" opacity=".7"/>
      <rect x="-126" y="-112" width="252" height="28" rx="13" fill="#FFFDF8"/>
      <rect x="-100" y="-78" width="64" height="48" rx="10" fill="#5AB8F0"/><path d="M-84 -58 h32 M-68 -72 v28" stroke="#FFF7E8" stroke-width="7" stroke-linecap="round"/>
      <rect x="-22" y="-88" width="58" height="38" rx="9" fill="#CFF1F3"/><path d="M-10 -68 h34 M-10 -58 h22" stroke="#57A8C9" stroke-width="5" stroke-linecap="round"/>
      <rect x="52" y="-88" width="46" height="28" rx="8" fill="#FF8FB8"/><path d="M62 -74 h26" stroke="#FFF7E8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="0" cy="-134" r="24" fill="#FF6B57"/><path d="M-11 -134 h22 M0 -145 v22" stroke="#FFF7E8" stroke-width="7" stroke-linecap="round"/>
      <rect x="-122" y="-16" width="244" height="14" rx="7" fill="#BFE3DD"/>`,
    sillaRuedas: () => `${sombra(72, 10, 4)}
      <circle cx="-10" cy="-50" r="46" fill="none" stroke="#8E97A8" stroke-width="11"/><circle cx="-10" cy="-50" r="9" fill="#8E97A8"/>
      <path d="M-10 -50 L-42 -24 M-10 -50 L22 -24 M-10 -50 V-94 M-10 -50 L28 -78" stroke="#B6BFCF" stroke-width="5" stroke-linecap="round"/>
      <circle cx="52" cy="-9" r="13" fill="#4A4460"/><circle cx="52" cy="-9" r="5" fill="#C9D0DC"/>
      <rect x="-42" y="-122" width="88" height="18" rx="9" fill="#5AB8F0"/><rect x="-46" y="-168" width="18" height="54" rx="9" fill="#5AB8F0"/><rect x="-46" y="-174" width="66" height="18" rx="9" fill="#3694CF"/>
      <path d="M36 -104 L46 -46" stroke="#9AA6BA" stroke-width="12" stroke-linecap="round"/>`,
    // --- super ---
    cartelSuper: () => `<rect x="-138" y="-106" width="276" height="100" rx="24" fill="#FF6B57"/><rect x="-130" y="-100" width="260" height="86" rx="18" fill="#FFFDF8"/>
      <text x="0" y="-40" text-anchor="middle" font-size="54" font-weight="800" fill="#E8503F">SÚPER</text>
      <circle cx="-102" cy="-58" r="11" fill="#FFC83D"/><circle cx="-100" cy="-61" r="4" fill="#FFF1B8"/><circle cx="102" cy="-58" r="11" fill="#74C365"/><circle cx="104" cy="-61" r="4" fill="#C4F0BA"/>`,
    freezer: () => `${sombra(106, 12, 4)}
      <rect x="-100" y="-86" width="200" height="80" rx="16" fill="#E9F6FB"/><rect x="-100" y="-58" width="200" height="18" fill="#5AB8F0" opacity=".25"/>
      <rect x="-104" y="-116" width="208" height="38" rx="16" fill="#FFFFFF"/><rect x="-92" y="-108" width="184" height="22" rx="9" fill="#CFF1F3"/>
      <circle cx="-62" cy="-108" r="11" fill="#FF8FB8"/><circle cx="-31" cy="-108" r="11" fill="#FFC83D"/><circle cx="0" cy="-108" r="11" fill="#8FD47E"/><circle cx="31" cy="-108" r="11" fill="#B9A2F2"/><circle cx="62" cy="-108" r="11" fill="#FF9F43"/>
      <rect x="-72" y="-42" width="34" height="16" rx="6" fill="#FF8FB8"/><rect x="-22" y="-42" width="46" height="16" rx="6" fill="#FFF7E8"/><rect x="42" y="-42" width="26" height="16" rx="6" fill="#FFC83D"/>
      <rect x="-88" y="-10" width="18" height="8" rx="4" fill="#9AA6BA"/><rect x="70" y="-10" width="18" height="8" rx="4" fill="#9AA6BA"/>`,
    // --- biblioteca ---
    sillonLectura: () => `${sombra(112, 12, 4)}
      <rect x="-104" y="-156" width="208" height="140" rx="36" fill="#E2A84A"/>
      <rect x="-122" y="-104" width="46" height="92" rx="22" fill="#C98E35"/><rect x="76" y="-104" width="46" height="92" rx="22" fill="#C98E35"/>
      <rect x="-84" y="-108" width="168" height="60" rx="24" fill="#F5C368"/>
      <rect x="-102" y="-50" width="204" height="46" rx="18" fill="#E2A84A"/>
      <rect x="-104" y="-14" width="26" height="14" rx="6" fill="#9C6A2C"/><rect x="78" y="-14" width="26" height="14" rx="6" fill="#9C6A2C"/>
      <path d="M-42 -112 L0 -130 L42 -112 L0 -94 Z" fill="#FFF7E8"/><path d="M0 -130 V-94" stroke="#D9CEC0" stroke-width="4"/>
      <path d="M-70 -30 L-80 -158" stroke="#9C6A2C" stroke-width="11" stroke-linecap="round"/><path d="M-80 -158 L-116 -142 L-106 -108 L-68 -122 Z" fill="#FFE08A"/>`,
    cartelSilencio: () => `<rect x="-92" y="-134" width="184" height="128" rx="22" fill="#8A6BE0"/><rect x="-84" y="-126" width="168" height="112" rx="14" fill="#FFFDF8"/>
      <text x="0" y="-62" text-anchor="middle" font-size="42" font-weight="800" fill="#6648BF">Shhh…</text>
      <path d="M-48 -100 q24 -18 48 0 q24 -18 48 0 v26 q-24 -14 -48 4 q-24 -18 -48 -4 Z" fill="#FFD45C"/>
      <text x="0" y="-28" text-anchor="middle" font-size="19" font-weight="600" fill="#9A7B55">Biblioteca</text>`,
    // --- comisaría ---
    mostradorPolicia: () => `${sombra(126, 12, 4)}
      <rect x="-120" y="-98" width="240" height="90" rx="16" fill="#3F6FB5"/><rect x="-124" y="-116" width="248" height="28" rx="13" fill="#F2F6FC"/>
      <rect x="-118" y="-74" width="236" height="14" fill="#2F5999"/>
      <rect x="-68" y="-56" width="136" height="34" rx="10" fill="#FFC83D"/><text x="0" y="-32" text-anchor="middle" font-size="20" font-weight="800" fill="#2E2545">GUARDIA</text>
      <rect x="-86" y="-146" width="46" height="30" rx="9" fill="#3B3350"/><path d="M-78 -140 v18 M-70 -140 v18 M-62 -140 v18" stroke="#9AA6BA" stroke-width="4" stroke-linecap="round"/>
      <rect x="-22" y="-140" width="60" height="26" rx="9" fill="#FFF7E8"/><path d="M-10 -127 h36" stroke="#C9D0DC" stroke-width="5" stroke-linecap="round"/>
      <path d="M54 -140 L86 -140 L82 -106 Q70 -96 58 -106 Z" fill="#FFC83D"/><circle cx="70" cy="-122" r="8" fill="#5AB8F0"/>
      <rect x="-120" y="-16" width="240" height="14" rx="7" fill="#2F5999"/>`,
    perroPolicia: () => `${sombra(54, 9, 4)}
      <path class="cola-gato" d="M32 -14 Q78 -8 70 -54" stroke="#C99A63" stroke-width="15" fill="none" stroke-linecap="round"/>
      <ellipse cx="-36" cy="-9" rx="17" ry="9" fill="#B9884F"/><ellipse cx="36" cy="-9" rx="17" ry="9" fill="#B9884F"/>
      <path d="M-36 2 Q-52 -34 -26 -62 Q0 -80 26 -62 Q52 -34 36 2 Z" fill="#C99A63"/>
      <ellipse cx="0" cy="-32" rx="22" ry="28" fill="#FFE9CF"/>
      <ellipse cx="-14" cy="-7" rx="11" ry="8" fill="#E7B77F"/><ellipse cx="14" cy="-7" rx="11" ry="8" fill="#E7B77F"/>
      <path d="M-17 -4 v4 M-11 -4 v4 M17 -4 v4 M11 -4 v4" stroke="#B9884F" stroke-width="2.6" stroke-linecap="round"/>
      <g class="anim-vaiven-suave" style="transform-origin:50% 100%">
        <path d="M-26 -118 C-60 -126 -76 -95 -67 -56 C-64 -43 -50 -42 -46 -54 C-41 -76 -39 -99 -29 -110 Z" fill="#8F6438"/>
        <path d="M26 -118 C60 -126 76 -95 67 -56 C64 -43 50 -42 46 -54 C41 -76 39 -99 29 -110 Z" fill="#8F6438"/>
        <path d="M-34 -111 Q-58 -108 -63 -78 M34 -111 Q58 -108 63 -78" stroke="#B9884F" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>
        <ellipse cx="0" cy="-86" rx="44" ry="38" fill="#C99A63"/>
        <path d="M-38 -114 Q0 -142 38 -114 Z" fill="#3F6FB5"/>
        <path d="M-38 -114 Q0 -142 38 -114 L35 -102 H-35 Z" fill="#3F6FB5"/>
        <path d="M-20 -118 Q0 -130 20 -118" stroke="#7AA6E8" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
        <rect x="-37" y="-104" width="74" height="13" rx="6.5" fill="#2F5999"/>
        <circle cx="0" cy="-106" r="6.2" fill="#FFC83D"/><circle cx="-2" cy="-108" r="2.2" fill="#FFF1B8"/>
        <ellipse cx="0" cy="-68" rx="23" ry="17" fill="#FFE9CF"/>
        <circle cx="-17" cy="-90" r="6.4" fill="#2B2233"/><circle cx="17" cy="-90" r="6.4" fill="#2B2233"/><circle cx="-19" cy="-92" r="2.4" fill="#fff"/><circle cx="15" cy="-92" r="2.4" fill="#fff"/>
        <path d="M-8 -78 Q0 -74 8 -78 Q5 -67 0 -67 Q-5 -67 -8 -78 Z" fill="#2B2233"/>
        <path d="M0 -67 V-60 M0 -60 Q-8 -54 -13 -60 M0 -60 Q8 -54 13 -60" stroke="#7A3B3B" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <path d="M4 -56 Q13 -38 2 -40 Q-5 -43 2 -51 Z" fill="#FF8FB8"/>
        <circle cx="-30" cy="-72" r="7" fill="#FF9FBC" opacity=".45"/><circle cx="30" cy="-72" r="7" fill="#FF9FBC" opacity=".45"/>
      </g>`,

    // --- banco ---
    columnas: () => `${sombra(80, 12, 4)}
      <rect x="-70" y="-26" width="140" height="24" rx="10" fill="#E3D0AE"/><rect x="-58" y="-42" width="116" height="18" rx="8" fill="#F3E7CC"/>
      <rect x="-38" y="-282" width="76" height="242" fill="#FBF4E4"/><rect x="-38" y="-282" width="22" height="242" fill="#FFFDF7" opacity=".8"/><rect x="16" y="-282" width="22" height="242" fill="#EADCC0" opacity=".7"/>
      <path d="M-20 -276 V-46 M2 -276 V-46" stroke="#E9DCC2" stroke-width="6" stroke-linecap="round"/>
      <rect x="-66" y="-300" width="132" height="20" rx="9" fill="#F3E7CC"/>
      <path d="M-72 -300 Q-90 -312 -82 -326 Q-66 -330 -60 -316 Q-54 -304 -68 -300 Z" fill="#E7C471"/><path d="M72 -300 Q90 -312 82 -326 Q66 -330 60 -316 Q54 -304 68 -300 Z" fill="#E7C471"/>
      <rect x="-64" y="-318" width="128" height="20" rx="10" fill="#E7C471"/><rect x="-72" y="-334" width="144" height="16" rx="8" fill="#D9B25A"/>`,
    cartelBanco: () => `<rect x="-134" y="-106" width="268" height="100" rx="24" fill="#D9B25A"/><rect x="-126" y="-100" width="252" height="86" rx="18" fill="#FFF9EC"/>
      <text x="16" y="-40" text-anchor="middle" font-size="52" font-weight="800" fill="#B8862B">BANCO</text>
      <circle cx="-88" cy="-58" r="24" fill="#FFC83D"/><text x="-88" y="-47" text-anchor="middle" font-size="32" font-weight="800" fill="#B8862B">$</text>`,
    // --- gasolinera ---
    aireAgua: () => `${sombra(60, 10, 4)}
      <rect x="-42" y="-18" width="84" height="16" rx="7" fill="#8E99A8"/>
      <rect x="-34" y="-192" width="68" height="178" rx="14" fill="#4E8CF0"/><rect x="-34" y="-192" width="22" height="178" rx="10" fill="#7FB0F7" opacity=".8"/>
      <rect x="-26" y="-178" width="52" height="46" rx="9" fill="#FFFDF8"/><circle cx="0" cy="-155" r="15" fill="#CFF1F3"/><path d="M0 -155 L9 -164" stroke="#E8505B" stroke-width="4" stroke-linecap="round"/>
      <text x="0" y="-106" text-anchor="middle" font-size="18" font-weight="800" fill="#FFFDF8">AIRE</text><text x="0" y="-84" text-anchor="middle" font-size="16" font-weight="800" fill="#FFE08A">AGUA</text>
      <path d="M34 -152 Q86 -142 76 -78 Q70 -50 84 -26" fill="none" stroke="#2E2545" stroke-width="9" stroke-linecap="round"/><circle cx="84" cy="-22" r="9" fill="#FFC83D"/>`,
    cartelPrecios: () => `<rect x="-128" y="-116" width="256" height="110" rx="18" fill="#FFD23F"/><rect x="-120" y="-110" width="240" height="98" rx="12" fill="#2F3A4A"/>
      <text x="-86" y="-78" font-size="23" font-weight="700" fill="#FFE08A">SÚPER</text><text x="96" y="-78" text-anchor="end" font-size="25" font-weight="800" fill="#FFFDF8">$ 950</text>
      <text x="-86" y="-44" font-size="22" font-weight="700" fill="#FF8FB8">PREMIUM</text><text x="96" y="-44" text-anchor="end" font-size="25" font-weight="800" fill="#FFFDF8">$ 1150</text>
      <text x="-86" y="-14" font-size="20" font-weight="700" fill="#8FD7F2">GNC</text><text x="96" y="-14" text-anchor="end" font-size="22" font-weight="800" fill="#FFFDF8">$ 620</text>`,
    // --- minimercado ---
    cartelMini: () => `<rect x="-134" y="-106" width="268" height="100" rx="24" fill="#57A44A"/><rect x="-126" y="-100" width="252" height="86" rx="18" fill="#FFFDF8"/>
      <text x="0" y="-72" text-anchor="middle" font-size="22" font-weight="700" fill="#FF9F43">MINI</text><text x="0" y="-30" text-anchor="middle" font-size="42" font-weight="800" fill="#3E8A33">MERCADO</text>`,
    cajonVerdurasMini: () => `${sombra(96, 11, 4)}
      <ellipse cx="-52" cy="-98" rx="28" ry="24" fill="#74C365"/><path d="M-68 -102 q16 -16 32 0" stroke="#57A44A" stroke-width="5" fill="none"/>
      <ellipse cx="0" cy="-104" rx="30" ry="26" fill="#8FD47E"/><path d="M-14 -106 q14 -14 28 0" stroke="#57A44A" stroke-width="5" fill="none"/>
      <circle cx="46" cy="-94" r="20" fill="#E8505B"/><circle cx="24" cy="-84" r="16" fill="#FF6B57"/><path d="M36 -110 q4 -10 12 -10" stroke="#57A44A" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-78 -86 L-94 -116 L-70 -104 Z M-70 -82 L-58 -114 L-46 -92 Z" fill="#FF9F43"/>
      <rect x="-92" y="-86" width="184" height="78" rx="14" fill="#D9A66B"/><rect x="-92" y="-86" width="184" height="18" rx="9" fill="#E8BC86"/>
      <path d="M-78 -44 H78 M-78 -24 H78" stroke="#B9834B" stroke-width="5" opacity=".7"/>`,
    // --- almacén ---
    estanteConservas: () => `${sombra(118, 12, 4)}
      <rect x="-112" y="-222" width="224" height="218" rx="14" fill="#B67C46"/>
      <rect x="-102" y="-212" width="204" height="60" rx="8" fill="#8F5C2F"/><rect x="-102" y="-144" width="204" height="60" rx="8" fill="#8F5C2F"/><rect x="-102" y="-76" width="204" height="62" rx="8" fill="#8F5C2F"/>
      ${[[-80, '#E8505B'], [-50, '#FFC83D'], [-20, '#74C365'], [10, '#FF8FB8'], [40, '#5AB8F0'], [70, '#FF9F43']].map(j => `<rect x="${j[0] - 11}" y="-198" width="22" height="40" rx="7" fill="${j[1]}"/><rect x="${j[0] - 8}" y="-204" width="16" height="9" rx="4" fill="#FFF7E8"/>`).join('')}
      ${[[-78, '#FFC83D'], [-46, '#E8505B'], [-14, '#B9A2F2'], [18, '#74C365'], [50, '#FF8FB8'], [78, '#FF9F43']].map(j => `<rect x="${j[0] - 11}" y="-132" width="22" height="40" rx="7" fill="${j[1]}"/><rect x="${j[0] - 8}" y="-138" width="16" height="9" rx="4" fill="#FFF7E8"/>`).join('')}
      ${[[-80, '#74C365'], [-50, '#5AB8F0'], [-18, '#E8505B'], [14, '#FFC83D'], [46, '#B9A2F2'], [76, '#FF8FB8']].map(j => `<rect x="${j[0] - 12}" y="-64" width="24" height="44" rx="8" fill="${j[1]}"/><rect x="${j[0] - 9}" y="-70" width="18" height="10" rx="4" fill="#FFF7E8"/>`).join('')}`,
    ristras: () => `<path d="M-64 -230 V-206 M54 -230 V-192" stroke="#8F5C2F" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="-64" cy="-188" rx="23" ry="21" fill="#FFF7E8"/><ellipse cx="-64" cy="-152" rx="20" ry="19" fill="#F3E7D2"/><ellipse cx="-64" cy="-120" rx="17" ry="17" fill="#FFF7E8"/><ellipse cx="-64" cy="-92" rx="14" ry="15" fill="#F3E7D2"/>
      <path d="M-78 -170 q14 10 28 0 M-76 -136 q12 10 24 0" stroke="#D9C7AC" stroke-width="4" fill="none"/>
      <ellipse cx="54" cy="-172" rx="17" ry="25" fill="#E8505B" transform="rotate(18 54 -172)"/><ellipse cx="42" cy="-140" rx="16" ry="23" fill="#FF6B57" transform="rotate(-14 42 -140)"/><ellipse cx="62" cy="-112" rx="15" ry="22" fill="#E8505B" transform="rotate(16 62 -112)"/><ellipse cx="46" cy="-84" rx="13" ry="19" fill="#FF6B57" transform="rotate(-10 46 -84)"/>
      <path d="M54 -196 q6 -10 16 -8" stroke="#57A44A" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    // --- centro comercial ---
    cartelCine: () => `<rect x="-138" y="-126" width="276" height="120" rx="22" fill="#8A6BE0"/><rect x="-128" y="-116" width="256" height="100" rx="14" fill="#2E2545"/>
      <text x="0" y="-50" text-anchor="middle" font-size="58" font-weight="800" fill="#FFE08A">CINE</text>
      ${[-116, -86, -56, -26, 4, 34, 64, 94, 116].map(x => `<circle cx="${x}" cy="-108" r="5" fill="#FFE08A"/>`).join('')}${[-116, -86, -56, -26, 4, 34, 64, 94, 116].map(x => `<circle cx="${x}" cy="-24" r="5" fill="#FF8FB8"/>`).join('')}
      ${E(-98, -58, 13, '#FFC83D')}${E(98, -58, 13, '#FFC83D')}`,
    cafeteria: () => `${sombra(126, 12, 4)}
      <rect x="-118" y="-98" width="236" height="90" rx="16" fill="#E7B78A"/><rect x="-118" y="-62" width="236" height="14" fill="#C98F55" opacity=".7"/>
      <rect x="-122" y="-116" width="244" height="26" rx="12" fill="#FFF7E8"/>
      <rect x="-122" y="-164" width="244" height="50" rx="10" fill="#FF6B57"/><rect x="-88" y="-164" width="28" height="50" fill="#FFF7E8"/><rect x="-32" y="-164" width="28" height="50" fill="#FFF7E8"/><rect x="24" y="-164" width="28" height="50" fill="#FFF7E8"/><rect x="80" y="-164" width="28" height="50" fill="#FFF7E8"/>
      <circle cx="-70" cy="-46" r="17" fill="#FFFDF8"/><path d="M-53 -52 q13 2 0 12" fill="none" stroke="#FFFDF8" stroke-width="6"/><ellipse cx="-70" cy="-60" rx="15" ry="5" fill="#8F5C2F"/>
      <circle cx="-10" cy="-44" r="16" fill="#FFC83D"/><circle cx="-10" cy="-44" r="6" fill="#E8505B"/>
      <rect x="34" y="-66" width="60" height="36" rx="9" fill="#FFFDF8"/><text x="64" y="-41" text-anchor="middle" font-size="21" font-weight="800" fill="#E8505B">CAFÉ</text>`,
    // --- tienda de ropa ---
    probador: () => `${sombra(116, 12, 4)}
      <rect x="-108" y="-312" width="216" height="308" rx="18" fill="#C98F7A"/><rect x="-96" y="-300" width="192" height="290" rx="12" fill="#7A5446"/>
      <rect x="-96" y="-300" width="192" height="40" rx="12" fill="#E36C98"/><text x="0" y="-273" text-anchor="middle" font-size="23" font-weight="800" fill="#FFFDF8">PROBADOR</text>
      <rect x="-52" y="-256" width="118" height="244" rx="10" fill="#FF8FB8"/>
      <path d="M-30 -256 V-14 M-4 -256 V-14 M22 -256 V-14 M48 -256 V-14" stroke="#E36C98" stroke-width="6" opacity=".8"/>
      <circle cx="-40" cy="-134" r="8" fill="#FFE08A"/><rect x="-26" y="-258" width="92" height="10" rx="5" fill="#FFC83D"/>`,
    estanteBolsos: () => `${sombra(112, 12, 4)}
      <rect x="-106" y="-222" width="212" height="218" rx="16" fill="#FFF1F6"/>
      <rect x="-96" y="-208" width="192" height="58" rx="9" fill="#FFE0EC"/><rect x="-96" y="-142" width="192" height="58" rx="9" fill="#FFE0EC"/><rect x="-96" y="-76" width="192" height="60" rx="9" fill="#FFE0EC"/>
      ${[[-62, '#E8505B'], [-6, '#FFC83D'], [50, '#8A6BE0']].map(j => `<rect x="${j[0] - 24}" y="-192" width="48" height="38" rx="11" fill="${j[1]}"/><path d="M${j[0] - 12} -192 q12 -20 24 0" stroke="${j[1]}" stroke-width="6" fill="none"/><circle cx="${j[0]}" cy="-174" r="4.5" fill="#FFF7E8"/>`).join('')}
      ${[[-58, '#5AB8F0'], [-4, '#FF8FB8'], [52, '#2EC4B6']].map(j => `<rect x="${j[0] - 26}" y="-126" width="52" height="38" rx="11" fill="${j[1]}"/><path d="M${j[0] - 13} -126 q13 -20 26 0" stroke="${j[1]}" stroke-width="6" fill="none"/><rect x="${j[0] - 9}" y="-112" width="18" height="11" rx="4" fill="#FFF7E8" opacity=".75"/>`).join('')}
      ${[[-60, '#FF9F43'], [-2, '#74C365'], [54, '#FF6B57']].map(j => `<ellipse cx="${j[0]}" cy="-44" rx="24" ry="27" fill="${j[1]}"/><path d="M${j[0] - 12} -62 q12 -16 24 0" stroke="${j[1]}" stroke-width="6" fill="none"/><circle cx="${j[0]}" cy="-44" r="7" fill="#FFF7E8" opacity=".75"/>`).join('')}`,
    // --- comida rápida ---
    vitrinaPostres: () => `${sombra(100, 12, 4)}
      <rect x="-94" y="-18" width="188" height="16" rx="7" fill="#E8505B"/>
      <rect x="-90" y="-216" width="180" height="200" rx="18" fill="#EAF6FB"/><rect x="-86" y="-212" width="70" height="160" rx="14" fill="#fff" opacity=".55"/>
      <rect x="-90" y="-126" width="180" height="10" rx="5" fill="#FFFDF8"/><rect x="-90" y="-60" width="180" height="10" rx="5" fill="#FFFDF8"/>
      <rect x="-72" y="-190" width="58" height="58" rx="10" fill="#FF8FB8"/><path d="M-72 -160 h58" stroke="#FFF7E8" stroke-width="8"/><circle cx="-43" cy="-194" r="9" fill="#E8505B"/>
      <circle cx="26" cy="-160" r="26" fill="#D9A66B"/><circle cx="26" cy="-160" r="12" fill="#FF8FB8"/><circle cx="46" cy="-172" r="4" fill="#FFF7E8"/><circle cx="14" cy="-174" r="4" fill="#FFF7E8"/><circle cx="36" cy="-146" r="4" fill="#FFC83D"/>
      <circle cx="-48" cy="-94" r="20" fill="#FFC83D"/><circle cx="-48" cy="-94" r="7" fill="#8A6BE0"/><circle cx="4" cy="-90" r="20" fill="#FF8FB8"/><circle cx="4" cy="-90" r="7" fill="#FFC83D"/><circle cx="54" cy="-96" r="21" fill="#8A5A3C"/><circle cx="54" cy="-96" r="8" fill="#FF8FB8"/>
      <path d="M-74 -34 L-42 -58 L-10 -34 Z" fill="#FFE9CF"/><rect x="-74" y="-36" width="64" height="22" rx="6" fill="#FFC83D"/><rect x="8" y="-36" width="56" height="20" rx="5" fill="#FF8FB8"/><path d="M8 -26 h56" stroke="#FFF7E8" stroke-width="6"/>
      <rect x="-98" y="-224" width="196" height="14" rx="7" fill="#E8505B"/>`,
    letreroAbierto: () => `<rect x="-86" y="-104" width="172" height="98" rx="20" fill="#2E2545"/><rect x="-78" y="-96" width="156" height="82" rx="13" fill="none" stroke="#FF6B57" stroke-width="5"/>
      <text x="0" y="-42" text-anchor="middle" font-size="34" font-weight="800" fill="#FFE08A">ABIERTO</text>
      ${[-66, -38, -10, 18, 46, 66].map(x => `<circle cx="${x}" cy="-88" r="4" fill="#FFE08A"/>`).join('')}
      ${K(-58, -24, 9, '#FF6B57')}${K(58, -24, 9, '#FF6B57')}`,
  };

  // ---------------------------------------------------------------- partes delanteras de los asientos
  // Cuando un personaje se sienta, estas partes se vuelven a dibujar encima suyo: así queda "dentro" de la silla
  // (el respaldo y las patas quedan detrás y el frente del asiento lo tapa un poco por delante).
  const ARTE_FRENTE = {
    silla: () => `<rect x="-72" y="-120" width="144" height="46" rx="20" fill="#E36C98"/><rect x="-72" y="-128" width="144" height="44" rx="20" fill="#FF8FB8"/><rect x="-54" y="-116" width="108" height="26" rx="13" fill="#FFB6D2"/>`,
    pupitre: () => `<rect x="-72" y="-118" width="144" height="22" rx="9" fill="#C9965C"/><rect x="-72" y="-126" width="144" height="22" rx="9" fill="#E7B07A"/>
      <rect x="-58" y="-104" width="116" height="44" rx="10" fill="#B98A55"/><rect x="-52" y="-98" width="104" height="32" rx="8" fill="#D9A76C"/><circle cx="0" cy="-82" r="6" fill="#FFF7E8"/>
      <rect x="-66" y="-108" width="22" height="14" rx="5" fill="#FF6B57"/><path d="M-64 -112 L-52 -100" stroke="#FFF7E8" stroke-width="4" stroke-linecap="round"/>
      <rect x="-66" y="-82" width="12" height="84" rx="6" fill="#C9965C"/><rect x="54" y="-82" width="12" height="84" rx="6" fill="#C9965C"/>`,
    sillasEspera: () => `<rect x="-88" y="-70" width="80" height="22" rx="10" fill="#3694CF"/><rect x="8" y="-70" width="80" height="22" rx="10" fill="#3694CF"/>`,
    sillasBanco: () => `<rect x="-88" y="-70" width="80" height="22" rx="10" fill="#2E8B7E"/><rect x="8" y="-70" width="80" height="22" rx="10" fill="#2E8B7E"/>`,
    bancaPlaza: () => `<rect x="-104" y="-64" width="100" height="22" rx="10" fill="#6648BF"/><rect x="4" y="-64" width="100" height="22" rx="10" fill="#6648BF"/>`,
    banqueta: () => `<ellipse cx="0" cy="-88" rx="44" ry="14" fill="#C8432F"/><ellipse cx="0" cy="-98" rx="44" ry="14" fill="#FF6B57"/><ellipse cx="0" cy="-100" rx="28" ry="7" fill="#FF8B7B" opacity=".8"/>`,
    puff: () => `<ellipse cx="0" cy="-56" rx="44" ry="22" fill="#FFB6D2"/><path d="M-40 -52 Q0 -72 40 -52" stroke="#FFD3E3" stroke-width="6" fill="none" stroke-linecap="round"/>${A.estrella(-22, -62, 9, '#FFF7E8')}${A.estrella(24, -48, 8, '#FFF7E8')}`,
  };


  // ---------------------------------------------------------------- definiciones
  const D = (id, nombre, pack, ancho, alto, capa, extra = {}) => Object.assign({ id, nombre, pack, ancho, alto, capa, esc: 1, uso: null, accion: null, arte: ARTE[id] || (() => ''), frente: ARTE_FRENTE[id] || null }, extra);
  const LISTA = [
    // muebles
    D('sofa', 'Sillón', 'muebles', 540, 300, 'piso', { uso: { tipo: 'sentar', n: 2, sep: 204, dx: 0, dy: -102 } }),
    D('cama', 'Cama', 'muebles', 400, 292, 'piso', { uso: { tipo: 'acostar', dx: -62, dy: -148, esc: 0.7 } }),
    D('mesaGalletas', 'Mesa de galletas', 'muebles', 230, 150, 'piso', { accion: 'galletas' }),
    D('mesa', 'Mesa ratona', 'muebles', 230, 130, 'piso'),
    D('silla', 'Silla', 'muebles', 150, 250, 'piso', { uso: { tipo: 'sentar', n: 1, dx: 0, dy: -114, esc: 0.78 } }),
    D('sillon', 'Sillón chico', 'muebles', 220, 230, 'piso', { uso: { tipo: 'sentar', n: 1, dx: 0, dy: -100 } }),
    D('tele', 'Tele con mueble', 'muebles', 340, 530, 'piso', { accion: 'tv' }),
    D('ascensor', 'Ascensor', 'muebles', 280, 482, 'piso', { accion: 'ascensor' }),
    D('puerta', 'Puerta al patio', 'muebles', 140, 300, 'piso', { accion: 'puerta' }),
    D('nevera', 'Heladera', 'muebles', 180, 345, 'piso', { accion: 'nevera' }),
    D('cocina', 'Cocina', 'muebles', 215, 342, 'piso', { accion: 'cocina' }),
    D('lampara', 'Lámpara', 'muebles', 200, 400, 'piso', { accion: 'lampara' }),
    D('planta', 'Planta con flores', 'muebles', 130, 220, 'piso', { accion: 'planta' }),
    D('radio', 'Radio', 'muebles', 140, 120, 'piso', { accion: 'radio' }),
    D('estante', 'Estante', 'muebles', 280, 110, 'pared'),
    D('alfombra', 'Alfombra', 'muebles', 940, 200, 'alfombra'),
    D('ventana', 'Ventana', 'muebles', 400, 392, 'pared'),
    // navidad
    D('arbol', 'Árbol de Navidad', 'navidad', 240, 380, 'piso', { accion: 'arbol' }),
    D('chimenea', 'Chimenea', 'navidad', 340, 316, 'piso', { accion: 'chimenea' }),
    D('santa', 'Papá Noel', 'navidad', 140, 260, 'piso', { accion: 'santa' }),
    D('munecoNieve', 'Muñeco de nieve', 'navidad', 190, 296, 'piso', { accion: 'nieve' }),
    D('regalos', 'Regalos', 'navidad', 230, 172, 'piso', { accion: 'regalo' }),
    D('trineo', 'Trineo', 'navidad', 280, 180, 'piso'),
    D('coronaNav', 'Corona navideña', 'navidad', 160, 190, 'pared', { accion: 'luces' }),
    D('guirnalda', 'Guirnalda de luces', 'navidad', 440, 130, 'pared', { accion: 'luces' }),
    // halloween
    D('calabaza', 'Calabaza', 'halloween', 170, 140, 'piso', { accion: 'calabaza' }),
    D('fantasma', 'Fantasma', 'halloween', 150, 180, 'piso', { accion: 'fantasma' }),
    D('tumba', 'Lápida', 'halloween', 150, 185, 'piso'),
    D('escoba', 'Escoba mágica', 'halloween', 110, 262, 'piso', { accion: 'magia' }),
    D('gatoNegro', 'Gato negro', 'halloween', 130, 132, 'piso', { accion: 'gatoNegro' }),
    D('telarana', 'Telaraña', 'halloween', 230, 250, 'pared', { accion: 'arana' }),
    D('caldero', 'Caldero mágico', 'halloween', 180, 172, 'piso', { accion: 'caldero' }),
    D('monstruo', 'Monstruo', 'halloween', 140, 214, 'piso', { accion: 'monstruo' }),
    // mascotas
    D('casitaPerro', 'Casita de perro', 'mascotas', 250, 248, 'piso'),
    D('perrito', 'Perrito', 'mascotas', 140, 132, 'piso', { accion: 'perrito' }),
    D('gatito', 'Gatito', 'mascotas', 120, 136, 'piso', { accion: 'gatito', esc: 0.9 }),
    D('conejito', 'Conejito', 'mascotas', 120, 190, 'piso', { accion: 'conejo' }),
    D('pecera', 'Pecera', 'mascotas', 140, 202, 'piso', { accion: 'pecera' }),
    D('rascador', 'Rascador', 'mascotas', 170, 332, 'piso'),
    D('camaMascota', 'Cama de mascota', 'mascotas', 212, 62, 'piso'),
    D('comedero', 'Comedero', 'mascotas', 190, 74, 'piso', { accion: 'comedero' }),
    // mascotas nuevas (se canjean en la Tienda de Estrellas)
    D('panda', 'Panda', 'mascotas', 150, 180, 'piso', { accion: 'panda' }),
    D('zorro', 'Zorro', 'mascotas', 160, 176, 'piso', { accion: 'zorro' }),
    D('dinoBebe', 'Dino bebé', 'mascotas', 156, 176, 'piso', { accion: 'dinoBebe' }),
    D('unicornio', 'Unicornio', 'mascotas', 150, 216, 'piso', { accion: 'unicornio' }),
    D('koala', 'Koala', 'mascotas', 150, 180, 'piso', { accion: 'koala' }),
    D('pinguino', 'Pingüino', 'mascotas', 140, 166, 'piso', { accion: 'pinguino' }),
    D('erizo', 'Erizo', 'mascotas', 136, 124, 'piso', { accion: 'erizo' }),
    D('buho', 'Búho', 'mascotas', 132, 150, 'piso', { accion: 'buho' }),
    D('tortuga', 'Tortuga', 'mascotas', 150, 140, 'piso', { accion: 'tortuga' }),
    D('dragonBebe', 'Dragón bebé', 'mascotas', 150, 176, 'piso', { accion: 'dragonBebe' }),
    // fiesta
    D('torta', 'Torta', 'fiesta', 190, 244, 'piso', { accion: 'torta' }),
    D('globos', 'Globos', 'fiesta', 180, 276, 'piso', { accion: 'globos' }),
    D('pinata', 'Piñata', 'fiesta', 200, 256, 'piso', { accion: 'pinata' }),
    D('banderines', 'Banderines', 'fiesta', 440, 160, 'pared', { accion: 'luces' }),
    D('parlante', 'Parlante', 'fiesta', 140, 240, 'piso', { accion: 'radio' }),
    // patio
    D('hamaca', 'Hamaca', 'patio', 320, 232, 'piso', { uso: { tipo: 'hamaca', dx: 0, dy: -104, esc: 0.6, balanceo: { amp: 5, pivot: -64, dur: 2.8 } } }),
    D('pileta', 'Pileta', 'patio', 360, 160, 'piso', { accion: 'pileta' }),
    D('parrilla', 'Parrilla', 'patio', 220, 242, 'piso', { accion: 'parrilla' }),
    D('mesaJardin', 'Mesa con sombrilla', 'patio', 300, 340, 'piso'),
    D('reposera', 'Reposera', 'patio', 230, 170, 'piso', { uso: { tipo: 'acostar', flip: true, dx: 40, dy: -78, esc: 0.48 } }),
    D('columpio', 'Columpio', 'patio', 240, 340, 'piso', { accion: 'columpio', uso: { tipo: 'hamaca', dx: 0, dy: -128, esc: 0.7, balanceo: { amp: 6, pivot: -176, dur: 2.4 } } }),
    D('farol', 'Farol de jardín', 'patio', 90, 412, 'piso', { accion: 'farol' }),
    D('hamburguesa', 'Hamburguesa', 'fiesta', 92, 88, 'piso'),
    D('refresco', 'Refresco', 'fiesta', 74, 164, 'piso'),
    D('pizarron', 'Pizarrón', 'escuela', 390, 244, 'pared'),
    D('cartelera', 'Cartelera', 'escuela', 310, 206, 'pared'),
    D('reloj', 'Reloj', 'escuela', 124, 144, 'pared'),
    D('pupitre', 'Pupitre', 'escuela', 150, 204, 'piso', { uso: { tipo: 'sentar', dx: 0, dy: -100, esc: 0.72 } }),
    D('globo', 'Globo terráqueo', 'escuela', 124, 200, 'piso'),
    D('libros', 'Pila de libros', 'escuela', 136, 102, 'piso'),
    D('mochila', 'Mochila', 'escuela', 110, 160, 'piso'),
    // hospital
    D('cruz', 'Cruz de hospital', 'hospital', 124, 132, 'pared'),
    D('botiquin', 'Botiquín', 'hospital', 150, 166, 'pared'),
    D('camilla', 'Camilla', 'hospital', 200, 118, 'piso', { uso: { tipo: 'acostar', flip: true, dx: 32, dy: -84, esc: 0.52 } }),
    D('sillasEspera', 'Sillas de espera', 'hospital', 200, 166, 'piso', { uso: { tipo: 'sentar', n: 2, sep: 96, dx: 0, dy: -64, esc: 0.68 } }),
    D('mesitaBotiquin', 'Mesita con remedios', 'hospital', 170, 130, 'piso'),
    D('osito', 'Osito de peluche', 'hospital', 100, 150, 'piso'),
    // supermercado
    D('gondola', 'Góndola', 'super', 230, 210, 'piso'),
    D('caja', 'Caja registradora', 'super', 190, 176, 'piso'),
    D('carrito', 'Changuito', 'super', 140, 160, 'piso'),
    D('frutas', 'Exhibidor de frutas', 'super', 200, 140, 'piso'),
    D('heladeraBebidas', 'Heladera de bebidas', 'super', 174, 280, 'piso'),
    D('canasta', 'Canasta', 'super', 110, 136, 'piso'),
    D('cuadroLibro', 'Cuadro de libro', 'biblioteca', 200, 140, 'pared'),
    D('librero', 'Librero', 'biblioteca', 224, 250, 'piso'),
    D('mostradorPrestamo', 'Mostrador de préstamo', 'biblioteca', 216, 190, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -52 } }),
    D('mesaLectura', 'Mesa de lectura', 'biblioteca', 220, 170, 'piso'),
    D('puff', 'Puff', 'biblioteca', 132, 96, 'piso', { uso: { tipo: 'sentar', n: 1, dx: 0, dy: -62, esc: 0.7 } }),
    D('escudo', 'Escudo policial', 'policia', 156, 160, 'pared'),
    D('celda', 'Celda', 'policia', 212, 154, 'pared'),
    D('escritorioPoli', 'Escritorio policial', 'policia', 200, 196, 'piso', { uso: { tipo: 'sentar', capa: 'atras', dx: 0, dy: -102, esc: 0.72 } }),
    D('patrulla', 'Patrulla', 'policia', 220, 176, 'piso'),
    // banco
    D('mostradorBanco', 'Mostrador del banco', 'banco', 230, 200, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -58 } }),
    D('cajero', 'Cajero automático', 'banco', 140, 290, 'piso', { accion: null }),
    D('boveda', 'Bóveda', 'banco', 220, 250, 'piso'),
    D('escritorioBanco', 'Escritorio del banco', 'banco', 210, 210, 'piso', { uso: { tipo: 'sentar', capa: 'atras', dx: 0, dy: -102, esc: 0.72 } }),
    D('sillasBanco', 'Sillas de espera', 'banco', 200, 166, 'piso', { uso: { tipo: 'sentar', n: 2, sep: 96, dx: 0, dy: -64, esc: 0.68 } }),
    D('cartelDinero', 'Cuadro de moneda', 'banco', 140, 140, 'pared'),
    D('monedas', 'Pila de monedas', 'banco', 130, 110, 'piso'),
    // gasolinera
    D('surtidor', 'Surtidor de nafta', 'gasolinera', 150, 310, 'piso'),
    D('bidones', 'Bidones', 'gasolinera', 140, 135, 'piso'),
    D('estanteAceite', 'Estante de aceites', 'gasolinera', 230, 225, 'piso'),
    D('cajaGas', 'Caja de la gasolinera', 'gasolinera', 190, 176, 'piso'),
    D('cartelNafta', 'Cartel de nafta', 'gasolinera', 170, 148, 'pared'),
    D('cubiertas', 'Pila de cubiertas', 'gasolinera', 150, 130, 'piso'),
    // minimercado
    D('gondolaMini', 'Góndola chica', 'minimercado', 200, 190, 'piso'),
    D('exhibidorPan', 'Exhibidor de pan', 'minimercado', 190, 180, 'piso'),
    D('heladeraMini', 'Heladera de lácteos', 'minimercado', 174, 280, 'piso'),
    D('cajaMini', 'Caja del minimercado', 'minimercado', 190, 176, 'piso'),
    D('canastaMini', 'Canasta de compras', 'minimercado', 110, 146, 'piso'),
    D('cartelOferta', 'Cartel de ofertas', 'minimercado', 180, 140, 'pared'),
    D('fruteroMini', 'Cajón de frutas', 'minimercado', 190, 135, 'piso'),
    // almacén
    D('estanteriaAlmacen', 'Estantería de cajas', 'almacen', 260, 250, 'piso'),
    D('cajasPila', 'Pila de cajas', 'almacen', 200, 184, 'piso'),
    D('bolsasHarina', 'Bolsas de harina y azúcar', 'almacen', 172, 132, 'piso'),
    D('balanza', 'Balanza', 'almacen', 200, 180, 'piso'),
    D('mostradorAlmacen', 'Mostrador del almacén', 'almacen', 234, 200, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -58 } }),
    D('cartelAlmacen', 'Cartel del almacén', 'almacen', 190, 136, 'pared'),
    D('cajonVerduras', 'Cajón de verduras', 'almacen', 190, 140, 'piso'),
    // centro comercial
    D('vitrina', 'Vitrina', 'centro', 210, 262, 'piso'),
    D('bancaPlaza', 'Banca del centro', 'centro', 230, 152, 'piso', { uso: { tipo: 'sentar', n: 2, sep: 108, dx: 0, dy: -58, esc: 0.68 } }),
    D('macetaGrande', 'Maceta grande', 'centro', 160, 284, 'piso'),
    D('cartelCentro', 'Cartel del centro comercial', 'centro', 250, 136, 'pared'),
    D('kiosco', 'Kiosco', 'centro', 210, 220, 'piso'),
    D('puestoJuguetes', 'Puesto de juguetes', 'centro', 210, 216, 'piso'),
    D('fuenteCentro', 'Fuente decorativa', 'centro', 180, 200, 'piso'),
    // tienda de ropa
    D('perchero', 'Perchero de ropa', 'tienda', 240, 280, 'piso'),
    D('maniqui', 'Maniquí', 'tienda', 150, 300, 'piso'),
    D('espejo', 'Espejo de cuerpo entero', 'tienda', 160, 302, 'piso'),
    D('mostradorTienda', 'Mostrador de la tienda', 'tienda', 222, 204, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -54 } }),
    D('zapatero', 'Zapatero', 'tienda', 190, 132, 'piso'),
    D('sombreros', 'Exhibidor de sombreros', 'tienda', 160, 232, 'piso'),
    D('cartelTienda', 'Cartel de moda', 'tienda', 190, 136, 'pared'),
    // comida rápida
    D('mostradorComida', 'Mostrador de comida', 'comida', 246, 204, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -48 } }),
    D('mesaComida', 'Mesa de comida rápida', 'comida', 220, 160, 'piso'),
    D('banqueta', 'Banqueta', 'comida', 100, 160, 'piso', { uso: { tipo: 'sentar', n: 1, dx: 0, dy: -92, esc: 0.68 } }),
    D('cartelMenu', 'Cartel del menú', 'comida', 240, 146, 'pared'),
    D('freidora', 'Freidora', 'comida', 160, 214, 'piso'),
    D('dispensadorBebidas', 'Dispensador de bebidas', 'comida', 170, 282, 'piso'),
    D('bandejaComida', 'Bandeja de comida', 'comida', 190, 82, 'piso'),
    // objetos temáticos nuevos (Etapa 8)
    D('lockers', 'Casilleros', 'escuela', 232, 292, 'piso'),
    D('mesaMaestra', 'Escritorio de la maestra', 'escuela', 220, 190, 'piso'),
    D('abecedario', 'Abecedario', 'escuela', 312, 140, 'pared'),
    D('cuadernos', 'Pila de cuadernos', 'escuela', 132, 102, 'piso'),
    D('recepcion', 'Recepción', 'hospital', 252, 150, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -26 } }),
    D('sillaRuedas', 'Silla de ruedas', 'hospital', 130, 175, 'piso'),
    D('cartelSuper', 'Cartel SÚPER', 'super', 276, 100, 'pared'),
    D('freezer', 'Freezer de helados', 'super', 208, 120, 'piso'),
    D('sillonLectura', 'Sillón de lectura', 'biblioteca', 244, 156, 'piso', { uso: { tipo: 'sentar', n: 1, dx: 0, dy: -104, esc: 0.78 } }),
    D('cartelSilencio', 'Cartel de silencio', 'biblioteca', 184, 128, 'pared'),
    D('mostradorPolicia', 'Mostrador de guardia', 'policia', 248, 146, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -30 } }),
    D('perroPolicia', 'Perro policía', 'policia', 110, 132, 'piso', { accion: 'zorro' }),
    D('columnas', 'Columnas', 'banco', 160, 334, 'piso'),
    D('cartelBanco', 'Cartel BANCO', 'banco', 268, 100, 'pared'),
    D('aireAgua', 'Estación de aire y agua', 'gasolinera', 120, 192, 'piso'),
    D('cartelPrecios', 'Cartel de precios', 'gasolinera', 256, 110, 'pared'),
    D('cartelMini', 'Cartel MINIMERCADO', 'minimercado', 268, 100, 'pared'),
    D('cajonVerdurasMini', 'Cajón de verduras', 'minimercado', 184, 165, 'piso'),
    D('estanteConservas', 'Estante de conservas', 'almacen', 224, 222, 'piso'),
    D('ristras', 'Ristras de ajo y pimientos', 'almacen', 128, 230, 'pared'),
    D('cartelCine', 'Cartel CINE', 'centro', 276, 120, 'pared'),
    D('cafeteria', 'Cafetería', 'centro', 252, 170, 'piso', { uso: { tipo: 'apoyar', dx: 0, dy: -30 } }),
    D('probador', 'Probador', 'tienda', 216, 312, 'piso'),
    D('estanteBolsos', 'Estante de bolsos', 'tienda', 212, 218, 'piso'),
    D('vitrinaPostres', 'Vitrina de postres', 'comida', 200, 224, 'piso'),
    D('letreroAbierto', 'Letrero ABIERTO', 'comida', 172, 104, 'pared'),
  ];
  const ITEMS = {};
  LISTA.forEach(d => { ITEMS[d.id] = d; });
  const PACKS = [
    { id: 'muebles', nombre: 'Muebles' },
    { id: 'navidad', nombre: 'Navidad' },
    { id: 'halloween', nombre: 'Halloween' },
    { id: 'mascotas', nombre: 'Mascotas' },
    { id: 'fiesta', nombre: 'Fiesta' },
    { id: 'patio', nombre: 'Patio' },
    { id: 'escuela', nombre: 'Escuela' },
    { id: 'hospital', nombre: 'Hospital' },
    { id: 'super', nombre: 'Súper' },
    { id: 'biblioteca', nombre: 'Biblioteca' },
    { id: 'policia', nombre: 'Comisaría' },
    { id: 'banco', nombre: 'Banco' },
    { id: 'gasolinera', nombre: 'Gasolinera' },
    { id: 'minimercado', nombre: 'Minimercado' },
    { id: 'almacen', nombre: 'Almacén' },
    { id: 'centro', nombre: 'Centro' },
    { id: 'tienda', nombre: 'Tienda' },
    { id: 'comida', nombre: 'Comida' },
  ];
  const ORDEN = {};
  PACKS.forEach(p => { ORDEN[p.id] = LISTA.filter(d => d.pack === p.id).map(d => d.id); });

  // ---------------------------------------------------------------- estado y normalización de la casa
  const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
  const clampN = (v, a, b) => Math.max(a, Math.min(b, v));

  function patioDefecto() {
    return {
      tipo: 'patio', fondo: 5,
      items: [
        { uid: 'p1', t: 'puerta', x: 250, y: 704, esc: 1, flip: 1 },
        { uid: 'p2', t: 'hamaca', x: 610, y: 720, esc: 1, flip: 1 },
        { uid: 'p3', t: 'pileta', x: 1040, y: 770, esc: 1, flip: 1 },
        { uid: 'p4', t: 'parrilla', x: 1400, y: 700, esc: 1, flip: 1 },
        { uid: 'p5', t: 'mesaJardin', x: 1800, y: 720, esc: 1, flip: 1 },
        { uid: 'p6', t: 'reposera', x: 2140, y: 770, esc: 1, flip: 1 },
        { uid: 'p7', t: 'columpio', x: 2520, y: 706, esc: 1, flip: 1, on: false },
        { uid: 'p8', t: 'farol', x: 2920, y: 640, esc: 1, flip: 1 },
      ],
      personajes: [],
    };
  }

  function casaDefecto() {
    const items = [
      { uid: 'd1', t: 'alfombra', x: 786, y: 792, esc: 1, flip: 1 },
      { uid: 'd2', t: 'ventana', x: 286, y: 500, esc: 1, flip: 1 },
      { uid: 'd3', t: 'estante', x: 812, y: 390, esc: 1, flip: 1 },
      { uid: 'd4', t: 'radio', x: 812, y: 376, esc: 1, flip: 1 },
      { uid: 'd5', t: 'lampara', x: 494, y: 676, esc: 1, flip: 1 },
      { uid: 'd6', t: 'sofa', x: 786, y: 700, esc: 1, flip: 1 },
      { uid: 'd7', t: 'mesaGalletas', x: 1048, y: 748, esc: 1, flip: 1 },
      { uid: 'd8', t: 'tele', x: 1336, y: 700, esc: 1, flip: 1, canal: 0 },
      { uid: 'd9', t: 'planta', x: 86, y: 736, esc: 1, flip: 1 },
      { uid: 'd10', t: 'gatito', x: 1230, y: 884, esc: 0.92, flip: 1 },
      { uid: 'd11', t: 'puerta', x: 1596, y: 706, esc: 1, flip: 1 },
      { uid: 'd12', t: 'ascensor', x: 2880, y: 612, esc: 1, flip: 1 },
      { uid: 'd13', t: 'hamburguesa', x: 1006, y: 762, esc: 0.95, flip: 1 },
      { uid: 'd14', t: 'refresco', x: 1086, y: 764, esc: 0.85, flip: 1 },
    ];
    const patio = patioDefecto();
    patio.items.forEach(i => { i.on = !!i.on; });
    return {
      piso: 1, noche: false, sig: 80, clima: 0,
      pisos: [patio, { tipo: 'interior', fondo: 0, items, personajes: [{ idx: 0, x: 548, y: 842, sentado: null }, { idx: 1, x: 724, y: 860, sentado: null }] }],
    };
  }

  // Cada edificio tiene su interior temático por defecto, amoblado en toda la sala (3200 px)
  function fila(prefix, lista) { return lista.map((o, k) => ({ uid: prefix + (k + 1), t: o[0], x: o[1], y: o[2], esc: o[3] || 1, flip: o[4] || 1 })); }
  function enMueble(idx, x, y, items, t, xMueble, slot) { const m = items.find(i => i.t === t && i.x === xMueble); return { idx, x, y, sentado: m ? { uid: m.uid, slot: slot || 0 } : null }; }

  function escuelaDefecto() {
    const items = fila('e', [
      // pared
      ['ventana', 340, 470], ['pizarron', 1000, 486], ['abecedario', 1000, 232], ['reloj', 1290, 330], ['cartelera', 1480, 452],
      ['ventana', 1960, 470], ['cartelera', 2420, 446], ['abecedario', 2420, 224], ['reloj', 2700, 330], ['pizarron', 2940, 486],
      // piso: rincón de casilleros y lectura
      ['lockers', 150, 750], ['planta', 330, 742], ['globo', 410, 800], ['libros', 300, 870], ['mochila', 470, 878],
      // fila de pupitres delante del pizarrón
      ['pupitre', 690, 742], ['pupitre', 930, 742], ['pupitre', 1170, 742],
      ['pupitre', 810, 848], ['pupitre', 1050, 848],
      // escritorio de la maestra
      ['mesaMaestra', 1470, 790], ['cuadernos', 1640, 884], ['libros', 1560, 884], ['silla', 1610, 838],
      // segunda mitad del aula
      ['lockers', 1860, 750], ['pupitre', 2140, 760], ['pupitre', 2380, 760], ['pupitre', 2620, 760],
      ['mesaMaestra', 2960, 790], ['silla', 3100, 838], ['globo', 2820, 800], ['libros', 2760, 880], ['cuadernos', 2900, 882],
      ['mochila', 2250, 880], ['planta', 1720, 742],
    ]);
    return { tipo: 'interior', fondo: 5, items, personajes: [enMueble(1, 690, 742, items, 'pupitre', 690, 0), { idx: 3, x: 1330, y: 872, sentado: null }] };
  }
  function hospitalDefecto() {
    const items = fila('h', [
      // pared
      ['ventana', 300, 470], ['cruz', 760, 330], ['botiquin', 1080, 440], ['reloj', 1330, 330],
      ['botiquin', 2050, 440], ['cruz', 2350, 320], ['ventana', 2860, 470],
      // recepción y sala de espera
      ['planta', 110, 742], ['recepcion', 500, 790], ['sillasEspera', 860, 770], ['sillasEspera', 1100, 770],
      ['planta', 1220, 742], ['osito', 990, 884],
      // consultorio
      ['camilla', 1420, 800], ['mesitaBotiquin', 1600, 880], ['sillaRuedas', 1660, 770],
      // segunda ala
      ['camilla', 1900, 800], ['mesitaBotiquin', 2100, 780], ['sillaRuedas', 2280, 840], ['sillasEspera', 2520, 770],
      ['osito', 2720, 884], ['planta', 3020, 742], ['camilla', 2860, 850, 0.9],
    ]);
    return { tipo: 'interior', fondo: 6, items, personajes: [enMueble(0, 1420, 800, items, 'camilla', 1420, 0), enMueble(3, 500, 790, items, 'recepcion', 500, 0)] };
  }
  function superDefecto() {
    const items = fila('s', [
      // pared
      ['cartelSuper', 800, 300], ['cartelSuper', 2420, 300],
      // góndolas y frescos
      ['gondola', 300, 746], ['gondola', 590, 746], ['gondola', 880, 746], ['frutas', 1140, 780],
      ['caja', 1420, 800], ['carrito', 170, 858], ['canasta', 700, 886], ['freezer', 1640, 850],
      // segunda mitad
      ['heladeraBebidas', 1880, 752], ['heladeraBebidas', 2070, 752], ['freezer', 2280, 786], ['frutas', 2500, 780],
      ['gondola', 2740, 746], ['gondola', 3020, 746], ['canasta', 2360, 886], ['carrito', 1660, 868],
    ]);
    return { tipo: 'interior', fondo: 7, items, personajes: [{ idx: 3, x: 1310, y: 870, sentado: null }, { idx: 2, x: 1080, y: 872, sentado: null }] };
  }
  function bibliotecaDefecto() {
    const items = fila('b', [
      // pared
      ['ventana', 300, 456], ['cuadroLibro', 760, 360], ['cartelSilencio', 1100, 420], ['reloj', 1340, 330],
      ['ventana', 2000, 456], ['cuadroLibro', 2420, 360], ['cartelSilencio', 2760, 420],
      // estanterías
      ['planta', 84, 742], ['librero', 240, 736], ['librero', 500, 736], ['librero', 760, 736],
      ['mostradorPrestamo', 1040, 774], ['sillonLectura', 1310, 808], ['puff', 1500, 880],
      // segunda mitad: rincón de lectura
      ['librero', 1900, 736], ['librero', 2160, 736], ['mostradorPrestamo', 2460, 774], ['sillonLectura', 2740, 808],
      ['mesaLectura', 2990, 800], ['puff', 2620, 884], ['libros', 2890, 884], ['libros', 1180, 886], ['libros', 1440, 886],
    ]);
    return { tipo: 'interior', fondo: 8, items, personajes: [enMueble(2, 1310, 808, items, 'sillonLectura', 1310, 0), enMueble(0, 1040, 774, items, 'mostradorPrestamo', 1040, 0)] };
  }
  function policiaDefecto() {
    const items = fila('p', [
      // pared
      ['escudo', 760, 372], ['reloj', 1050, 330], ['celda', 1350, 470], ['escudo', 2300, 360], ['celda', 2780, 470],
      // despacho y guardia
      ['planta', 96, 742], ['escritorioPoli', 430, 782], ['mostradorPolicia', 800, 790], ['sillasEspera', 1110, 780],
      ['perroPolicia', 1400, 876], ['patrulla', 1620, 806, 0.9],
      // segunda mitad
      ['patrulla', 1900, 806], ['escritorioPoli', 2250, 782], ['sillasEspera', 2540, 780], ['perroPolicia', 2740, 860],
      ['mostradorPolicia', 2990, 790], ['planta', 1740, 742],
    ]);
    return { tipo: 'interior', fondo: 9, items, personajes: [enMueble(1, 430, 782, items, 'escritorioPoli', 430, 0), enMueble(3, 800, 790, items, 'mostradorPolicia', 800, 0)] };
  }
  function bancoDefecto() {
    const items = fila('bk', [
      // pared
      ['reloj', 470, 330], ['cartelDinero', 760, 366], ['cartelBanco', 1080, 320], ['cartelDinero', 2380, 366], ['cartelBanco', 2720, 320],
      // hall principal
      ['columnas', 180, 770], ['monedas', 300, 884], ['escritorioBanco', 440, 794], ['mostradorBanco', 800, 780],
      ['cajero', 1070, 744], ['cajero', 1230, 744], ['boveda', 1430, 796], ['sillasBanco', 990, 886],
      // segunda mitad
      ['columnas', 1720, 770], ['mostradorBanco', 1980, 780], ['cajero', 2220, 744], ['sillasBanco', 2420, 886],
      ['boveda', 2640, 796], ['escritorioBanco', 2900, 794], ['monedas', 2340, 884], ['planta', 1590, 742],
    ]);
    return { tipo: 'interior', fondo: 10, items, personajes: [enMueble(3, 440, 794, items, 'escritorioBanco', 440, 0), enMueble(1, 800, 780, items, 'mostradorBanco', 800, 0)] };
  }
  function gasolineraDefecto() {
    const items = fila('g', [
      // pared
      ['cartelNafta', 640, 320], ['cartelPrecios', 1040, 330], ['cartelNafta', 2120, 320], ['cartelPrecios', 2560, 330],
      // surtidores y tienda
      ['cubiertas', 150, 876], ['surtidor', 340, 782], ['surtidor', 570, 782], ['aireAgua', 800, 796],
      ['estanteAceite', 1040, 764], ['cajaGas', 1290, 776], ['bidones', 1510, 880],
      // segunda mitad
      ['surtidor', 1900, 782], ['surtidor', 2130, 782], ['aireAgua', 2370, 796], ['estanteAceite', 2620, 764],
      ['cajaGas', 2880, 776], ['cubiertas', 2440, 880], ['bidones', 2760, 880], ['planta', 1620, 742],
    ]);
    return { tipo: 'interior', fondo: 11, items, personajes: [{ idx: 1, x: 1170, y: 870, sentado: null }, { idx: 0, x: 700, y: 868, sentado: null }] };
  }
  function minimercadoDefecto() {
    const items = fila('m', [
      // pared
      ['cartelOferta', 560, 330], ['cartelMini', 1000, 300], ['cartelOferta', 2100, 330], ['cartelMini', 2600, 300],
      // salón de ventas
      ['gondolaMini', 250, 752], ['fruteroMini', 500, 776], ['cajonVerdurasMini', 720, 876],
      ['exhibidorPan', 780, 762], ['heladeraMini', 1020, 746], ['heladeraMini', 1200, 746],
      ['cajaMini', 1420, 778], ['canastaMini', 560, 888],
      // segunda mitad
      ['gondolaMini', 1840, 752], ['fruteroMini', 2090, 776], ['cajonVerdurasMini', 2310, 786],
      ['exhibidorPan', 2540, 762], ['heladeraMini', 2760, 746], ['heladeraMini', 2940, 746],
      ['canastaMini', 2420, 888], ['cajaMini', 1700, 792],
    ]);
    return { tipo: 'interior', fondo: 12, items, personajes: [{ idx: 2, x: 1330, y: 872, sentado: null }, { idx: 0, x: 620, y: 878, sentado: null }] };
  }
  function almacenDefecto() {
    const items = fila('a', [
      // pared
      ['cartelAlmacen', 760, 300], ['ristras', 1120, 372], ['cartelAlmacen', 2260, 300], ['ristras', 2680, 372], ['ristras', 420, 372],
      // mostrador y mercadería
      ['estanteriaAlmacen', 280, 752], ['estanteConservas', 560, 748], ['mostradorAlmacen', 880, 790],
      ['balanza', 1160, 786], ['cajasPila', 1420, 810], ['bolsasHarina', 1180, 886], ['cajonVerduras', 960, 886],
      // segunda mitad: depósito
      ['estanteriaAlmacen', 1880, 752], ['estanteConservas', 2160, 748], ['estanteConservas', 2420, 748],
      ['balanza', 2660, 786], ['cajasPila', 2900, 810], ['bolsasHarina', 2720, 886], ['cajonVerduras', 2300, 886],
      ['mostradorAlmacen', 1700, 800], ['cajasPila', 1730, 886, 0.85],
    ]);
    return { tipo: 'interior', fondo: 13, items, personajes: [enMueble(3, 880, 790, items, 'mostradorAlmacen', 880, 0), { idx: 1, x: 660, y: 868, sentado: null }] };
  }
  function centroDefecto() {
    const items = fila('c', [
      // pared
      ['cartelCentro', 760, 300], ['cartelCine', 1220, 336], ['cartelCine', 2260, 336], ['cartelCentro', 2780, 300],
      // paseo de compras
      ['macetaGrande', 130, 810], ['bancaPlaza', 380, 796], ['kiosco', 660, 766], ['cafeteria', 930, 786],
      ['vitrina', 1200, 770], ['puestoJuguetes', 1450, 770], ['fuenteCentro', 1690, 816],
      // segunda mitad
      ['bancaPlaza', 1980, 796], ['vitrina', 2240, 770], ['fuenteCentro', 2500, 816], ['puestoJuguetes', 2760, 770],
      ['cafeteria', 3010, 786], ['macetaGrande', 3130, 810],
    ]);
    return { tipo: 'interior', fondo: 14, items, personajes: [enMueble(2, 380, 796, items, 'bancaPlaza', 380, 0), { idx: 0, x: 1060, y: 872, sentado: null }] };
  }
  function tiendaDefecto() {
    const items = fila('t', [
      // pared
      ['cartelTienda', 760, 320], ['cartelTienda', 2400, 320],
      // salón de ventas
      ['perchero', 260, 764], ['maniqui', 500, 794], ['probador', 740, 774], ['estanteBolsos', 980, 768],
      ['mostradorTienda', 1230, 786], ['zapatero', 1450, 774], ['sombreros', 1660, 774],
      // segunda mitad
      ['espejo', 1900, 774], ['perchero', 2120, 764], ['maniqui', 2360, 794], ['probador', 2600, 774],
      ['estanteBolsos', 2840, 768], ['zapatero', 3050, 774],
    ]);
    return { tipo: 'interior', fondo: 15, items, personajes: [enMueble(0, 1230, 786, items, 'mostradorTienda', 1230, 0), { idx: 2, x: 610, y: 878, sentado: null }] };
  }
  function comidaDefecto() {
    const items = fila('f', [
      // pared
      ['cartelMenu', 680, 330], ['letreroAbierto', 1040, 360], ['cartelMenu', 2280, 330], ['letreroAbierto', 2680, 360],
      // cocina y mostrador
      ['freidora', 200, 774], ['mostradorComida', 460, 786], ['dispensadorBebidas', 720, 748],
      ['vitrinaPostres', 940, 770], ['mesaComida', 1200, 816], ['banqueta', 1030, 866], ['banqueta', 1370, 866],
      ['bandejaComida', 1500, 886],
      // segunda mitad: más mesas
      ['mesaComida', 1820, 816], ['banqueta', 1650, 866], ['banqueta', 1990, 866], ['freidora', 2200, 774],
      ['mostradorComida', 2460, 786], ['vitrinaPostres', 2700, 770], ['dispensadorBebidas', 2920, 748], ['bandejaComida', 2120, 886],
    ]);
    return { tipo: 'interior', fondo: 16, items, personajes: [enMueble(3, 1370, 866, items, 'banqueta', 1370, 0), enMueble(1, 460, 786, items, 'mostradorComida', 460, 0)] };
  }

  function edificiosPorDefecto() { return { banco: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [bancoDefecto()] }, gasolinera: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [gasolineraDefecto()] }, minimercado: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [minimercadoDefecto()] }, almacen: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [almacenDefecto()] }, centro: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [centroDefecto()] }, tienda: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [tiendaDefecto()] }, comida: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [comidaDefecto()] }, biblioteca: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [bibliotecaDefecto()] }, policia: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [policiaDefecto()] }, escuela: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [escuelaDefecto()] }, hospital: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [hospitalDefecto()] }, super: { piso: 0, noche: false, sig: 90, clima: 0, pisos: [superDefecto()] } }; }

  // Firma de un interior para detectar edificios que quedaron con el amoblamiento viejo (sin tocar).
  function firmaCasa(c) {
    const p = c && c.pisos && c.pisos[0]; if (!p) return '';
    const it = (p.items || []).map(i => [i.t, i.x, i.y, i.esc == null ? 1 : i.esc, i.flip == null ? 1 : (i.flip < 0 ? -1 : 1), i.on ? 1 : 0, i.canal || 0].join(',')).join(';');
    const pj = (p.personajes || []).map(x => [x.idx, x.x, x.y, x.sentado ? x.sentado.uid + '#' + x.sentado.slot : ''].join(',')).join(';');
    return [p.fondo == null ? 0 : p.fondo, it, pj].join('||');
  }
  const FIRMAS_VIEJAS = {
    "banco": "1||alfombra,800,812,1,1,0,0;cartelDinero,800,366,1,1,0,0;escritorioBanco,440,792,1,1,0,0;mostradorBanco,820,756,1,1,0,0;cajero,1150,724,1,1,0,0;boveda,1410,792,1,1,0,0;sillasBanco,1080,866,1,1,0,0;monedas,250,870,1,1,0,0;planta,96,734,1,1,0,0||3,440,792,bk3#0;1,640,856,",
    "gasolinera": "0||alfombra,800,812,1,1,0,0;cartelNafta,800,368,1,1,0,0;surtidor,420,772,1,1,0,0;estanteAceite,760,756,1,1,0,0;cajaGas,1170,760,1,1,0,0;bidones,1000,872,1,1,0,0;cubiertas,1420,804,1,1,0,0;planta,96,734,1,1,0,0||1,1300,866,;0,600,860,",
    "minimercado": "1||alfombra,800,812,1,1,0,0;cartelOferta,800,366,1,1,0,0;gondolaMini,470,756,1,1,0,0;fruteroMini,760,760,1,1,0,0;heladeraMini,1030,742,1,1,0,0;exhibidorPan,1250,748,1,1,0,0;cajaMini,1440,770,1,1,0,0;canastaMini,660,878,1,1,0,0;planta,96,734,1,1,0,0||2,1340,872,;0,560,872,",
    "almacen": "0||alfombra,800,816,1,1,0,0;cartelAlmacen,800,366,1,1,0,0;estanteriaAlmacen,420,756,1,1,0,0;mostradorAlmacen,800,764,1,1,0,0;cajasPila,1150,792,1,1,0,0;balanza,1400,764,1,1,0,0;bolsasHarina,960,878,1,1,0,0;cajonVerduras,1250,882,1,1,0,0;planta,96,734,1,1,0,0||3,850,858,;1,630,860,",
    "centro": "3||alfombra,800,816,1,1,0,0;bancaPlaza,470,800,1,1,0,0;cartelCentro,800,364,1,1,0,0;macetaGrande,210,800,1,1,0,0;kiosco,770,760,1,1,0,0;vitrina,1030,764,1,1,0,0;puestoJuguetes,1280,764,1,1,0,0;fuenteCentro,1540,812,1,1,0,0||2,470,800,c2#0;0,900,868,",
    "tienda": "2||alfombra,800,816,1,1,0,0;cartelTienda,800,364,1,1,0,0;perchero,350,762,1,1,0,0;maniqui,620,786,1,1,0,0;espejo,800,770,1,1,0,0;mostradorTienda,1030,768,1,1,0,0;zapatero,1280,760,1,1,0,0;sombreros,1490,772,1,1,0,0;planta,96,734,1,1,0,0||0,560,870,;2,900,872,",
    "comida": "2||alfombra,800,816,1,1,0,0;cartelMenu,800,364,1,1,0,0;freidora,380,770,1,1,0,0;mostradorComida,700,760,1,1,0,0;dispensadorBebidas,980,742,1,1,0,0;mesaComida,1230,800,1,1,0,0;banqueta,1060,852,1,1,0,0;bandejaComida,1440,812,1,1,0,0;planta,96,734,1,1,0,0||3,1060,852,f7#0;1,860,874,",
    "biblioteca": "3||alfombra,800,812,1,1,0,0;cuadroLibro,800,356,1,1,0,0;librero,460,720,1,1,0,0;librero,720,732,1,1,0,0;mostradorPrestamo,1140,744,1,1,0,0;mesaLectura,940,856,1,1,0,0;puff,560,858,1,1,0,0;libros,300,866,1,1,0,0;planta,96,734,1,1,0,0||2,560,858,b7#0;0,700,880,",
    "policia": "4||alfombra,800,808,1,1,0,0;escudo,800,372,1,1,0,0;celda,1210,470,1,1,0,0;escritorioPoli,600,752,1,1,0,0;sillasEspera,1080,762,1,1,0,0;patrulla,1380,800,1,1,0,0;planta,96,734,1,1,0,0||1,600,752,p4#0;3,830,864,",
    "escuela": "1||alfombra,800,800,1,1,0,0;pizarron,700,468,1,1,0,0;cartelera,1100,452,1,1,0,0;reloj,430,340,1,1,0,0;estante,1340,420,1,1,0,0;pupitre,600,736,1,1,0,0;pupitre,840,746,1,1,0,0;pupitre,1080,736,1,1,0,0;globo,1330,720,1,1,0,0;libros,300,866,1,1,0,0;mochila,1010,868,1,1,0,0;planta,96,730,1,1,0,0||2,880,862,;1,600,736,e6#0",
    "hospital": "4||alfombra,800,806,1,1,0,0;cruz,800,372,1,1,0,0;botiquin,1120,452,1,1,0,0;camilla,560,744,1,1,0,0;sillasEspera,1010,760,1,1,0,0;mesitaBotiquin,1320,760,1,1,0,0;osito,1370,868,1,1,0,0;planta,96,736,1,1,0,0||0,560,744,h4#0;3,800,862,",
    "super": "0||alfombra,800,800,1,1,0,0;gondola,560,760,1,1,0,0;frutas,900,726,1,1,0,0;heladeraBebidas,1230,730,1,1,0,0;caja,1430,744,1,1,0,0;carrito,360,858,1,1,0,0;canasta,1010,880,1,1,0,0||3,820,850,;2,1110,868,"
  };

  function normalizarCasa(c, sinPatio, edificioId) {
    const def = casaDefecto();
    if (!c || !Array.isArray(c.pisos) || !c.pisos.length) return def;
    // Si un edificio quedó con el interior viejo sin tocar, se reemplaza por el interior temático nuevo.
    if (sinPatio && edificioId && FIRMAS_VIEJAS[edificioId] && firmaCasa(c) === FIRMAS_VIEJAS[edificioId]) {
      const nd = edificiosPorDefecto()[edificioId];
      if (nd) return JSON.parse(JSON.stringify(nd));
    }
    const crudos = [];
    if (!sinPatio && !c.pisos.some(p => p && p.tipo === 'patio')) crudos.push(patioDefecto());
    c.pisos.forEach(p => { if (p && typeof p === 'object') crudos.push(p); });
    const pisos = [], vistos = new Set();
    let hayPatio = false, nInteriores = 0, agregados = 0;
    crudos.forEach((p, pi) => {
      let tipo = (!sinPatio && p.tipo === 'patio') ? 'patio' : 'interior';
      if (tipo === 'patio') { if (hayPatio) return; hayPatio = true; }
      else { nInteriores++; if (nInteriores > 6) { agregados++; return; } }
      const fondo = clampN(p.fondo | 0, 0, 16);
      const items = [];
      (Array.isArray(p.items) ? p.items : []).slice(0, 60).forEach((it, k) => {
        if (!it || !ITEMS[it.t]) return;
        let uid = typeof it.uid === 'string' && it.uid ? it.uid : 'n' + pi + '_' + k;
        while (vistos.has(uid)) uid += 'x';
        vistos.add(uid);
        const d = ITEMS[it.t];
        const o = { uid, t: it.t, x: clampN(num(it.x, 800), 0, 3200), y: num(it.y, 760), esc: clampN(num(it.esc, d.esc || 1), 0.6, 1.5), flip: it.flip < 0 ? -1 : 1 };
        if (it.on) o.on = true;
        if (Number.isInteger(it.canal)) o.canal = clampN(it.canal, 0, 3);
        items.push(o);
      });
      const personajes = [];
      (Array.isArray(p.personajes) ? p.personajes : []).slice(0, 4).forEach(c2 => {
        if (!c2 || !Number.isInteger(c2.idx) || c2.idx < 0 || c2.idx > 3 || personajes.some(x => x.idx === c2.idx)) return;
        let sentado = null;
        if (c2.sentado && typeof c2.sentado.uid === 'string' && items.some(i => i.uid === c2.sentado.uid)) sentado = { uid: c2.sentado.uid, slot: Math.max(0, c2.sentado.slot | 0) };
        personajes.push({ idx: c2.idx, x: clampN(num(c2.x, 560), 90, 3100), y: clampN(num(c2.y, 840), 700, 880), sentado });
      });
      pisos.push(tipo === 'patio' ? { tipo: 'patio', fondo: 5, items, personajes } : { tipo: 'interior', fondo, items, personajes });
    });
    if (!pisos.length) return sinPatio ? null : def;
    const piso = clampN(((c.piso | 0) + (crudos[0].tipo === 'patio' && !c.pisos[0].tipo ? 0 : 0)) - agregados, 0, pisos.length - 1);
    let idxPiso = clampN(c.piso | 0, 0, pisos.length - 1);
    if (!sinPatio && !c.pisos.some(p => p && p.tipo === 'patio')) idxPiso = clampN(idxPiso + 1, 0, pisos.length - 1);
    const sig = Math.max(80, num(c.sig, 80) | 0);
    const clima = clampN(c.clima | 0, 0, 2);
    return { piso: idxPiso, noche: !!c.noche, sig, clima, pisos };
  }

  CC.Muebles = { ITEMS, PACKS, ORDEN, ARTE, tvPantalla, casaDefecto, normalizarCasa, edificiosPorDefecto };
})();
