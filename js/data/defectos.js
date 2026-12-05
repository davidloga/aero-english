/* Defectología: defectos típicos con su nombre en español e inglés.
   Descripciones de redacción propia. Fotos solo de dominio público o licencia libre,
   con autor y licencia indicados (ver js/data/fotos.js). */
(function (root) {
  'use strict';
  root.CATS_DEF = [
    { id: 'sel', es: 'Sellantes', en: 'Sealants', ico: 'droplet' },
    { id: 'ele', es: 'Eléctrico', en: 'Electrical', ico: 'zap' },
    { id: 'maz', es: 'Rutado de mazos', en: 'Harness routing', ico: 'cable' },
    { id: 'est', es: 'Estructura', en: 'Structure', ico: 'grid' },
    { id: 'fij', es: 'Fijaciones', en: 'Fasteners', ico: 'bolt' },
    { id: 'sup', es: 'Superficie y corrosión', en: 'Surface and corrosion', ico: 'brush' },
    { id: 'com', es: 'Composite', en: 'Composites', ico: 'layers' },
    { id: 'fod', es: 'FOD y limpieza', en: 'FOD and cleanliness', ico: 'broom' },
    { id: 'pro', es: 'Proceso y documentación', en: 'Process and records', ico: 'clipboard' }
  ];

  /* [cat, español, inglés, descripción, frase de ejemplo en inglés] */
  var D = [
    ['sel', 'Sellante sin curar', 'Uncured sealant', 'El sellante sigue blando o pegajoso pasado su tiempo de curado. Puede deberse a una mezcla incorrecta, a material caducado o a baja temperatura.', 'The sealant is still uncured after the specified cure time.'],
    ['sel', 'Cordón discontinuo', 'Discontinuous fillet seal', 'El cordón de sellado se interrumpe y deja tramos de la unión sin proteger.', 'The fillet seal is discontinuous along the joint.'],
    ['sel', 'Cordón insuficiente', 'Undersized fillet', 'El cordón no alcanza la anchura o altura mínima exigida.', 'The fillet is undersized. It does not meet the minimum width.'],
    ['sel', 'Burbujas / poros', 'Air bubbles / porosity', 'Aire atrapado durante la mezcla o la aplicación. Debilita el sellado y puede abrir caminos de fuga.', 'There is porosity in the sealant bead.'],
    ['sel', 'Falta de adherencia', 'Lack of adhesion / disbond', 'El sellante se despega de la superficie, normalmente por mala limpieza o preparación previa.', 'The sealant has disbonded from the surface.'],
    ['sel', 'Exceso de sellante', 'Excess sealant', 'Sellante fuera de la zona requerida que puede tapar drenajes, interferir con montajes o añadir peso.', 'Excess sealant must be removed from the drain hole.'],
    ['sel', 'Falta de rebose', 'No squeeze-out', 'En fijaciones montadas en húmedo, la ausencia de rebose indica que puede no haber sellante suficiente en la interposición.', 'There is no squeeze-out around the fastener.'],
    ['pro', 'Sellante caducado', 'Expired sealant', 'Material usado fuera de su fecha de caducidad o de su vida útil de aplicación.', 'The sealant used was past its expiry date.'],
    ['sel', 'Sellante agrietado', 'Cracked sealant', 'Grietas en el sellante ya curado, por movimiento de la unión o por espesor excesivo.', 'The sealant is cracked at the corner of the fillet.'],

    ['ele', 'Aislamiento dañado', 'Damaged insulation', 'Cortes, roces o quemaduras en el aislamiento del cable que pueden dejar el conductor al aire.', 'The wire insulation is damaged and the conductor is visible.'],
    ['ele', 'Conector mal acoplado', 'Connector not fully mated', 'El conector no ha llegado a su tope o no está bloqueado, con riesgo de fallo intermitente.', 'The connector is not fully mated. The locking indicator is not visible.'],
    ['ele', 'Pin doblado o hundido', 'Bent or recessed pin', 'Contactos deformados o retraídos dentro del conector que impiden una conexión correcta.', 'Pin 12 is bent inside the connector.'],
    ['ele', 'Crimpado incorrecto', 'Incorrect crimp', 'Terminal mal crimpado: hilos fuera, aislamiento atrapado o presión inadecuada.', 'The crimp is incorrect. Some strands are outside the terminal.'],
    ['ele', 'Malla al aire', 'Exposed shield', 'El apantallamiento del cable queda expuesto o mal terminado.', 'The shield is exposed at the end of the cable.'],
    ['ele', 'Metalización ausente o deficiente', 'Missing or poor bonding', 'Falta la trenza de masa o el valor de resistencia supera el límite permitido.', 'The bonding resistance is above the maximum value.'],
    ['ele', 'Falta etiqueta de identificación', 'Missing wire identification', 'El cable o el mazo no lleva su identificación, lo que dificulta la trazabilidad y el mantenimiento.', 'The wire identification sleeve is missing.'],
    ['ele', 'Falta tapón de protección', 'Missing protective cap', 'Conector sin tapón mientras no está conectado, expuesto a suciedad, humedad o golpes.', 'The dust cap is missing on the open connector.'],

    ['maz', 'Roce con estructura', 'Chafing', 'El mazo roza con la estructura u otro elemento; con la vibración acaba dañando el aislamiento.', 'The harness is chafing against the frame.'],
    ['maz', 'Separación insuficiente', 'Insufficient clearance', 'El mazo está más cerca de lo permitido de estructura, tuberías u otros sistemas.', 'There is insufficient clearance between the harness and the hydraulic pipe.'],
    ['maz', 'Radio de curvatura pequeño', 'Bend radius too small', 'El mazo o el cable está doblado con un radio menor que el mínimo admisible.', 'The bend radius of the harness is too small.'],
    ['maz', 'Mazo tenso', 'Harness under tension', 'El mazo no tiene holgura suficiente y queda tirante entre soportes o conectores.', 'The harness is under tension at the connector.'],
    ['maz', 'Mazo sin soportar / flojo', 'Unsupported harness', 'Faltan abrazaderas o soportes y el mazo cuelga o puede moverse.', 'The harness is unsupported between the two clamps.'],
    ['maz', 'Abrazadera ausente', 'Missing clamp', 'Falta una abrazadera prevista en el plano.', 'A clamp is missing at this station.'],
    ['maz', 'Abrazadera incorrecta', 'Wrong clamp size', 'La abrazadera no corresponde al diámetro del mazo: aprieta demasiado o queda floja.', 'The clamp is the wrong size for the bundle.'],
    ['maz', 'Brida demasiado apretada', 'Overtightened cable tie', 'La brida deforma o marca el mazo.', 'The cable tie is overtightened and is deforming the bundle.'],
    ['maz', 'Cola de brida sin cortar', 'Untrimmed cable tie tail', 'La brida no se ha cortado a ras, o se ha cortado dejando un borde cortante.', 'The tail of the cable tie has not been trimmed.'],
    ['maz', 'Contacto con borde afilado', 'Contact with sharp edge', 'El mazo apoya en un borde sin protección y puede cortarse con la vibración.', 'The harness is in contact with a sharp edge.'],
    ['maz', 'Rutado incorrecto', 'Incorrect routing', 'El mazo no sigue el recorrido indicado en el plano.', 'The harness routing does not follow the drawing.'],
    ['maz', 'Falta pasamuros', 'Missing grommet', 'El mazo atraviesa un taladro de estructura sin su protección.', 'The grommet is missing in the lightening hole.'],

    ['est', 'Grieta', 'Crack', 'Fisura en el material, a menudo en zonas de concentración de esfuerzos como taladros o radios.', 'There is a crack starting from the fastener hole.'],
    ['est', 'Abolladura', 'Dent', 'Deformación de la superficie sin pérdida de material, normalmente por un golpe.', 'There is a dent of 2 mm depth on the skin.'],
    ['est', 'Arañazo', 'Scratch', 'Marca lineal con pérdida de material en la superficie.', 'There is a scratch on the skin panel.'],
    ['est', 'Muesca / mella', 'Nick / gouge', 'Daño puntual con pérdida de material, más profundo que un arañazo.', 'There is a gouge on the edge of the flange.'],
    ['est', 'Rebaba', 'Burr', 'Material sobrante en el borde de un taladro o corte, que debe eliminarse.', 'The hole has not been deburred.'],
    ['est', 'Taladro ovalizado', 'Elongated hole', 'Taladro deformado que ha perdido su forma circular.', 'The hole is elongated.'],
    ['est', 'Distancia al borde incorrecta', 'Incorrect edge distance', 'El taladro está más cerca del borde de lo permitido.', 'The edge distance is below the minimum.'],
    ['est', 'Escalón / desajuste', 'Mismatch / step', 'Diferencia de nivel entre dos piezas que deberían quedar enrasadas.', 'There is a step between the two skin panels.'],
    ['est', 'Grietas por corrosión bajo tensión', 'Stress corrosion cracking', 'Grietas que aparecen cuando coinciden una tensión mantenida y un ambiente corrosivo.', 'Stress corrosion cracking was found near the lug.'],
    ['est', 'Daño por impacto de ave', 'Bird strike damage', 'Abolladura o perforación causada por el choque de un ave, normalmente en radomo, bordes de ataque o motores.', 'There is bird strike damage on the radome.'],
    ['est', 'Holgura sin suplementar', 'Unshimmed gap', 'Hueco entre piezas que debería haberse rellenado con un suplemento.', 'The gap has not been shimmed.'],

    ['fij', 'Remache sobresaliente', 'Proud rivet', 'La cabeza avellanada queda por encima de la superficie.', 'The rivet head is proud of the surface.'],
    ['fij', 'Cabeza dañada', 'Damaged fastener head', 'Cabeza marcada o deformada por la herramienta de instalación.', 'The fastener head is damaged by the rivet gun.'],
    ['fij', 'Fijación no asentada', 'Fastener not seated', 'Queda holgura bajo la cabeza de la fijación.', 'The fastener is not fully seated. There is a gap under the head.'],
    ['fij', 'Collarín mal estampado', 'Incorrectly swaged collar', 'El collarín no se ha deformado correctamente sobre el perno.', 'The collar is not correctly swaged.'],
    ['fij', 'Falta frenado', 'Missing lockwire', 'Falta el alambre de frenado o el pasador en un elemento que lo requiere.', 'The lockwire is missing on the bolt.'],
    ['fij', 'Frenado mal instalado', 'Incorrect lockwire installation', 'El alambre tira en sentido de aflojar o no está bien trenzado.', 'The lockwire is installed in the loosening direction.'],
    ['fij', 'Longitud de perno incorrecta', 'Incorrect bolt grip length', 'El perno es demasiado corto o largo para el espesor que une.', 'Not enough threads are showing beyond the nut.'],
    ['fij', 'Falta arandela', 'Missing washer', 'Montaje sin la arandela indicada en el plano.', 'The washer is missing under the nut.'],

    ['sup', 'Corrosión', 'Corrosion', 'Deterioro del metal por reacción con el entorno: polvo blanco en aluminio u óxido en acero.', 'There is corrosion on the lower flange.'],
    ['sup', 'Corrosión por picaduras', 'Pitting corrosion', 'Pequeñas cavidades localizadas en la superficie del metal.', 'There is pitting corrosion around the fastener.'],
    ['sup', 'Corrosión filiforme', 'Filiform corrosion', 'Corrosión en forma de hilos que avanza bajo la pintura.', 'There is filiform corrosion under the paint.'],
    ['sup', 'Corrosión por exfoliación', 'Exfoliation corrosion', 'Corrosión intergranular que levanta el metal en capas, típica de perfiles extruidos de aluminio.', 'There is exfoliation corrosion on the edge of the extrusion.'],
    ['sup', 'Corrosión intergranular', 'Intergranular corrosion', 'Corrosión que avanza por los límites de grano del metal, a menudo sin apenas señales en la superficie.', 'Intergranular corrosion was found on the fitting.'],
    ['sup', 'Corrosión por frotamiento', 'Fretting corrosion', 'Corrosión causada por pequeños movimientos repetidos entre dos superficies en contacto bajo carga.', 'There is fretting corrosion on the mating surfaces of the fitting.'],
    ['sup', 'Corrosión galvánica', 'Galvanic corrosion', 'Corrosión por contacto entre dos metales distintos en presencia de humedad, por ejemplo aluminio con acero sin aislar.', 'There is galvanic corrosion between the steel bracket and the aluminium skin.'],
    ['sup', 'Imprimación dañada', 'Damaged primer', 'La capa de imprimación está levantada o rayada y deja el metal sin protección.', 'The primer is damaged and the bare metal is exposed.'],
    ['sup', 'Pintura despegada', 'Paint peeling', 'Pérdida de adherencia de la pintura, que se levanta en escamas.', 'The paint is peeling on the access panel.'],
    ['sup', 'Descolgados', 'Paint runs / sags', 'Acumulación de pintura que escurre por exceso de producto.', 'There are paint runs on the vertical surface.'],

    ['com', 'Delaminación', 'Delamination', 'Separación entre capas del laminado; a menudo no se ve a simple vista.', 'Delamination was detected by tap test.'],
    ['com', 'Despegue', 'Disbond', 'Pérdida de unión entre el laminado y el núcleo, o entre piezas pegadas.', 'There is a disbond between the skin and the core.'],
    ['com', 'Daño por impacto', 'Impact damage', 'Golpe que puede causar daño interno aunque la superficie parezca intacta.', 'There is impact damage on the composite panel.'],
    ['com', 'Fibras expuestas', 'Exposed fibres', 'La resina superficial se ha perdido y deja las fibras al descubierto.', 'There are exposed fibres at the trimmed edge.'],

    ['fod', 'FOD (objeto extraño)', 'FOD (foreign object debris)', 'Cualquier objeto o resto que no debería estar en el avión: virutas, tornillos, herramientas, envoltorios.', 'FOD was found inside the wing box.'],
    ['fod', 'Daño en álabes del fan', 'Fan blade damage', 'Álabes doblados, mellados o rotos por la ingestión de un objeto extraño o de un ave.', 'There is fan blade damage caused by foreign object ingestion.'],
    ['fod', 'Virutas metálicas', 'Swarf / metal chips', 'Restos de taladrado o mecanizado que quedan en la zona de trabajo.', 'There is swarf in the bottom of the bay.'],
    ['pro', 'Herramienta olvidada', 'Lost tool', 'Una herramienta no aparece al terminar el trabajo; la zona no puede cerrarse.', 'A tool is missing. The area cannot be closed.'],
    ['fod', 'Contaminación', 'Contamination', 'Grasa, aceite, polvo u otros restos en una superficie que debe estar limpia.', 'The surface is contaminated with grease.']
  ];

  var hash = root.hashId;
  root.DEFECTOS = D.map(function (r) { return { id: 'd' + hash(r[2]), cat: r[0], es: r[1], en: r[2], desc: r[3], ej: r[4] }; });
})(window);
