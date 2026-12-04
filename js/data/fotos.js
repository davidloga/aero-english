/* Fotos reales de ejemplo, solo de dominio público o con licencia libre (Wikimedia Commons).
   Clave: nombre en inglés del defecto. Se muestran con su autor, licencia y enlace a la ficha original. */
(function (root) {
  'use strict';
  var F = {
    'Filiform corrosion': ['Filiform_corrosion_on_painted_aluminum.jpg', 'Matador', 'Licencia libre (Wikimedia Commons)', 'Corrosión filiforme avanzando desde una raya en aluminio pintado.'],
    'Corrosion': ['Korrosion_Aluminium.jpg', 'W. Schäfer', 'Licencia libre (Wikimedia Commons)', 'Corrosión en aluminio.'],
    'Pitting corrosion': ['Corrosion.Pit.jpg', 'Derek Mawhinney', 'Licencia libre (Wikimedia Commons)', 'Picadura de corrosión antes y después del chorreado (tubería de acero).'],
    'Exfoliation corrosion': ['Corrosión_por_exfoliación_en_aluminio_-_01.jpg', 'Wikimedia Commons', 'Licencia libre (Wikimedia Commons)', 'Corrosión por exfoliación en una pieza de aluminio de unos 14 mm.'],
    'Galvanic corrosion': ['Galvanic_corrosion_of_aluminum_and_steel_in_seawater.jpg', 'Webcorr', 'Licencia libre (Wikimedia Commons)', 'Corrosión galvánica entre aluminio y acero en agua de mar.'],
    'Stress corrosion cracking': ['Stress-Corrosion-Cracking-caused-by-weld-stress-01.jpg', 'Uwe Aranas', 'CC BY-SA (ver ficha)', 'Grietas por corrosión bajo tensión junto a una soldadura.'],
    'Delamination': ['Delamination-CFRP.jpg', 'Kolossos', 'CC BY-SA 2.5 / GFDL', 'Delaminación de un laminado de fibra de carbono tras un ensayo de compresión.'],
    'Bird strike damage': ['C-130_and_Hawk_inside_nosecone.jpg', 'U.S. Air Force', 'Dominio público', 'Radomo de un C-130 perforado por el impacto de un ave.'],
    'Fan blade damage': ['JT8D_Engine_after_Bird_Strike.jpg', 'Plenumchamber', 'CC BY-SA 2.5', 'Álabes del fan de un motor JT8D dañados tras una ingestión de ave.'],
    'Intergranular corrosion': ['Intergranular_corrosion.JPG', 'Wikimedia Commons', 'Licencia libre (Wikimedia Commons)', 'Corrosión intergranular en una pieza de aluminio.'],
    /* Fotos reales del elemento (no del defecto) */
    'Overtightened cable tie': ['Cable_ties.jpg', 'Wikimedia Commons', 'CC BY-SA 3.0 / GFDL', 'Bridas (cable ties). Foto del elemento: una brida demasiado apretada deforma el mazo.', 1]
  };
  root.FOTOS = {};
  Object.keys(F).forEach(function (k) {
    var f = F[k];
    root.FOTOS[k] = {
      url: 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f[0]) + '?width=900',
      autor: f[1], licencia: f[2], pie: f[3], elemento: !!f[4],
      fuente: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f[0])
    };
  });
})(window);
