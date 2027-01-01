/* Violeta's World — K-Pop: grupos y looks originales hechos con el Vestidor.
   Personajes caricatura 100 % originales inspirados en el estilo de cada grupo e integrante (sin fotos ni logos oficiales);
   los nombres de los grupos e integrantes son solo texto. Se canjean en la Tienda y se aplican en el Vestidor → Grupos.
   Cada look busca acercarse al integrante real con los recursos del Vestidor: tono de piel, color y peinado de pelo,
   ropa/colores característicos, accesorio y expresión. */
(function () {
  'use strict';
  const CC = (window.CC = window.CC || {});

  // cfg: { piel (0-5), pelo (0-9), colorPelo (0-10), ropa (0-11), estiloRopa, extra, cara }
  // piel: 0 muy clara, 1 clara, 2 trigueña clara, 3 trigueña, 4 morena, 5 morena oscura
  // pelo: 0 bob, 1 coletas, 2 mono, 3 rizado, 4 corto, 5 largo, 6 chongos, 7 trenzas, 8 coletaAlta, 9 ondas
  // colorPelo: 0 negro, 1 castaño, 2 cobrizo, 3 rubio, 4 rosa, 5 turquesa, 6 violeta, 7 lila, 8 azul, 9 rojo, 10 gris
  // ropa: 0 coral, 1 amarillo, 2 turquesa, 3 azul, 4 uva, 5 rosa, 6 verde, 7 naranja, 8 fucsia, 9 dorado, 10 plateado, 11 negro
  // estiloRopa: camiseta, vestido, overol, pijama, superheroe, brujita, deportivo, chaqueta, princesa, astronauta
  // extra: ninguno, corona, lazo, flor, gafas, gafasSol, orejasGato, estrellas, unicornio, gorroNavidad, gorroBruja, antifaz, auriculares, vincha, coronaFlores
  // cara: feliz, risa, guino, sorpresa, lengua, enamorado
  const grupos = [
    {
      id: 'katseye', nombre: 'KATSEYE', color: '#FF4F9A',
      miembros: [
        { id: 'kpop:katseye:sophia', nombre: 'Sophia', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 1, pelo: 5, colorPelo: 1, ropa: 8, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'risa' } },
        { id: 'kpop:katseye:lara', nombre: 'Lara', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 2, pelo: 9, colorPelo: 0, ropa: 9, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'guino' } },
        { id: 'kpop:katseye:daniela', nombre: 'Daniela', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 2, pelo: 8, colorPelo: 1, ropa: 10, estiloRopa: 'deportivo', extra: 'vincha', cara: 'feliz' } },
        { id: 'kpop:katseye:manon', nombre: 'Manon', rareza: 'especial', precio: { p: 3, d: 0 },
          cfg: { piel: 0, pelo: 9, colorPelo: 0, ropa: 5, estiloRopa: 'vestido', extra: 'lazo', cara: 'enamorado' } },
        { id: 'kpop:katseye:megan', nombre: 'Megan', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 1, pelo: 7, colorPelo: 0, ropa: 4, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'guino' } },
        { id: 'kpop:katseye:yoonchae', nombre: 'Yoonchae', rareza: 'super', precio: { p: 0, d: 4 },
          cfg: { piel: 0, pelo: 0, colorPelo: 0, ropa: 2, estiloRopa: 'deportivo', extra: 'vincha', cara: 'risa' } },
      ],
    },
    {
      id: 'blackpink', nombre: 'BLACKPINK', color: '#E8337F',
      miembros: [
        { id: 'kpop:blackpink:jisoo', nombre: 'Jisoo', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 0, pelo: 9, colorPelo: 0, ropa: 4, estiloRopa: 'vestido', extra: 'lazo', cara: 'feliz' } },
        { id: 'kpop:blackpink:jennie', nombre: 'Jennie', rareza: 'mega', precio: { p: 0, d: 5 },
          cfg: { piel: 0, pelo: 6, colorPelo: 0, ropa: 11, estiloRopa: 'chaqueta', extra: 'corona', cara: 'guino' } },
        { id: 'kpop:blackpink:rose', nombre: 'Rosé', rareza: 'super', precio: { p: 3, d: 1 },
          cfg: { piel: 0, pelo: 5, colorPelo: 3, ropa: 5, estiloRopa: 'vestido', extra: 'flor', cara: 'enamorado' } },
        { id: 'kpop:blackpink:lisa', nombre: 'Lisa', rareza: 'mega', precio: { p: 2, d: 3 },
          cfg: { piel: 2, pelo: 8, colorPelo: 0, ropa: 9, estiloRopa: 'deportivo', extra: 'vincha', cara: 'risa' } },
      ],
    },
    {
      id: 'newjeans', nombre: 'NewJeans', color: '#3F8CE8',
      miembros: [
        { id: 'kpop:newjeans:minji', nombre: 'Minji', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 5, colorPelo: 0, ropa: 3, estiloRopa: 'camiseta', extra: 'auriculares', cara: 'feliz' } },
        { id: 'kpop:newjeans:hanni', nombre: 'Hanni', rareza: 'especial', precio: { p: 1, d: 2 },
          cfg: { piel: 0, pelo: 0, colorPelo: 0, ropa: 2, estiloRopa: 'overol', extra: 'lazo', cara: 'risa' } },
        { id: 'kpop:newjeans:danielle', nombre: 'Danielle', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 0, pelo: 9, colorPelo: 1, ropa: 6, estiloRopa: 'vestido', extra: 'estrellas', cara: 'enamorado' } },
        { id: 'kpop:newjeans:haerin', nombre: 'Haerin', rareza: 'especial', precio: { p: 0, d: 3 },
          cfg: { piel: 0, pelo: 0, colorPelo: 0, ropa: 4, estiloRopa: 'camiseta', extra: 'orejasGato', cara: 'sorpresa' } },
        { id: 'kpop:newjeans:hyein', nombre: 'Hyein', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 1, pelo: 8, colorPelo: 1, ropa: 8, estiloRopa: 'chaqueta', extra: 'vincha', cara: 'guino' } },
      ],
    },
    {
      id: 'lesserafim', nombre: 'LE SSERAFIM', color: '#F2A03D',
      miembros: [
        { id: 'kpop:lesserafim:sakura', nombre: 'Sakura', rareza: 'raro', precio: { p: 1, d: 1 },
          cfg: { piel: 0, pelo: 0, colorPelo: 2, ropa: 5, estiloRopa: 'camiseta', extra: 'estrellas', cara: 'feliz' } },
        { id: 'kpop:lesserafim:chaewon', nombre: 'Chaewon', rareza: 'especial', precio: { p: 3, d: 0 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 8, estiloRopa: 'chaqueta', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:lesserafim:yunjin', nombre: 'Yunjin', rareza: 'super', precio: { p: 4, d: 0 },
          cfg: { piel: 0, pelo: 9, colorPelo: 1, ropa: 10, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'risa' } },
        { id: 'kpop:lesserafim:kazuha', nombre: 'Kazuha', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 5, colorPelo: 0, ropa: 3, estiloRopa: 'camiseta', extra: 'flor', cara: 'feliz' } },
        { id: 'kpop:lesserafim:eunchae', nombre: 'Eunchae', rareza: 'comun', precio: { p: 0, d: 1 },
          cfg: { piel: 0, pelo: 8, colorPelo: 1, ropa: 1, estiloRopa: 'overol', extra: 'lazo', cara: 'risa' } },
      ],
    },
    {
      id: 'itzy', nombre: 'ITZY', color: '#FF6B57',
      miembros: [
        { id: 'kpop:itzy:yeji', nombre: 'Yeji', rareza: 'mega', precio: { p: 3, d: 2 },
          cfg: { piel: 0, pelo: 8, colorPelo: 0, ropa: 10, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'sorpresa' } },
        { id: 'kpop:itzy:lia', nombre: 'Lia', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 0, pelo: 9, colorPelo: 3, ropa: 2, estiloRopa: 'vestido', extra: 'vincha', cara: 'feliz' } },
        { id: 'kpop:itzy:ryujin', nombre: 'Ryujin', rareza: 'especial', precio: { p: 1, d: 2 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 11, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:itzy:chaeryeong', nombre: 'Chaeryeong', rareza: 'comun', precio: { p: 1, d: 0 },
          cfg: { piel: 0, pelo: 9, colorPelo: 1, ropa: 6, estiloRopa: 'camiseta', extra: 'lazo', cara: 'risa' } },
        { id: 'kpop:itzy:yuna', nombre: 'Yuna', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 0, pelo: 5, colorPelo: 0, ropa: 8, estiloRopa: 'vestido', extra: 'lazo', cara: 'enamorado' } },
      ],
    },
    {
      id: 'ive', nombre: 'IVE', color: '#A65CE8',
      miembros: [
        { id: 'kpop:ive:yujin', nombre: 'Yujin', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 0, pelo: 0, colorPelo: 0, ropa: 3, estiloRopa: 'deportivo', extra: 'vincha', cara: 'risa' } },
        { id: 'kpop:ive:gaeul', nombre: 'Gaeul', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 4, colorPelo: 1, ropa: 10, estiloRopa: 'chaqueta', extra: 'auriculares', cara: 'feliz' } },
        { id: 'kpop:ive:rei', nombre: 'Rei', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 0, pelo: 5, colorPelo: 0, ropa: 5, estiloRopa: 'vestido', extra: 'lazo', cara: 'enamorado' } },
        { id: 'kpop:ive:wonyoung', nombre: 'Wonyoung', rareza: 'super', precio: { p: 3, d: 1 },
          cfg: { piel: 0, pelo: 9, colorPelo: 1, ropa: 5, estiloRopa: 'princesa', extra: 'corona', cara: 'guino' } },
        { id: 'kpop:ive:liz', nombre: 'Liz', rareza: 'raro', precio: { p: 1, d: 1 },
          cfg: { piel: 0, pelo: 5, colorPelo: 3, ropa: 1, estiloRopa: 'camiseta', extra: 'auriculares', cara: 'risa' } },
        { id: 'kpop:ive:leeseo', nombre: 'Leeseo', rareza: 'comun', precio: { p: 1, d: 0 },
          cfg: { piel: 0, pelo: 8, colorPelo: 1, ropa: 8, estiloRopa: 'deportivo', extra: 'estrellas', cara: 'feliz' } },
      ],
    },
    {
      id: 'aespa', nombre: 'aespa', color: '#2EC4B6',
      miembros: [
        { id: 'kpop:aespa:karina', nombre: 'Karina', rareza: 'mega', precio: { p: 2, d: 3 },
          cfg: { piel: 0, pelo: 5, colorPelo: 0, ropa: 11, estiloRopa: 'chaqueta', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:aespa:giselle', nombre: 'Giselle', rareza: 'especial', precio: { p: 1, d: 2 },
          cfg: { piel: 0, pelo: 9, colorPelo: 9, ropa: 4, estiloRopa: 'vestido', extra: 'estrellas', cara: 'enamorado' } },
        { id: 'kpop:aespa:winter', nombre: 'Winter', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 0, pelo: 0, colorPelo: 0, ropa: 2, estiloRopa: 'deportivo', extra: 'vincha', cara: 'feliz' } },
        { id: 'kpop:aespa:ningning', nombre: 'Ningning', rareza: 'especial', precio: { p: 0, d: 3 },
          cfg: { piel: 0, pelo: 8, colorPelo: 0, ropa: 8, estiloRopa: 'chaqueta', extra: 'lazo', cara: 'risa' } },
      ],
    },
    {
      id: 'twice', nombre: 'TWICE', color: '#FF7FB0',
      miembros: [
        { id: 'kpop:twice:nayeon', nombre: 'Nayeon', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 0, pelo: 2, colorPelo: 1, ropa: 7, estiloRopa: 'vestido', extra: 'lazo', cara: 'risa' } },
        { id: 'kpop:twice:jeongyeon', nombre: 'Jeongyeon', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 6, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'feliz' } },
        { id: 'kpop:twice:momo', nombre: 'Momo', rareza: 'super', precio: { p: 1, d: 3 },
          cfg: { piel: 0, pelo: 9, colorPelo: 3, ropa: 8, estiloRopa: 'deportivo', extra: 'vincha', cara: 'guino' } },
        { id: 'kpop:twice:sana', nombre: 'Sana', rareza: 'especial', precio: { p: 3, d: 0 },
          cfg: { piel: 0, pelo: 5, colorPelo: 2, ropa: 5, estiloRopa: 'vestido', extra: 'flor', cara: 'enamorado' } },
        { id: 'kpop:twice:jihyo', nombre: 'Jihyo', rareza: 'mega', precio: { p: 2, d: 3 },
          cfg: { piel: 2, pelo: 9, colorPelo: 1, ropa: 9, estiloRopa: 'vestido', extra: 'corona', cara: 'feliz' } },
      ],
    },
    {
      id: 'babymonster', nombre: 'BABYMONSTER', color: '#8A6BE0',
      miembros: [
        { id: 'kpop:babymonster:ruka', nombre: 'Ruka', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 8, colorPelo: 1, ropa: 4, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:babymonster:pharita', nombre: 'Pharita', rareza: 'raro', precio: { p: 1, d: 1 },
          cfg: { piel: 2, pelo: 5, colorPelo: 0, ropa: 5, estiloRopa: 'camiseta', extra: 'lazo', cara: 'feliz' } },
        { id: 'kpop:babymonster:asa', nombre: 'Asa', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 11, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'sorpresa' } },
        { id: 'kpop:babymonster:ahyeon', nombre: 'Ahyeon', rareza: 'super', precio: { p: 3, d: 1 },
          cfg: { piel: 0, pelo: 8, colorPelo: 0, ropa: 8, estiloRopa: 'chaqueta', extra: 'vincha', cara: 'risa' } },
        { id: 'kpop:babymonster:rami', nombre: 'Rami', rareza: 'especial', precio: { p: 0, d: 3 },
          cfg: { piel: 0, pelo: 0, colorPelo: 0, ropa: 2, estiloRopa: 'vestido', extra: 'auriculares', cara: 'feliz' } },
      ],
    },
    {
      id: 'bts', nombre: 'BTS', color: '#7B5CE6',
      miembros: [
        { id: 'kpop:bts:rm', nombre: 'RM', rareza: 'mega', precio: { p: 3, d: 2 },
          cfg: { piel: 2, pelo: 3, colorPelo: 0, ropa: 4, estiloRopa: 'chaqueta', extra: 'gafas', cara: 'guino' } },
        { id: 'kpop:bts:jin', nombre: 'Jin', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 0, pelo: 4, colorPelo: 1, ropa: 5, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'risa' } },
        { id: 'kpop:bts:suga', nombre: 'SUGA', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 3, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'feliz' } },
        { id: 'kpop:bts:jhope', nombre: 'j-hope', rareza: 'raro', precio: { p: 1, d: 1 },
          cfg: { piel: 2, pelo: 4, colorPelo: 1, ropa: 1, estiloRopa: 'deportivo', extra: 'vincha', cara: 'risa' } },
        { id: 'kpop:bts:jimin', nombre: 'Jimin', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 0, pelo: 0, colorPelo: 0, ropa: 10, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'guino' } },
        { id: 'kpop:bts:v', nombre: 'V', rareza: 'mega', precio: { p: 0, d: 5 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 11, estiloRopa: 'chaqueta', extra: 'gafasSol', cara: 'guino' } },
        { id: 'kpop:bts:jungkook', nombre: 'Jungkook', rareza: 'super', precio: { p: 3, d: 1 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 11, estiloRopa: 'deportivo', extra: 'vincha', cara: 'feliz' } },
      ],
    },
    {
      id: 'straykids', nombre: 'Stray Kids', color: '#E8505B',
      miembros: [
        { id: 'kpop:straykids:bangchan', nombre: 'Bang Chan', rareza: 'mega', precio: { p: 2, d: 3 },
          cfg: { piel: 1, pelo: 3, colorPelo: 0, ropa: 4, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:straykids:leeknow', nombre: 'Lee Know', rareza: 'especial', precio: { p: 1, d: 2 },
          cfg: { piel: 0, pelo: 4, colorPelo: 1, ropa: 10, estiloRopa: 'camiseta', extra: 'orejasGato', cara: 'feliz' } },
        { id: 'kpop:straykids:changbin', nombre: 'Changbin', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 1, pelo: 4, colorPelo: 0, ropa: 11, estiloRopa: 'camiseta', extra: 'gafas', cara: 'risa' } },
        { id: 'kpop:straykids:hyunjin', nombre: 'Hyunjin', rareza: 'super', precio: { p: 4, d: 0 },
          cfg: { piel: 0, pelo: 5, colorPelo: 0, ropa: 4, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'guino' } },
        { id: 'kpop:straykids:felix', nombre: 'Felix', rareza: 'mega', precio: { p: 3, d: 2 },
          cfg: { piel: 0, pelo: 9, colorPelo: 3, ropa: 9, estiloRopa: 'chaqueta', extra: 'vincha', cara: 'risa' } },
      ],
    },
    {
      id: 'txt', nombre: 'TXT', color: '#5AB8F0',
      miembros: [
        { id: 'kpop:txt:soobin', nombre: 'Soobin', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 3, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'feliz' } },
        { id: 'kpop:txt:yeonjun', nombre: 'Yeonjun', rareza: 'mega', precio: { p: 1, d: 4 },
          cfg: { piel: 1, pelo: 4, colorPelo: 8, ropa: 8, estiloRopa: 'chaqueta', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:txt:beomgyu', nombre: 'Beomgyu', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 0, pelo: 5, colorPelo: 1, ropa: 6, estiloRopa: 'camiseta', extra: 'ninguno', cara: 'risa' } },
        { id: 'kpop:txt:taehyun', nombre: 'Taehyun', rareza: 'raro', precio: { p: 1, d: 1 },
          cfg: { piel: 0, pelo: 4, colorPelo: 0, ropa: 1, estiloRopa: 'camiseta', extra: 'gafas', cara: 'feliz' } },
        { id: 'kpop:txt:hueningkai', nombre: 'Huening Kai', rareza: 'especial', precio: { p: 3, d: 0 },
          cfg: { piel: 0, pelo: 3, colorPelo: 3, ropa: 2, estiloRopa: 'deportivo', extra: 'vincha', cara: 'risa' } },
      ],
    },
  ];

  function miembros() {
    const out = [];
    grupos.forEach(g => g.miembros.forEach(m => out.push(Object.assign({ grupo: g.id, grupoNombre: g.nombre, color: g.color }, m))));
    return out;
  }
  function porId(id) { return miembros().find(m => m.id === id) || null; }
  function grupo(id) { return grupos.find(g => g.id === id) || null; }

  CC.Kpop = { grupos, miembros, porId, grupo };
})();
