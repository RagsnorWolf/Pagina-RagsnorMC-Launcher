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
- doc.js                → comportamiento compartido de las páginas de lectura
- aviso-legal.html      → aviso legal
- privacidad.html       → política de privacidad
- cookies.html          → aviso de cookies (el sitio no usa cookies)
- falsos-positivos.html → guía de verificación y descarga
- 404.html              → página de error (rutas absolutas)
- vercel.json           → cabeceras de seguridad y caché de /downloads
- assets/logo/          → wolf.svg, og-cover.jpg (1200x630)
- assets/images/        → galería en JPEG, captura del launcher en WebP y
                          isla.webp (isla 3D, póster con transparencia)
- assets/videos/        → hero.mp4 (fondo del hero) e isla.webm (loop de la
                          isla 3D, VP9 con canal alfa, 3 s, 358 KB)
- downloads/            → instalador y ZIP oficiales
- assets-3d/            → fuente del render: isla.py y seq.txt (se versiona,\n                          no se publica: figura en .vercelignore)\n- tools/                → scripts locales de render y verificación (ignorados\n                          por git y por .vercelignore)

PIEZAS 3D (BLENDER + FFMPEG):
- assets-3d/isla.py         → genera la isla vóxel (Cycles CPU, alfa, bloom).
  Uso: blender -b -P tools/blender/isla.py -- <salida.png> <px> <samples> [seed] [frame] [total]
- tools/blender/frames/     → 44 cuadros renderizados del loop.
- assets-3d/seq.txt         → secuencia ping-pong 0..29 y vuelta (2.96 s a 20 fps).
- El WebM se generó con: ffmpeg -f concat -safe 0 -i tools/blender/seq.txt
  -vf scale=720:720 -c:v libvpx-vp9 -pix_fmt yuva420p -b:v 0 -crf 34
  -auto-alt-ref 0 isla.webm
- La isla se usa en dos lugares: en el hero como capa atmosférica estática
  (assets/images/isla.webp, desenfocada, sin costo de decodificación) y en la
  404 como pieza central animada (assets/videos/isla.webm, con carga diferida).
- Con "prefers-reduced-motion" la isla queda quieta y el video no se descarga.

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
