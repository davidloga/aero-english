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

  /* Planos técnicos propios (genéricos, sin escala) en estilo plano azul. */
  var GRID = '<defs><pattern id="g10" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#2A4A6B" stroke-width=".4"/></pattern><pattern id="g50" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="url(#g10)"/><path d="M50 0H0V50" fill="none" stroke="#33597F" stroke-width=".8"/></pattern></defs>';
  function bg(w, h) { return GRID + '<rect width="' + w + '" height="' + h + '" fill="#0F2740"/><rect width="' + w + '" height="' + h + '" fill="url(#g50)"/>'; }
  function cajetin(w, h, t) { return '<g class="cj"><rect x="' + (w - 150) + '" y="' + (h - 30) + '" width="144" height="24" rx="2"/><text x="' + (w - 144) + '" y="' + (h - 20) + '">' + t + '</text><text x="' + (w - 144) + '" y="' + (h - 11) + '" class="s">GENERIC TWIN-ENGINE · NOT TO SCALE</text></g>'; }
  function cota(x1, y1, x2, y2, t, vert) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return '<g class="cota"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-start="url(#ar)" marker-end="url(#ar)"/><text x="' + mx + '" y="' + (my - 3) + '" text-anchor="middle"' + (vert ? ' transform="rotate(-90 ' + mx + ' ' + my + ')"' : '') + '>' + t + '</text></g>';
  }
  var AR = '<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#7FA7CF"/></marker></defs>';
  function ala() {
    return '<path data-p="wing" class="pz" d="M214 168 L378 258 L382 266 L380 280 L300 255 L214 247 Z"/>' +
      '<path data-p="slat" class="pz sl" d="M229 177 L375 257 L373 263 L228 184 Z"/>' +
      '<path data-p="flap" class="pz fl" d="M216 236 L298 244 L300 255 L216 247 Z"/><path data-p="flap" class="pz fl" d="M303 245 L343 258 L345 268 L302 256 Z"/>' +
      '<path data-p="aileron" class="pz ai" d="M348 260 L376 269 L378 279 L347 270 Z"/>' +
      '<path data-p="spoiler" class="pz sp" d="M236 226 L330 238 L331 243 L236 231 Z"/><path d="M259 228.7 L259 234 M283 231.8 L283 237 M307 234.9 L307 240" stroke="#9CC3EA" stroke-width=".6"/>' +
      '<path data-p="winglet" class="pz wl" d="M378 258 L391 244 L394 247 L382 266 Z"/>' +
      '<path data-p="pylon" class="pz" d="M266 222 L274 222 L274 244 L266 244 Z"/>' +
      '<rect data-p="nacelle" class="pz nc" x="258" y="178" width="24" height="52" rx="9"/><path d="M262 215 L278 215" stroke="#9CC3EA" stroke-width=".6"/>' +
      '<ellipse data-p="engine" class="pz en" cx="270" cy="180" rx="10" ry="3.5"/>' +
      '<path data-p="hstab" class="pz" d="M212 370 L292 404 L294 412 L210 404 Z"/>' +
      '<path data-p="elevator" class="pz ai" d="M211 397 L293 408 L294 412 L210 404 Z"/>';
  }
  var VISTAS = {
    planta: { t: 'Vista en planta', svg:
      '<svg viewBox="0 0 400 470" xmlns="http://www.w3.org/2000/svg">' + bg(400, 470) + AR +
      '<g class="plano">' + ala() + '<g transform="translate(400 0) scale(-1 1)">' + ala() + '</g>' +
      '<path data-p="fuselage" class="pz fu" d="M200 18 C210 18 215 40 215 72 L215 330 C215 378 208 414 203 440 L197 440 C192 414 185 378 185 330 L185 72 C185 40 190 18 200 18 Z"/>' +
      '<path d="M200 60 V435" class="eje"/>' + [100, 140, 180, 220, 260, 300, 340, 380].map(function (y) { return '<path d="M186 ' + y + ' H214" class="pl"/>'; }).join('') +
      '<path data-p="radome" class="pz rd" d="M200 18 C208 18 212 30 213.5 44 L186.5 44 C188 30 192 18 200 18 Z"/>' +
      '<path data-p="cockpit" class="pz ck" d="M190 50 L210 50 L208 58 L192 58 Z"/>' +
      '<rect data-p="paxdoor" class="pz dr" x="184" y="88" width="3" height="10"/><rect data-p="paxdoor" class="pz dr" x="213" y="88" width="3" height="10"/><rect data-p="paxdoor" class="pz dr" x="184" y="318" width="3" height="10"/><rect data-p="paxdoor" class="pz dr" x="213" y="318" width="3" height="10"/>' +
      '<rect data-p="fin" class="pz" x="197.5" y="356" width="5" height="78" rx="2.5"/>' +
      '<path data-p="tailcone" class="pz" d="M196 430 L204 430 L201.5 446 L198.5 446 Z"/>' +
      '</g>' + cota(8, 300, 392, 300, 'WINGSPAN') + cota(22, 18, 22, 446, 'OVERALL LENGTH', true) +
      cajetin(400, 470, 'PLAN VIEW') + '</svg>' },
    perfil: { t: 'Vista lateral', svg:
      '<svg viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg">' + bg(460, 230) + AR +
      '<g class="plano"><path d="M10 188 H450" class="eje"/>' +
      '<path data-p="fin" class="pz" d="M348 88 L394 16 L408 16 L414 92 Z"/>' +
      '<path data-p="rudder" class="pz ai" d="M408 16 L421 16 L432 96 L414 96 Z"/>' +
      '<path data-p="fuselage" class="pz fu" d="M22 112 C22 96 42 87 72 87 L380 87 C410 87 432 92 444 99 L444 103 C420 109 382 124 330 133 L72 133 C42 133 22 126 22 112 Z"/>' +
      '<path data-p="radome" class="pz rd" d="M22 112 C22 97 33 89 46 88 L46 132 C33 131 22 125 22 112 Z"/>' +
      '<path data-p="cockpit" class="pz ck" d="M52 96 L70 91 L74 99 L55 102 Z"/>' +
      '<g data-p="windows" class="pz wn">' + Array.apply(null, Array(29)).map(function (_, i) { return '<rect x="' + (98 + i * 8.6) + '" y="97" width="3.4" height="5" rx="1.5"/>'; }).join('') + '<rect x="96" y="95" width="252" height="9" fill="transparent" stroke="none"/></g>' +
      '<rect data-p="paxdoor" class="pz dr" x="84" y="93" width="8" height="24" rx="2"/><rect data-p="paxdoor" class="pz dr" x="212" y="93" width="8" height="24" rx="2"/><rect data-p="paxdoor" class="pz dr" x="340" y="93" width="8" height="22" rx="2"/>' +
      '<rect data-p="cargodoor" class="pz dr" x="110" y="112" width="24" height="15" rx="2"/><rect data-p="cargodoor" class="pz dr" x="292" y="112" width="22" height="14" rx="2"/>' +
      '<path data-p="fairing" class="pz" d="M150 128 C168 144 252 144 272 129 Z"/>' +
      '<path data-p="wing" class="pz" d="M156 120 L262 114 L268 118 L160 127 Z"/>' +
      '<path data-p="pylon" class="pz" d="M172 132 L214 132 L236 121 L186 124 Z"/>' +
      '<path data-p="nacelle" class="pz nc" d="M150 132 L214 132 Q224 141 214 156 L156 156 Q146 144 150 132 Z"/>' +
      '<ellipse data-p="engine" class="pz en" cx="151" cy="144" rx="4" ry="11.5"/>' +
      '<path data-p="hstab" class="pz" d="M378 100 L452 92 L454 97 L382 105 Z"/>' +
      '<path data-p="elevator" class="pz ai" d="M432 94 L452 92 L454 97 L434 99 Z"/>' +
      '<path data-p="tailcone" class="pz" d="M430 96 L448 101 L430 106 Z"/>' +
      '<g data-p="mlg" class="pz gr"><path d="M226 133 L228 170 M234 133 L232 170"/><circle cx="221" cy="176" r="10"/><circle cx="242" cy="176" r="10"/></g>' +
      '<g data-p="nlg" class="pz gr"><path d="M72 133 L72 172"/><circle cx="72" cy="178" r="8"/></g>' +
      '</g>' + cota(22, 208, 444, 208, 'OVERALL LENGTH') + cota(16, 16, 16, 188, 'HEIGHT', true) + cajetin(460, 230, 'SIDE VIEW (LH)') + '</svg>' },
    estructura: { t: 'Estructura del fuselaje', svg:
      '<svg viewBox="0 0 380 320" xmlns="http://www.w3.org/2000/svg">' + bg(380, 320) + AR +
      '<g class="plano"><rect data-p="skin" class="pz fu" x="24" y="24" width="332" height="196"/>' +
      [44, 82, 120, 158, 196].map(function (y) { return '<rect data-p="stringer" class="pz fl" x="24" y="' + (y - 3.5) + '" width="332" height="7"/>'; }).join('') +
      [64, 154, 244, 334].map(function (x) { return '<rect data-p="frame" class="pz sl" x="' + (x - 8) + '" y="24" width="16" height="196"/>'; }).join('') +
      [[64, 82], [154, 120], [244, 82], [154, 44], [334, 158]].map(function (p) { return '<rect data-p="clip" class="pz ai" x="' + (p[0] + 8) + '" y="' + (p[1] - 9) + '" width="12" height="18"/>'; }).join('') +
      '<rect data-p="window" class="pz wl" x="180" y="128" width="46" height="58" rx="18"/><rect x="190" y="138" width="26" height="38" rx="11" fill="#0F2740" stroke="#9CC3EA" stroke-width=".8"/>' +
      '<rect data-p="doubler" class="pz sp" x="260" y="124" width="60" height="44"/>' +
      [[40, 66], [40, 98], [88, 66], [88, 98], [270, 134], [310, 134], [270, 158], [310, 158]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" class="rv"/>'; }).join('') +
      '<rect data-p="floorbeam" class="pz" x="24" y="234" width="332" height="16"/>' +
      '<rect data-p="seattrack" class="pz nc" x="24" y="258" width="332" height="8"/><rect data-p="seattrack" class="pz nc" x="24" y="274" width="332" height="8"/>' +
      '</g>' + [64, 154, 244, 334].map(function (x, i) { return '<text x="' + x + '" y="18" text-anchor="middle" class="lbl">FR ' + (40 + i) + '</text>'; }).join('') +
      [44, 82, 120, 158, 196].map(function (y, i) { return '<text x="20" y="' + (y + 3) + '" text-anchor="end" class="lbl">' + (10 + i * 2) + '</text>'; }).join('') +
      cajetin(380, 320, 'FUSELAGE PANEL · INSIDE VIEW') + '</svg>' }
  };
  root.AVION = { partes: P, vistas: VISTAS };
})(window);
