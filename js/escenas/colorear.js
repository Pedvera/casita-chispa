/* Violeta's World — Rincón de colorear: dibujos para pintar, con estrellas plateadas y doradas, canjes, voz y sonidos */
(function () {
  'use strict';
  const CC = window.CC, A = CC.Arte, S = CC.Sonido, Fx = CC.efectos, E = CC.Estrellas;
  const C = A.COLORES;
  const c = (cx, cy, r) => ({ t: 'circle', cx, cy, r });
  const e = (cx, cy, rx, ry) => ({ t: 'ellipse', cx, cy, rx, ry });
  const rc = (x, y, w, h, rx) => ({ t: 'rect', x, y, w, h, rx: rx || 0 });
  const p = d => ({ t: 'path', d });

  const PALETA = ['#FF6B57', '#FFC83D', '#2EC4B6', '#5AB8F0', '#8A6BE0', '#FF8FB8', '#74C365', '#FF9F43', '#B97A56', '#2E2545', '#FFF7E8', '#C9C2E0'];
  const NOMBRES = ['rojo', 'amarillo', 'turquesa', 'celeste', 'violeta', 'rosa', 'verde', 'naranja', 'marrón', 'negro', 'blanco', 'lila'];
  const TONOS = [523, 587, 659, 698, 784, 880, 988, 1046, 587, 440, 1175, 659]; // nota de cada color
  const POR_PAGINA = 8;

  const PAGINAS = [
    {
      id: 'gatito', titulo: 'El gatito', costo: 0,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 505, 330, 44), p('M515 435 Q650 480 618 356 Q606 322 572 330 Q618 396 548 405 Z'),
        e(400, 400, 122, 135), e(400, 428, 70, 86), c(400, 232, 118),
        p('M312 158 L292 66 L380 126 Z'), p('M488 158 L508 66 L420 126 Z'), p('M318 140 L306 94 L352 128 Z'), p('M482 140 L494 94 L448 128 Z'),
        c(358, 230, 14), c(442, 230, 14), p('M386 260 Q400 254 414 260 Q400 280 386 260 Z'), c(326, 262, 16), c(474, 262, 16),
        e(350, 518, 38, 22), e(450, 518, 38, 22), c(668, 474, 46), p(A.estrellaPuntos(140, 132, 44)),
      ],
      lineas: ['M300 262 L238 250 M300 274 L240 282 M500 262 L562 250 M500 274 L560 282', 'M400 278 Q388 292 374 284 M400 278 Q412 292 426 284', 'M634 452 Q668 462 702 452 M642 496 Q668 486 694 496', 'M540 424 Q560 410 580 418'],
    },
    {
      id: 'casa', titulo: 'Mi casa', costo: 1,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 430 H800 V560 H0 Z'), c(655, 120, 62), e(152, 110, 74, 34), e(210, 130, 50, 26),
        c(712, 352, 66), rc(698, 396, 28, 72, 8), rc(220, 250, 330, 230, 22), p('M160 268 L385 118 L610 268 Z'), rc(488, 160, 42, 82, 8),
        p('M336 480 V384 Q336 342 378 342 Q420 342 420 384 V480 Z'), rc(258, 310, 72, 74, 14), rc(448, 310, 72, 74, 14),
        c(118, 468, 28), c(610, 486, 26), c(150, 436, 44), c(592, 440, 38),
      ],
      lineas: ['M294 312 V382 M258 347 H330 M448 347 H520 M484 312 V382', 'M398 420 a8 8 0 1 0 0.1 0', 'M118 496 V530 M610 510 V532', 'M655 40 V18 M655 200 V222 M575 120 H553 M735 120 H757 M598 63 L582 47 M712 177 L728 193 M712 63 L728 47 M598 177 L582 193'],
    },
    {
      id: 'helado', titulo: 'Helado gigante', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 512, 215, 30), p('M296 304 L400 528 L504 304 Z'),
        c(336, 330, 78), c(464, 330, 78), c(400, 246, 88), c(400, 138, 26), p(A.estrellaPuntos(656, 142, 48)), c(136, 152, 32), c(680, 430, 38),
      ],
      lineas: ['M340 360 L386 470 M400 344 L400 500 M460 360 L414 470 M352 400 L330 350 M448 400 L470 350', 'M404 116 Q414 92 436 86', 'M330 300 Q360 280 384 292 M416 292 Q440 280 470 300 M300 300 Q380 330 400 350 Q420 330 500 300', 'M330 210 l10 14 M470 216 l-10 14 M380 180 l4 16 M430 186 l-4 14'],
    },
    {
      id: 'torta', titulo: 'Torta de cumpleaños', costo: 3,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 506, 232, 30), rc(210, 350, 380, 132, 30), rc(276, 252, 248, 104, 26),
        rc(330, 176, 22, 76, 8), rc(389, 160, 22, 92, 8), rc(448, 176, 22, 76, 8), c(341, 158, 15), c(400, 140, 16), c(459, 158, 15),
        c(256, 486, 22), c(544, 486, 22), c(120, 132, 30), p(A.estrellaPuntos(672, 140, 46)),
      ],
      lineas: ['M341 176 V164 M400 160 V150 M459 176 V164', 'M240 392 H560 M240 436 H560', 'M310 300 H326 M350 300 H366 M420 300 H436 M468 300 H484 M300 320 H314 M508 320 H522', 'M210 500 Q400 524 590 500'],
    },
    {
      id: 'mariposa', titulo: 'La mariposa', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(672, 108, 62), e(150, 112, 82, 30), e(214, 128, 52, 22),
        p('M0 474 Q400 440 800 474 V560 H0 Z'),
        p('M392 256 C338 118 150 110 150 232 C150 312 292 312 392 288 Z'),
        p('M392 310 C300 322 190 362 200 442 C210 502 330 480 392 362 Z'),
        p('M408 256 C462 118 650 110 650 232 C650 312 508 312 408 288 Z'),
        p('M408 310 C500 322 610 362 600 442 C590 502 470 480 408 362 Z'),
        c(238, 214, 34), c(296, 250, 19), c(562, 214, 34), c(504, 250, 19), c(264, 414, 23), c(536, 414, 23),
        e(400, 312, 20, 116), c(400, 172, 34),
        c(112, 502, 26), c(692, 498, 26),
      ],
      lineas: ['M400 150 Q372 92 332 82 M400 150 Q428 92 468 82', 'M400 150 V136', 'M192 232 Q264 166 348 246 M608 232 Q536 166 452 246', 'M234 432 Q270 392 330 398 M566 432 Q530 392 470 398', 'M110 494 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M690 490 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0'],
    },
    {
      id: 'cohete', titulo: 'Cohete espacial', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p(A.estrellaPuntos(140, 110, 42)), p(A.estrellaPuntos(662, 160, 34)), p(A.estrellaPuntos(690, 380, 26)),
        c(118, 408, 66), e(238, 522, 92, 34), e(566, 522, 86, 32),
        p('M350 440 Q326 518 400 550 Q474 518 450 440 Z'), p('M378 446 Q374 500 400 522 Q426 500 422 446 Z'),
        p('M340 380 L268 472 L340 452 Z'), p('M460 380 L532 472 L460 452 Z'),
        p('M400 80 C340 140 330 240 340 450 Q400 478 460 450 C470 240 460 140 400 80 Z'),
        p('M400 80 C365 118 350 165 346 200 L454 200 C450 165 435 118 400 80 Z'),
        p('M344 390 H456 V420 H344 Z'), c(400, 292, 54), c(400, 292, 36),
      ],
      lineas: ['M46 408 Q118 456 190 408 M70 372 Q118 340 170 366', 'M376 278 Q386 262 406 260', 'M358 236 H442 M356 356 H444', 'M330 300 H344 M456 300 H470', 'M400 110 V146'],
    },
    {
      id: 'pez', titulo: 'Pez en el mar', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 444 Q200 412 400 440 T800 432 V560 H0 Z'),
        p('M92 462 Q58 384 100 334 Q134 292 100 250 Q144 300 132 362 Q112 412 134 462 Z'),
        p('M712 462 Q680 400 720 350 Q752 310 720 270 Q762 322 750 382 Q730 422 752 462 Z'),
        c(640, 412, 24), c(618, 380, 17), c(662, 380, 17),
        p('M520 292 L624 218 Q592 292 624 366 Z'), p('M356 204 Q402 136 466 200 Z'), p('M368 378 Q402 428 456 382 Z'),
        e(392, 292, 152, 100), p('M388 302 Q424 270 458 302 Q424 336 388 302 Z'),
        c(324, 262, 30), c(314, 264, 15), c(212, 168, 24), c(182, 108, 16), c(234, 86, 11),
        p(A.estrellaPuntos(150, 486, 38)),
      ],
      lineas: ['M346 236 Q322 292 346 348', 'M254 300 Q242 310 254 318', 'M420 252 q14 14 0 28 M462 240 q14 14 0 28 M444 312 q14 14 0 28', 'M96 420 Q86 380 108 352 M712 424 Q724 388 706 360', 'M140 480 l8 10 M160 478 l8 10 M680 486 l8 10'],
    },
    {
      id: 'castillo', titulo: 'El castillo', costo: 2,
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(680, 100, 58), e(156, 108, 72, 28), e(214, 124, 46, 20),
        p('M0 474 Q400 436 800 474 V560 H0 Z'),
        p('M130 262 L205 150 L280 262 Z'), rc(152, 256, 106, 224, 12),
        p('M520 262 L595 150 L670 262 Z'), rc(542, 256, 106, 224, 12),
        p('M240 470 V300 H272 V272 H306 V300 H350 V272 H384 V300 H416 V272 H450 V300 H494 V272 H528 V300 H560 V470 Z'),
        rc(346, 196, 108, 116, 10), p('M324 202 L400 102 L476 202 Z'),
        p('M360 476 V420 Q360 378 400 378 Q440 378 440 420 V476 Z'),
        rc(190, 312, 30, 46, 15), rc(580, 312, 30, 46, 15), rc(385, 238, 30, 42, 15),
        p('M205 150 L248 160 L205 172 Z'), p('M595 150 L638 160 L595 172 Z'), p('M400 102 L444 112 L400 124 Z'),
      ],
      lineas: ['M205 150 V112 M400 102 V66 M595 150 V112', 'M270 340 H320 M430 350 H510 M270 404 H330 M450 404 H520', 'M152 290 H258 M542 290 H648', 'M372 476 V420 Q372 398 390 388 M428 476 V420 Q428 398 410 388', 'M180 420 H240 M560 420 H620'],
    },
  ];
  // ---- los 8 dibujos originales son gratis para todos (los guardados viejos ya los tienen)
  const GRATIS = ['gatito', 'casa', 'helado', 'torta', 'mariposa', 'cohete', 'pez', 'castillo'];
  PAGINAS.forEach(pg => { if (GRATIS.indexOf(pg.id) >= 0) { pg.gratis = true; if (!pg.rareza) pg.rareza = 'comun'; } }); const CAT_VIEJO = { gatito: 'animales', casa: 'lugares', helado: 'comida', torta: 'comida', mariposa: 'animales', cohete: 'vehiculos', pez: 'animales', castillo: 'fantasia' }; PAGINAS.forEach(pg => { if (CAT_VIEJO[pg.id]) pg.cat = CAT_VIEJO[pg.id]; if (!pg.color) pg.color = { animales: '#FF9A5C', comida: '#FF8FB8', naturaleza: '#5DC46B', fantasia: '#9B7BF0', vehiculos: '#58B4F0', lugares: '#F0A93B', fiesta: '#FF6FA5' }[pg.cat] || '#FF8FB8'; });

  // ---- Catálogo de dibujos nuevos (se canjean con estrellas plateadas y/o doradas según su rareza)
  const NUEVOS = [
    { id: 'dona', titulo: 'La dona', cat: 'comida', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 478, 210, 26), c(400, 290, 172),
        p('M232 268 C232 160 312 112 400 112 C488 112 568 160 568 268 C560 286 528 288 516 266 C500 290 470 290 454 268 C438 292 406 292 390 268 C374 292 342 292 326 268 C312 290 268 290 250 266 C240 286 238 282 232 268 Z'),
        c(400, 290, 56), c(322, 196, 15), c(420, 164, 17), c(476, 212, 13), c(366, 236, 11),
      ],
      lineas: ['M252 262 Q250 180 322 142', 'M480 260 Q540 214 548 188 M318 292 a10 10 0 1 0 0.1 0', 'M292 236 l12 8 M452 168 l14 6 M500 230 l12 -8', 'M230 486 Q400 512 570 486'] },
    { id: 'cupcake', titulo: 'El cupcake', cat: 'comida', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 500, 190, 22), p('M282 306 H518 L488 492 Q400 512 312 492 Z'), rc(268, 268, 264, 46, 22),
        p('M262 282 Q246 236 306 224 Q328 168 400 164 Q472 168 494 224 Q554 236 538 282 Q470 308 400 308 Q330 308 262 282 Z'),
        c(400, 196, 44), c(400, 128, 24),
      ],
      lineas: ['M330 306 L322 494 M372 306 L366 500 M428 306 L434 500 M470 306 L478 494', 'M322 252 Q340 238 360 240 M440 240 Q460 238 478 252', 'M400 146 Q408 132 424 128', 'M286 492 Q400 514 514 492'] },
    { id: 'sandia', titulo: 'La sandía', cat: 'comida', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 478, 270, 24), p('M110 440 A290 290 0 0 1 690 440 Z'), p('M152 440 A248 248 0 0 1 648 440 Z'), p('M194 440 A206 206 0 0 1 606 440 Z'),
        c(322, 340, 11), e(372, 386, 9, 13), c(452, 330, 11), e(492, 380, 9, 13), c(408, 392, 10),
      ],
      lineas: ['M280 300 Q290 262 312 236 M360 240 Q372 206 396 186 M440 190 Q464 210 474 240 M134 430 H666', 'M316 336 l8 6 M448 326 l8 6'] },
    { id: 'pizza', titulo: 'La pizza', cat: 'comida', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 486, 250, 24), c(400, 290, 190), c(400, 290, 160),
        c(328, 232, 26), c(468, 240, 26), c(382, 342, 26), c(480, 350, 22), c(292, 332, 20), c(396, 232, 20),
      ],
      lineas: ['M400 290 L330 140 M400 290 L480 150 M400 290 L590 300 M400 290 L210 300 M400 290 L400 460', 'M226 290 Q400 326 574 290', 'M266 232 A170 170 0 0 1 534 232'] },
    { id: 'hamburguesa', titulo: 'La hamburguesa', cat: 'comida', rareza: 'especial', precio: { p: 2, d: 1 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 486, 240, 24), rc(206, 396, 388, 54, 24), rc(190, 358, 420, 44, 20),
        p('M186 340 H614 V358 Q582 388 550 362 Q516 392 480 364 Q446 392 410 364 Q376 392 340 364 Q306 390 270 362 Q234 386 186 360 Z'),
        p('M196 322 Q230 298 262 320 Q294 296 326 318 Q358 294 390 320 Q422 296 454 318 Q486 294 518 320 Q552 298 604 322 L594 346 H206 Z'),
        p('M188 326 Q188 212 400 212 Q612 212 612 326 Z'), e(326, 268, 14, 8), e(408, 246, 14, 8), e(482, 274, 14, 8),
      ],
      lineas: ['M214 326 H586', 'M220 400 Q400 420 580 400 M204 440 Q400 458 596 440', 'M230 384 Q240 376 252 380 M540 380 Q552 374 564 382'] },
    { id: 'frutilla', titulo: 'La frutilla', cat: 'comida', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'),
        p('M400 486 C246 448 186 340 198 268 C210 202 320 200 400 242 C480 200 590 202 602 268 C614 340 554 448 400 486 Z'),
        p('M400 244 C342 220 300 168 322 138 C344 152 368 150 380 128 C392 154 408 154 420 128 C432 150 456 152 478 138 C500 168 458 220 400 244 Z'),
        e(334, 316, 9, 13), e(404, 302, 9, 13), e(470, 330, 9, 13), e(366, 386, 9, 13), e(436, 392, 9, 13), e(300, 372, 8, 12), e(500, 388, 8, 12),
        c(650, 146, 34),
      ],
      lineas: ['M326 152 Q346 182 372 204 M474 152 Q454 182 428 204 M400 158 V230', 'M330 310 l-4 8 M466 324 l-4 8 M362 380 l-4 8', 'M642 134 l6 8 M658 138 l4 9', 'M400 242 Q372 268 360 296 M400 242 Q428 268 440 296'] },
    { id: 'osito', titulo: 'El osito', cat: 'animales', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 512, 210, 24), c(302, 166, 46), c(498, 166, 46), c(302, 166, 22), c(498, 166, 22),
        e(400, 392, 148, 130), e(400, 412, 84, 86), c(286, 470, 40), c(514, 470, 40),
        c(400, 262, 116), e(400, 300, 56, 42), e(400, 286, 20, 14), c(354, 246, 12), c(446, 246, 12),
      ],
      lineas: ['M400 288 V304 M400 304 Q388 316 378 308 M400 304 Q412 316 422 308', 'M276 470 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M504 470 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0', 'M262 488 a8 8 0 1 0 16 0 M490 488 a8 8 0 1 0 16 0 M298 488 a8 8 0 1 0 16 0 M526 488 a8 8 0 1 0 16 0'] },
    { id: 'rana', titulo: 'La rana', cat: 'animales', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 484, 240, 34), e(400, 398, 156, 108), e(400, 440, 94, 58),
        c(326, 268, 54), c(474, 268, 54), c(326, 270, 32), c(474, 270, 32), c(332, 273, 13), c(468, 273, 13),
        c(296, 364, 17), c(504, 364, 17), c(246, 452, 42), c(554, 452, 42),
      ],
      lineas: ['M336 372 Q400 414 464 372', 'M312 352 l14 6 M488 352 l-14 6', 'M236 468 a10 10 0 1 0 20 0 M544 468 a10 10 0 1 0 20 0', 'M210 484 Q400 508 590 484'] },
    { id: 'buho', titulo: 'El búho', cat: 'animales', rareza: 'raro', precio: { p: 0, d: 2 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(660, 110, 52), p(A.estrellaPuntos(130, 100, 34)), p(A.estrellaPuntos(250, 190, 22)),
        rc(80, 470, 640, 26, 13), p('M250 160 L300 92 L336 150 Z'), p('M550 160 L500 92 L464 150 Z'),
        e(400, 322, 154, 178), e(400, 372, 100, 124), e(254, 338, 42, 108), e(546, 338, 42, 108),
        c(340, 270, 54), c(460, 270, 54), c(340, 270, 28), c(460, 270, 28), c(350, 274, 12), c(450, 274, 12),
        p('M382 312 L418 312 L400 342 Z'), c(376, 506, 24), c(424, 506, 24),
      ],
      lineas: ['M306 216 l26 14 M494 216 l-26 14', 'M372 436 q8 10 16 0 M412 436 q8 10 16 0 M368 458 q10 10 20 0 M420 458 q10 10 20 0', 'M660 84 l10 12 M676 90 l8 12'] },
    { id: 'tortuga', titulo: 'La tortuga', cat: 'animales', rareza: 'especial', precio: { p: 3, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 460 Q200 440 400 456 T800 450 V560 H0 Z'), e(400, 440, 190, 26),
        p('M210 430 Q210 200 400 200 Q590 200 590 430 Z'), c(330, 318, 36), c(470, 318, 36), c(400, 262, 28), c(400, 380, 24),
        c(600, 356, 52), c(618, 340, 10), e(250, 458, 38, 24), e(330, 462, 38, 24), e(450, 462, 38, 24), e(522, 458, 34, 22),
        p('M236 420 L180 446 L240 452 Z'),
      ],
      lineas: ['M234 430 Q240 240 400 218 Q560 240 566 430', 'M330 318 V352 M470 318 V352', 'M590 372 Q604 380 618 372', 'M262 470 l8 6 M272 478 l8 6 M342 474 l8 6 M352 482 l8 6'] },
    { id: 'abeja', titulo: 'La abeja', cat: 'animales', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(660, 108, 56), e(150, 116, 76, 30), e(212, 130, 48, 22),
        e(380, 310, 142, 94), rc(328, 228, 40, 164, 14), rc(418, 226, 40, 168, 14), c(524, 300, 52),
        e(358, 204, 54, 34), e(438, 196, 46, 30), p('M258 332 L206 350 L262 352 Z'), c(550, 294, 10), c(492, 318, 14),
      ],
      lineas: ['M400 214 Q376 124 330 112 M500 250 Q520 150 556 132', 'M330 116 Q320 150 322 190 M556 136 Q540 170 540 200', 'M508 304 Q522 312 534 304 M500 330 Q514 340 528 330', 'M210 350 Q170 340 160 310 Q200 316 226 338 M200 356 Q160 366 140 392 Q186 392 214 364'] },
    { id: 'arcoiris', titulo: 'El arcoíris', cat: 'naturaleza', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(670, 110, 56), e(150, 110, 70, 28), e(212, 126, 44, 20),
        p('M110 470 A290 290 0 0 1 690 470 L650 470 A250 250 0 0 0 150 470 Z'),
        p('M150 470 A250 250 0 0 1 650 470 L610 470 A210 210 0 0 0 190 470 Z'),
        p('M190 470 A210 210 0 0 1 610 470 L570 470 A170 170 0 0 0 230 470 Z'),
        p('M230 470 A170 170 0 0 1 570 470 L530 470 A130 130 0 0 0 270 470 Z'),
        p('M270 470 A130 130 0 0 1 530 470 L490 470 A90 90 0 0 0 310 470 Z'),
        p('M310 470 A90 90 0 0 1 490 470 L450 470 A50 50 0 0 0 350 470 Z'),
        p('M56 474 Q56 436 100 436 Q112 404 150 414 Q180 402 196 436 Q232 442 228 474 Z'),
        p('M572 474 Q568 446 600 440 Q614 410 644 420 Q676 408 690 440 Q730 446 726 474 Z'),
        p('M0 500 Q200 476 400 494 T800 488 V560 H0 Z'),
      ],
      lineas: ['M198 470 a12 12 0 1 0 24 0 M214 462 a6 6 0 1 0 12 0 M668 470 a12 12 0 1 0 24 0 M672 460 a6 6 0 1 0 12 0', 'M86 512 q8 -10 16 0 M150 520 q8 -10 16 0 M600 514 q8 -10 16 0 M660 522 q8 -10 16 0'] },
    { id: 'flor', titulo: 'La flor', cat: 'naturaleza', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 516, 170, 22), rc(388, 300, 24, 196, 12),
        p('M400 420 Q300 380 250 430 Q300 470 400 448 Z'), p('M400 370 Q500 330 550 380 Q500 420 400 398 Z'),
        c(318, 196, 52), c(400, 122, 52), c(482, 196, 52), c(452, 282, 52), c(348, 282, 52), c(400, 232, 44),
        p('M286 500 H514 L486 560 H314 Z'),
      ],
      lineas: ['M372 222 Q380 240 370 252 M428 222 Q420 240 430 252', 'M362 500 H438 M356 520 H444', 'M330 432 Q350 420 372 424 M462 380 Q480 372 500 380'] },
    { id: 'unicornio', titulo: 'El unicornio', cat: 'fantasia', rareza: 'mega', precio: { p: 2, d: 3 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(120, 120, 34), e(650, 440, 76, 28), e(596, 456, 50, 22),
        c(300, 232, 64), c(500, 232, 64), c(400, 176, 70), p('M322 196 L276 96 L368 160 Z'), p('M478 196 L524 96 L432 160 Z'),
        p('M366 196 L400 62 L434 196 Z'), e(400, 322, 116, 122), e(400, 404, 72, 56),
        c(354, 308, 14), c(446, 308, 14), c(316, 356, 18), c(484, 356, 18),
      ],
      lineas: ['M380 176 L398 112 M400 186 L412 140', 'M400 384 Q390 394 382 388 M400 384 Q410 394 418 388', 'M312 140 l10 8 M500 140 l-10 8', 'M276 100 L290 128 M524 100 L510 128'] },
    // ---- Lote 1: animales de granja y safari (14)
    { id: 'vaca', titulo: 'La vaca', cat: 'animales', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 520, 260, 22), e(170, 232, 62, 36), e(630, 232, 62, 36),
        p('M300 152 L282 78 L342 114 Z'), p('M500 152 L518 78 L458 114 Z'), e(170, 234, 32, 18), e(630, 234, 32, 18),
        e(400, 290, 166, 172), c(300, 200, 38), c(505, 180, 28), c(530, 330, 34),
        e(400, 404, 120, 78), e(366, 398, 14, 20), e(434, 398, 14, 20), c(328, 262, 18), c(472, 262, 18),
      ],
      lineas: ['M350 432 Q400 454 450 432', 'M378 124 q10 -20 22 0 q10 -20 22 0', 'M322 258 a4 4 0 1 0 8 0 M466 258 a4 4 0 1 0 8 0', 'M180 226 Q200 232 218 226 M582 226 Q600 232 620 226'] },
    { id: 'cerdito', titulo: 'El cerdito', cat: 'animales', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 516, 230, 22), p('M280 194 L250 92 L352 152 Z'), p('M520 194 L550 92 L448 152 Z'),
        p('M296 172 L276 116 L334 148 Z'), p('M504 172 L524 116 L466 148 Z'), e(332, 502, 42, 26), e(468, 502, 42, 26),
        e(400, 290, 170, 160), c(296, 334, 26), c(504, 334, 26), e(400, 352, 88, 62), e(372, 352, 14, 22), e(428, 352, 14, 22),
        c(336, 262, 16), c(464, 262, 16),
      ],
      lineas: ['M368 414 Q400 434 432 414', 'M330 258 a4 4 0 1 0 8 0 M458 258 a4 4 0 1 0 8 0', 'M340 500 v14 M324 500 v14 M460 500 v14 M476 500 v14', 'M372 60 q10 -22 22 -8 M430 52 q12 -20 24 -4'] },
    { id: 'pollito', titulo: 'El pollito', cat: 'animales', rareza: 'comun', precio: { p: 1, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 506, 220, 24), e(340, 492, 30, 16), e(460, 492, 30, 16),
        e(262, 362, 36, 62), e(538, 362, 36, 62), e(400, 350, 150, 140), c(400, 232, 122),
        p('M314 130 Q326 66 400 66 Q474 66 486 130 L446 120 L424 138 L400 120 L376 138 L354 120 Z'),
        p('M356 252 L400 228 L444 252 L400 278 Z'), c(358, 222, 15), c(442, 222, 15), c(318, 264, 16), c(482, 264, 16),
      ],
      lineas: ['M252 330 Q264 364 292 390 M548 330 Q536 364 508 390', 'M352 218 a4 4 0 1 0 8 0 M436 218 a4 4 0 1 0 8 0', 'M380 96 l8 12 M400 92 v14 M420 96 l-8 12', 'M324 500 l-8 12 M340 500 l2 13 M356 500 l8 11 M444 500 l-8 12 M460 500 l2 13 M476 500 l8 11'] },
    { id: 'oveja', titulo: 'La oveja', cat: 'animales', rareza: 'comun', precio: { p: 0, d: 1 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 516, 240, 22), rc(330, 462, 26, 46, 10), rc(444, 462, 26, 46, 10),
        c(140, 462, 26), c(140, 462, 10),
        e(258, 262, 78, 70), e(542, 262, 78, 70), e(250, 362, 56, 50), e(550, 362, 56, 50), c(400, 270, 138), e(302, 392, 82, 70), e(498, 392, 82, 70), c(400, 404, 86),
        e(300, 274, 38, 20), e(500, 274, 38, 20), e(400, 302, 92, 102), c(368, 292, 12), c(432, 292, 12), c(332, 332, 15), c(468, 332, 15),
      ],
      lineas: ['M386 330 Q400 340 414 330', 'M364 288 a4 4 0 1 0 8 0 M428 288 a4 4 0 1 0 8 0', 'M262 190 q14 -14 28 -4 M512 186 q16 -12 30 0 M330 470 v28 M354 470 v28 M444 470 v28 M470 470 v28', 'M120 470 q8 -12 20 -6 M660 480 q8 -12 20 -6'] },
    { id: 'pato', titulo: 'El pato', cat: 'animales', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 446 Q200 414 400 440 T800 434 V560 H0 Z'),
        e(336, 484, 40, 18), e(462, 486, 40, 18), p('M520 302 L614 240 L574 332 Z'), e(380, 362, 160, 106),
        e(372, 350, 82, 50), c(232, 222, 86), p('M166 222 Q88 226 86 250 Q130 270 196 254 Z'),
        c(214, 200, 13), c(252, 256, 14), c(624, 430, 44), c(674, 400, 30), p('M700 400 L730 408 L700 418 Z'),
      ],
      lineas: ['M332 340 Q360 372 410 384 M384 366 Q396 380 408 390', 'M210 196 a4 4 0 1 0 8 0', 'M120 500 q20 -10 40 0 M560 510 q20 -10 40 0 M672 392 a3 3 0 1 0 6 0', 'M560 240 L540 300 M580 252 L562 304'] },
    { id: 'caballo', titulo: 'El caballo', cat: 'animales', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 522, 230, 20),
        c(272, 170, 58), c(528, 170, 58), c(316, 262, 50), c(484, 262, 50), c(400, 120, 62),
        p('M310 172 L286 70 L370 132 Z'), p('M490 172 L514 70 L430 132 Z'), p('M318 152 L304 98 L348 130 Z'), p('M482 152 L496 98 L452 130 Z'),
        e(400, 292, 122, 166), e(400, 434, 92, 74), e(372, 434, 13, 18), e(428, 434, 13, 18), c(345, 282, 16), c(455, 282, 16),
        p('M352 136 Q382 194 400 198 Q418 194 448 136 Q400 164 352 136 Z'),
      ],
      lineas: ['M340 468 Q400 490 460 468', 'M340 280 a4 4 0 1 0 8 0 M450 280 a4 4 0 1 0 8 0', 'M292 210 Q280 240 288 262 M508 210 Q520 240 512 262', 'M400 200 Q396 250 402 300'] },
    { id: 'mono', titulo: 'El mono', cat: 'animales', rareza: 'raro', precio: { p: 1, d: 1 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 470 Q200 440 400 456 T800 448 V560 H0 Z'),
        c(222, 242, 54), c(578, 242, 54), c(222, 242, 32), c(578, 242, 32), c(400, 268, 150),
        p('M400 190 C310 190 280 250 290 300 C300 380 350 420 400 420 C450 420 500 380 510 300 C520 250 490 190 400 190 Z'),
        e(400, 352, 80, 56), e(400, 330, 18, 12), c(350, 272, 16), c(450, 272, 16), c(318, 352, 15), c(482, 352, 15),
        p('M110 502 Q122 440 200 430 Q150 456 152 502 Z'),
      ],
      lineas: ['M372 372 Q400 392 428 372', 'M344 268 a4 4 0 1 0 8 0 M444 268 a4 4 0 1 0 8 0', 'M382 116 q10 -16 22 -6', 'M122 494 Q150 470 190 450'] },
    { id: 'cebra', titulo: 'La cebra', cat: 'animales', rareza: 'raro', precio: { p: 2, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 522, 230, 20),
        c(272, 172, 56), c(528, 172, 56), c(400, 122, 60),
        p('M310 172 L286 70 L370 132 Z'), p('M490 172 L514 70 L430 132 Z'), p('M318 152 L304 98 L348 130 Z'), p('M482 152 L496 98 L452 130 Z'),
        e(400, 292, 122, 166), rc(322, 192, 18, 148, 9), rc(391, 152, 20, 254, 10), rc(460, 192, 18, 148, 9),
        e(400, 434, 92, 74), e(372, 434, 13, 18), e(428, 434, 13, 18), c(345, 282, 16), c(455, 282, 16),
      ],
      lineas: ['M340 468 Q400 490 460 468', 'M340 280 a4 4 0 1 0 8 0 M450 280 a4 4 0 1 0 8 0', 'M286 214 Q276 240 284 262 M514 214 Q524 240 516 262', 'M360 160 Q366 180 356 196 M444 160 Q438 180 448 196'] },
    { id: 'hipopotamo', titulo: 'El hipopótamo', cat: 'animales', rareza: 'raro', precio: { p: 0, d: 2 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 446 Q200 414 400 440 T800 434 V560 H0 Z'),
        c(286, 152, 30), c(514, 152, 30), c(286, 152, 15), c(514, 152, 15), e(400, 400, 196, 120),
        e(400, 252, 150, 124), c(345, 216, 14), c(455, 216, 14), c(300, 292, 16), c(500, 292, 16),
        e(400, 362, 150, 94), e(350, 340, 20, 26), e(450, 340, 20, 26), rc(366, 438, 22, 34, 9), rc(412, 438, 22, 34, 9),
      ],
      lineas: ['M330 406 Q400 430 470 406', 'M339 214 a5 5 0 1 0 10 0 M449 214 a5 5 0 1 0 10 0', 'M80 500 q24 -12 48 0 M560 500 q24 -12 48 0 M610 520 q20 -10 40 0', 'M256 120 q10 -14 22 -6 M522 120 q14 -12 26 0'] },
    { id: 'leon', titulo: 'El león', cat: 'animales', rareza: 'especial', precio: { p: 3, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 524, 220, 20),
        c(400, 286, 182), c(250, 178, 64), c(550, 178, 64), c(400, 116, 68), c(232, 300, 58), c(568, 300, 58), c(272, 416, 60), c(528, 416, 60), c(400, 452, 62),
        c(316, 196, 30), c(484, 196, 30), c(316, 196, 16), c(484, 196, 16),
        e(308, 478, 46, 30), e(492, 478, 46, 30),
        e(400, 296, 118, 112), e(400, 350, 72, 54), p('M376 322 L424 322 L400 348 Z'), c(362, 278, 14), c(438, 278, 14), c(326, 350, 14), c(474, 350, 14),
      ],
      lineas: ['M368 368 Q400 388 432 368', 'M356 276 a4 4 0 1 0 8 0 M432 276 a4 4 0 1 0 8 0', 'M214 160 q10 -16 24 -10 M544 144 q14 -8 26 4 M252 398 q6 -14 20 -12 M520 392 q14 -4 22 8', 'M300 486 a8 8 0 1 0 16 0 M484 486 a8 8 0 1 0 16 0'] },
    { id: 'jirafa', titulo: 'La jirafa', cat: 'animales', rareza: 'especial', precio: { p: 2, d: 1 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 526, 220, 18), rc(360, 86, 14, 58, 7), rc(426, 86, 14, 58, 7), c(367, 80, 17), c(433, 80, 17),
        e(298, 190, 42, 20), e(502, 190, 42, 20), rc(358, 330, 84, 196, 30), c(382, 398, 20), c(420, 446, 18), c(390, 492, 16),
        e(400, 250, 96, 120), e(400, 328, 72, 50), c(378, 330, 8), c(422, 330, 8), c(358, 236, 13), c(442, 236, 13), c(328, 300, 12), c(472, 300, 12),
      ],
      lineas: ['M394 112 q8 -14 18 -8 M440 112 q10 -12 18 -2', 'M372 356 Q400 372 428 356', 'M352 232 a4 4 0 1 0 8 0 M436 232 a4 4 0 1 0 8 0', 'M300 186 Q320 194 336 188 M464 188 Q480 194 500 186'] },
    { id: 'elefante', titulo: 'El elefante', cat: 'animales', rareza: 'especial', precio: { p: 3, d: 0 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), e(400, 522, 230, 20), e(230, 270, 96, 126), e(570, 270, 96, 126), e(238, 280, 60, 86), e(562, 280, 60, 86),
        c(400, 270, 122), p('M356 300 Q336 380 354 450 Q364 500 410 506 Q442 504 448 478 Q420 484 404 458 Q392 420 400 388 Q406 360 440 300 Z'),
        c(354, 254, 14), c(446, 254, 14), c(318, 320, 16), c(482, 320, 16),
        p('M352 402 L332 448 L358 420 Z'), p('M448 402 L468 448 L442 420 Z'),
      ],
      lineas: ['M370 398 Q392 408 414 400 M362 432 Q392 446 424 434', 'M348 250 a4 4 0 1 0 8 0 M440 250 a4 4 0 1 0 8 0', 'M196 310 Q206 350 196 386 M604 310 Q594 350 604 386', 'M392 478 q10 10 22 6'] },
    { id: 'cocodrilo', titulo: 'El cocodrilo', cat: 'animales', rareza: 'especial', precio: { p: 2, d: 1 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), p('M0 450 Q200 424 400 448 T800 440 V560 H0 Z'),
        p('M560 430 Q700 440 760 400 Q742 470 640 488 Q580 492 520 470 Z'),
        p('M250 318 L270 270 L296 314 Z'), p('M330 308 L352 258 L380 306 Z'), p('M414 308 L438 264 L462 320 Z'),
        p('M110 412 Q120 332 260 318 Q420 300 520 332 Q560 352 560 412 Q540 472 380 478 Q200 484 126 458 Q104 442 110 412 Z'),
        c(250, 332, 32), c(330, 328, 32), c(250, 336, 16), c(330, 332, 16),
        p('M186 462 L200 436 L214 462 Z'), p('M238 464 L252 438 L266 464 Z'), p('M290 464 L304 438 L318 464 Z'), p('M342 462 L356 436 L370 462 Z'),
      ],
      lineas: ['M140 448 Q330 468 540 424 M192 336 a4 4 0 1 0 8 0 M322 332 a4 4 0 1 0 8 0', 'M180 400 q14 -14 28 0 M234 388 q14 -14 28 0 M440 398 q14 -14 28 0 M494 386 q14 -14 28 0', 'M80 500 q24 -12 48 0 M600 520 q24 -12 48 0'] },
    { id: 'camello', titulo: 'El camello', cat: 'animales', rareza: 'super', precio: { p: 3, d: 1 },
      regiones: [
        p('M0 0 H800 V560 H0 Z'), c(668, 102, 54), p('M0 470 Q200 430 420 462 T800 452 V560 H0 Z'),
        c(200, 384, 110), c(600, 384, 110), c(322, 140, 28), c(478, 140, 28), c(322, 140, 14), c(478, 140, 14),
        e(400, 280, 135, 150), p('M348 142 Q400 86 452 142 Q400 120 348 142 Z'),
        e(400, 352, 108, 92), e(364, 352, 14, 22), e(436, 352, 14, 22), c(340, 260, 16), c(460, 260, 16), c(296, 322, 15), c(504, 322, 15),
      ],
      lineas: ['M368 414 Q400 434 432 414', 'M334 256 a4 4 0 1 0 8 0 M454 256 a4 4 0 1 0 8 0', 'M232 340 Q214 380 232 420 M568 340 Q586 380 568 420', 'M372 76 l-8 12 M400 70 v14 M428 76 l8 12 M120 500 q24 -12 48 0 M640 510 q24 -12 48 0'] },
  ];
  PAGINAS.push(...NUEVOS);

  // ---- categorías, colores y precios
  const CATCOL = { animales: '#FF9A5C', comida: '#FF8FB8', naturaleza: '#5DC46B', fantasia: '#9B7BF0', vehiculos: '#58B4F0', lugares: '#F0A93B', fiesta: '#FF6FA5' };
  const CATNOM = { todas: 'Todos', animales: 'Animales', comida: 'Comida', naturaleza: 'Naturaleza', fantasia: 'Fantasía', vehiculos: 'Vehículos', lugares: 'Lugares', fiesta: 'Fiesta' };
  const CATS_ORDEN = ['todas', 'animales', 'comida', 'naturaleza', 'fantasia', 'vehiculos', 'lugares', 'fiesta'];
  const catDe = pg => pg.cat || 'animales';
  const colDe = pg => pg.color || CATCOL[catDe(pg)] || '#FF8FB8';
  const precioDe = pg => pg.precio || { p: 0, d: 0 };
  const abierto = pg => !!pg.gratis || E.desbloqueado('dibujo:' + pg.id);
  function catsPresentes() {
    const set = {}; PAGINAS.forEach(pg => { set[catDe(pg)] = true; });
    return ['todas'].concat(CATS_ORDEN.slice(1).filter(c2 => set[c2]));
  }

  const REGIONES_POR_ID = {}; PAGINAS.forEach(pg => { REGIONES_POR_ID[pg.id] = pg.regiones.length; });

  // ---------------------------------------------------------------- voz
  let voces = [];
  function cargarVoces() { try { voces = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (err) { voces = []; } }
  if (window.speechSynthesis) { cargarVoces(); try { speechSynthesis.onvoiceschanged = cargarVoces; } catch (err) {} }
  function vozEs() { if (!voces.length) cargarVoces(); return voces.find(v => /^es/i.test(v.lang)) || null; }
  function callar() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (err) {} }
  function hablar(texto, op = {}) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    try {
      if (!voces.length) cargarVoces();
      const u = new SpeechSynthesisUtterance(texto), v = vozEs();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'es-ES'; u.rate = op.rate || 0.92; u.pitch = op.pitch || 1.15;
      speechSynthesis.speak(u);
    } catch (err) {}
  }

  // ---------------------------------------------------------------- estado
  let raizRef = null, modo = 'galeria', idx = 0, colorSel = 0, paginaGal = 0, catSel = 'todas', confirmar = null;
  const lector = () => E.listo();
  const pintadas = () => lector().pintadas || (lector().pintadas = {});
  const vozActiva = () => lector().voz !== false;
  function decir(texto, op) { if (!vozActiva()) return; callar(); hablar(texto, op); }
  function completadas() {
    const m = pintadas(); let n = 0;
    PAGINAS.forEach(pg => { const arr = m[pg.id]; if (Array.isArray(arr) && arr.length >= REGIONES_POR_ID[pg.id] && arr.slice(0, REGIONES_POR_ID[pg.id]).every(x => Number.isInteger(x) && x >= 0)) n++; });
    return n;
  }
  const nombre = () => (lector().nombre || '').trim() || 'artista';
  CC.Colorear = { estrellasPintadas: completadas, paginas: PAGINAS, abierto, precioDe, catDe, colDe, nombreDeCat: cat => CATNOM[cat] || cat, vistaPrevia: (pg, w, h) => miniatura(pg, coloresDe(pg), w, h), contenido: pg => dibujo(pg, coloresDe(pg), false) };

  function coloresDe(pg) { const m = pintadas()[pg.id]; if (!Array.isArray(m)) return pg.regiones.map(() => -1); return pg.regiones.map((_, i) => (Number.isInteger(m[i]) && m[i] >= 0 && m[i] < PALETA.length ? m[i] : -1)); }
  function guardarColores(pg, arr) { pintadas()[pg.id] = arr; CC.guardar(); }

  function forma(r, fill, attrs) {
    const st = `fill="${fill}" stroke="#2E2545" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" ${attrs || ''}`;
    if (r.t === 'circle') return `<circle cx="${r.cx}" cy="${r.cy}" r="${r.r}" ${st}/>`;
    if (r.t === 'ellipse') return `<ellipse cx="${r.cx}" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" ${st}/>`;
    if (r.t === 'rect') return `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="${r.rx}" ${st}/>`;
    return `<path d="${r.d}" ${st}/>`;
  }
  function dibujo(pg, cols, conClick) {
    let s = '';
    pg.regiones.forEach((r, i) => {
      const col = cols[i] >= 0 ? PALETA[cols[i]] : '#FFFFFF';
      s += conClick
        ? `<g class="region-color" data-region="${i}" role="button" tabindex="0" aria-label="Zona ${i + 1} para pintar">${forma(r, col)}</g>`
        : forma(r, col);
    });
    (pg.lineas || []).forEach(d => { s += `<path d="${d}" fill="none" stroke="#2E2545" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`; });
    return s;
  }
  function miniatura(pg, cols, w, h) {
    return `<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 800 560" preserveAspectRatio="xMidYMid meet"><rect x="0" y="0" width="800" height="560" rx="40" fill="#FFF7E8"/>${dibujo(pg, cols, false)}</svg>`;
  }

  function botonVoz(x, y) {
    const on = vozActiva();
    return `<g data-accion="voz" role="button" tabindex="0" aria-label="${on ? 'Apagar la voz' : 'Prender la voz'}" transform="translate(${x} ${y})"><g class="btn-cuerpo">
      <rect x="-92" y="-22" width="184" height="58" rx="29" fill="${on ? '#178F84' : '#D9C4A3'}"/><rect x="-92" y="-28" width="184" height="56" rx="28" fill="${on ? '#2EC4B6' : '#FFF7E8'}" stroke="#FFFDF8" stroke-width="5"/>
      ${A.iconoSVG(on ? 'altavoz' : 'silencio', -72, -13, 28, on ? '#FFFDF8' : '#9A7B55')}
      <text x="20" y="8" text-anchor="middle" font-size="25" font-weight="600" fill="${on ? '#FFFDF8' : '#9A7B55'}">Voz ${on ? 'sí' : 'no'}</text></g></g>`;
  }

  // ---------------------------------------------------------------- galería / tienda de dibujos
  function tarjeta(pg, i, cx, top) {
    const cols = coloresDe(pg), ab = abierto(pg), llena = ab && cols.length > 0 && cols.every(x => x >= 0), empezada = ab && cols.some(x => x >= 0);
    const pr = precioDe(pg), alcanza = E.puede(pr), R = E.RAREZAS[pg.rareza || 'comun'] || E.RAREZAS.comun;
    let s = `<g class="cuento-card" data-accion="abrir" data-val="${i}" role="button" tabindex="0" aria-label="${ab ? 'Pintar ' + pg.titulo : 'Canjear ' + pg.titulo + ' por ' + E.textoPrecio(pr)}" transform="translate(${cx} ${top})">
      <rect x="-158" y="5" width="316" height="288" rx="26" fill="#E4AEC6" opacity=".5"/>
      <rect x="-158" y="0" width="316" height="284" rx="26" fill="#FFFDF8"/>
      <path d="M-158 26 A26 26 0 0 1 -132 0 H132 A26 26 0 0 1 158 26 V40 H-158 Z" fill="${ab ? colDe(pg) : R.fondo}"/>
      <text x="0" y="27" text-anchor="middle" font-size="${pg.titulo.length > 15 ? 17 : 20}" font-weight="700" fill="${ab ? '#FFFDF8' : R.color}">${pg.titulo}</text>
      <g transform="translate(-100 48)">${miniatura(pg, ab ? cols : pg.regiones.map(() => -1), 200, 126)}</g>`;
    if (ab) {
      const fill = llena ? '#FFC83D' : empezada ? '#57A44A' : '#8A6BE0', labio = llena ? '#D69C14' : empezada ? '#3E8A33' : '#6648BF';
      const txt = llena ? '¡Completo!' : empezada ? 'Seguir pintando' : 'Pintar', tc = llena ? C.tinta : '#FFFDF8';
      s += `<g transform="translate(0 221)"><rect x="-92" y="-17" width="184" height="46" rx="23" fill="${labio}"/><rect x="-92" y="-22" width="184" height="44" rx="22" fill="${fill}" stroke="#FFFDF8" stroke-width="4"/><text x="0" y="8" text-anchor="middle" font-size="${llena ? 23 : 21}" font-weight="600" fill="${tc}">${txt}</text></g>
        <text x="${llena ? -14 : 0}" y="266" text-anchor="middle" font-size="15" font-weight="600" fill="#9A7B55">${pg.gratis ? 'Dibujo gratis' : 'Desbloqueado'}</text>`;
      if (llena) s += `<g transform="translate(122 224)"><circle r="19" fill="#FFF7E8" stroke="#FFC83D" stroke-width="4"/>${E.estrellaSVG('p', 0, 0, 11)}</g>`;
    } else {
      if (!alcanza) s += `<g transform="translate(0 112)" opacity=".95"><circle r="29" fill="#FFFDF8" stroke="#C9C2D8" stroke-width="4"/><rect x="-12" y="-5" width="24" height="20" rx="5" fill="#C9C2D8"/><path d="M-7 -5 V-12 Q-7 -21 0 -21 Q7 -21 7 -12 V-5" stroke="#C9C2D8" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
      s += E.rarezaSVG(0, 194, pg.rareza || 'comun', 13);
      s += E.precioSVG(0, 219, pr, 20, C.tinta);
      s += `<g transform="translate(0 249)"><rect x="-86" y="-15" width="172" height="40" rx="20" fill="${alcanza ? '#D69C14' : '#BDB6CE'}"/><rect x="-86" y="-20" width="172" height="38" rx="19" fill="${alcanza ? '#FFC83D' : '#E6E1EF'}" stroke="#FFFDF8" stroke-width="4"/><text x="0" y="5" text-anchor="middle" font-size="${alcanza ? 22 : 17}" font-weight="700" fill="${alcanza ? C.tinta : '#716A8C'}">${alcanza ? 'Canjear' : 'Faltan estrellas'}</text></g>`;
    }
    return s + '</g>';
  }

  function vistaGaleria() {
    const cats = catsPresentes();
    if (cats.indexOf(catSel) < 0) catSel = 'todas';
    const lista = PAGINAS.map((pg, i) => ({ pg, i })).filter(o => catSel === 'todas' || catDe(o.pg) === catSel);
    const totalPag = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
    paginaGal = Math.max(0, Math.min(totalPag - 1, paginaGal));
    let s = `<rect width="1600" height="900" fill="#FFF3F8"/>
      <g opacity=".55">${Array.from({ length: 16 }, (_, k) => { const a = (k * 22.5 - 90) * Math.PI / 180, w = 0.1; return `<path d="M800 430 L${(800 + Math.cos(a - w) * 1200).toFixed(0)} ${(430 + Math.sin(a - w) * 1200).toFixed(0)} L${(800 + Math.cos(a + w) * 1200).toFixed(0)} ${(430 + Math.sin(a + w) * 1200).toFixed(0)} Z" fill="#FFE1EE"/>`; }).join('')}</g>
      <text x="800" y="58" text-anchor="middle" font-size="46" font-weight="700" fill="#E36C98" stroke="#FFFDF8" stroke-width="11" stroke-linejoin="round" paint-order="stroke">Rincón de colorear</text>
      <text x="800" y="90" text-anchor="middle" font-size="20" font-weight="500" fill="${C.tinta}" opacity=".75">Ganá estrellas plateadas y doradas, y canjealas por dibujos nuevos</text>`;
    // chips de categorías
    const anchos = cats.map(c2 => Math.max(70, Math.round((CATNOM[c2] || c2).length * 12.5 + 34)));
    let total = anchos.reduce((a2, b2) => a2 + b2 + 10, -10), cx = 800 - total / 2;
    cats.forEach((c2, k) => {
      const w = anchos[k], act = c2 === catSel;
      s += `<g data-accion="cat" data-val="${c2}" role="button" tabindex="0" aria-label="Categoría ${CATNOM[c2] || c2}" transform="translate(${(cx + w / 2).toFixed(1)} 122)"><g class="btn-cuerpo">
        <rect x="${-w / 2}" y="-14" width="${w}" height="36" rx="18" fill="${act ? '#D94E86' : '#E0CBA7'}"/>
        <rect x="${-w / 2}" y="-18" width="${w}" height="34" rx="17" fill="${act ? '#FF6FA5' : '#FFFDF8'}" ${act ? '' : 'stroke="#FFFDF8" stroke-width="3"'}/>
        <text x="0" y="5" text-anchor="middle" font-size="19" font-weight="700" fill="${act ? '#FFFDF8' : '#7A5F52'}">${CATNOM[c2] || c2}</text></g></g>`;
      cx += w + 10;
    });
    // tarjetas
    const xs = [292, 632, 972, 1312];
    lista.slice(paginaGal * POR_PAGINA, paginaGal * POR_PAGINA + POR_PAGINA).forEach((o, k) => {
      s += tarjeta(o.pg, o.i, xs[k % 4], k < 4 ? 152 : 456);
    });
    if (totalPag > 1) {
      s += `<g data-accion="pag" data-val="-1" role="button" tabindex="0" aria-label="Dibujos anteriores" transform="translate(62 446)"><g class="btn-cuerpo"><circle cy="6" r="34" fill="#D9A9BE"/><circle r="34" fill="#FFFDF8" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -16, -16, 32, '#E36C98')}</g></g>
        <g data-accion="pag" data-val="1" role="button" tabindex="0" aria-label="Más dibujos" transform="translate(1538 446)"><g class="btn-cuerpo"><circle cy="6" r="34" fill="#D9A9BE"/><circle r="34" fill="#FFFDF8" stroke="#FFFDF8" stroke-width="5"/><g transform="rotate(180)">${A.iconoSVG('flecha', -16, -16, 32, '#E36C98')}</g></g></g>`;
    }
    s += `<text x="800" y="790" text-anchor="middle" font-size="22" font-weight="600" fill="#9A7B55">Página ${paginaGal + 1} de ${totalPag} · ${lista.length} dibujos</text>
      ${E.pildora(800, 832, { fondo: '#FFFDF8' })}
      <g data-accion="atras" role="button" tabindex="0" aria-label="Volver a los cuentos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="40" fill="#C8432F"/><circle r="40" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -22, -22, 44, '#FFFDF8')}</g></g>`;
    return s;
  }

  function modalHTML() {
    if (!confirmar) return '';
    const pg = PAGINAS[confirmar.idx], pr = precioDe(pg);
    if (!pg) return '';
    return `<g class="col-modal" transform="translate(800 450)">
      <rect x="-900" y="-500" width="1800" height="1000" fill="#1E1830" opacity=".45" data-accion="no-canjear"/>
      <rect x="-250" y="-198" width="500" height="396" rx="36" fill="#D9B8C8"/>
      <rect x="-250" y="-204" width="500" height="396" rx="36" fill="#FFFDF8"/>
      <g transform="translate(-136 -188)">${miniatura(pg, coloresDe(pg), 272, 152)}</g>
      <text x="0" y="-8" text-anchor="middle" font-size="26" font-weight="700" fill="${C.tinta}">¿Canjear “${pg.titulo}”?</text>
      ${E.rarezaSVG(0, 18, pg.rareza || 'comun', 14)}
      ${E.precioSVG(0, 54, pr, 24, C.tinta)}
      <g data-accion="si-canjear" role="button" tabindex="0" aria-label="Sí, canjear" transform="translate(-112 126)"><g class="btn-cuerpo"><rect x="-90" y="-14" width="180" height="54" rx="27" fill="#57A44A"/><rect x="-90" y="-20" width="180" height="52" rx="26" fill="#74C365" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="13" text-anchor="middle" font-size="24" font-weight="700" fill="#FFFDF8">Sí, canjear</text></g></g>
      <g data-accion="no-canjear" role="button" tabindex="0" aria-label="Mejor no" transform="translate(112 126)"><g class="btn-cuerpo"><rect x="-90" y="-14" width="180" height="54" rx="27" fill="#B9B2CC"/><rect x="-90" y="-20" width="180" height="52" rx="26" fill="#E6E1EF" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="13" text-anchor="middle" font-size="24" font-weight="700" fill="#5B5480">Mejor no</text></g></g>
      <text x="0" y="176" text-anchor="middle" font-size="15" font-weight="600" fill="#9A7B55">Tenés ${E.saldo().p} plateadas y ${E.saldo().d} doradas</text>
    </g>`;
  }

  function vistaPintar() {
    const pg = PAGINAS[idx], cols = coloresDe(pg), n = pg.regiones.length, hechas = cols.filter(x => x >= 0).length;
    let s = `<rect width="1600" height="900" fill="#FFF3F8"/>
      <rect x="50" y="140" width="1064" height="682" rx="46" fill="#E9D9BC" transform="translate(0 8)"/><rect x="50" y="132" width="1064" height="682" rx="46" fill="#FFFDF8"/>
      <g transform="translate(182 180) scale(1.04)">${dibujo(pg, cols, true)}</g>
      <rect x="1140" y="140" width="410" height="682" rx="46" fill="#E9D9BC" transform="translate(0 8)"/><rect x="1140" y="132" width="410" height="682" rx="46" fill="#FFFDF8"/>
      <rect x="1190" y="160" width="310" height="52" rx="26" fill="#FFE1EE"/><text x="1345" y="195" text-anchor="middle" font-size="27" font-weight="700" fill="#E36C98">${pg.titulo}</text>`;
    PALETA.forEach((col, i) => {
      const cx = 1215 + (i % 3) * 130, cy = 276 + Math.floor(i / 3) * 82, sel = i === colorSel;
      s += `<g data-accion="color" data-val="${i}" role="button" tabindex="0" aria-label="Color ${NOMBRES[i]}" transform="translate(${cx} ${cy})">
        <g class="btn-cuerpo">${sel ? `<circle r="46" fill="none" stroke="${C.tinta}" stroke-width="6"/>` : ''}<circle cy="4" r="36" fill="#D9C4A3" opacity="${sel ? 0 : 1}"/><circle r="36" fill="${col}" stroke="${col === '#FFF7E8' ? '#D9CFC0' : '#FFFDF8'}" stroke-width="5"/></g></g>`;
    });
    s += `<g transform="translate(1345 604)"><rect x="-128" y="-22" width="256" height="46" rx="23" fill="#FFF1D9"/><circle cx="-96" cy="1" r="15" fill="${PALETA[colorSel]}" stroke="${PALETA[colorSel] === '#FFF7E8' ? '#D9CFC0' : '#FFFDF8'}" stroke-width="4"/><text x="14" y="9" text-anchor="middle" font-size="25" font-weight="600" fill="#9A7B55">Color: ${NOMBRES[colorSel]}</text></g>
      <g data-accion="borrar" role="button" tabindex="0" aria-label="Borrar los colores" transform="translate(1345 672)"><g class="btn-cuerpo"><rect x="-130" y="-22" width="260" height="60" rx="30" fill="#D9C4A3"/><rect x="-130" y="-28" width="260" height="58" rx="29" fill="#FFF1D9" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('basura', -104, -13, 28, C.tinta)}<text x="16" y="2" text-anchor="middle" font-size="27" font-weight="600" fill="${C.tinta}">Borrar todo</text></g></g>
      <g data-accion="galeria" role="button" tabindex="0" aria-label="Elegir otro dibujo" transform="translate(1345 744)"><g class="btn-cuerpo"><rect x="-130" y="-22" width="260" height="60" rx="30" fill="#6648BF"/><rect x="-130" y="-28" width="260" height="58" rx="29" fill="#8A6BE0" stroke="#FFFDF8" stroke-width="5"/><text x="0" y="2" text-anchor="middle" font-size="27" font-weight="600" fill="#FFFDF8">Otro dibujo</text></g></g>
      <rect x="150" y="66" width="330" height="46" rx="23" fill="#FFFDF8"/><text x="315" y="97" text-anchor="middle" font-size="23" font-weight="600" fill="${C.tinta}">Pintado: ${hechas} de ${n} zonas</text>
      ${E.pildora(760, 89, { fondo: '#FFFDF8' })}
      ${botonVoz(1090, 78)}
      <g data-accion="galeria" role="button" tabindex="0" aria-label="Volver a los dibujos" transform="translate(78 78)"><g class="btn-cuerpo"><circle cy="6" r="40" fill="#C8432F"/><circle r="40" fill="#FF6B57" stroke="#FFFDF8" stroke-width="5"/>${A.iconoSVG('flecha', -22, -22, 44, '#FFFDF8')}</g></g>`;
    return s;
  }

  function pintar() {
    const v = raizRef && raizRef.querySelector('#col-vista');
    if (v) v.innerHTML = modo === 'galeria' ? vistaGaleria() + modalHTML() : vistaPintar();
  }

  function pintarRegion(i) {
    const pg = PAGINAS[idx], cols = coloresDe(pg);
    if (i < 0 || i >= pg.regiones.length) return;
    const antes = cols.filter(x => x >= 0).length;
    cols[i] = colorSel; guardarColores(pg, cols);
    const g = raizRef && raizRef.querySelector(`[data-region="${i}"]`);
    if (g) { g.innerHTML = forma(pg.regiones[i], PALETA[colorSel]); g.classList.remove('pop-zona'); void g.getBoundingClientRect(); g.classList.add('pop-zona'); }
    S.pop(1 + Math.random() * 0.4);
    const despues = cols.filter(x => x >= 0).length;
    raizRef.querySelectorAll('#col-vista text').forEach(t => { if (/^Pintado:/.test(t.textContent)) t.textContent = `Pintado: ${despues} de ${pg.regiones.length} zonas`; });
    if (despues > antes && despues === pg.regiones.length) {
      S.exito(); S.yupi(); Fx.confeti(560, 320, 60); Fx.estrellitas(560, 360, 14);
      const c2 = completadas();
      const frase = `¡Quedó hermoso, ${nombre()}! Ganaste 1 plateada` + (c2 % 5 === 0 ? ' y 1 dorada' : '');
      Fx.burbuja(800, 300, frase, { fs: 31, dur: 2600 });
      decir(frase);
    }
  }

  function confirmarCanje() {
    if (!confirmar) return;
    const i = confirmar.idx, pg = PAGINAS[i]; confirmar = null;
    if (!pg) { pintar(); return; }
    if (E.canjear('dibujo:' + pg.id, precioDe(pg))) {
      S.exito(); S.yupi(); Fx.confeti(800, 300, 50); Fx.estrellitas(800, 300, 12);
      const frase = `¡Desbloqueaste “${pg.titulo}”!`;
      Fx.burbuja(800, 250, frase, { fs: 30, dur: 1900 });
      decir(frase);
    } else S.nada();
    pintar();
  }

  CC.registrar('colorear', {
    montar(raiz) {
      raizRef = raiz; modo = 'galeria'; idx = 0; colorSel = 0; paginaGal = 0; catSel = 'todas'; confirmar = null;
      CC.fondo('#FFF3F8');
      raiz.innerHTML = `<g class="escena-colorear"><g id="col-vista"></g>${CC.htmlGrano(0.4)}${CC.htmlControles({ menu: false })}</g>`;
      pintar();
      CC.util.escuchar(raiz, 'pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (confirmar) {
          const bm = CC.cerca(e, '[data-accion]'), am = bm && bm.getAttribute('data-accion');
          if (am === 'si-canjear') confirmarCanje();
          else if (am === 'no-canjear') { confirmar = null; S.tap(); pintar(); }
          return;
        }
        if (modo === 'pintar') {
          const reg = CC.cerca(e, '[data-region]');
          if (reg) { pintarRegion(Number(reg.getAttribute('data-region'))); return; }
        }
        const acc = CC.cerca(e, '[data-accion]'); if (!acc) return;
        const a = acc.getAttribute('data-accion'), val = acc.getAttribute('data-val');
        if (a === 'abrir') {
          const i = Number(val), pg = PAGINAS[i];
          if (!pg) return;
          if (abierto(pg)) { idx = i; modo = 'pintar'; S.pop(1.1); callar(); pintar(); decir(`${pg.titulo}. ¡A pintar!`); return; }
          const pr = precioDe(pg);
          if (E.puede(pr)) { confirmar = { idx: i }; S.tap(); pintar(); }
          else {
            S.nada();
            const falta = E.textoFalta(pr);
            Fx.burbuja(800, 250, `Faltan ${falta} para “${pg.titulo}”`, { fs: 28, dur: 2000 });
            if (vozActiva()) decir(`Te faltan ${falta}. Leé un cuento, jugá un minijuego o pintá dibujos`);
          }
          return;
        } else if (a === 'cat') { catSel = val || 'todas'; paginaGal = 0; S.tap(); pintar(); }
        else if (a === 'color') {
          colorSel = Number(val); S.nota(TONOS[colorSel] || 660, 0.26, 0.18); callar(); pintar();
          if (vozActiva()) decir(NOMBRES[colorSel], { rate: 0.85, pitch: 1.2 });
        } else if (a === 'voz') {
          lector().voz = !vozActiva(); CC.guardar(); callar(); S.tap(); pintar();
          if (vozActiva()) decir('Voz encendida');
        } else if (a === 'borrar') {
          const estaba = completadas(); guardarColores(PAGINAS[idx], PAGINAS[idx].regiones.map(() => -1)); S.plop(); callar(); pintar();
          if (vozActiva()) decir(estaba > completadas() ? 'Todo borrado. Esta estrella vuelve cuando termines de pintar' : 'Todo borrado');
        } else if (a === 'galeria') { callar(); S.tap(); modo = 'galeria'; pintar(); }
        else if (a === 'pag') {
          const lista = PAGINAS.filter(pg => catSel === 'todas' || catDe(pg) === catSel), totalPag = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
          paginaGal = ((paginaGal + Number(val)) % totalPag + totalPag) % totalPag; S.tap(); pintar();
        } else if (a === 'atras') { callar(); S.tap(); CC.ir('cuentos', { x: 78, y: 78, color: '#FFF3DC' }); }
      });
      S.musica('cajita');
    },
    desmontar() { callar(); raizRef = null; modo = 'galeria'; confirmar = null; },
  });
})();
