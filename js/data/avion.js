/* Avión interactivo: dibujo propio de un avión comercial genérico, con zonas que se pueden tocar. */
(function (root) {
  'use strict';
  var P = {
    radome: ['Radome', 'Radomo', 'Cono del morro que protege el radar meteorológico.'],
    cockpit: ['Flight deck (cockpit)', 'Cabina de vuelo', 'Zona de los pilotos, en la parte delantera del fuselaje.'],
    fuselage: ['Fuselage', 'Fuselaje', 'Cuerpo principal del avión: cabina de pasajeros y bodegas.'],
    wing: ['Wing', 'Ala', 'Genera la sustentación y contiene los depósitos de combustible (wing box).'],
    slat: ['Slat', 'Slat (aleta de borde de ataque)', 'Superficie móvil del borde de ataque que aumenta la sustentación a baja velocidad.'],
    flap: ['Flap', 'Flap', 'Superficie del borde de salida que se extiende en despegue y aterrizaje.'],
    aileron: ['Aileron', 'Alerón', 'Superficie de mando del borde de salida exterior: controla el alabeo (roll).'],
    spoiler: ['Spoiler', 'Spoiler (aerofreno)', 'Paneles sobre el ala que reducen la sustentación y frenan.'],
    winglet: ['Winglet / wingtip device', 'Winglet / dispositivo de punta de ala', 'Extremo del ala que reduce la resistencia inducida.'],
    engine: ['Engine', 'Motor', 'Turbofán que proporciona el empuje.'],
    nacelle: ['Nacelle', 'Góndola', 'Carenado que envuelve el motor.'],
    pylon: ['Pylon', 'Pilón', 'Estructura que une el motor con el ala.'],
    hstab: ['Horizontal stabilizer', 'Estabilizador horizontal', 'Superficie horizontal de la cola que da estabilidad en cabeceo.'],
    elevator: ['Elevator', 'Timón de profundidad', 'Parte móvil del estabilizador horizontal: controla el cabeceo (pitch).'],
    fin: ['Vertical stabilizer (fin)', 'Estabilizador vertical (deriva)', 'Superficie vertical de la cola que da estabilidad en guiñada.'],
    rudder: ['Rudder', 'Timón de dirección', 'Parte móvil de la deriva: controla la guiñada (yaw).'],
    tailcone: ['Tail cone (APU)', 'Cono de cola (APU)', 'Parte final del fuselaje; suele alojar la unidad de potencia auxiliar.'],
    paxdoor: ['Passenger door', 'Puerta de pasajeros', 'Puerta de embarque en el lateral del fuselaje.'],
    cargodoor: ['Cargo door', 'Puerta de bodega', 'Puerta de carga en la parte inferior del fuselaje.'],
    fairing: ['Belly fairing', 'Carenado ventral', 'Carenado bajo la unión ala-fuselaje.'],
    mlg: ['Main landing gear', 'Tren de aterrizaje principal', 'Tren bajo el ala que soporta la mayor parte del peso.'],
    nlg: ['Nose landing gear', 'Tren de morro', 'Tren delantero, orientable para rodar.'],
    windows: ['Cabin windows', 'Ventanillas de cabina', 'Ventanas de la cabina de pasajeros.'],
    skin: ['Skin', 'Revestimiento', 'Chapa exterior que cubre la estructura.'],
    frame: ['Frame (FR)', 'Cuaderna', 'Anillo transversal del fuselaje. Se numeran de delante hacia atrás.'],
    stringer: ['Stringer (STR)', 'Larguerillo', 'Refuerzo longitudinal unido al revestimiento.'],
    clip: ['Clip / shear tie', 'Escuadra / clip', 'Pieza que une la cuaderna con el revestimiento o el larguerillo.'],
    floorbeam: ['Floor beam', 'Viga de suelo', 'Viga transversal que soporta el suelo de cabina.'],
    seattrack: ['Seat track', 'Raíl de asientos', 'Perfil longitudinal sobre las vigas de suelo donde se anclan los asientos.'],
    window: ['Window frame', 'Marco de ventana', 'Refuerzo alrededor del hueco de la ventanilla.'],
    doubler: ['Doubler', 'Doblador / refuerzo', 'Chapa de refuerzo local sobre el revestimiento.']
  };

  var sh = 'stroke="#5D6F82" stroke-width="1.5" stroke-linejoin="round"';
  var VISTAS = {
    planta: { t: 'Vista en planta', svg:
      '<svg viewBox="0 0 360 440" xmlns="http://www.w3.org/2000/svg">' +
      // alas
      '<path data-p="wing" d="M168 170 L18 262 L18 278 L172 232 Z" fill="#D6DEE7" ' + sh + '/>' +
      '<path data-p="wing" d="M192 170 L342 262 L342 278 L188 232 Z" fill="#D6DEE7" ' + sh + '/>' +
      '<path data-p="slat" d="M164 172 L18 262 L22 258 L166 178 Z" fill="#8FB3D9" ' + sh + '/>' +
      '<path data-p="slat" d="M196 172 L342 262 L338 258 L194 178 Z" fill="#8FB3D9" ' + sh + '/>' +
      '<path data-p="flap" d="M172 232 L112 250 L108 240 L170 222 Z" fill="#9CC79A" ' + sh + '/>' +
      '<path data-p="flap" d="M188 232 L248 250 L252 240 L190 222 Z" fill="#9CC79A" ' + sh + '/>' +
      '<path data-p="aileron" d="M88 257 L40 271 L38 262 L86 248 Z" fill="#F2C46B" ' + sh + '/>' +
      '<path data-p="aileron" d="M272 257 L320 271 L322 262 L274 248 Z" fill="#F2C46B" ' + sh + '/>' +
      '<path data-p="spoiler" d="M150 214 L104 232 L102 226 L148 208 Z" fill="#C7A6E0" ' + sh + '/>' +
      '<path data-p="spoiler" d="M210 214 L256 232 L258 226 L212 208 Z" fill="#C7A6E0" ' + sh + '/>' +
      '<path data-p="winglet" d="M18 262 L10 256 L12 284 L18 278 Z" fill="#E8A3A3" ' + sh + '/>' +
      '<path data-p="winglet" d="M342 262 L350 256 L348 284 L342 278 Z" fill="#E8A3A3" ' + sh + '/>' +
      // motores
      '<rect data-p="pylon" x="110" y="196" width="10" height="26" fill="#B7C3CF" ' + sh + '/>' +
      '<rect data-p="pylon" x="240" y="196" width="10" height="26" fill="#B7C3CF" ' + sh + '/>' +
      '<rect data-p="nacelle" x="102" y="176" width="26" height="54" rx="10" fill="#7F93A8" ' + sh + '/>' +
      '<rect data-p="nacelle" x="232" y="176" width="26" height="54" rx="10" fill="#7F93A8" ' + sh + '/>' +
      '<ellipse data-p="engine" cx="115" cy="178" rx="12" ry="5" fill="#2E3B4A"/>' +
      '<ellipse data-p="engine" cx="245" cy="178" rx="12" ry="5" fill="#2E3B4A"/>' +
      // cola
      '<path data-p="hstab" d="M172 372 L104 400 L104 410 L174 396 Z" fill="#D6DEE7" ' + sh + '/>' +
      '<path data-p="hstab" d="M188 372 L256 400 L256 410 L186 396 Z" fill="#D6DEE7" ' + sh + '/>' +
      '<path data-p="elevator" d="M174 396 L104 410 L106 402 L173 388 Z" fill="#F2C46B" ' + sh + '/>' +
      '<path data-p="elevator" d="M186 396 L256 410 L254 402 L187 388 Z" fill="#F2C46B" ' + sh + '/>' +
      // fuselaje
      '<path data-p="fuselage" d="M180 30 C196 30 202 60 202 90 L202 380 C202 404 192 420 180 424 C168 420 158 404 158 380 L158 90 C158 60 164 30 180 30 Z" fill="#EEF2F6" ' + sh + '/>' +
      '<path data-p="radome" d="M180 30 C190 30 196 44 198 58 L162 58 C164 44 170 30 180 30 Z" fill="#9AA8B7" ' + sh + '/>' +
      '<path data-p="cockpit" d="M164 64 L196 64 L194 76 L166 76 Z" fill="#3E5368" ' + sh + '/>' +
      '<rect data-p="fin" x="177" y="350" width="6" height="66" rx="3" fill="#8796A7" ' + sh + '/>' +
      '<path data-p="tailcone" d="M166 412 C170 420 175 424 180 424 C185 424 190 420 194 412 Z" fill="#B7C3CF" ' + sh + '/>' +
      '</svg>' },
    perfil: { t: 'Vista lateral', svg:
      '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' +
      '<path data-p="fin" d="M300 100 L340 22 L370 22 L360 100 Z" fill="#D6DEE7" ' + sh + '/>' +
      '<path data-p="rudder" d="M340 22 L370 22 L362 100 L348 100 Z" fill="#F2C46B" ' + sh + '/>' +
      '<path data-p="hstab" d="M318 104 L388 98 L388 108 L320 112 Z" fill="#B7C3CF" ' + sh + '/>' +
      '<path data-p="fuselage" d="M40 100 C40 82 60 76 90 76 L320 80 C350 82 380 96 386 104 C380 112 350 124 320 126 L90 130 C60 130 40 120 40 100 Z" fill="#EEF2F6" ' + sh + '/>' +
      '<path data-p="radome" d="M40 100 C40 84 52 78 66 77 L66 129 C52 128 40 116 40 100 Z" fill="#9AA8B7" ' + sh + '/>' +
      '<path data-p="cockpit" d="M70 84 L96 82 L96 92 L72 94 Z" fill="#3E5368" ' + sh + '/>' +
      '<g data-p="windows">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return '<rect x="' + (126 + i * 13) + '" y="88" width="6" height="8" rx="2" fill="#5D7FA3"/>'; }).join('') + '<rect x="122" y="84" width="172" height="16" fill="transparent"/></g>' +
      '<rect data-p="paxdoor" x="104" y="84" width="14" height="30" rx="3" fill="#C9D3DE" ' + sh + '/>' +
      '<rect data-p="cargodoor" x="240" y="106" width="30" height="18" rx="3" fill="#C9D3DE" ' + sh + '/>' +
      '<path data-p="fairing" d="M160 118 L240 118 C236 132 200 136 166 132 Z" fill="#B7C3CF" ' + sh + '/>' +
      '<path data-p="wing" d="M150 110 L250 108 L262 116 L156 120 Z" fill="#D6DEE7" ' + sh + '/>' +
      '<rect data-p="pylon" x="176" y="116" width="26" height="10" fill="#B7C3CF" ' + sh + '/>' +
      '<rect data-p="nacelle" x="150" y="122" width="62" height="28" rx="12" fill="#7F93A8" ' + sh + '/>' +
      '<rect data-p="engine" x="150" y="125" width="10" height="22" rx="4" fill="#2E3B4A"/>' +
      '<g data-p="mlg"><rect x="204" y="130" width="6" height="40" fill="#5D6F82"/><circle cx="200" cy="176" r="11" fill="#2E3B4A"/><circle cx="216" cy="176" r="11" fill="#2E3B4A"/></g>' +
      '<g data-p="nlg"><rect x="82" y="128" width="5" height="36" fill="#5D6F82"/><circle cx="85" cy="170" r="8" fill="#2E3B4A"/></g>' +
      '<path data-p="tailcone" d="M372 100 L388 104 L372 110 Z" fill="#8796A7" ' + sh + '/>' +
      '</svg>' },
    estructura: { t: 'Estructura del fuselaje', svg:
      '<svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg">' +
      '<rect data-p="skin" x="20" y="20" width="320" height="200" fill="#D6DEE7" ' + sh + '/>' +
      [40, 80, 120, 160, 200].map(function (y) { return '<rect data-p="stringer" x="20" y="' + (y - 4) + '" width="320" height="8" fill="#9CC79A" ' + sh + '/>'; }).join('') +
      [60, 150, 240, 330].map(function (x) { return '<rect data-p="frame" x="' + (x - 9) + '" y="20" width="18" height="200" fill="#8FB3D9" ' + sh + '/>'; }).join('') +
      [[60, 80], [150, 120], [240, 80], [150, 40]].map(function (p) { return '<rect data-p="clip" x="' + (p[0] + 9) + '" y="' + (p[1] - 10) + '" width="14" height="20" fill="#F2C46B" ' + sh + '/>'; }).join('') +
      '<rect data-p="window" x="178" y="132" width="44" height="54" rx="18" fill="#C7A6E0" ' + sh + '/><rect x="188" y="142" width="24" height="34" rx="11" fill="#EEF2F6" stroke="#5D6F82"/>' +
      '<rect data-p="doubler" x="250" y="132" width="60" height="40" fill="#E8A3A3" opacity=".9" ' + sh + '/>' +
      '<rect data-p="floorbeam" x="20" y="232" width="320" height="18" fill="#B7C3CF" ' + sh + '/>' +
      '<rect data-p="seattrack" x="20" y="256" width="320" height="10" fill="#7F93A8" ' + sh + '/><rect data-p="seattrack" x="20" y="274" width="320" height="10" fill="#7F93A8" ' + sh + '/>' +
      '</svg>' }
  };
  root.AVION = { partes: P, vistas: VISTAS };
})(window);
