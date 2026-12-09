RAGSMC LAUNCHER — LANDING PAGE OFICIAL
========================================

CÓMO VER LA WEB EN LOCAL:
1. Abrí "index.html" en Chrome, Edge o Firefox. Listo.
2. No hace falta servidor ni npm para verla; las fuentes vienen de CDN.
3. Para probar rutas absolutas (404, redirects) conviene un servidor estático.

RESUMEN DEL SITIO:
- Landing de una sola página con diez secciones: proyecto, características,
  servidor, galería, roadmap, descarga, instalación con requisitos, historial
  de versiones, comunidad y FAQ, más pie.
- Tema claro / oscuro y selector ES / EN, recordados en el navegador.
- Animaciones con GSAP + ScrollTrigger, cargadas por CDN, más una capa de
  movimiento propia (assets/js/motion.js) que respeta prefers-reduced-motion.
- Páginas de lectura con diseño propio: aviso legal, privacidad, cookies y
  guía de falsos positivos.
- 404 personalizada.

DESCARGAS REALES:
- downloads/RagsMC_Launcher_Setup_v1.0.4.exe (11.0 MB)
- downloads/RagsMC_Launcher_Setup_v1.0.4.zip (11.0 MB)
Los hashes SHA-256 publicados en falsos-positivos.html corresponden a estos
dos archivos. Si se reemplazan los binarios, hay que actualizar la tabla de
hashes y vercel.json si cambia el nombre.

ARCHIVOS:
- index.html            → landing principal
- site.css              → sistema de diseño completo, temas y responsive
- site.js               → i18n ES/EN, tema, animaciones, galería, FAQ, copiado
- assets/js/motion.js   → capa de movimiento opcional: parallax del hero,
                          inclinación 3D de tarjetas con brillo que sigue al
                          cursor, botones magnéticos y barra de progreso
- assets/js/shaders.js  → cielo procedural del hero en WebGL2: un triángulo de
                          pantalla completa y un fragment shader, sin texturas
                          ni dependencias. Ver "SHADER DEL CIELO" más abajo
- doc.js                → comportamiento compartido de las páginas de lectura
- aviso-legal.html      → aviso legal
- privacidad.html       → política de privacidad
- cookies.html          → aviso de cookies (el sitio no usa cookies)
- falsos-positivos.html → guía de verificación y descarga
- 404.html              → página de error (rutas absolutas)
- vercel.json           → cabeceras de seguridad y caché de /downloads
- assets/logo/          → wolf.svg, og-cover.jpg (1200x630)
- assets/images/        → galería en JPEG, captura del launcher en WebP y
                          bloques.webp (chunk isométrico con transparencia)
- assets/textures/      → texturas de bloque 16x16 generadas a mano y sus
                          versiones 4x (64x64) para que el navegador no las
                          interpole: pasto, tierra, piedra, roca madre, grava
                          de piedra labrada y la tira de nubes
- assets/videos/        → hero.mp4 (fondo del hero)
- downloads/            → instalador y ZIP oficiales
- assets-3d/            → fuente del render anterior: isla.py y seq.txt
                          (se versiona, no se publica: figura en .vercelignore)
- tools/                → scripts locales de render y verificación (ignorados
                          por git y por .vercelignore)

SHADER DEL CIELO (hero y 404):
- assets/js/shaders.js dibuja el cielo del hero en la GPU: degradado por tema,
  sol/luna cuadrados con halo y rayos, tres capas de nubes de bloque con
  parallax propio, estrellas titilantes de noche, sombra proyectada de día,
  viñeta y dither ordenado para matar el banding.
- Es un solo draw call: un triángulo de pantalla completa con un fragment
  shader, sin texturas, sin librerías, sin Blender.
- El canvas se renderiza al 62% de la resolución real (máx. 1180 px de ancho) y
  se escala con image-rendering: pixelated: menos fragmentos y rejilla de pixel
  del juego.
- Con WebGL2 activo se apagan el video, el chunk desenfocado y las nubes CSS
  (html.has-shader). Sin WebGL2, o con prefers-reduced-motion, queda el hero
  anterior intacto: el shader es una mejora, nunca un requisito.
- Se pausa solo cuando el hero sale de pantalla o la pestaña queda en segundo
  plano. El tema se interpola en función del tiempo real, no de los FPS.
- La 404 monta el mismo motor con la variante 404: luna de bloque mas grande,
  cráteres, rayos de luz y una franja de nubes al pie. En tema claro baja a
  aguada sobre el papel.
- Las cuatro páginas de lectura (aviso legal, privacidad, cookies, falsos
  positivos) usan la variante doc: mismo degradado y estrellas, sin astro ni
  nubes, con alpha bajo para que el texto mande.
- Alcanza con poner data-sky="hero", "404" o "doc" en un canvas para que
  assets/js/shaders.js lo levante; sin canvas, el script no hace nada.
- Para mostrar el estado en consola: window.__sky (hero) y window.__skies
  (todas las instancias: frames, tema, tamaño, variante).

PIEZAS 3D Y TEXTURAS:
- tools/voxel.py        → rasteriza el chunk isométrico sin Blender: proyección
                          a 30°, painter's algorithm, sombreado por cara y
                          textura de 16x16 por hash. numpy y nada más.
  Uso: python tools/voxel.py 1400 tools/bloques/isla.png
  Luego: ffmpeg -i isla.png -vf scale=1100:1100:flags=lanczos
         -c:v libwebp -pix_fmt yuva420p -q:v 88 assets/images/bloques.webp
- tools/gen_tex.py      → texturas de bloque 16x16 (pasto, tierra, piedra,
                          adoquín, tablas, roca madre, mena de diamante).
- tools/gen_clouds.py   → tira de nubes con alfa + upscale 4x de las texturas
                          a *-64.png.
- tools/mc_layer.py     → aplica la capa Minecraft sobre site.css.
- tools/mc_patch.py     → conecta el chunk y las nubes a index.html y 404.html.
- El chunk se usa en dos lugares: en el hero como capa atmosférica desenfocada
  (assets/images/bloques.webp, sin costo de decodificación) y en la 404 como
  pieza central (estática, con flotación CSS).
- Blender dejó de arrancar en background en una sesión (exit -1 sin salida),
  por eso el render del chunk se hace con tools/voxel.py. assets-3d/isla.py
  queda como registro del pipeline anterior.

SIN COOKIES NI ANALÍTICA:
El sitio no instala cookies, no carga Google Analytics ni ningún CMP.
Solo guarda preferencias en el navegador:
- ragsmc-theme  (localStorage)
- ragsmc-lang   (localStorage)
- ragsmc-loader (sessionStorage)
Si en el futuro se agrega un servicio que recopile datos, hay que actualizar
cookies.html y privacidad.html antes de activarlo.

DEPLOY:
Repo RagsnorWolf/Pagina-RagsnorMC-Launcher conectado a Vercel.
Dominio canónico declarado: https://ragslaunchermc.dpdns.org/

© 2026 RagsMc. Proyecto independiente. Sin afiliación con Mojang/Microsoft.
