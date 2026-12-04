/* Fotos reales de ejemplo, solo de dominio público o con licencia libre (Wikimedia Commons).
   Clave: nombre en inglés del defecto. Se muestran con su autor, licencia y enlace a la ficha original. */
(function (root) {
  'use strict';
  var F = {
    'Crack': ['Southwest_Airlines_Flight_812_damaged_aircraft_NTSB_photo.jpg', 'NTSB', 'Dominio público', 'Rotura por fatiga en el revestimiento superior del fuselaje (informe NTSB AAB-13-02).'],
    'Filiform corrosion': ['Filiform_corrosion_on_painted_aluminum.jpg', 'Matador', 'Licencia libre (Wikimedia Commons)', 'Corrosión filiforme avanzando desde una raya en aluminio pintado.'],
    'Corrosion': ['Korrosion_Aluminium.jpg', 'W. Schäfer', 'Licencia libre (Wikimedia Commons)', 'Corrosión en aluminio.'],
    'Pitting corrosion': ['Corrosion.Pit.jpg', 'Derek Mawhinney', 'Licencia libre (Wikimedia Commons)', 'Picadura de corrosión antes y después del chorreado (tubería de acero).'],
    'Exfoliation corrosion': ['Corrosión_por_exfoliación_en_aluminio_-_01.jpg', 'Wikimedia Commons', 'Licencia libre (Wikimedia Commons)', 'Corrosión por exfoliación en una pieza de aluminio de unos 14 mm.'],
    'Galvanic corrosion': ['Galvanic_corrosion_of_aluminum_and_steel_in_seawater.jpg', 'Webcorr', 'Licencia libre (Wikimedia Commons)', 'Corrosión galvánica entre aluminio y acero en agua de mar.'],
    'Stress corrosion cracking': ['Stress-Corrosion-Cracking-caused-by-weld-stress-01.jpg', 'Uwe Aranas', 'CC BY-SA (ver ficha)', 'Grietas por corrosión bajo tensión junto a una soldadura.'],
    'Delamination': ['Delamination-CFRP.jpg', 'Kolossos', 'CC BY-SA 2.5 / GFDL', 'Delaminación de un laminado de fibra de carbono tras un ensayo de compresión.'],
    'Bird strike damage': ['C-130_and_Hawk_inside_nosecone.jpg', 'U.S. Air Force', 'Dominio público', 'Radomo de un C-130 perforado por el impacto de un ave.'],
    'Fan blade damage': ['JT8D_Engine_after_Bird_Strike.jpg', 'Plenumchamber', 'CC BY-SA 2.5', 'Álabes del fan de un motor JT8D dañados tras una ingestión de ave.'],
    'FOD (foreign object debris)': ['Small_debris,_big_problem_121012-A-CK382-038.jpg', 'U.S. Army', 'Dominio público', 'Recogida de FOD en una zona de operación de aeronaves.'],
    'Intergranular corrosion': ['Intergranular_corrosion.JPG', 'Wikimedia Commons', 'Licencia libre (Wikimedia Commons)', 'Corrosión intergranular en una pieza de aluminio.'],
    /* Fotos reales del elemento (no del defecto) */
    'Chafing': ['US_Navy_091212-N-3038W-040_Aviation_Electrician\'s_Mate_3rd_Class_Terry_Ward_performs_maintenance_on_the_wiring_harness_of_an_EA-6B_Prowler.jpg', 'U.S. Navy', 'Dominio público', 'Mantenimiento de un mazo de cables en un avión. Foto del elemento: el roce se produce donde el mazo toca la estructura.', 1],
    'Incorrect routing': ['Wiring_assemblies_at_a_junction_box_on_the_fire_wall_of_a_B-25_bomber.jpg', 'Office of War Information (EE. UU.)', 'Dominio público', 'Mazos llegando a una caja de conexiones. Foto del elemento: el rutado debe seguir el plano.', 1],
    'Unsupported harness': ['US_Navy_100816-N-3327M-047_Aviation_Electrician\'s_Mate_Airman_Hugh_Ratsch,_from_Montegomery,_Ala.,_installs_the_electrical_harnesses.jpg', 'U.S. Navy', 'Dominio público', 'Instalación de mazos eléctricos. Foto del elemento: cada tramo debe ir sujeto con sus abrazaderas.', 1],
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
