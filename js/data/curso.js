/* Curso de inglés aeronáutico para inspectores de calidad y verificadores.
   Contenido de redacción propia. Teoría, vocabulario y preguntas de examen por unidad. */
(function (root) {
  'use strict';

  root.NIVELES = [
    { id: 'n1', t: 'Nivel 1 · Básico', sub: 'Lo esencial para moverte en la línea', color: '#3B6E62' },
    { id: 'n2', t: 'Nivel 2 · Intermedio', sub: 'Describir defectos y redactar hallazgos', color: '#2F5F8A' },
    { id: 'n3', t: 'Nivel 3 · Avanzado', sub: 'Documentación, auditorías y reuniones', color: '#4B4F68' }
  ];

  /* Cada unidad: teoria [titulo, html], vocab [en, es], quiz [pregunta, opciones, índice correcto, explicación],
     fr: categorías de frases que se practican, df: categorías de defectos. */
  root.UNIDADES = [
    /* ===================== NIVEL 1 ===================== */
    {
      id: 'c1', nivel: 'n1', ico: 'user', t: 'Presentarse en la línea', d: 'Saludar, decir tu puesto y pedir ayuda',
      teoria: [
        ['Presentarte', '<p>Para presentarte usa <b>I am</b> + tu puesto. En inglés el puesto lleva artículo: <b>a</b> / <b>an</b>.</p><ul><li><b>I am a quality inspector.</b> — Soy inspector de calidad.</li><li><b>I am an inspector</b> (an delante de sonido vocálico).</li><li><b>I work in the final assembly line.</b> — Trabajo en la línea de montaje final.</li></ul><p class="tip">Error típico: decir <s>I am quality inspector</s>. Falta el artículo <b>a</b>.</p>'],
        ['Verbo to be', '<p>El verbo más usado en inspección. Sirve para describir el estado de algo.</p><table><tr><td>I am</td><td>I am not</td><td>Am I…?</td></tr><tr><td>It is</td><td>It is not (isn\'t)</td><td>Is it…?</td></tr><tr><td>They are</td><td>They are not (aren\'t)</td><td>Are they…?</td></tr></table><ul><li><b>The part is ready.</b> — La pieza está lista.</li><li><b>The clamps are missing.</b> — Faltan las abrazaderas.</li><li><b>Is the area clean?</b> — ¿Está limpia la zona?</li></ul>'],
        ['Pedir que repitan', '<p>En la línea hay ruido y acentos distintos. No pasa nada por pedir que repitan:</p><ul><li><b>Sorry, could you repeat that?</b></li><li><b>Could you speak more slowly, please?</b></li><li><b>How do you spell that?</b> — ¿Cómo se deletrea?</li></ul><p class="tip">Usa <b>could you…?</b> para pedir algo con educación. Es más suave que <b>can you…?</b></p>']
      ],
      vocab: [['quality inspector', 'inspector de calidad'], ['inspector (verifier)', 'verificador'], ['mechanic', 'mecánico / montador'], ['shift', 'turno'], ['team leader', 'jefe de equipo'], ['assembly line', 'línea de montaje'], ['hangar', 'hangar'], ['workstation', 'puesto de trabajo'], ['badge', 'tarjeta / acreditación'], ['supervisor', 'supervisor'], ['engineer', 'ingeniero'], ['customer', 'cliente']],
      fr: ['com'], df: [],
      quiz: [
        ['¿Cuál es correcta?', ['I am quality inspector.', 'I am a quality inspector.', 'I quality inspector.'], 1, 'Delante del puesto va el artículo a / an.'],
        ['«Faltan las abrazaderas» se dice…', ['The clamps is missing.', 'The clamps are missing.', 'The clamps missing.'], 1, 'Clamps es plural, así que va con are.'],
        ['Para pedir que hablen más despacio:', ['Speak slow!', 'Could you speak more slowly, please?', 'You speak slowly.'], 1, 'Could you…, please? es la forma educada.'],
        ['«Turno» en inglés es…', ['turn', 'shift', 'round'], 1, 'Shift es el turno de trabajo. Turn significa girar o el turno en un juego.'],
        ['«¿Está lista la pieza?»', ['Is the part ready?', 'The part is ready?', 'Are the part ready?'], 0, 'En las preguntas el verbo to be va delante: Is the part…?']
      ]
    },
    {
      id: 'c2', nivel: 'n1', ico: 'plane', t: 'Partes del avión', d: 'Fuselaje, alas, superficies de mando y estructura',
      teoria: [
        ['Grandes conjuntos', '<p>El avión se divide en grandes conjuntos. Aprende primero estos:</p><ul><li><b>fuselage</b> — fuselaje</li><li><b>wing</b> — ala</li><li><b>empennage / tail</b> — empenaje / cola</li><li><b>landing gear</b> — tren de aterrizaje</li><li><b>engine</b> y <b>nacelle</b> — motor y góndola</li><li><b>pylon</b> — pilón (une motor y ala)</li></ul><p class="tip">Practica tocando las zonas en <b>Herramientas → Avión interactivo</b>.</p>'],
        ['Estructura del fuselaje', '<p>Lo que ves al inspeccionar por dentro:</p><ul><li><b>skin</b> — revestimiento</li><li><b>frame (FR)</b> — cuaderna</li><li><b>stringer (STR)</b> — larguerillo</li><li><b>floor beam</b> — viga de suelo</li><li><b>clip</b> / <b>cleat</b> — escuadra de unión</li><li><b>bulkhead</b> — mamparo</li></ul><p>En el ala: <b>spar</b> (larguero), <b>rib</b> (costilla), <b>wing box</b> (cajón del ala).</p>'],
        ['Posiciones y direcciones', '<p>Para situar un hallazgo:</p><ul><li><b>LH / RH</b> (left / right hand) — izquierda / derecha, mirando hacia delante</li><li><b>forward (FWD) / aft</b> — hacia delante / hacia atrás</li><li><b>upper / lower</b> — superior / inferior</li><li><b>inboard / outboard</b> — hacia dentro / hacia fuera</li></ul><p><b>Crack found on FR 42, STR 18 RH, lower side.</b></p>']
      ],
      vocab: [['fuselage', 'fuselaje'], ['wing', 'ala'], ['skin', 'revestimiento'], ['frame', 'cuaderna'], ['stringer', 'larguerillo'], ['spar', 'larguero'], ['rib', 'costilla'], ['bulkhead', 'mamparo'], ['floor beam', 'viga de suelo'], ['landing gear', 'tren de aterrizaje'], ['rudder', 'timón de dirección'], ['elevator', 'timón de profundidad'], ['aileron', 'alerón'], ['flap', 'flap'], ['slat', 'slat (aleta de borde de ataque)'], ['spoiler', 'spoiler (aerofreno)'], ['nacelle', 'góndola del motor'], ['pylon', 'pilón'], ['radome', 'radomo'], ['fairing', 'carenado'], ['forward', 'hacia delante'], ['aft', 'hacia atrás'], ['left hand (LH)', 'lado izquierdo'], ['right hand (RH)', 'lado derecho']],
      fr: [], df: [],
      quiz: [
        ['«Cuaderna» en inglés es…', ['rib', 'frame', 'spar'], 1, 'Frame es la cuaderna del fuselaje; rib es la costilla del ala.'],
        ['«Stringer» significa…', ['larguero', 'larguerillo', 'mamparo'], 1, 'El larguero del ala es spar; stringer es el larguerillo.'],
        ['El timón de dirección es el…', ['elevator', 'aileron', 'rudder'], 2, 'Rudder = dirección; elevator = profundidad; aileron = alabeo.'],
        ['«Aft» significa…', ['hacia atrás', 'hacia delante', 'hacia arriba'], 0, 'Forward = hacia delante, aft = hacia atrás.'],
        ['La pieza que une el motor al ala es…', ['nacelle', 'pylon', 'fairing'], 1, 'El pylon une motor y ala; la nacelle es la góndola que envuelve el motor.'],
        ['«Revestimiento» del fuselaje:', ['skin', 'cover', 'shell'], 0, 'Skin es el término técnico para el revestimiento.']
      ]
    },
    {
      id: 'c3', nivel: 'n1', ico: 'hash', t: 'Números, medidas y deletreo', d: 'Alfabeto OTAN, part numbers y unidades',
      teoria: [
        ['Alfabeto OTAN', '<p>Para dictar referencias sin errores se usa el alfabeto fonético: <b>Alfa, Bravo, Charlie, Delta, Echo, Foxtrot…</b></p><p><b>«Part number D-A-5-2…»</b> se dicta: <b>Delta Alfa Five Two…</b></p><p class="tip">Tienes la tabla completa y un entrenador en <b>Herramientas → Alfabeto y números</b>.</p>'],
        ['Cómo se leen los números', '<ul><li><b>0</b> se dice <b>zero</b> (en algunos sitios <b>oh</b>, pero en referencias mejor <b>zero</b>).</li><li><b>9</b> en radio se dice <b>niner</b>.</li><li><b>2.5 mm</b> → <b>two point five millimetres</b> (en inglés el decimal es un <b>punto</b>).</li><li><b>0.25</b> → <b>zero point two five</b>.</li><li><b>1,500</b> → <b>one thousand five hundred</b> (la coma separa miles).</li></ul><p class="tip">Error típico: escribir <s>2,5 mm</s> en un informe en inglés. Se escribe <b>2.5 mm</b>.</p>'],
        ['Unidades', '<ul><li><b>mm</b> millimetre · <b>in</b> inch (pulgada) · <b>ft</b> foot</li><li><b>N·m</b> newton metre · <b>lbf·in</b> pound-force inch (par de apriete)</li><li><b>°C</b> degrees Celsius · <b>%RH</b> relative humidity</li><li><b>mΩ</b> milliohm (metalización)</li></ul><p><b>The torque value is 25 newton metres.</b></p>']
      ],
      vocab: [['part number', 'número de pieza'], ['serial number', 'número de serie'], ['batch number', 'número de lote'], ['millimetre', 'milímetro'], ['inch', 'pulgada'], ['thickness', 'espesor'], ['length', 'longitud'], ['width', 'anchura'], ['depth', 'profundidad'], ['diameter', 'diámetro'], ['decimal point', 'coma decimal (punto)'], ['tolerance', 'tolerancia']],
      fr: ['med'], df: [],
      quiz: [
        ['¿Cómo se escribe 2,5 mm en un informe en inglés?', ['2,5 mm', '2.5 mm', '2\'5 mm'], 1, 'En inglés el separador decimal es el punto.'],
        ['«D» en alfabeto OTAN es…', ['Delta', 'David', 'Dog'], 0, 'D = Delta.'],
        ['«Profundidad» se dice…', ['deep', 'depth', 'deepness'], 1, 'Depth es el sustantivo; deep es el adjetivo.'],
        ['0.25 se lee…', ['zero comma twenty-five', 'zero point two five', 'point twenty-five zero'], 1, 'Tras el punto, los decimales se leen cifra a cifra.'],
        ['«Número de lote»', ['lot piece', 'batch number', 'group number'], 1, 'Batch number (o lot number).']
      ]
    },
    {
      id: 'c4', nivel: 'n1', ico: 'search', t: 'La inspección', d: 'Pedir, aceptar y rechazar una inspección',
      teoria: [
        ['Aceptar y rechazar', '<ul><li><b>accepted</b> / <b>rejected</b> — aceptado / rechazado</li><li><b>acceptable as is</b> — aceptable tal cual</li><li><b>hold point</b> — punto de parada (no se sigue sin inspección)</li><li><b>sign off</b> — firmar la operación</li></ul><p><b>The inspection has been rejected. Please rework the fillet seal.</b></p>'],
        ['El imperativo', '<p>Para dar instrucciones claras se usa el verbo sin sujeto:</p><ul><li><b>Remove</b> the panel. — Desmonta el panel.</li><li><b>Clean</b> the area. — Limpia la zona.</li><li><b>Do not close</b> the access. — No cierres el acceso.</li></ul><p class="tip">En inglés técnico se prefiere <b>do not</b> a <b>don\'t</b>.</p>'],
        ['Preguntas útiles', '<ul><li><b>Is this ready for inspection?</b></li><li><b>Which drawing revision are you using?</b></li><li><b>Who did this task?</b></li><li><b>When will it be ready?</b></li></ul><p>Las preguntas con <b>which / who / when / where</b> empiezan por la partícula interrogativa.</p>']
      ],
      vocab: [['inspection', 'inspección'], ['accepted', 'aceptado'], ['rejected', 'rechazado'], ['hold point', 'punto de parada'], ['work order', 'orden de trabajo'], ['drawing', 'plano'], ['revision', 'revisión / edición'], ['visual inspection', 'inspección visual'], ['detailed inspection', 'inspección detallada'], ['access panel', 'panel de acceso'], ['torch', 'linterna'], ['mirror', 'espejo']],
      fr: ['ins'], df: [],
      quiz: [
        ['«No cierres el acceso» en estilo técnico:', ['Don\'t closing the access.', 'Do not close the access.', 'Not close the access.'], 1, 'Imperativo negativo: Do not + verbo.'],
        ['«Punto de parada» es…', ['stop point', 'hold point', 'break point'], 1, 'Hold point: la operación no continúa sin inspección.'],
        ['«Linterna» (en inglés británico) es…', ['lantern', 'torch', 'lamp'], 1, 'En británico torch; en americano flashlight.'],
        ['«¿Qué revisión del plano usas?»', ['Which revision of the drawing are you using?', 'What revision you use the drawing?', 'Which drawing revision you are using?'], 0, 'Partícula interrogativa + auxiliar + sujeto + verbo.'],
        ['«Aceptable tal cual»', ['acceptable as it', 'acceptable as is', 'acceptable such'], 1, 'As is es la expresión fija.']
      ]
    },

    /* ===================== NIVEL 2 ===================== */
    {
      id: 'c5', nivel: 'n2', ico: 'alert', t: 'Describir defectos', d: 'There is / there are y adjetivos de daño',
      teoria: [
        ['There is / there are', '<p>Para decir que <b>hay</b> un defecto:</p><ul><li><b>There is a scratch</b> on the skin. — Hay un arañazo.</li><li><b>There are two dents</b> near FR 40. — Hay dos abolladuras.</li><li><b>There is no</b> sealant. / <b>There are no</b> clamps. — No hay…</li></ul><p class="tip">Error típico: <s>It has a scratch</s> o <s>Has a scratch</s> para decir «hay». Se dice <b>There is</b>.</p>'],
        ['Missing, damaged, loose…', '<p>Los adjetivos de estado van <b>después</b> del verbo <b>to be</b>:</p><ul><li>The washer <b>is missing</b>. — Falta la arandela.</li><li>The connector <b>is loose</b>. — El conector está flojo.</li><li>The insulation <b>is damaged</b>. — El aislamiento está dañado.</li><li>The part <b>is out of tolerance</b>.</li></ul><p>O delante del nombre: <b>a missing washer</b>, <b>a damaged wire</b>.</p>'],
        ['Tamaño y ubicación', '<p>Un buen hallazgo dice <b>qué, dónde y cuánto</b>:</p><p><b>There is a 5 mm long scratch on the lower skin at FR 32, STR 20 LH.</b></p><ul><li><b>5 mm long / deep / wide</b> — de 5 mm de largo / profundo / ancho</li><li><b>at, on, near, between</b> — en, sobre, cerca de, entre</li></ul>']
      ],
      vocab: [['missing', 'que falta'], ['damaged', 'dañado'], ['loose', 'flojo / suelto'], ['bent', 'doblado'], ['cracked', 'agrietado'], ['worn', 'desgastado'], ['dented', 'abollado'], ['scratched', 'rayado'], ['corroded', 'corroído'], ['contaminated', 'contaminado'], ['misaligned', 'desalineado'], ['out of tolerance', 'fuera de tolerancia']],
      fr: ['def'], df: ['est'],
      quiz: [
        ['«Hay dos abolladuras»', ['It has two dents.', 'There are two dents.', 'There is two dents.'], 1, 'Plural → there are.'],
        ['«Falta la arandela»', ['The washer is missing.', 'Missing the washer.', 'The washer lacks.'], 0, 'Sujeto + is missing.'],
        ['Un arañazo de 5 mm de largo:', ['a scratch long 5 mm', 'a 5 mm long scratch', 'a scratch of long 5 mm'], 1, 'Medida + adjetivo + nombre: a 5 mm long scratch.'],
        ['«Flojo» (tornillo, conector):', ['lose', 'loose', 'lost'], 1, 'Loose = flojo. Lose = perder. Lost = perdido.'],
        ['«Desgastado»', ['worn', 'weared', 'wasted'], 0, 'Worn es el participio de wear.']
      ]
    },
    {
      id: 'c6', nivel: 'n2', ico: 'droplet', t: 'Sellantes', d: 'Curado, cordones, interposición y caducidad',
      teoria: [
        ['Tipos de sellado', '<ul><li><b>fillet seal</b> — cordón de sellado sobre una unión</li><li><b>faying surface seal</b> / <b>interposition seal</b> — sellado de interposición entre superficies</li><li><b>wet installation</b> — fijaciones montadas en húmedo con sellante</li><li><b>squeeze-out</b> — rebose de sellante</li><li><b>brush coat</b> — capa a brocha</li></ul>'],
        ['Vida del sellante', '<ul><li><b>application time / work life</b> — tiempo de aplicación</li><li><b>tack-free time</b> — tiempo hasta dejar de ser pegajoso</li><li><b>cure time</b> — tiempo de curado</li><li><b>shelf life</b> / <b>expiry date</b> — vida en almacén / caducidad</li></ul><p><b>The sealant is still tacky. It is not fully cured.</b></p>'],
        ['Verbos de proceso', '<ul><li><b>to apply</b> — aplicar</li><li><b>to mix</b> — mezclar</li><li><b>to cure</b> — curar</li><li><b>to remove</b> — retirar</li><li><b>to smooth</b> — alisar</li></ul><p class="tip">Fíjate en las preposiciones: apply sealant <b>to</b> the joint; remove sealant <b>from</b> the drain hole.</p>']
      ],
      vocab: [['sealant', 'sellante'], ['fillet seal', 'cordón de sellado'], ['faying surface', 'superficie de contacto'], ['squeeze-out', 'rebose'], ['cure time', 'tiempo de curado'], ['application time', 'tiempo de aplicación'], ['tacky', 'pegajoso'], ['cartridge', 'cartucho'], ['batch', 'lote'], ['expiry date', 'fecha de caducidad'], ['void', 'hueco'], ['adhesion', 'adherencia']],
      fr: ['sel'], df: ['sel'],
      quiz: [
        ['«Sellado de interposición»', ['fillet seal', 'faying surface seal', 'brush seal'], 1, 'Faying surface (o interposition) seal: entre las superficies en contacto.'],
        ['«El sellante sigue pegajoso»', ['The sealant is still tacky.', 'The sealant is still sticking.', 'The sealant still glue.'], 0, 'Tacky es el término técnico.'],
        ['Aplica sellante ___ la unión.', ['in', 'to', 'at'], 1, 'Apply … to …'],
        ['«Rebose» de sellante:', ['overflow', 'squeeze-out', 'push-out'], 1, 'Squeeze-out.'],
        ['«Vida en almacén»', ['store life', 'shelf life', 'shop life'], 1, 'Shelf life.']
      ]
    },
    {
      id: 'c7', nivel: 'n2', ico: 'zap', t: 'Eléctrico y mazos', d: 'Cables, conectores, rutado y metalización',
      teoria: [
        ['Componentes', '<ul><li><b>wire</b> — cable (conductor individual) · <b>harness / bundle</b> — mazo</li><li><b>connector</b>, <b>pin</b>, <b>socket</b>, <b>backshell</b></li><li><b>clamp</b> — abrazadera · <b>cable tie</b> — brida</li><li><b>grommet</b> — pasamuros · <b>sleeving</b> — funda</li><li><b>bonding lead / jumper</b> — trenza de masa</li></ul>'],
        ['Defectos de rutado', '<ul><li><b>chafing</b> — roce</li><li><b>insufficient clearance</b> — separación insuficiente</li><li><b>bend radius too small</b> — radio de curvatura insuficiente</li><li><b>under tension</b> — tenso</li><li><b>unsupported</b> — sin soportar</li></ul><p><b>The harness is chafing against the frame at FR 45.</b></p><p class="tip">Se dice chafing <b>against</b> / <b>on</b> algo.</p>'],
        ['Pruebas eléctricas', '<ul><li><b>continuity test</b> — prueba de continuidad</li><li><b>insulation resistance test</b> — prueba de aislamiento</li><li><b>bonding check</b> — medición de metalización</li></ul><p><b>The bonding resistance is 12 mΩ. The maximum allowed is 10 mΩ.</b></p>']
      ],
      vocab: [['wire', 'cable'], ['harness', 'mazo'], ['connector', 'conector'], ['clamp', 'abrazadera'], ['cable tie', 'brida'], ['grommet', 'pasamuros'], ['sleeving', 'funda protectora'], ['bonding', 'metalización'], ['insulation', 'aislamiento'], ['shield', 'malla / apantallamiento'], ['crimp', 'crimpado'], ['routing', 'rutado']],
      fr: ['ele'], df: ['ele', 'maz'],
      quiz: [
        ['«El mazo roza con la cuaderna»', ['The harness is chafing against the frame.', 'The harness is touching to the frame.', 'The harness rubs at the frame.'], 0, 'Chafing against.'],
        ['«Brida»', ['clamp', 'cable tie', 'grommet'], 1, 'Cable tie (o tie wrap). Clamp es abrazadera.'],
        ['«Metalización»', ['bonding', 'grounding wire', 'metallization'], 0, 'En aeronáutica se dice bonding.'],
        ['«Radio de curvatura»', ['curve radio', 'bend radius', 'bending ratio'], 1, 'Bend radius.'],
        ['«Pasamuros»', ['grommet', 'feedthrough tie', 'wall pass'], 0, 'Grommet.']
      ]
    },
    {
      id: 'c8', nivel: 'n2', ico: 'bolt', t: 'Estructura y fijaciones', d: 'Remaches, taladros, frenados y suplementos',
      teoria: [
        ['Fijaciones', '<ul><li><b>rivet</b> — remache · <b>blind rivet</b> — remache ciego</li><li><b>bolt</b> + <b>nut</b> + <b>washer</b> — tornillo + tuerca + arandela</li><li><b>lockbolt</b> + <b>collar</b> — perno + collarín</li><li><b>lockwire</b> — alambre de frenado · <b>cotter pin</b> — pasador</li></ul>'],
        ['Taladros', '<ul><li><b>hole</b> — taladro · <b>countersink</b> — avellanado</li><li><b>oversized / undersized</b> — por encima / por debajo de medida</li><li><b>elongated</b> — ovalizado</li><li><b>edge distance</b> — distancia al borde</li><li><b>pitch</b> — paso entre fijaciones</li></ul>'],
        ['Comparativos', '<p>Para comparar con el valor del plano:</p><ul><li>The hole is <b>bigger than</b> required.</li><li>The edge distance is <b>smaller than</b> the minimum.</li><li>The shim is <b>too thick</b> / <b>not thick enough</b>.</li></ul><p class="tip"><b>too</b> va delante del adjetivo; <b>enough</b>, detrás.</p>']
      ],
      vocab: [['rivet', 'remache'], ['bolt', 'tornillo / perno'], ['nut', 'tuerca'], ['washer', 'arandela'], ['collar', 'collarín'], ['lockwire', 'alambre de frenado'], ['cotter pin', 'pasador de aletas'], ['countersink', 'avellanado'], ['edge distance', 'distancia al borde'], ['pitch', 'paso'], ['shim', 'suplemento'], ['flush', 'enrasado']],
      fr: ['est'], df: ['fij'],
      quiz: [
        ['«El suplemento es demasiado grueso»', ['The shim is too thick.', 'The shim is thick enough.', 'The shim is very much thick.'], 0, 'Too + adjetivo.'],
        ['«No es lo bastante largo»', ['It is not enough long.', 'It is not long enough.', 'It is not too long.'], 1, 'Enough va detrás del adjetivo.'],
        ['«Avellanado»', ['countersink', 'chamfer hole', 'counterbore'], 0, 'Countersink (avellanado cónico).'],
        ['«Remache ciego»', ['dark rivet', 'blind rivet', 'hidden rivet'], 1, 'Blind rivet.'],
        ['«Enrasado»', ['flat', 'flush', 'level'], 1, 'Flush: a ras de la superficie.']
      ]
    },
    {
      id: 'c9', nivel: 'n2', ico: 'pen', t: 'Redactar hallazgos', d: 'La voz pasiva y la estructura del hallazgo',
      teoria: [
        ['La voz pasiva', '<p>En los informes importa <b>lo que se encontró</b>, no quién. Por eso se usa la pasiva: <b>to be + participio</b>.</p><ul><li>Activa: <i>I found a crack.</i></li><li>Pasiva: <b>A crack was found.</b></li><li><b>The part was installed upside down.</b></li><li><b>The fasteners have been replaced.</b></li></ul>'],
        ['Estilo telegráfico', '<p>Muchos registros usan frases cortas sin artículos ni verbo:</p><ul><li><b>Crack found on FR 42 web, RH side.</b></li><li><b>Clamp missing at STA 1250.</b></li><li><b>Sealant not cured. Rework required.</b></li></ul><p class="tip">Mantén siempre el orden: <b>defecto → ubicación → tamaño → acción</b>.</p>'],
        ['Participios útiles', '<table><tr><td>find</td><td>found</td></tr><tr><td>install</td><td>installed</td></tr><tr><td>remove</td><td>removed</td></tr><tr><td>replace</td><td>replaced</td></tr><tr><td>damage</td><td>damaged</td></tr><tr><td>drill</td><td>drilled</td></tr><tr><td>tighten</td><td>tightened</td></tr></table><p class="tip">Practícalo con <b>Herramientas → Redactor de hallazgos</b>.</p>']
      ],
      vocab: [['found', 'encontrado'], ['installed', 'instalado'], ['removed', 'retirado'], ['replaced', 'sustituido'], ['reworked', 'retrabajado'], ['detected', 'detectado'], ['measured', 'medido'], ['located', 'situado'], ['required', 'requerido'], ['finding', 'hallazgo'], ['location', 'ubicación'], ['dimension', 'dimensión']],
      fr: ['doc'], df: [],
      quiz: [
        ['Pasiva de «I found a crack»:', ['A crack found me.', 'A crack was found.', 'A crack is finding.'], 1, 'was + participio.'],
        ['«Se han sustituido las fijaciones»', ['The fasteners have been replaced.', 'The fasteners has replaced.', 'The fasteners were replace.'], 0, 'have been + participio.'],
        ['Orden recomendado del hallazgo:', ['acción → tamaño → defecto', 'defecto → ubicación → tamaño → acción', 'ubicación → acción → defecto'], 1, 'Qué, dónde, cuánto y qué hacer.'],
        ['Participio de «drill»', ['drilt', 'drilled', 'drill'], 1, 'Verbo regular: drilled.'],
        ['Estilo telegráfico correcto:', ['Clamp missing at STA 1250.', 'Is missing a clamp in STA 1250.', 'Missing is clamp STA 1250.'], 0, 'Nombre + estado + ubicación.']
      ]
    },

    /* ===================== NIVEL 3 ===================== */
    {
      id: 'c10', nivel: 'n3', ico: 'clipboard', t: 'NCR y disposiciones', d: 'Present perfect, disposiciones y concesiones',
      teoria: [
        ['Present perfect', '<p>Para hablar del estado actual de algo que ya ha pasado: <b>have / has + participio</b>.</p><ul><li><b>The NCR has been raised.</b> — Se ha abierto la NCR.</li><li><b>Engineering has not replied yet.</b> — Ingeniería aún no ha contestado.</li><li><b>Have you signed the work order?</b></li></ul><p class="tip"><b>yet</b> en negativas y preguntas; <b>already</b> en afirmativas.</p>'],
        ['Disposiciones', '<ul><li><b>use as is</b> — usar tal cual</li><li><b>rework</b> — retrabajar (volver a dejarlo según plano)</li><li><b>repair</b> — reparar (solución distinta al plano, aprobada)</li><li><b>scrap</b> — achatarrar</li><li><b>return to supplier</b> — devolver al proveedor</li><li><b>concession</b> / <b>deviation</b> — concesión / desviación</li></ul>'],
        ['Causa y acciones', '<ul><li><b>root cause</b> — causa raíz</li><li><b>containment action</b> — acción de contención</li><li><b>corrective action</b> — acción correctiva</li><li><b>preventive action</b> — acción preventiva</li></ul><p><b>The root cause was a wrong drawing revision at the workstation.</b></p>']
      ],
      vocab: [['non-conformance report (NCR)', 'informe de no conformidad'], ['disposition', 'disposición'], ['use as is', 'usar tal cual'], ['rework', 'retrabajo'], ['repair', 'reparación'], ['scrap', 'achatarrar'], ['concession', 'concesión'], ['root cause', 'causa raíz'], ['containment', 'contención'], ['corrective action', 'acción correctiva'], ['traceability', 'trazabilidad'], ['certificate of conformity', 'certificado de conformidad']],
      fr: ['doc'], df: [],
      quiz: [
        ['«Ingeniería aún no ha contestado»', ['Engineering has not replied yet.', 'Engineering didn\'t reply already.', 'Engineering not has replied.'], 0, 'has not + participio + yet.'],
        ['Volver a dejar la pieza según plano es…', ['repair', 'rework', 'concession'], 1, 'Rework devuelve la pieza a la definición del plano; repair es una solución distinta aprobada.'],
        ['«Acción de contención»', ['containment action', 'retention action', 'stop action'], 0, 'Containment action.'],
        ['«Se ha abierto la NCR»', ['The NCR has been raised.', 'The NCR has raised.', 'The NCR is raise.'], 0, 'Pasiva en present perfect.'],
        ['«Trazabilidad»', ['traceability', 'trackness', 'tracing'], 0, 'Traceability.']
      ]
    },
    {
      id: 'c11', nivel: 'n3', ico: 'file', t: 'Inglés técnico simplificado', d: 'Escribir claro, corto y sin ambigüedades',
      teoria: [
        ['Por qué simplificar', '<p>La documentación aeronáutica la leen personas de muchos países. El <b>inglés técnico simplificado</b> busca que cada frase tenga <b>un solo significado</b>. Estas son pautas generales, explicadas con nuestras palabras:</p><ul><li>Frases cortas: una idea por frase.</li><li>Una palabra = un significado.</li><li>Voz activa en las instrucciones.</li><li>Nada de jerga ni abreviaturas no aprobadas.</li></ul>'],
        ['Instrucciones', '<ul><li>Empieza por el verbo: <b>Remove the panel.</b></li><li>Una acción por frase si es posible.</li><li>Pon las advertencias antes de la acción: <b>Wear gloves. Then apply the sealant.</b></li></ul><p class="tip">Mal: <s>The panel should be removed before the sealant gets applied, if possible.</s><br>Bien: <b>Remove the panel. Apply the sealant.</b></p>'],
        ['Palabras ambiguas', '<p>Evita verbos con muchos significados cuando hay uno más preciso:</p><ul><li><s>check</s> → <b>measure</b>, <b>examine</b>, <b>make sure</b></li><li><s>fix</s> → <b>repair</b>, <b>attach</b>, <b>install</b></li><li><s>get</s> → <b>obtain</b>, <b>become</b></li></ul>']
      ],
      vocab: [['clear', 'claro'], ['ambiguous', 'ambiguo'], ['instruction', 'instrucción'], ['warning', 'advertencia'], ['caution', 'precaución'], ['note', 'nota'], ['step', 'paso'], ['procedure', 'procedimiento'], ['make sure', 'asegurarse'], ['examine', 'examinar'], ['attach', 'fijar / unir'], ['obtain', 'obtener']],
      fr: ['ins', 'seg'], df: [],
      quiz: [
        ['¿Cuál sigue mejor las pautas de inglés simplificado?', ['The panel should be removed if possible before applying.', 'Remove the panel. Apply the sealant.', 'Panel removal and sealant application to be done.'], 1, 'Frases cortas que empiezan por el verbo.'],
        ['En lugar de «fix the bracket» (instalar) es más preciso:', ['install the bracket', 'get the bracket', 'do the bracket'], 0, 'Fix es ambiguo (reparar o fijar).'],
        ['Las advertencias van…', ['al final del procedimiento', 'antes de la acción', 'entre paréntesis'], 1, 'Primero el aviso, después la acción.'],
        ['«Asegúrate de que…»', ['Make sure that…', 'Do sure that…', 'Assure you that…'], 0, 'Make sure that…'],
        ['Una frase de instrucción debe tener…', ['varias ideas', 'una idea principal', 'voz pasiva'], 1, 'Una idea por frase.']
      ]
    },
    {
      id: 'c12', nivel: 'n3', ico: 'chat', t: 'Reuniones y escalado', d: 'Pedir, proponer, discrepar y escalar con educación',
      teoria: [
        ['Pedir y proponer', '<ul><li><b>Could you send me…?</b> — ¿Me podrías enviar…?</li><li><b>Would it be possible to…?</b> — ¿Sería posible…?</li><li><b>I suggest that we…</b> — Propongo que…</li><li><b>Shall we review the open items?</b> — ¿Revisamos los puntos abiertos?</li></ul>'],
        ['Discrepar con educación', '<ul><li><b>I see your point, but…</b></li><li><b>I am not sure I agree. The drawing says…</b></li><li><b>With respect, this does not meet the requirement.</b></li></ul><p class="tip">Apoya siempre la discrepancia en un dato: plano, especificación, medida.</p>'],
        ['Escalar y cerrar', '<ul><li><b>We need to escalate this to…</b> — Tenemos que escalar esto a…</li><li><b>This is blocking the line.</b></li><li><b>Who is the owner of this action?</b> — ¿Quién es el responsable?</li><li><b>Let\'s agree on a due date.</b> — Acordemos una fecha.</li></ul>']
      ],
      vocab: [['meeting', 'reunión'], ['agenda', 'orden del día'], ['action item', 'acción'], ['owner', 'responsable'], ['due date', 'fecha límite'], ['to escalate', 'escalar'], ['to agree', 'estar de acuerdo'], ['to disagree', 'discrepar'], ['requirement', 'requisito'], ['status', 'estado'], ['open item', 'punto abierto'], ['handover', 'relevo']],
      fr: ['com'], df: [],
      quiz: [
        ['Forma más educada de pedir algo:', ['Send me the report.', 'Could you send me the report?', 'You send me the report.'], 1, 'Could you…?'],
        ['«Responsable» de una acción:', ['owner', 'boss', 'chief'], 0, 'Owner (action owner).'],
        ['«Fecha límite»', ['limit date', 'due date', 'end day'], 1, 'Due date.'],
        ['Discrepar con educación:', ['You are wrong.', 'I see your point, but the drawing says otherwise.', 'No.'], 1, 'Reconoce el punto y aporta el dato.'],
        ['«Tenemos que escalar esto»', ['We need to escalate this.', 'We need to climb this.', 'We must scale this.'], 0, 'Escalate.']
      ]
    },
    {
      id: 'c13', nivel: 'n3', ico: 'shield', t: 'Auditorías, FOD y factores humanos', d: 'Hallazgos de auditoría, seguridad y errores humanos',
      teoria: [
        ['Auditorías', '<ul><li><b>audit</b> / <b>auditor</b> / <b>auditee</b> — auditoría / auditor / auditado</li><li><b>finding</b> — hallazgo · <b>observation</b> — observación</li><li><b>objective evidence</b> — evidencia objetiva</li><li><b>non-compliance</b> — incumplimiento</li></ul><p><b>Objective evidence: the torque wrench used was out of calibration.</b></p>'],
        ['FOD', '<ul><li><b>Foreign Object Debris</b> — el objeto · <b>Foreign Object Damage</b> — el daño que causa</li><li><b>FOD walk</b> — batida de FOD</li><li><b>tool control</b> / <b>shadow board</b> — control de herramientas / panel de siluetas</li><li><b>clean as you go</b> — limpia mientras trabajas</li></ul>'],
        ['Factores humanos', '<p>La mayoría de los errores tienen causas humanas conocidas: <b>fatigue</b> (fatiga), <b>distraction</b> (distracción), <b>time pressure</b> (presión de tiempo), <b>complacency</b> (exceso de confianza), <b>lack of communication</b>.</p><p><b>The task was interrupted and not completed after the shift handover.</b></p>']
      ],
      vocab: [['audit', 'auditoría'], ['auditor', 'auditor'], ['objective evidence', 'evidencia objetiva'], ['non-compliance', 'incumplimiento'], ['observation', 'observación'], ['shadow board', 'panel de siluetas'], ['tool control', 'control de herramientas'], ['fatigue', 'fatiga'], ['distraction', 'distracción'], ['complacency', 'exceso de confianza'], ['time pressure', 'presión de tiempo'], ['human factors', 'factores humanos']],
      fr: ['seg'], df: ['fod'],
      quiz: [
        ['«Evidencia objetiva»', ['objective evidence', 'objective proof', 'real evidence'], 0, 'Objective evidence.'],
        ['FOD como «daño» significa…', ['Foreign Object Damage', 'Foreign Object Debris', 'Found On Deck'], 0, 'Debris es el objeto; Damage es el daño.'],
        ['«Exceso de confianza»', ['overconfidence only', 'complacency', 'compliance'], 1, 'Complacency. Ojo: compliance significa cumplimiento.'],
        ['«Incumplimiento»', ['non-compliance', 'non-complacency', 'incompletion'], 0, 'Non-compliance.'],
        ['«Panel de siluetas» de herramientas', ['shadow board', 'tool wall', 'black board'], 0, 'Shadow board.']
      ]
    }
  ];
})(window);
