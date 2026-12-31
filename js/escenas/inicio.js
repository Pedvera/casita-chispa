/* Violeta's World — Pantalla de inicio: nombre del juego y botón para ingresar al mundo */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido;
  const C = A.COLORES;

  function rayos(cx, cy, n, largo) {
    let s = '';
    for (let k = 0; k < n; k++) {
      const a = (k * (360 / n) - 90) * Math.PI / 180, w = 0.11;
      s += `<path d="M${cx} ${cy} L${(cx + Math.cos(a - w) * largo).toFixed(0)} ${(cy + Math.sin(a - w) * largo).toFixed(0)} L${(cx + Math.cos(a + w) * largo).toFixed(0)} ${(cy + Math.sin(a + w) * largo).toFixed(0)} Z" fill="#FFE4AC" opacity=".65"/>`;
    }
    return s;
  }

  CC.registrar('inicio', {
    montar(raiz) {
      CC.fondo('#FFF1D6');
      const poses = ['saludando', 'bailando', 'parado', 'saludando'];
      const xs = [292, 612, 928, 1238];
      let chars = '';
      CC.estado.crew.forEach((cfg, i) => {
        const esc = 0.82, x = xs[i] - 120 * esc;
        chars += `<g transform="translate(${x.toFixed(0)} 292)"><g class="anim-flotar" style="animation-delay:${(-i * 0.55).toFixed(2)}s">${A.personaje(cfg, { x: 0, y: 0, escala: esc, pose: poses[i], sombra: true, clase: 'respira' })}</g></g>`;
      });

      raiz.innerHTML = `
      <g class="escena-inicio">
        <rect width="1600" height="900" fill="#FFF1D6"/>
        ${rayos(800, 420, 20, 1250)}
        <circle cx="800" cy="420" r="300" fill="#FFE8BC" opacity=".55"/>
        ${A.estrella(170, 120, 30, '#FFC83D', 'class="anim-latir"')}
        ${A.estrella(1440, 150, 24, '#FF8FB8', 'class="anim-latir" style="animation-delay:-.6s"')}
        ${A.corazon(230, 560, 20, '#FF8FB8')}
        ${A.corazon(1380, 560, 18, '#2EC4B6')}
        ${A.estrella(120, 360, 18, '#2EC4B6')}
        ${A.estrella(1490, 420, 20, '#FFC83D')}
        ${A.corazon(760, 300, 14, '#FFC83D')}
        <g>
          <text x="794" y="150" text-anchor="middle" font-size="104" font-weight="700" fill="#1E1830" opacity=".16" stroke="#1E1830" stroke-width="20" stroke-linejoin="round" paint-order="stroke">Violeta's World</text>
          <text x="790" y="142" text-anchor="middle" font-size="104" font-weight="700" stroke="#FFF7E8" stroke-width="22" stroke-linejoin="round" paint-order="stroke"><tspan fill="#FF6B57">Violeta's</tspan><tspan dx="16" fill="#FFC83D">World</tspan></text>
        </g>
        <g transform="translate(800 204)">
          <rect x="-286" y="6" width="572" height="54" rx="27" fill="#E0CBA7"/>
          <rect x="-286" y="0" width="572" height="54" rx="27" fill="#FFF7E8"/>
          ${A.iconoSVG('corazon', -262, 13, 28, '#FF6B57', 'fill="#FF6B57"')}
          <text x="26" y="36" text-anchor="middle" font-size="26" font-weight="600" fill="${C.tinta}">El mundo de Violeta · creá, vestí y jugá</text>
        </g>
        ${A.nube(120, 720, 0.9, '#FFFFFF', 0.85)}
        ${A.nube(1480, 740, 0.8, '#FFFFFF', 0.85)}
        <ellipse cx="800" cy="672" rx="640" ry="60" fill="#E9D2A8" opacity=".45"/>
        ${chars}
        <g class="boton-ui" data-accion="entrar" role="button" tabindex="0" aria-label="¡Jugar! Entrar al barrio" transform="translate(400 724)">
          <g class="btn-cuerpo">
            <rect x="0" y="10" width="374" height="94" rx="47" fill="#57A44A"/>
            <rect x="0" y="0" width="374" height="94" rx="47" fill="#74C365" stroke="#FFFDF8" stroke-width="6"/>
            <circle cx="72" cy="47" r="32" fill="#FFF7E8"/>
            <g transform="translate(72 47)">${A.iconoSVG('play', -16, -16, 32, '#57A44A')}</g>
            <text x="228" y="62" text-anchor="middle" font-size="46" font-weight="700" fill="#FFFDF8">¡Jugar!</text>
          </g>
        </g>
        <g class="boton-ui" data-accion="cuentos" role="button" tabindex="0" aria-label="Cuentos: leer y escuchar historias" transform="translate(832 724)">
          <g class="btn-cuerpo">
            <rect x="0" y="10" width="374" height="94" rx="47" fill="#2F8FD0"/>
            <rect x="0" y="0" width="374" height="94" rx="47" fill="#5AB8F0" stroke="#FFFDF8" stroke-width="6"/>
            <circle cx="72" cy="47" r="32" fill="#FFF7E8"/>
            <g transform="translate(72 47)">${A.iconoSVG('libro', -17, -17, 34, '#2F8FD0')}</g>
            <text x="226" y="62" text-anchor="middle" font-size="44" font-weight="700" fill="#FFFDF8">Cuentos</text>
          </g>
        </g>
        <text x="800" y="878" text-anchor="middle" font-size="23" font-weight="500" fill="${C.tinta}" opacity=".62">Se juega sin conexión · sin puntajes · a tu manera</text>
        ${CC.htmlGrano(0.5)}
        ${CC.htmlControles({ menu: false })}
      </g>`;

      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        const b = CC.cerca(e, '[data-accion="entrar"]');
        if (b) { S.yupi(); S.exito(); CC.ir('barrio', { x: 590, y: 790, color: '#FFF4E0' }); return; }
        if (CC.cerca(e, '[data-accion="cuentos"]')) { S.chispa(); CC.ir('cuentos', { x: 1020, y: 770, color: '#FFF3DC' }); }
      });
      S.musica('barrio');
    },
    desmontar() { /* sin recursos que liberar */ },
  });
})();
