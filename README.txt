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
- Animaciones con GSAP + ScrollTrigger, cargadas por CDN.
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
- doc.js                → comportamiento compartido de las páginas de lectura
- aviso-legal.html      → aviso legal
- privacidad.html       → política de privacidad
- cookies.html          → aviso de cookies (el sitio no usa cookies)
- falsos-positivos.html → guía de verificación y descarga
- 404.html              → página de error (rutas absolutas)
- vercel.json           → cabeceras de seguridad y caché de /downloads
- assets/logo/          → wolf.svg, og-cover.jpg (1200x630)
- assets/images/        → galería en JPEG y captura del launcher en WebP
- downloads/            → instalador y ZIP oficiales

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
