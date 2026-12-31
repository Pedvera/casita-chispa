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
