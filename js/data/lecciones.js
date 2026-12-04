/* Plan de aprendizaje: unidades y lecciones construidas a partir de las frases y los defectos. */
(function (root) {
  'use strict';
  var UNIDADES = [
    { id: 'u1', t: 'Inspección básica', d: 'Pedir, aceptar y rechazar una inspección', ico: '🔍', fr: ['ins'], df: [] },
    { id: 'u2', t: 'Hallazgos', d: 'Describir lo que has encontrado', ico: '⚠️', fr: ['def'], df: ['est'] },
    { id: 'u3', t: 'Documentación y NCR', d: 'Informes, disposiciones y firmas', ico: '📋', fr: ['doc'], df: [] },
    { id: 'u4', t: 'Medición', d: 'Tolerancias, herramientas y calibración', ico: '📏', fr: ['med'], df: [] },
    { id: 'u5', t: 'Sellantes', d: 'Curado, cordones y aplicación', ico: '💧', fr: ['sel'], df: ['sel'] },
    { id: 'u6', t: 'Eléctrico', d: 'Cables, conectores y metalización', ico: '⚡', fr: ['ele'], df: ['ele'] },
    { id: 'u7', t: 'Rutado de mazos', d: 'Roces, abrazaderas y separaciones', ico: '🧵', fr: [], df: ['maz'] },
    { id: 'u8', t: 'Estructura y fijaciones', d: 'Remaches, taladros y frenados', ico: '🔩', fr: ['est'], df: ['fij'] },
    { id: 'u9', t: 'Superficie y composite', d: 'Corrosión, pintura y laminados', ico: '🎨', fr: ['sup'], df: ['sup', 'com'] },
    { id: 'u10', t: 'Seguridad y FOD', d: 'Orden, limpieza y seguridad', ico: '🦺', fr: ['seg'], df: ['fod'] },
    { id: 'u11', t: 'Comunicación', d: 'Reuniones, correos y relevos', ico: '💬', fr: ['com'], df: [] }
  ];
  var POR_LECCION = 6;

  root.buildPlan = function () {
    return UNIDADES.map(function (u) {
      var items = [];
      root.DEFECTOS.forEach(function (d) { if (u.df.indexOf(d.cat) > -1) items.push({ id: d.id, es: d.es, en: d.en, tipo: 'term' }); });
      root.FRASES.forEach(function (f) { if (u.fr.indexOf(f.cat) > -1) items.push({ id: f.id, es: f.es, en: f.en, tipo: 'frase' }); });
      var lecciones = [];
      for (var i = 0; i < items.length; i += POR_LECCION) {
        var chunk = items.slice(i, i + POR_LECCION);
        if (chunk.length < 3 && lecciones.length) { lecciones[lecciones.length - 1].items = lecciones[lecciones.length - 1].items.concat(chunk); break; }
        lecciones.push({ id: u.id + '-' + (lecciones.length + 1), n: lecciones.length + 1, items: chunk });
      }
      return { id: u.id, t: u.t, d: u.d, ico: u.ico, lecciones: lecciones, items: items };
    });
  };
})(window);
