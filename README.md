# Inglés Aeronáutico QA

App web instalable (PWA) de inglés técnico para inspectores de calidad y verificadores aeronáuticos.

**Dirección:** https://davidloga.github.io/aero-english/

## Módulos
- **Frases A–Z**: libro de frases de inspección ordenado alfabéticamente, en español e inglés, con audio y favoritas.
- **Buscar**: buscador sin conexión en los dos idiomas, con sinónimos y tolerancia a faltas.
- **Defectología**: defectos por categoría (sellantes, eléctrico, mazos, estructura, fijaciones, superficie, composite, FOD) con nombre en español e inglés.
- **Aprende**: lecciones cortas con racha diaria, XP y repaso de fallos.
- **Perfil**: cuenta, audio y objetivo diario.

## Contenido y derechos
Todo el texto es de redacción propia, con terminología técnica general. No contiene documentación de ninguna empresa.
Las fotos (en `js/data/fotos.js`) solo pueden ser de dominio público o con licencia libre, siempre con autor, licencia y enlace a la fuente.

## Cuentas
Con `js/config.js` vacío la app funciona en modo local. Al rellenarlo con los datos de un proyecto de Firebase
(Authentication con correo y contraseña + Firestore), cada usuario guarda su progreso en `usuarios/{uid}`.
Las reglas de seguridad están en `firestore.rules`.
