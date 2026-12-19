RAGSMC LAUNCHER — LANDING PAGE OFICIAL
======================================

QUE ES ESTO
-----------
Sitio estatico de una sola pagina para el launcher RagsMc, mas cinco paginas
de lectura (aviso legal, privacidad, cookies, guia de falsos positivos e
historial de versiones), la landing en ingles y una 404 propia. No hay
backend, no hay cookies, no hay analitica ni pedidos a terceros: todo se sirve
desde el mismo dominio.

COMO VERLA EN LOCAL
-------------------
1. Opcion simple: abrir index.html en el navegador. Se ve, pero las rutas
   relativas y el cache se comportan distinto que en produccion.
2. Opcion real (recomendada): node tools/serve2.js y abrir
   http://localhost:8124/  (sirve con gzip y respeta las rutas del sitio).

COMO SE EDITA
-------------
Las fuentes legibles viven en tools/src/ y se minifican hacia la raiz:

  node tools/build.js       tools/src/site.css        -> site.css
                            tools/src/site.js         -> site.js
                            tools/src/assets/js/*.js  -> assets/js/*.js

  node tools/inline-cine.js mete assets/css/page-cine.css dentro de index.html
                            (una hoja render-blocking menos)

  node tools/seo-aeo.js     regenera metas, JSON-LD, robots.txt, sitemap.xml,
                            llms.txt y llms-full.txt
  node tools/font-optional.js  deja font-display:optional en todas las fuentes
  node tools/seo-check.js   95 verificaciones de SEO/AEO; falla ruidosamente
  node tools/smoke.js       interacciones reales (menu, FAQ, galeria, idioma)

Nunca se edita site.css, site.js ni assets/js/*.js a mano: son la salida del
build y el proximo build los pisa. index.html si se edita directo (no tiene
fuente en tools/src), pero hay que volver a correr inline-cine.js despues.

ESTRUCTURA
----------
index.html                 landing principal (HTML + CSS critico inline)
404.html                   pagina de error
aviso-legal.html           aviso legal
privacidad.html            politica de privacidad
cookies.html               aviso de cookies (el sitio no usa cookies)
falsos-positivos.html      guia cuando Windows o un antivirus marcan el .exe
changelog.html             historial de versiones (generado por make-changelog.mjs)
en/index.html              landing en ingles (generada por make-en.mjs)
site.css                   sistema de diseno completo (generado)
site.js                    i18n ES/EN, tema, loader, galeria, FAQ (generado)
vercel.json                cabeceras de cache y seguridad para Vercel
robots.txt                 politica de rastreo, con los bots de respuesta
sitemap.xml                mapa del sitio con lastmod y extension de imagenes
llms.txt / llms-full.txt   resumen y contenido completo para motores de respuesta

assets/
  css/page-cine.css        capa cinematografica + gobernador de calidad
  js/perf.js               gobernador de calidad en caliente (fps reales)
  js/motion.js             parallax, tilt 3D y botones magneticos
  js/shaders.js            cielo procedural del hero en WebGL2
  js/island.js             isla 3D del hero (solo calidad full)
  js/cinema.js, reel.js, pagecine.js, detail.js
  js/vendor/               GSAP + ScrollTrigger (autoalojados)
  fonts/                   7 woff2 subseteados, servidos desde el mismo origen
  images/                  capturas, posters y variantes sm/xs
  videos/                  reels y clips en webm
  textures/                texturas pixel para la UI
  logo/                    logo, favicon y portada Open Graph
  audio/                   musica y sfx (se descargan del mismo dominio)

downloads/
  RagsMC_Launcher_Setup_v3.2.4.exe           instalador Windows (33.8 MB)
  RagsMC_Launcher_Setup_v3.2.4.zip           Windows portable (37.3 MB)
  RagsMC-Launcher-3.2.4-linux-x86_64.tar.gz  paquete Linux x86_64 (35.4 MB)
  RagsMC-Launcher-3.2.4-linux-x86_64.tar.gz.sha256  hash del paquete Linux

tools/
  src/                     FUENTES legibles de CSS y JS
  fonts-full/              fuentes originales sin subsetear
  *.js / *.py              build, SEO/AEO, verificacion y perfilado

assets-3d/, tools/blender, tools/seq, tools/img-orig
  fuentes 3D y material de trabajo; no se publican en Vercel.

DESCARGAS REALES
----------------
- downloads/RagsMC_Launcher_Setup_v3.2.4.exe (33.8 MB, Windows)
- downloads/RagsMC_Launcher_Setup_v3.2.4.zip (37.3 MB, Windows portable)
- downloads/RagsMC-Launcher-3.2.4-linux-x86_64.tar.gz (35.4 MB, Linux x86_64)
Los SHA-256 publicados en index.html y falsos-positivos.html corresponden a
estos archivos (Windows y Linux). Si se reemplazan los binarios hay que
actualizar la tabla de hashes y el .sha256 junto al tar.gz.

DONDE SE PUBLICA
----------------
Un push a main dispara dos despliegues desde el mismo repositorio:
  1. GitHub Pages  -> https://ragslaunchermc.dpdns.org  (dominio canonico)
  2. Vercel        -> https://pagina-ragsnor-mc-launcher.vercel.app
GitHub Pages sirve el contenido tal cual (workflow .github/workflows/static.yml).
Vercel aplica ademas las cabeceras de vercel.json (cache largo de assets,
HSTS, nosniff, DENY de frames).

SEO Y AEO
---------
- title y description orientados a "launcher de Minecraft para Windows y Linux".
- JSON-LD @graph al final del body: Organization, WebSite, WebPage,
  SoftwareApplication, FAQPage y HowTo, con datos tomados del contenido real.
- hreflang es + x-default, Open Graph y Twitter completos.
- robots.txt declara por nombre a los rastreadores de motores de respuesta
  (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, etc.).
- llms.txt y llms-full.txt resumen el producto para que un modelo pueda
  responder sin descargar el HTML.

RENDIMIENTO
-----------
- CSS cinematografico inline, hoja principal en archivo aparte.
- Fuentes autoalojadas y subseteadas, con font-display:optional: si no llegan
  antes del primer layout, esa visita usa la de sistema y no hay re-layout.
- Animaciones compuestas (transform/opacity), scroll-spy con IntersectionObserver.
- Gobernador de calidad data-quality=full|mid|lite decidido antes del paint.
- Galeria y apariciones se construyen en requestIdleCallback.
