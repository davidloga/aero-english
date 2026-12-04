/* Buscador inteligente ES/EN: sin conexión, con sinónimos y tolerancia a faltas. */
(function (root) {
  'use strict';

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9ñ\s-]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }

  var STOP = ('el la los las un una unos unas de del al a en y o u que se es esta este esto estan esta ' +
    'con por para lo le les mi tu su me te como digo decir dice cuando donde hay ha he muy mas ' +
    'the a an of to in on at is are be it this that and or for with by as there i you we how do say ' +
    'please por favor puedo puedes quiero ingles english traducir traduccion').split(' ');
  var STOPSET = {}; STOP.forEach(function (w) { STOPSET[w] = 1; });

  /* Grupos de sinónimos: cada palabra de un grupo equivale a las demás (español e inglés). */
  var GRUPOS = [
    'roce rozar rozando rozado roza rozamiento chafing chafe chafed rubbing',
    'grieta grietas agrietado fisura fisurado crack cracked cracks',
    'falta faltan falta ausente ausencia missing absent sin',
    'sellante sellantes sellado sellar masilla sealant sealing seal sealed',
    'curado curar curada cured cure curing',
    'cable cables hilo wire wires',
    'mazo mazos arnes cableado harness bundle loom',
    'abrazadera abrazaderas clamp clamps',
    'brida bridas cincho cable tie ties',
    'conector conectores clavija connector connectors plug',
    'masa metalizacion bonding bond ground earth',
    'remache remaches rivet rivets',
    'fijacion fijaciones tornillo tornillos perno pernos fastener fasteners bolt bolts screw',
    'tuerca tuercas nut nuts',
    'arandela arandelas washer washers',
    'frenado alambre frenar lockwire safety wire',
    'pasador cotter pin',
    'taladro taladros agujero agujeros hole holes drilled drill',
    'avellanado countersink',
    'abolladura bollo abollado dent dented',
    'aranazo aranazos rayon rayado raya scratch scratched',
    'muesca mella gouge nick',
    'rebaba rebabas desbarbar burr burrs deburr deburred',
    'corrosion oxido oxidado corroido corrosion corroded rust',
    'pintura pintar paint painted coating recubrimiento',
    'imprimacion primer',
    'holgura hueco gap',
    'separacion distancia clearance',
    'tolerancia tolerancias tolerance limits limites',
    'medir medida medicion medido measure measurement measured value valor',
    'calibracion calibrado calibrated calibration',
    'par apriete torque dinamometrica',
    'plano planos drawing drawings',
    'informe report reporte',
    'no conformidad ncr non conformance nonconformance',
    'disposicion disposition',
    'retrabajo retrabajar rework',
    'reparar reparacion repair',
    'firma firmar firmado sign signed sign off',
    'sello sellar stamp stamped',
    'inspeccion inspeccionar revisar revision check inspection inspect inspected',
    'aceptado aceptar aceptada accepted accept acceptable',
    'rechazado rechazar rechazada rejected reject',
    'pieza piezas part parts',
    'danado dano danos damaged damage',
    'herramienta herramientas tool tools',
    'fod objeto extrano restos debris foreign',
    'viruta virutas chips swarf',
    'limpio limpieza limpiar clean cleaning',
    'suciedad sucio contaminacion contaminado contamination contaminated grease grasa',
    'burbuja burbujas poros porosidad bubbles bubble porosity voids void',
    'cordon fillet bead',
    'caducado caducidad expired expiry',
    'pegajoso tacky sticky',
    'aislamiento insulation',
    'malla apantallamiento shield shielding',
    'crimpado crimp',
    'etiqueta identificacion label tag identification',
    'curvatura radio bend radius',
    'tenso tirante tension tight',
    'flojo suelto loose',
    'apretado apretada overtightened tight',
    'borde afilado sharp edge',
    'rutado ruta recorrido routing routed route',
    'pasamuros grommet',
    'delaminacion delamination',
    'despegue despegado disbond disbonded',
    'impacto golpe impact',
    'fuga fugas leak leaking',
    'combustible fuel',
    'suplemento calce shim shims',
    'escalon desajuste mismatch step',
    'ovalizado elongated',
    'enrasado flush',
    'sobresale sobresaliente proud',
    'urgente urgent',
    'repetir repite repeat',
    'despacio slowly',
    'reunion meeting',
    'correo email mail',
    'causa raiz root cause',
    'accion correctiva corrective action',
    'cliente customer',
    'relevo turno shift handover',
    'seguridad safety',
    'gafas glasses',
    'guantes gloves'
  ];
  var SYN = {};
  GRUPOS.forEach(function (g, i) { g.split(' ').forEach(function (w) { (SYN[w] = SYN[w] || []).push('g' + i); }); });

  function stem(w) {
    if (w.length > 5 && /(ando|iendo|ados|idas|idos|adas)$/.test(w)) return w.slice(0, -4);
    if (w.length > 4 && /(ado|ada|ido|ida|ing|ed|es)$/.test(w)) return w.slice(0, w.length - (/(ing|ado|ada|ido|ida)$/.test(w) ? 3 : 2));
    if (w.length > 3 && /s$/.test(w)) return w.slice(0, -1);
    return w;
  }

  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }

  function keys(word) {
    var k = { w: word, s: stem(word), g: SYN[word] || SYN[stem(word)] || [] };
    return k;
  }

  var DOCS = [], VOCAB = {};
  function build() {
    DOCS = [];
    root.FRASES.forEach(function (f) { DOCS.push({ tipo: 'frase', ref: f, txt: f.es + ' ' + f.en }); });
    root.DEFECTOS.forEach(function (d) { DOCS.push({ tipo: 'defecto', ref: d, txt: d.es + ' ' + d.en + ' ' + d.ej, extra: d.desc }); });
    DOCS.forEach(function (doc) {
      doc.tok = {}; doc.stem = {}; doc.grp = {};
      norm(doc.txt).split(' ').forEach(function (w) {
        if (!w || STOPSET[w]) return;
        var k = keys(w); doc.tok[w] = 1; doc.stem[k.s] = 1; k.g.forEach(function (g) { doc.grp[g] = 1; });
        VOCAB[w] = 1;
      });
      doc.ext = norm(doc.extra || '');
    });
  }

  /* Corrige palabras mal escritas hacia el vocabulario conocido. */
  function corregir(w) {
    if (VOCAB[w] || SYN[w] || w.length < 4) return w;
    var best = w, bd = w.length > 6 ? 2 : 1;
    Object.keys(VOCAB).concat(Object.keys(SYN)).forEach(function (v) { var d = lev(w, v); if (d <= bd) { bd = d; best = v; } });
    return best;
  }

  function buscar(q) {
    if (!DOCS.length) build();
    var raw = norm(q).split(' ').filter(function (w) { return w && !STOPSET[w]; });
    if (!raw.length) return [];
    var terms = raw.map(corregir).map(keys);
    var res = [];
    DOCS.forEach(function (doc) {
      var score = 0, hits = 0;
      terms.forEach(function (t) {
        var s = 0;
        if (doc.tok[t.w]) s = 3;
        else if (doc.stem[t.s]) s = 2.5;
        else if (t.g.some(function (g) { return doc.grp[g]; })) s = 2;
        else if (t.w.length >= 4 && Object.keys(doc.tok).some(function (w) { return w.indexOf(t.w) === 0; })) s = 1.5;
        else if (doc.ext.indexOf(t.s) > -1) s = 0.5;
        if (s) { score += s; hits++; }
      });
      if (!hits) return;
      score = score * (hits / terms.length);
      if (doc.tipo === 'defecto') score += 0.3;
      var n = norm(doc.txt).split(' ').length;
      score -= n * 0.01;
      res.push({ doc: doc, score: score, hits: hits });
    });
    var max = Math.max.apply(null, res.map(function (r) { return r.hits; }).concat(0));
    var min = Math.min(max, Math.ceil(terms.length / 2));
    res = res.filter(function (r) { return r.hits >= min; }).sort(function (a, b) { return (b.hits === max) - (a.hits === max) || b.score - a.score; });
    var full = res.filter(function (r) { return r.hits === max; }).length;
    return res.slice(0, max === terms.length && terms.length > 1 ? Math.max(full, Math.min(full + 6, 12)) : 25);
  }

  /* Palabras a resaltar en un texto según la búsqueda. */
  function marcas(q) {
    var raw = norm(q).split(' ').filter(function (w) { return w && !STOPSET[w]; }).map(corregir);
    var set = {};
    raw.forEach(function (w) {
      set[w] = 1; set[stem(w)] = 1;
      (SYN[w] || SYN[stem(w)] || []).forEach(function (g) { GRUPOS[+g.slice(1)].split(' ').forEach(function (x) { set[x] = 1; }); });
    });
    return set;
  }

  root.Buscador = { buscar: buscar, marcas: marcas, norm: norm, stem: stem };
})(window);
