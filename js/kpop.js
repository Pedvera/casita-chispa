/* Violeta's World — K-Pop: grupos y looks originales hechos con el Vestidor.
   Personajes caricatura 100 % originales inspirados en el estilo de cada grupo (sin fotos ni logos oficiales);
   los nombres de los grupos e integrantes son solo texto. Se canjean en la Tienda y se aplican en el Vestidor → Grupos. */
(function () {
  'use strict';
  const CC = (window.CC = window.CC || {});

  // cfg: { piel (0-5), pelo (0-9), colorPelo (0-7), ropa (0-11), estiloRopa, extra, cara }
  const grupos = [
    {
      id: 'katseye', nombre: 'KATSEYE', color: '#FF4F9A',
      miembros: [
        { id: 'kpop:katseye:sophia', nombre: 'Sophia', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 1, pelo: 8, colorPelo: 0, ropa: 8, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'risa' } },
        { id: 'kpop:katseye:lara', nombre: 'Lara', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 0, pelo: 9, colorPelo: 1, ropa: 9, estiloRopa: 'chaqueta', extra: 'ninguno', cara: 'guino' } },
        { id: 'kpop:katseye:daniela', nombre: 'Daniela', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 2, pelo: 1, colorPelo: 0, ropa: 10, estiloRopa: 'deportivo', extra: 'vincha', cara: 'feliz' } },
        { id: 'kpop:katseye:manon', nombre: 'Manon', rareza: 'especial', precio: { p: 3, d: 0 },
          cfg: { piel: 3, pelo: 5, colorPelo: 4, ropa: 5, estiloRopa: 'vestido', extra: 'auriculares', cara: 'enamorado' } },
        { id: 'kpop:katseye:megan', nombre: 'Megan', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 4, pelo: 2, colorPelo: 6, ropa: 4, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'guino' } },
        { id: 'kpop:katseye:yoonchae', nombre: 'Yoonchae', rareza: 'super', precio: { p: 0, d: 4 },
          cfg: { piel: 0, pelo: 6, colorPelo: 0, ropa: 2, estiloRopa: 'deportivo', extra: 'vincha', cara: 'risa' } },
      ],
    },
    {
      id: 'blackpink', nombre: 'BLACKPINK', color: '#E8337F',
      miembros: [
        { id: 'kpop:blackpink:jisoo', nombre: 'Jisoo', rareza: 'especial', precio: { p: 2, d: 1 },
          cfg: { piel: 0, pelo: 9, colorPelo: 0, ropa: 4, estiloRopa: 'vestido', extra: 'lazo', cara: 'feliz' } },
        { id: 'kpop:blackpink:jennie', nombre: 'Jennie', rareza: 'mega', precio: { p: 0, d: 5 },
          cfg: { piel: 1, pelo: 6, colorPelo: 0, ropa: 11, estiloRopa: 'chaqueta', extra: 'corona', cara: 'guino' } },
        { id: 'kpop:blackpink:rose', nombre: 'Rosé', rareza: 'super', precio: { p: 3, d: 1 },
          cfg: { piel: 0, pelo: 5, colorPelo: 3, ropa: 5, estiloRopa: 'vestido', extra: 'flor', cara: 'enamorado' } },
        { id: 'kpop:blackpink:lisa', nombre: 'Lisa', rareza: 'mega', precio: { p: 2, d: 3 },
          cfg: { piel: 2, pelo: 1, colorPelo: 0, ropa: 9, estiloRopa: 'deportivo', extra: 'vincha', cara: 'risa' } },
      ],
    },
    {
      id: 'newjeans', nombre: 'NewJeans', color: '#3F8CE8',
      miembros: [
        { id: 'kpop:newjeans:minji', nombre: 'Minji', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 8, colorPelo: 0, ropa: 3, estiloRopa: 'camiseta', extra: 'auriculares', cara: 'feliz' } },
        { id: 'kpop:newjeans:hanni', nombre: 'Hanni', rareza: 'especial', precio: { p: 1, d: 2 },
          cfg: { piel: 1, pelo: 4, colorPelo: 0, ropa: 2, estiloRopa: 'overol', extra: 'lazo', cara: 'risa' } },
        { id: 'kpop:newjeans:danielle', nombre: 'Danielle', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 0, pelo: 5, colorPelo: 1, ropa: 6, estiloRopa: 'vestido', extra: 'estrellas', cara: 'enamorado' } },
        { id: 'kpop:newjeans:haerin', nombre: 'Haerin', rareza: 'especial', precio: { p: 0, d: 3 },
          cfg: { piel: 0, pelo: 7, colorPelo: 0, ropa: 4, estiloRopa: 'camiseta', extra: 'orejasGato', cara: 'sorpresa' } },
        { id: 'kpop:newjeans:hyein', nombre: 'Hyein', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 2, pelo: 9, colorPelo: 4, ropa: 8, estiloRopa: 'chaqueta', extra: 'vincha', cara: 'guino' } },
      ],
    },
    {
      id: 'lesserafim', nombre: 'LE SSERAFIM', color: '#F2A03D',
      miembros: [
        { id: 'kpop:lesserafim:sakura', nombre: 'Sakura', rareza: 'raro', precio: { p: 1, d: 1 },
          cfg: { piel: 0, pelo: 1, colorPelo: 4, ropa: 5, estiloRopa: 'camiseta', extra: 'estrellas', cara: 'feliz' } },
        { id: 'kpop:lesserafim:chaewon', nombre: 'Chaewon', rareza: 'especial', precio: { p: 3, d: 0 },
          cfg: { piel: 0, pelo: 4, colorPelo: 1, ropa: 8, estiloRopa: 'chaqueta', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:lesserafim:yunjin', nombre: 'Yunjin', rareza: 'super', precio: { p: 4, d: 0 },
          cfg: { piel: 0, pelo: 9, colorPelo: 2, ropa: 10, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'risa' } },
        { id: 'kpop:lesserafim:kazuha', nombre: 'Kazuha', rareza: 'raro', precio: { p: 2, d: 0 },
          cfg: { piel: 0, pelo: 2, colorPelo: 0, ropa: 6, estiloRopa: 'camiseta', extra: 'flor', cara: 'feliz' } },
        { id: 'kpop:lesserafim:eunchae', nombre: 'Eunchae', rareza: 'comun', precio: { p: 0, d: 1 },
          cfg: { piel: 1, pelo: 8, colorPelo: 1, ropa: 1, estiloRopa: 'overol', extra: 'lazo', cara: 'risa' } },
      ],
    },
    {
      id: 'itzy', nombre: 'ITZY', color: '#FF6B57',
      miembros: [
        { id: 'kpop:itzy:yeji', nombre: 'Yeji', rareza: 'mega', precio: { p: 3, d: 2 },
          cfg: { piel: 0, pelo: 6, colorPelo: 0, ropa: 10, estiloRopa: 'chaqueta', extra: 'estrellas', cara: 'sorpresa' } },
        { id: 'kpop:itzy:lia', nombre: 'Lia', rareza: 'raro', precio: { p: 0, d: 2 },
          cfg: { piel: 0, pelo: 5, colorPelo: 5, ropa: 2, estiloRopa: 'vestido', extra: 'vincha', cara: 'feliz' } },
        { id: 'kpop:itzy:ryujin', nombre: 'Ryujin', rareza: 'especial', precio: { p: 1, d: 2 },
          cfg: { piel: 1, pelo: 4, colorPelo: 0, ropa: 11, estiloRopa: 'deportivo', extra: 'auriculares', cara: 'guino' } },
        { id: 'kpop:itzy:chaeryeong', nombre: 'Chaeryeong', rareza: 'comun', precio: { p: 1, d: 0 },
          cfg: { piel: 0, pelo: 7, colorPelo: 1, ropa: 6, estiloRopa: 'camiseta', extra: 'lazo', cara: 'risa' } },
        { id: 'kpop:itzy:yuna', nombre: 'Yuna', rareza: 'super', precio: { p: 2, d: 2 },
          cfg: { piel: 0, pelo: 1, colorPelo: 6, ropa: 8, estiloRopa: 'vestido', extra: 'lazo', cara: 'enamorado' } },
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
