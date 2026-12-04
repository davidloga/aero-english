# Inglés Aeronáutico QA

App web instalable (PWA) de inglés técnico para inspectores de calidad y verificadores aeronáuticos.

**Dirección:** https://davidloga.github.io/aero-english/

## Módulos
- **Inicio**: objetivo diario, racha, frase y defecto del día, continuar el curso.
- **Curso**: 3 niveles y 13 unidades con teoría, vocabulario, lecciones tipo Duolingo, examen (80 %) y diploma interno por nivel.
- **Frases A–Z + buscador**: libro de frases ordenado alfabéticamente con buscador ES/EN sin conexión (sinónimos y faltas).
- **Defectología**: 68 defectos con esquema propio y fotos reales (dominio público o licencia libre) con su autor, licencia y fuente; 82 fotos en `img/f`.
- **Galería técnica**: herramientas de inspección, partes del avión y procesos con foto real.
- **Herramientas**: avión interactivo (planta, perfil, estructura y modo reto), redactor de hallazgos, alfabeto OTAN y medidas, tarjetas de repaso.

## Contenido y derechos
Todo el texto es de redacción propia, con terminología técnica general. No contiene documentación de ninguna empresa.
Las fotos (en `js/data/fotos.js`) solo pueden ser de dominio público o con licencia libre, siempre con autor, licencia y enlace a la fuente.

## Cuentas
Con `js/config.js` vacío la app funciona en modo local. Al rellenarlo con los datos de un proyecto de Firebase
(Authentication con correo y contraseña + Firestore), cada usuario guarda su progreso en `usuarios/{uid}`.
Las reglas de seguridad están en `firestore.rules`.
