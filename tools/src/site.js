(function () {
  "use strict";

  const I18N = {
    es: {
      "meta.title": "RagsMc Launcher — Launcher de Minecraft para Windows y Linux",
      "meta.desc": "Launcher independiente de Minecraft para Windows y Linux: 9 loaders, mods de CurseForge y Modrinth, multijugador con skins. Gratis y sin registro.",
      "loader.text": "Generando mundo",

      "nav.project": "Proyecto",
      "nav.features": "Características",
      "nav.gallery": "Galería",
      "nav.roadmap": "Roadmap",
      "nav.download": "Descarga",
      "nav.community": "Comunidad",
      "nav.downloadCta": "Descargar",

      "hero.badge": "v3.2.5 ya disponible",
      "hero.title1": "El launcher que",
      "hero.title2": "Minecraft merecía.",
      "hero.sub": "Rápido, simple y con identidad propia. Todo lo que necesitás para jugar, en un solo lugar.",
      "hero.cta": "Descargar gratis",
      "hero.cta2": "Ver capturas",
      "hero.meta1": "Gratis",
      "hero.meta2": "Sin registro",
      "hero.meta3": "Windows 10/11 · Linux x86_64 · v3.2.5",
      "hero.stat1": "Versión recomendada",
      "hero.stat2": "Loaders compatibles",
      "hero.stat3": "Gestor de mods",
      "hero.stat3v": "Incluido",
      "hero.stat4": "Plataformas",
      "hero.floatServer": "Última versión",

      "about.eyebrow": "El proyecto",
      "about.title1": "No es otro launcher.",
      "about.title2": "Es el tuyo.",
      "about.lead": "RagsMc Launcher es un launcher independiente de Minecraft para Windows y Linux: junta versiones, mods y ajustes en una sola ventana, sin pelearte con la configuración.",
      "about.p2": "Es un proyecto independiente, hecho por un jugador y mantenido junto a la comunidad. Sin telemetría, sin cuentas obligatorias y sin funciones que no pediste.",
      "about.check1": "Versiones, mods y ajustes en un solo lugar",
      "about.check2": "Interfaz propia, sin skin de tienda",
      "about.check3": "Actualizaciones gratuitas, sin suscripción",
      "about.link": "Ver qué incluye",
      "about.specTitle": "Ficha del proyecto",
      "about.specStatus": "Activo",
      "about.quote": "«Hecho por jugadores, para jugadores.»",
      "about.quoteBy": "— RagsnorWolf, creador",

      "spec.version": "Versión",
      "spec.platform": "Plataforma",
      "spec.loaders": "Loaders",
      "spec.price": "Precio",
      "spec.free": "Gratis",
      "spec.status": "Estado",
      "spec.stable": "Release estable",

      "features.eyebrow": "Características",
      "features.title1": "Menos fricción.",
      "features.title2": "Más juego.",
      "features.desc": "Cada parte del launcher está pensada para que llegues al mundo en menos clics, sin sacrificar control.",
      "features.f1.title": "Gestor de mods, sin salir del launcher",
      "features.f1.desc": "Mods de CurseForge y Modrinth desde una sola pantalla. Menos carpetas, menos errores.",
      "features.f2.title": "Todas tus versiones, ordenadas",
      "features.f2.desc": "Nueve loaders y todas tus versiones en una lista, sin reinstalar nada.",
      "features.f3.title": "Arranque directo",
      "features.f3.desc": "Arranque 2× más rápido: catálogo desde caché local y splash de 550 ms en equipos justos.",
      "features.f4.title": "Personalización real",
      "features.f4.desc": "Temas, fondos y ajustes que se quedan con vos, no que se resetean solos.",
      "features.f5.title": "Actualizaciones discretas",
      "features.f5.desc": "Avisos cuando importan. Instalás la nueva versión cuando vos querés.",
      "features.f5.auto": "Auto",
      "features.f6.title": "Consola cuando la necesitás",
      "features.f6.desc": "Logs en tiempo real para entender qué pasa con tus mods, sin adivinar.",
      "features.f6.live": "En vivo",


      "gallery.eyebrow": "Galería",
      "gallery.title1": "Así se ve",
      "gallery.title2": "por dentro.",
      "gallery.desc": "Capturas reales del launcher. Sin renders, sin humo.",
      "gallery.hint": "Usá las flechas del teclado",

      "video.eyebrow": "Video",
      "video.title1": "Miralo en acción.",
      "video.title2": "29 segundos.",
      "video.desc": "Un recorrido real por el launcher: inicio, instalaciones, mods, perfil y ajustes. Sin audio.",
      "video.meta": "29 s · sin audio · 720p",
      "video.play": "Reproducir video",
      "video.playAria": "Reproducir video del launcher (29 segundos, sin audio)",
      "video.aria": "Video de RagsMc Launcher: inicio, instalaciones, mods, perfil y ajustes. 29 segundos, sin audio.",
      "video.cap": "Video oficial de RagsMc Launcher, hecho sobre capturas reales del launcher. MP4 H.264 de 29 segundos, sin pista de audio.",

      "cmp.eyebrow": "Comparativa",
      "cmp.title1": "Sin humo,",
      "cmp.title2": "lado a lado.",
      "cmp.desc": "RagsMc frente al launcher oficial de Minecraft. Donde el oficial gana, lo decimos.",
      "cmp.cap": "RagsMc Launcher frente al launcher oficial",
      "cmp.h.feat": "Función",
      "cmp.h.official": "Oficial",
      "cmp.r1.f": "Sistemas",
      "cmp.r1.a": "Windows 10/11 y Linux x86_64. macOS próximamente (v3.4, sin fecha)",
      "cmp.r1.b": "Windows, macOS y Linux",
      "cmp.r2.f": "Cuentas",
      "cmp.r2.a": "Microsoft o no premium, sin reiniciar",
      "cmp.r2.b": "Solo cuenta Microsoft",
      "cmp.r3.f": "Loaders",
      "cmp.r3.a": "Nueve: Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot y Bukkit",
      "cmp.r3.b": "Solo Vanilla",
      "cmp.r4.f": "Mods",
      "cmp.r4.a": "Catálogo de CurseForge y Modrinth integrado",
      "cmp.r4.b": "Sin catálogo de mods integrado",
      "cmp.r5.f": "Java",
      "cmp.r5.a": "Descarga Temurin 8, 11, 17, 21 o 25 y verifica SHA-256",
      "cmp.r5.b": "Incluye su propio runtime",
      "cmp.r6.f": "Skins",
      "cmp.r6.a": "Estudio de skin propio y skins locales en multijugador",
      "cmp.r6.b": "Se cambian desde la web de Minecraft",
      "cmp.r7.f": "Actualizaciones",
      "cmp.r7.a": "Avisa de versiones nuevas; en Linux se instala encima (3.2.5 sin autoactualización)",
      "cmp.r7.b": "Se actualiza solo",
      "cmp.note": "Datos del launcher oficial según su comportamiento público a diciembre de 2026; pueden cambiar. RagsMc Launcher no está afiliado a Mojang Studios ni Microsoft.",

      "roadmap.eyebrow": "Hoja de ruta",
      "roadmap.title1": "Lo que viene,",
      "roadmap.title2": "sin humo.",
      "roadmap.desc": "Sin fechas inventadas. Cada fase se publica cuando está lista.",
      "roadmap.done": "Completado",
      "roadmap.current": "En desarrollo",
      "roadmap.planned": "Planificado",
      "roadmap.soon": "Próximamente",
      "roadmap.exploring": "Explorando",
      "roadmap.r1.title": "Primera versión",
      "roadmap.r1.desc": "Base del launcher, instalaciones y arranque de Minecraft.",
      "roadmap.r2.title": "Estabilidad",
      "roadmap.r2.desc": "Correcciones, rendimiento y soporte para 1.21.1.",
      "roadmap.v320.title": "Multijugador y skins",
      "roadmap.v320.desc": "Skins con authlib-injector, cuentas premium y no premium y nueve loaders.",
      "roadmap.r3.title": "Mods 2.0",
      "roadmap.r3.desc": "Activar, desactivar y actualizar mods sin salir del launcher.",
      "roadmap.v324.title": "Linux x86_64",
      "roadmap.v325.title": "Splash, multi-skin y macOS listo",
      "roadmap.v325.desc": "Arranque sin ventana negra, mods de Modrinth y CurseForge en paralelo, biblioteca de skins y código de macOS preparado.",
      "roadmap.v325.title": "Splash, multi-skin y macOS listo",
      "roadmap.v325.desc": "Arranque sin ventana negra, mods de Modrinth y CurseForge en paralelo, biblioteca de skins y código de macOS preparado.",
      "roadmap.v325.title": "Splash, multi-skin y macOS listo",
      "roadmap.v325.desc": "Arranque sin ventana negra, mods de Modrinth y CurseForge en paralelo, biblioteca de skins y código de macOS preparado.",
      "roadmap.v324.desc": "Port completo para Linux con instalador, Java automático y la misma interfaz.",
      "roadmap.r4.title": "macOS",
      "roadmap.r4.desc": "Próximamente, sin fecha confirmada: el port a macOS es la fase v3.4 y se publica cuando esté listo.",
      "roadmap.r5.title": "Perfiles y sync",
      "roadmap.r5.desc": "Sincronizar ajustes y perfiles entre dispositivos.",
      "roadmap.note": "El roadmap puede cambiar. El feedback de la comunidad manda.",

      "download.eyebrow": "Descarga",
      "download.title1": "Listo para",
      "download.title2": "jugar.",
      "download.desc": "Instalador para Windows 10/11 y paquete para Linux x86_64. Sin registro, sin anuncios, sin sorpresas.",
      "download.platformAria": "Elegir plataforma de descarga",
      "download.badgeWin": "Windows 10/11",
      "download.badgeLinux": "Linux x86_64",
      "download.cardTitle": "RagsMc Launcher",
      "download.cardCopy": "Elegí tu plataforma y descargá la versión oficial. Sin registro, sin anuncios, sin sorpresas.",
      "download.winTitle": "Windows 10/11",
      "download.linuxTitle": "Linux x86_64",
      "download.cta": "Descargar para Windows",
      "download.ctaLinux": "Descargar para Linux (.tar.gz)",
      "download.altZip": "Descargar ZIP portable",
      "download.altAv": "¿Windows lo marca como virus?",
      "download.altSha": "Descargar .sha256",
      "download.altInstall": "Cómo instalar en Linux",
      "download.note": "SHA-256 verificado. SmartScreen puede pedir confirmación: es normal en apps sin firma comercial.",
      "download.noteLinux": "glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+). Sin firma GPG: verificá el SHA-256 antes de instalar.",
      "download.guidesLabel": "Guías paso a paso:",
      "download.guideWin": "Instalar en Windows",
      "download.guideLinux": "Instalar en Linux",
      "download.guideSha": "Verificar SHA-256",
      "download.guideAll": "Ver todas las guías",
      "download.sideTitle": "Detalles de la release",
      "download.sideStatus": "Estable",
      "download.metaVersion": "Versión",
      "download.metaDate": "Publicado",
      "download.metaDateWin": "Windows: 23 dic 2026",
      "download.metaDateLinux": "Linux: 23 dic 2026",
      "download.metaSize": "Tamaño",
      "download.metaSizeWin": "Windows: 32,2 MB (ZIP 35,6 MB)",
      "download.metaSizeLinux": "Linux: 33,7 MB",
      "download.metaPlatform": "Plataforma",
      "download.metaPlatformValue": "Windows 10/11 64-bit · Linux x86_64 (glibc 2.39+)",
      "download.includesTitle": "Incluye",
      "download.include1": "Gestor de mods integrado",
      "download.include2": "Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot y Bukkit",
      "download.include3": "Consola de logs en tiempo real",

      "trust.title": "Verificá tu descarga",
      "trust.sub": "Cada archivo tiene su SHA-256 publicado. Comparalo antes de ejecutar nada.",
      "trust.intro": "El SHA-256 es una huella única del archivo: si coincide con la publicada, es exactamente el que distribuimos. Si no coincide, no lo ejecutes y descargalo de nuevo.",
      "trust.cmdWinPs": "Windows · PowerShell",
      "trust.cmdWinCmd": "Windows · CMD",
      "trust.cmdLinux": "Linux · terminal",
      "trust.zip": "¿Bajaste el ZIP portable? Usá el mismo comando con RagsMC_Launcher_Setup_v3.2.5.zip.",
      "trust.linuxHint": "En Linux, guardá el .sha256 en la misma carpeta que el .tar.gz: sha256sum -c lo lee solo.",
      "trust.foot": "Guía completa, con los tres hashes y qué hacer si no coincide:",
      "trust.guide": "Cómo verificar el SHA-256",

      "community.eyebrow": "Comunidad",
      "community.title1": "Donde pasa",
      "community.title2": "todo.",
      "community.desc": "Directos, clips, avances y soporte. Elegí el canal que más te guste.",
      "community.tagTwitch": "Directos",
      "community.tagTikTok": "Clips",
      "community.tagYouTube": "Vídeos",
      "community.tagWhatsApp": "Novedades",
      "community.waHandle": "Canal oficial",

      "support.title": "¿Algo no funciona?",
      "support.desc": "Reportá errores o pedí funciones en GitHub Issues. Contá la versión del launcher, tu sistema operativo y los pasos para reproducirlo.",
      "support.issue": "Abrir issue en GitHub",
      "support.email": "Escribir por correo",
      "footer.support": "Soporte",
      "faq.issue": "Abrir un issue en GitHub",

      "faq.eyebrow": "FAQ",
      "faq.title1": "Antes de",
      "faq.title2": "descargar.",
      "faq.desc": "Lo que suelen preguntar antes de instalar. Si te queda algo, la comunidad está a un mensaje.",
      "faq.support": "Ir a la comunidad",
      "faq.q1": "¿Qué es RagsMc Launcher?",
      "faq.a1": "Un launcher independiente de Minecraft, pensado para centralizar versiones, mods y ajustes en una interfaz rápida y clara. No está afiliado a Mojang ni a Microsoft.",
      "faq.q2": "¿Es gratis?",
      "faq.a2": "Sí. El launcher es gratuito y no tiene suscripciones ni funciones bloqueadas por pago. Las actualizaciones también son gratis.",
      "faq.q3": "¿Qué versiones y loaders soporta?",
      "faq.a3": "La versión recomendada es Minecraft 1.21.1 con Forge. El launcher trae nueve loaders: Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot y Bukkit.",
      "faq.q4": "¿Necesito una cuenta de Microsoft?",
      "faq.a4": "Podés entrar con una cuenta de Microsoft (device code) o jugar con una cuenta no premium. Las dos conviven en el mismo perfil y cambiás entre ellas sin reiniciar el launcher.",
      "faq.q5": "Windows lo marca como virus. ¿Es normal?",
      "faq.a5": "Es un falso positivo habitual en instaladores indie sin firma comercial. Verificá el SHA-256 publicado arriba antes de ejecutarlo.",
      "faq.a5link": "Leer la guía de falsos positivos",
      "faq.a5sha": "Cómo verificar el SHA-256",
      "faq.q6": "¿Funciona en equipos de gama baja?",
      "faq.a6": "Sí. Detecta núcleos y RAM reales y elige entre cuatro perfiles: en equipos de 2 a 4 GB apaga sombras, blur, animaciones y video, y queda en 0,16 % de CPU en reposo. El límite real es el runtime: Windows 10/11 de 64 bits con D3D11 u OpenGL en Linux.",
      "faq.q7": "¿Funciona en Linux o macOS?",
      "faq.a7": "Linux x86_64 sí, desde la 3.2.4: paquete .tar.gz de 33,7 MB (3.2.5, 23 dic 2026) con instalador por usuario en ~/.local, glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+), GTK 3 y OpenGL. macOS está en el roadmap como fase v3.4 y figura como próximamente, sin fecha confirmada.",
      "faq.a7link": "Leer la guía de instalación en Linux",
      "faq.q8": "¿Cómo verifico que la descarga es auténtica?",
      "faq.a8": "Calculá el SHA-256 del archivo y comparalo con el publicado en la sección de descarga. En Windows podés usar certutil o Get-FileHash; en Linux, sha256sum -c con el archivo .sha256. Si no coincide, no ejecutes el archivo y descargalo de nuevo.",
      "faq.a8link": "Ver la guía para verificar el SHA-256",
      "faq.q9": "¿Puedo instalar mods en Minecraft 1.21.1?",
      "faq.a9": "Sí. El launcher incluye un centro de mods con catálogo de Modrinth y CurseForge, filtros por cargador y versión, y descarga directa. La versión recomendada es 1.21.1 con Forge; los mods para Fabric, NeoForge, Quilt y el resto de loaders se instalan desde la misma pantalla.",
      "faq.a9link": "Leer la guía de mods en 1.21.1",
      "faq.q10": "¿Sirve para cuentas no premium y skins?",
      "faq.a10": "Sí. Podés jugar con una cuenta no premium o iniciar sesión con Microsoft, y cambiar entre cuentas sin reiniciar el launcher. En servidores offline la skin elegida se ve con authlib-injector 1.2.8 y el servidor de skins local.",
      "faq.a10link": "Leer la guía de cuentas y skins",
      "faq.q11": "¿El launcher se actualiza solo?",
      "faq.a11": "El launcher avisa cuando hay una versión nueva y las actualizaciones son gratuitas; en Windows instalás la nueva versión cuando querés. En Linux, la release 3.2.5 se publica como paquete .tar.gz y no documenta actualización automática: para actualizar, descargás el paquete nuevo y lo instalás encima.",
      "faq.q12": "¿Qué pasó con las capas?",
      "faq.a12": "La pestaña Capas está en pausa mientras se termina el sistema de suscripción: muestra el aviso, la lista de lo que va a incluir y no deja elegir, importar ni guardar una capa. El PNG que ya estuviera en el perfil no se borra.",
      "faq.q13": "¿El launcher pide cuenta o usa telemetría?",
      "faq.a13": "No hace falta crear una cuenta para descargar ni para jugar con una cuenta no premium, y el launcher no incluye telemetría. Tampoco hay anuncios ni suscripciones.",
      "faq.q14": "¿Dónde pido ayuda o reporto un problema?",
      "faq.a14": "Podés abrir un issue en GitHub para reportar un error o pedir una función, escribir por correo o seguir las novedades en WhatsApp y YouTube. Los enlaces están en la sección de comunidad y en el pie de página.",

      "footer.tagline": "Launcher independiente de Minecraft. Hecho por jugadores, para jugadores.",
      "footer.product": "Producto",
      "footer.resources": "Recursos",
      "footer.legal": "Legal",
      "footer.guides": "Guías",
      "footer.faq": "Preguntas frecuentes",
      "footer.falsePositive": "Falsos positivos",
      "footer.github": "Sitio en GitHub",
      "footer.notice": "Aviso legal",
      "footer.privacy": "Privacidad",
      "footer.cookies": "Cookies",
      "footer.contact": "Contacto",
      "footer.copyright": "Proyecto independiente.",
      "footer.disclaimer": "No afiliado a Mojang Studios ni Microsoft. Minecraft es una marca de Mojang Synergies AB.",
      "footer.top": "Volver arriba",

      "common.copied": "Copiado",
      "toast.copied": "Copiado al portapapeles",
      "toast.langEs": "Idioma: español",
      "toast.langEn": "Idioma: inglés",
      "theme.toLight": "Cambiar a tema claro",
      "theme.toDark": "Cambiar a tema oscuro",
      "lang.switch": "Switch to English",
      "menu.open": "Abrir menú",
      "menu.close": "Cerrar menú",
      "gallery.prev": "Captura anterior",
      "gallery.next": "Captura siguiente",
      "gallery.play": "Reanudar reproducción automática",
      "gallery.pause": "Pausar reproducción automática",
      "gallery.viewport": "Galería de capturas",
      "nav.install": "Instalación",
      "nav.changelog": "Historial",

      "install.eyebrow": "Instalación",
      "install.title1": "De cero a jugar",
      "install.title2": "en tres pasos.",
      "install.desc": "Descargá, instalá en Windows o Linux y elegí versión. El launcher se encarga del resto.",
      "install.s1.num": "Paso 01",
      "install.s1.title": "Descargá el instalador",
      "install.s1.desc": "Bajá el .exe oficial desde esta página. Son 32 MB y no hace falta registrarse.",
      "install.s2.num": "Paso 02",
      "install.s2.title": "Ejecutalo y esperá",
      "install.s2.desc": "Se instala por usuario en tu carpeta local, sin pedir permisos de administrador, y crea los accesos directos.",
      "install.s3.num": "Paso 03",
      "install.s3.title": "Elegí versión y jugá",
      "install.s3.desc": "El launcher descarga el Java que necesita, arma la instancia y te deja jugar desde el mismo panel.",
      "install.card.label": "Antes de empezar",
      "install.check1": "Windows 10/11 o Linux x86_64",
      "install.check2": "2 GB de RAM libres (4 GB recomendado, 6 GB con mods)",
      "install.check3": "250 MB de disco para el launcher",
      "install.check4": "Internet para la primera descarga",
      "install.card.cta": "Descargar launcher",
      "install.linux.label": "En Linux x86_64",
      "install.linux.s1.num": "Paso 01",
      "install.linux.s1.title": "Descargá el paquete",
      "install.linux.s1.desc": "Bajá el .tar.gz oficial y verificá su SHA-256 con el .sha256 publicado.",
      "install.linux.s2.num": "Paso 02",
      "install.linux.s2.title": "Instalá por usuario",
      "install.linux.s2.desc": "Descomprimilo y ejecutá ./install.sh: instala en ~/.local sin sudo y crea la entrada en el menú.",
      "install.linux.s3.num": "Paso 03",
      "install.linux.s3.title": "Abrí y jugá",
      "install.linux.s3.desc": "Iniciá RagsMc Launcher desde el menú o con ~/.local/bin/ragsmc. Para desinstalar, ejecutá ./uninstall.sh.",
      "install.linux.note": "Para todos los usuarios: sudo PREFIX=/usr/local ./install.sh. Los datos quedan en ~/.local/share/com.ragsmc.ragsmc/.",
      "install.linux.limits": "En Linux el fondo usa escenas fijas (sin video), Discord RPC queda inactivo y Wayland funciona vía XWayland.",
      "req.title": "Requisitos del sistema en Windows",
      "req.head1": "Componente",
      "req.head2": "Mínimo",
      "req.head3": "Recomendado",
      "req.sys": "Sistema operativo",
      "req.sys.min": "Windows 10 de 64 bits",
      "req.sys.rec": "Windows 11 de 64 bits",
      "req.java": "Java",
      "req.java.min": "No obligatorio: se descarga solo",
      "req.java.rec": "Java 21 LTS incluido por el launcher",
      "req.ram": "Memoria RAM",
      "req.ram.min": "2 GB",
      "req.ram.rec": "4 GB (6 GB con mods)",
      "req.disk": "Disco",
      "req.disk.min": "250 MB",
      "req.disk.rec": "1 GB para mundos y mods",
      "req.gpu": "Gráficos",
      "req.gpu.min": "D3D11 (o WARP por software)",
      "req.gpu.rec": "GPU dedicada",
      "req.mc": "Minecraft",
      "req.mc.min": "1.21.1",
      "req.mc.rec": "1.21.1 con Forge",
      "req.foot": "No hace falta instalar Java a mano: el launcher baja el runtime de cada versión (Java 8 para 1.16.5 o anteriores, 17 o 21 para las modernas) y verifica el SHA-256.",
      "req.linuxTitle": "En Linux x86_64:",
      "req.linux": "glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+), GTK 3, libstdc++ y OpenGL (Mesa o llvmpipe funciona más lento); 2 GB de RAM (4 GB recomendado, 6 GB con mods), 250 MB de disco (1 GB para mundos y mods) e internet. La release publicada es solo x86_64 y no tiene firma GPG: verificá el SHA-256.",
      "hist.eyebrow": "Historial",
      "hist.title1": "Qué cambió,",
      "hist.title2": "versión por versión.",
      "hist.desc": "Notas de cada release, sin letra chica. Los binarios y sus hashes están en la sección de descarga.",
      "hist.latest": "Actual",
      "hist.dev": "En desarrollo",
      "hist.tag.new": "Nuevo",
      "hist.tag.fix": "Fix",
      "hist.tag.change": "Cambio",
      "hist.tag.next": "Próximo",
      "hist.v321.title": "Interfaz completa, catálogo de mods y multicuenta",
      "hist.v321.i1": "Splash épico de 2,6 s: partículas, logos de los nueve cargadores, barra de progreso con brillo y entrada por capas.",
      "hist.v321.i2": "La ventana abre en pantalla completa real, sin bordes ni barra de tareas; F11 y el botón de la barra alternan, y en pantallas de 1024x768 arranca ajustada.",
      "hist.v321.i3": "Centro de mods con catálogo de Modrinth y CurseForge, portada de cada mod, filtros por cargador y selector de versión.",
      "hist.v321.i4": "Editor de skin sobre GPU: rotación fluida incluso sin placa dedicada, sin asignar megabytes de píxeles por frame.",
      "hist.v321.i5": "Multicuenta: varias cuentas guardadas, cambio de perfil sin reiniciar y skin propia en servidores offline.",
      "hist.v321.i6": "Resource packs, shaders y datapacks con miniatura real, peso y fecha; importación desde .zip o .jar.",
      "hist.v321.i7": "Gestor de Java: descarga Temurin 8, 11, 17, 21 y 25, detecta lo instalado y equipa la versión por perfil.",
      "hist.v321.i8": "Edición de instancias: nombre, versión de Minecraft, cargador y RAM por instancia, sin borrar y recrear.",
      "hist.v321.i9": "Ventana de diagnóstico cuando falla el arranque: error crudo, causa probable, pasos de solución y últimas líneas de consola.",
      "hist.v321.i10": "Ajustes completos: apariencia y escala, espacio en disco, servidores guardados, Java y acerca de con novedades.",
  "hist.v321.i11": "Contenido de instancia: mods que se activan y desactivan sin borrar el JAR, resource packs, shaders, mundos con miniatura, capturas y logs.",
  "hist.v321.i12": "Explorador de archivos de la instancia con migas de pan, tamaño, fecha, abrir con el programa del sistema y borrar; logs con filtros de info, avisos y errores, búsqueda y auto-scroll.",
    "hist.v321.i13": "Fondo cinematográfico real: loops de video grabados en Minecraft con atardecer, luz cálida y planeos aéreos, recortados y unidos sin HUD. El launcher los reproduce en todas las páginas; si el equipo no puede con el video, cae en escenas fijas del mismo material.",
    "hist.v321.i14": "Catálogo completo de mods: todos los proyectos de Modrinth y CurseForge, con total real, scroll infinito, portada de galería, logo como respaldo, filtros por cargador y descarga directa.",
    "hist.v321.i15": "Mi Perfil más grande y visible: cabecera propia, tres tarjetas de Skin, Cuentas y Capas, alta de varias cuentas a la vez —Microsoft por device code y offline— y cambio de cuenta activa sin reiniciar.",
    "hist.v321.i16": "Editor de capas: seis diseños propios e importación de PNG 64×32, vista 3D con la capa puesta en el perfil, el estudio de skin y la portada, y publicación desde el servidor local de skins.",
      "hist.v322.title": "Ventana estable y techo de rendimiento",
      "hist.v322.i1": "Salir de pantalla completa devuelve siempre una ventana usable y centrada: 1440x900 sobre el monitor real, sin quedar en 160x28 ni fuera de pantalla.",
      "hist.v322.i2": "Una sola transición de ventana a la vez: F11 y el botón de la barra pasan por el mismo camino y no se pisan.",
      "hist.v322.i3": "Minimizar desde pantalla completa ya no vuelve a pantalla completa sin pedirlo: el regreso automático vence a los 20 s.",
      "hist.v322.i4": "Techo de rendimiento: en equipos de 2 núcleos o 4 GB, el perfil mínimo ya no cede al máximo al cambiar ajustes a mano.",
      "hist.v322.i5": "Detección de hardware por nombre de CPU y RAM real, con override RAGSMCTIER; el video de fondo se apaga en caliente si el equipo no lo sostiene.",
      "hist.v325.title": "Splash nativo, mods completos y multi-skin",
      "hist.v325.i1": "Arranque en dos fases: el runner nativo abre un splash centrado de 560×360 con fondo oscuro, título y panel Cargando..., mientras Rust y Flutter se inicializan en segundo plano. Desaparece la ventana negra intermedia.",
      "hist.v325.i2": "Mods con los dos catálogos completos: Modrinth y CurseForge se consultan en paralelo y se intercalan en la misma grilla con portada real y total combinado, no solo los populares.",
      "hist.v325.i3": "Multi-skin: biblioteca local de skins guardadas (skins/library) para cambiar de skin activa sin salir del perfil; la skin activa sigue guardada por UUID.",
      "hist.v325.i4": "Recursos renovado: portada propia, buscador y filtros de categorías con chips compactos.",
      "hist.v325.i5": "RagsClient: sección de ediciones optimizadas (Rendimiento y Aventura) que crea la instancia en un clic con el loader recomendado.",
      "hist.v325.i6": "Barra lateral colapsable para pantallas chicas.",
      "hist.v325.i7": "macOS preparado en el código (carga del núcleo en Frameworks, rutas de Java y empaquetado); sin binario publicado: falta compilarlo en una Mac con Xcode.",
      "hist.v325.i8": "Build Linux x86_64 3.2.5 publicado el 23 dic 2026: .tar.gz de 33,7 MB con install.sh y uninstall.sh, instalación por usuario en ~/.local sin sudo y Java automático Temurin. Requiere glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v325.title": "Splash nativo, mods completos y multi-skin",
      "hist.v325.i1": "Arranque en dos fases: el runner nativo abre un splash centrado de 560×360 con fondo oscuro, título y panel Cargando..., mientras Rust y Flutter se inicializan en segundo plano. Desaparece la ventana negra intermedia.",
      "hist.v325.i2": "Mods con los dos catálogos completos: Modrinth y CurseForge se consultan en paralelo y se intercalan en la misma grilla con portada real y total combinado, no solo los populares.",
      "hist.v325.i3": "Multi-skin: biblioteca local de skins guardadas (skins/library) para cambiar de skin activa sin salir del perfil; la skin activa sigue guardada por UUID.",
      "hist.v325.i4": "Recursos renovado: portada propia, buscador y filtros de categorías con chips compactos.",
      "hist.v325.i5": "RagsClient: sección de ediciones optimizadas (Rendimiento y Aventura) que crea la instancia en un clic con el loader recomendado.",
      "hist.v325.i6": "Barra lateral colapsable para pantallas chicas.",
      "hist.v325.i7": "macOS preparado en el código (carga del núcleo en Frameworks, rutas de Java y empaquetado); sin binario publicado: falta compilarlo en una Mac con Xcode.",
      "hist.v325.i8": "Build Linux x86_64 3.2.5 publicado el 23 dic 2026: .tar.gz de 33,7 MB con install.sh y uninstall.sh, instalación por usuario en ~/.local sin sudo y Java automático Temurin. Requiere glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v325.title": "Splash nativo, mods completos y multi-skin",
      "hist.v325.i1": "Arranque en dos fases: el runner nativo abre un splash centrado de 560×360 con fondo oscuro, título y panel Cargando..., mientras Rust y Flutter se inicializan en segundo plano. Desaparece la ventana negra intermedia.",
      "hist.v325.i2": "Mods con los dos catálogos completos: Modrinth y CurseForge se consultan en paralelo y se intercalan en la misma grilla con portada real y total combinado, no solo los populares.",
      "hist.v325.i3": "Multi-skin: biblioteca local de skins guardadas (skins/library) para cambiar de skin activa sin salir del perfil; la skin activa sigue guardada por UUID.",
      "hist.v325.i4": "Recursos renovado: portada propia, buscador y filtros de categorías con chips compactos.",
      "hist.v325.i5": "RagsClient: sección de ediciones optimizadas (Rendimiento y Aventura) que crea la instancia en un clic con el loader recomendado.",
      "hist.v325.i6": "Barra lateral colapsable para pantallas chicas.",
      "hist.v325.i7": "macOS preparado en el código (carga del núcleo en Frameworks, rutas de Java y empaquetado); sin binario publicado: falta compilarlo en una Mac con Xcode.",
      "hist.v325.i8": "Build Linux x86_64 3.2.5 publicado el 23 dic 2026: .tar.gz de 33,7 MB con install.sh y uninstall.sh, instalación por usuario en ~/.local sin sudo y Java automático Temurin. Requiere glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v324.title": "Capas en pausa y build para Linux",
      "hist.v324.linux": "Build Linux x86_64 publicado el 18 dic 2026: paquete .tar.gz de 35.4 MB con install.sh y uninstall.sh, instalación por usuario en ~/.local sin sudo, Java automático Temurin y la misma interfaz. Requiere glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v324.i1": "La pestaña Capas queda bloqueada mientras se termina el sistema de suscripción: muestra el aviso, la lista de lo que va a incluir y no deja elegir, importar ni guardar una capa. El PNG que ya estuviera en el perfil no se borra.",
      "hist.v324.i2": "La tarjeta del perfil marca Suscripción y avisa al tocarla sin abrir la pestaña; la portada y el estudio de skin dejan de dibujar la capa mientras el bloqueo esté activo.",
      "hist.v323.title": "Visor de skin y botón de guardado",
      "hist.v323.i1": "El visor 3D abre de frente y gira mostrando cada lado: las caras se ordenan por su profundidad real, no por la altura en pantalla. Antes la cara trasera se pintaba siempre encima y el personaje parecía estar de espaldas.",
      "hist.v323.i2": "El botón Guardar skin deshabilitado usa fondo y borde neutros; antes conservaba el bisel verde de la variante primaria y se leía como un botón roto.",
      "hist.v320.title": "Rendimiento adaptativo, arranque y ventana",
      "hist.v320.i1": "Multijugador real con skins: authlib-injector 1.2.8 y servidor de skins local; la skin elegida se ve al entrar con cuenta no premium.",
      "hist.v320.i2": "Cuentas premium (Microsoft, device code) y no premium en el mismo perfil, con cambio entre una y otra sin reiniciar el launcher.",
      "hist.v320.i3": "Rendimiento adaptativo: detecta núcleos y RAM reales y elige entre cuatro perfiles; en equipos de 2 a 4 GB apaga sombras, blur, animaciones y video, y el proceso queda en 0,16 % de CPU en reposo.",
      "hist.v320.i4": "Arranque 2× más rápido y ventana que se ajusta a pantallas de 1024×768.",
      "hist.v320.i5": "Descarga de Java (Temurin) con reintentos, reanudación por bytes y verificación SHA-256; ventana de instalación con paquetes, MB/s y ETA.",
      "hist.v320.i6": "Los nueve cargadores (Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot, Bukkit), mods de CurseForge y Modrinth, y SkinsRestorer automático al crear servidor offline.",
      "hist.v104.title": "Estabilidad y soporte para 1.21.1",
      "hist.v104.i1": "Arranque más rápido y menos cierres al iniciar sesión.",
      "hist.v104.i2": "Soporte para Minecraft 1.21.1 con Forge.",
      "hist.v104.i3": "Instalador y ZIP portable con hash SHA-256 publicado.",
      "hist.v100.title": "Primera versión pública",
      "hist.v100.i1": "Base del launcher: instalación y arranque de Minecraft.",
      "hist.v100.i2": "Tema claro/oscuro y selector de idioma ES/EN.",
      "hist.v100.i3": "Descarga directa, sin registro ni anuncios.",
      "hist.v110.title": "Mods 2.0",
      "hist.v110.i1": "Activar, desactivar y actualizar mods sin salir del launcher.",
      "hist.v110.i2": "Se publica cuando esté estable. Sin fecha inventada.",

      "hash.aria": "Copiar SHA-256"
    },

    en: {
      "meta.title": "RagsMc Launcher — Minecraft launcher for Windows and Linux",
      "meta.desc": "Independent Minecraft launcher for Windows and Linux: 9 loaders, CurseForge and Modrinth mods, multiplayer with skins. Free, no sign-up.",
      "loader.text": "Generating world",

      "nav.project": "Project",
      "nav.features": "Features",
      "nav.gallery": "Gallery",
      "nav.roadmap": "Roadmap",
      "nav.download": "Download",
      "nav.community": "Community",
      "nav.downloadCta": "Download",

      "hero.badge": "v3.2.5 out now",
      "hero.title1": "The launcher",
      "hero.title2": "Minecraft deserved.",
      "hero.sub": "Fast, simple, and with an identity of its own. Everything you need to play, in one place.",
      "hero.cta": "Download free",
      "hero.cta2": "See screenshots",
      "hero.meta1": "Free",
      "hero.meta2": "No sign-up",
      "hero.meta3": "Windows 10/11 · Linux x86_64 · v3.2.5",
      "hero.stat1": "Recommended version",
      "hero.stat2": "Supported loaders",
      "hero.stat3": "Mod manager",
      "hero.stat3v": "Included",
      "hero.stat4": "Platforms",
      "hero.floatServer": "Latest version",

      "about.eyebrow": "The project",
      "about.title1": "Not another launcher.",
      "about.title2": "It's yours.",
      "about.lead": "RagsMc Launcher is an independent Minecraft launcher for Windows and Linux: versions, mods and settings in one window, without fighting the config.",
      "about.p2": "It's an independent project, built by a player and maintained with the community. No telemetry, no mandatory accounts, and no features you didn't ask for.",
      "about.check1": "Versions, mods, and settings in one place",
      "about.check2": "Its own interface, not a store skin",
      "about.check3": "Free updates, no subscription",
      "about.link": "See what's inside",
      "about.specTitle": "Project sheet",
      "about.specStatus": "Active",
      "about.quote": "“Made by players, for players.”",
      "about.quoteBy": "— RagsnorWolf, creator",

      "spec.version": "Version",
      "spec.platform": "Platform",
      "spec.loaders": "Loaders",
      "spec.price": "Price",
      "spec.free": "Free",
      "spec.status": "Status",
      "spec.stable": "Stable release",

      "features.eyebrow": "Features",
      "features.title1": "Less friction.",
      "features.title2": "More play.",
      "features.desc": "Every part of the launcher is designed to get you into the world in fewer clicks, without giving up control.",
      "features.f1.title": "Mod manager, without leaving the launcher",
      "features.f1.desc": "CurseForge and Modrinth mods from a single screen. Fewer folders, fewer mistakes.",
      "features.f2.title": "All your versions, sorted",
      "features.f2.desc": "Nine loaders and every version in one list, without reinstalling anything.",
      "features.f3.title": "Straight to the game",
      "features.f3.desc": "2× faster startup: catalogue from local cache and a 550 ms splash on tight machines.",
      "features.f4.title": "Real customization",
      "features.f4.desc": "Themes, backgrounds, and settings that stick with you instead of resetting.",
      "features.f5.title": "Quiet updates",
      "features.f5.desc": "Notices when they matter. Install the new version whenever you want.",
      "features.f5.auto": "Auto",
      "features.f6.title": "A console when you need it",
      "features.f6.desc": "Real-time logs so you understand what's happening with your mods instead of guessing.",
      "features.f6.live": "Live",


      "gallery.eyebrow": "Gallery",
      "gallery.title1": "A look",
      "gallery.title2": "inside.",
      "gallery.desc": "Real screenshots of the launcher. No renders, no hype.",
      "gallery.hint": "Use the arrow keys",

      "video.eyebrow": "Video",
      "video.title1": "See it in action.",
      "video.title2": "29 seconds.",
      "video.desc": "A real tour of RagsMc Launcher: home, installs, mods, profile and settings. No audio.",
      "video.meta": "29 s · no audio · 720p",
      "video.play": "Play video",
      "video.playAria": "Play the launcher video (29 seconds, no audio)",
      "video.aria": "RagsMc Launcher video: home, installs, mods, profile and settings. 29 seconds, no audio.",
      "video.cap": "Official RagsMc Launcher video, built from real launcher captures. 29-second H.264 MP4, no audio track.",

      "cmp.eyebrow": "Comparison",
      "cmp.title1": "No hype,",
      "cmp.title2": "side by side.",
      "cmp.desc": "RagsMc against the official Minecraft launcher. Where the official one wins, we say so.",
      "cmp.cap": "RagsMc Launcher vs. the official launcher",
      "cmp.h.feat": "Feature",
      "cmp.h.official": "Official",
      "cmp.r1.f": "Platforms",
      "cmp.r1.a": "Windows 10/11 and Linux x86_64. macOS coming soon (v3.4, no date)",
      "cmp.r1.b": "Windows, macOS and Linux",
      "cmp.r2.f": "Accounts",
      "cmp.r2.a": "Microsoft or non-premium, switch without restarting",
      "cmp.r2.b": "Microsoft account only",
      "cmp.r3.f": "Loaders",
      "cmp.r3.a": "Nine: Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot and Bukkit",
      "cmp.r3.b": "Vanilla only",
      "cmp.r4.f": "Mods",
      "cmp.r4.a": "Built-in CurseForge and Modrinth catalog",
      "cmp.r4.b": "No built-in mod catalog",
      "cmp.r5.f": "Java",
      "cmp.r5.a": "Downloads Temurin 8, 11, 17, 21 or 25 and verifies SHA-256",
      "cmp.r5.b": "Bundles its own runtime",
      "cmp.r6.f": "Skins",
      "cmp.r6.a": "Built-in skin studio and local skins in multiplayer",
      "cmp.r6.b": "Changed from the Minecraft website",
      "cmp.r7.f": "Updates",
      "cmp.r7.a": "Notifies you of new versions; on Linux you install over it (3.2.5 has no auto-update)",
      "cmp.r7.b": "Updates itself",
      "cmp.note": "Official launcher facts reflect its public behavior as of December 2026 and may change. RagsMc Launcher is not affiliated with Mojang Studios or Microsoft.",

      "roadmap.eyebrow": "Roadmap",
      "roadmap.title1": "What's next,",
      "roadmap.title2": "no hype.",
      "roadmap.desc": "No made-up dates. Each phase ships when it's ready.",
      "roadmap.done": "Done",
      "roadmap.current": "In progress",
      "roadmap.planned": "Planned",
      "roadmap.soon": "Coming soon",
      "roadmap.exploring": "Exploring",
      "roadmap.r1.title": "First release",
      "roadmap.r1.desc": "Launcher base, installs, and Minecraft launching.",
      "roadmap.r2.title": "Stability",
      "roadmap.r2.desc": "Fixes, performance, and 1.21.1 support.",
      "roadmap.v320.title": "Multiplayer and skins",
      "roadmap.v320.desc": "Skins through authlib-injector, premium and non-premium accounts, nine loaders.",
      "roadmap.r3.title": "Mods 2.0",
      "roadmap.r3.desc": "Enable, disable, and update mods without leaving the launcher.",
      "roadmap.v324.title": "Linux x86_64",
      "roadmap.v325.title": "Splash, multi-skin and macOS groundwork",
      "roadmap.v325.desc": "Startup without the black window, Modrinth and CurseForge mods in parallel, skin library and macOS code prepared.",
      "roadmap.v325.title": "Splash, multi-skin and macOS groundwork",
      "roadmap.v325.desc": "Startup without the black window, Modrinth and CurseForge mods in parallel, skin library and macOS code prepared.",
      "roadmap.v325.title": "Splash, multi-skin and macOS groundwork",
      "roadmap.v325.desc": "Startup without the black window, Modrinth and CurseForge mods in parallel, skin library and macOS code prepared.",
      "roadmap.v324.desc": "Full Linux port with installer, automatic Java and the same interface.",
      "roadmap.r4.title": "macOS",
      "roadmap.r4.desc": "Coming soon, no confirmed date: the macOS port is phase v3.4 and ships when it's ready.",
      "roadmap.r5.title": "Profiles and sync",
      "roadmap.r5.desc": "Sync settings and profiles across devices.",
      "roadmap.note": "The roadmap can change. Community feedback leads.",

      "download.eyebrow": "Download",
      "download.title1": "Ready to",
      "download.title2": "play.",
      "download.desc": "Installer for Windows 10/11 and package for Linux x86_64. No sign-up, no ads, no surprises.",
      "download.platformAria": "Choose download platform",
      "download.badgeWin": "Windows 10/11",
      "download.badgeLinux": "Linux x86_64",
      "download.cardTitle": "RagsMc Launcher",
      "download.cardCopy": "Pick your platform and download the official build. No sign-up, no ads, no surprises.",
      "download.winTitle": "Windows 10/11",
      "download.linuxTitle": "Linux x86_64",
      "download.cta": "Download for Windows",
      "download.ctaLinux": "Download for Linux (.tar.gz)",
      "download.altZip": "Download portable ZIP",
      "download.altAv": "Windows flags it as a virus?",
      "download.altSha": "Download .sha256",
      "download.altInstall": "How to install on Linux",
      "download.note": "SHA-256 verified. SmartScreen may ask for confirmation: that's normal for apps without a commercial signature.",
      "download.noteLinux": "glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+). No GPG signature: verify the SHA-256 before installing.",
      "download.guidesLabel": "Step-by-step guides:",
      "download.guideWin": "Install on Windows",
      "download.guideLinux": "Install on Linux",
      "download.guideSha": "Verify SHA-256",
      "download.guideAll": "All guides",
      "download.sideTitle": "Release details",
      "download.sideStatus": "Stable",
      "download.metaVersion": "Version",
      "download.metaDate": "Published",
      "download.metaDateWin": "Windows: Dec 23, 2026",
      "download.metaDateLinux": "Linux: Dec 23, 2026",
      "download.metaSize": "Size",
      "download.metaSizeWin": "Windows: 32.2 MB (ZIP 35.6 MB)",
      "download.metaSizeLinux": "Linux: 33.7 MB",
      "download.metaPlatform": "Platform",
      "download.metaPlatformValue": "Windows 10/11 64-bit \u00b7 Linux x86_64 (glibc 2.39+)",
      "download.includesTitle": "Includes",
      "download.include1": "Built-in mod manager",
      "download.include2": "Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot and Bukkit",
      "download.include3": "Real-time log console",

      "trust.title": "Verify your download",
      "trust.sub": "Every file has a published SHA-256. Compare it before running anything.",
      "trust.intro": "SHA-256 is a unique fingerprint of the file: if it matches the published one, it is exactly the file we ship. If it doesn't match, don't run it and download it again.",
      "trust.cmdWinPs": "Windows · PowerShell",
      "trust.cmdWinCmd": "Windows · CMD",
      "trust.cmdLinux": "Linux · terminal",
      "trust.zip": "Downloaded the portable ZIP? Use the same command with RagsMC_Launcher_Setup_v3.2.5.zip.",
      "trust.linuxHint": "On Linux, keep the .sha256 file in the same folder as the .tar.gz: sha256sum -c reads it automatically.",
      "trust.foot": "Full guide, with all three hashes and what to do if it doesn't match:",
      "trust.guide": "How to verify the SHA-256",

      "community.eyebrow": "Community",
      "community.title1": "Where it all",
      "community.title2": "happens.",
      "community.desc": "Streams, clips, updates, and support. Pick your channel.",
      "community.tagTwitch": "Streams",
      "community.tagTikTok": "Clips",
      "community.tagYouTube": "Videos",
      "community.tagWhatsApp": "Updates",
      "community.waHandle": "Official channel",

      "support.title": "Something not working?",
      "support.desc": "Report bugs or request features on GitHub Issues. Include the launcher version, your OS and the steps to reproduce it.",
      "support.issue": "Open a GitHub issue",
      "support.email": "Send an email",
      "footer.support": "Support",
      "faq.issue": "Open a GitHub issue",

      "faq.eyebrow": "FAQ",
      "faq.title1": "Before you",
      "faq.title2": "download.",
      "faq.desc": "What people usually ask before installing. If something's still unclear, the community is one message away.",
      "faq.support": "Go to the community",
      "faq.q1": "What is RagsMc Launcher?",
      "faq.a1": "An independent Minecraft launcher built to bring versions, mods, and settings together in a fast, clear interface. It is not affiliated with Mojang or Microsoft.",
      "faq.q2": "Is it free?",
      "faq.a2": "Yes. The launcher is free, with no subscriptions or paywalled features. Updates are free too.",
      "faq.q3": "Which versions and loaders are supported?",
      "faq.a3": "The recommended version is Minecraft 1.21.1 with Forge. The launcher ships nine loaders: Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot and Bukkit.",
      "faq.q4": "Do I need a Microsoft account?",
      "faq.a4": "You can sign in with a Microsoft account (device code) or play with a non-premium account. Both live in the same profile and you switch between them without restarting.",
      "faq.q5": "Windows flags it as a virus. Is that normal?",
      "faq.a5": "It's a common false positive for indie installers without a commercial signature. Verify the SHA-256 above before running it.",
      "faq.a5link": "Read the false-positive guide",
      "faq.a5sha": "How to verify the SHA-256",
      "faq.q6": "Does it work on low-end PCs?",
      "faq.a6": "Yes. It reads real cores and RAM and picks one of four profiles: on 2-4 GB machines it turns off shadows, blur, animations and video, and idle CPU drops to 0.16%. The real limit is the runtime: Windows 10/11 64-bit with D3D11, or OpenGL on Linux.",
      "faq.q7": "Does it work on Linux or macOS?",
      "faq.a7": "Linux x86_64 yes, since 3.2.4: a 33.7 MB .tar.gz package (3.2.5, Dec 23, 2026) with per-user install to ~/.local, glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+), GTK 3 and OpenGL. macOS is on the roadmap as phase v3.4 and listed as coming soon, with no confirmed date.",
      "faq.a7link": "Read the Linux installation guide",
      "faq.q8": "How do I verify the download is authentic?",
      "faq.a8": "Compute the file's SHA-256 and compare it with the one published in the download section. On Windows you can use certutil or Get-FileHash; on Linux, sha256sum -c with the .sha256 file. If it doesn't match, don't run the file and download it again.",
      "faq.a8link": "See the SHA-256 verification guide",
      "faq.q9": "Can I install mods on Minecraft 1.21.1?",
      "faq.a9": "Yes. The launcher includes a mod center with the Modrinth and CurseForge catalogues, filters by loader and version, and direct downloads. The recommended version is 1.21.1 with Forge; mods for Fabric, NeoForge, Quilt and the rest of the loaders install from the same screen.",
      "faq.a9link": "Read the Minecraft 1.21.1 mods guide",
      "faq.q10": "Does it work with non-premium accounts and skins?",
      "faq.a10": "Yes. You can play with a non-premium account or sign in with Microsoft, and switch between accounts without restarting the launcher. On offline servers the chosen skin shows up with authlib-injector 1.2.8 and the local skin server.",
      "faq.a10link": "Read the accounts and skins guide",
      "faq.q11": "Does the launcher update itself?",
      "faq.a11": "The launcher notifies you when a new version is out and updates are free; on Windows you install the new version whenever you want. On Linux, release 3.2.5 ships as a .tar.gz package and does not document automatic updates: to update, download the new package and install it over the old one.",
      "faq.q12": "What happened to capes?",
      "faq.a12": "The Capes tab is paused while the subscription system is finished: it shows the notice and the list of what it will include, and doesn't let you pick, import or save a cape. A PNG already in the profile is not deleted.",
      "faq.q13": "Does the launcher require an account or use telemetry?",
      "faq.a13": "You don't need to create an account to download or to play with a non-premium account, and the launcher doesn't include telemetry. There are no ads or subscriptions either.",
      "faq.q14": "Where do I get help or report a problem?",
      "faq.a14": "You can open a GitHub issue to report a bug or request a feature, send an email, or follow updates on WhatsApp and YouTube. The links are in the community section and in the footer.",

      "footer.tagline": "An independent Minecraft launcher. Made by players, for players.",
      "footer.product": "Product",
      "footer.resources": "Resources",
      "footer.legal": "Legal",
      "footer.guides": "Guides",
      "footer.faq": "FAQ",
      "footer.falsePositive": "False positives",
      "footer.github": "Site on GitHub",
      "footer.notice": "Legal notice",
      "footer.privacy": "Privacy",
      "footer.cookies": "Cookies",
      "footer.contact": "Contact",
      "footer.copyright": "Independent project.",
      "footer.disclaimer": "Not affiliated with Mojang Studios or Microsoft. Minecraft is a trademark of Mojang Synergies AB.",
      "footer.top": "Back to top",

      "common.copied": "Copied",
      "toast.copied": "Copied to clipboard",
      "toast.langEs": "Language: Spanish",
      "toast.langEn": "Language: English",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme",
      "lang.switch": "Cambiar a español",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "gallery.prev": "Previous screenshot",
      "gallery.next": "Next screenshot",
      "gallery.play": "Resume autoplay",
      "gallery.pause": "Pause autoplay",
      "gallery.viewport": "Screenshot gallery",
      "nav.install": "Install",
      "nav.changelog": "Changelog",

      "install.eyebrow": "Install",
      "install.title1": "From zero to playing",
      "install.title2": "in three steps.",
      "install.desc": "Download, install on Windows or Linux, and pick a version. The launcher handles the rest.",
      "install.s1.num": "Step 01",
      "install.s1.title": "Download the installer",
      "install.s1.desc": "Get the official .exe from this page. It's 32 MB and needs no sign-up.",
      "install.s2.num": "Step 02",
      "install.s2.title": "Run it and wait",
      "install.s2.desc": "It installs per user in your local folder without administrator rights, and creates the shortcuts.",
      "install.s3.num": "Step 03",
      "install.s3.title": "Pick a version and play",
      "install.s3.desc": "The launcher downloads the Java it needs, builds the instance and lets you play from the same panel.",
      "install.card.label": "Before you start",
      "install.check1": "Windows 10/11 or Linux x86_64",
      "install.check2": "2 GB of free RAM (4 GB recommended, 6 GB with mods)",
      "install.check3": "250 MB of disk for the launcher",
      "install.check4": "Internet for the first download",
      "install.card.cta": "Download launcher",
      "install.linux.label": "On Linux x86_64",
      "install.linux.s1.num": "Step 01",
      "install.linux.s1.title": "Download the package",
      "install.linux.s1.desc": "Download the official .tar.gz and verify its SHA-256 with the published .sha256 file.",
      "install.linux.s2.num": "Step 02",
      "install.linux.s2.title": "Install per user",
      "install.linux.s2.desc": "Extract it and run ./install.sh: it installs to ~/.local with no sudo and creates the menu entry.",
      "install.linux.s3.num": "Step 03",
      "install.linux.s3.title": "Open and play",
      "install.linux.s3.desc": "Launch RagsMc Launcher from the menu or with ~/.local/bin/ragsmc. To uninstall, run ./uninstall.sh.",
      "install.linux.note": "For all users: sudo PREFIX=/usr/local ./install.sh. Data stays in ~/.local/share/com.ragsmc.ragsmc/.",
      "install.linux.limits": "On Linux the background uses still scenes (no video), Discord RPC stays inactive, and Wayland works through XWayland.",
      "req.title": "System requirements on Windows",
      "req.head1": "Component",
      "req.head2": "Minimum",
      "req.head3": "Recommended",
      "req.sys": "Operating system",
      "req.sys.min": "64-bit Windows 10",
      "req.sys.rec": "64-bit Windows 11",
      "req.java": "Java",
      "req.java.min": "Not required: downloaded automatically",
      "req.java.rec": "Java 21 LTS, handled by the launcher",
      "req.ram": "Memory",
      "req.ram.min": "2 GB",
      "req.ram.rec": "4 GB (6 GB with mods)",
      "req.disk": "Storage",
      "req.disk.min": "250 MB",
      "req.disk.rec": "1 GB for worlds and mods",
      "req.gpu": "Graphics",
      "req.gpu.min": "D3D11 (or WARP software)",
      "req.gpu.rec": "Dedicated GPU",
      "req.mc": "Minecraft",
      "req.mc.min": "1.21.1",
      "req.mc.rec": "1.21.1 with Forge",
      "req.foot": "You don't need to install Java by hand: the launcher downloads the runtime for each version (Java 8 for 1.16.5 and older, 17 or 21 for modern ones) and verifies its SHA-256.",
      "req.linuxTitle": "On Linux x86_64:",
      "req.linux": "glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+), GTK 3, libstdc++ and OpenGL (Mesa or llvmpipe works, but slower); 2 GB of RAM (4 GB recommended, 6 GB with mods), 250 MB of disk (1 GB for worlds and mods) and internet. The published release is x86_64 only and has no GPG signature: verify the SHA-256.",
      "hist.eyebrow": "Changelog",
      "hist.title1": "What changed,",
      "hist.title2": "version by version.",
      "hist.desc": "Release notes with no fine print. Binaries and hashes live in the download section.",
      "hist.latest": "Latest",
      "hist.dev": "In progress",
      "hist.tag.new": "New",
      "hist.tag.fix": "Fix",
      "hist.tag.change": "Change",
      "hist.tag.next": "Next",
      "hist.v321.title": "Complete UI, mod catalogue and multi-account",
      "hist.v321.i1": "Epic 2.6 s splash: particles, all nine loader logos, a glowing progress bar and a layered entrance.",
      "hist.v321.i2": "The window opens in real fullscreen, with no borders or taskbar; F11 and the titlebar button toggle it, and on 1024x768 screens it starts fitted.",
      "hist.v321.i3": "Mod center with the Modrinth and CurseForge catalogues, cover art, loader filters and a version picker.",
      "hist.v321.i4": "GPU skin editor: smooth rotation even without a dedicated card, no megabytes of pixels per frame.",
      "hist.v321.i5": "Multi-account: several saved accounts, profile switching without restarting and your own skin on offline servers.",
      "hist.v321.i6": "Resource packs, shaders and datapacks with real thumbnails, size and date; import from .zip or .jar.",
      "hist.v321.i7": "Java manager: downloads Temurin 8, 11, 17, 21 and 25, detects installed runtimes and equips per profile.",
      "hist.v321.i8": "Instance editing: name, Minecraft version, loader and RAM per instance, no delete and re-create.",
      "hist.v321.i9": "Diagnostic window when startup fails: raw error, likely cause, fix steps and the last console lines.",
      "hist.v321.i10": "Complete settings: appearance and scale, disk usage, saved servers, Java and an about page with the changelog.",
  "hist.v321.i11": "Instance workspace: mods toggled on and off without deleting the JAR, resource packs, shaders, worlds with thumbnails, screenshots and logs.",
  "hist.v321.i12": "Instance file browser with breadcrumbs, size, date, open-with and delete; logs with info, warning and error filters, search and auto-scroll.",
    "hist.v321.i13": "Real cinematic backdrop: video loops shot in Minecraft with sunset, warm light and aerial glides, cut and joined without HUD. The launcher plays them on every page; if the machine cannot handle video, it falls back to stills from the same footage.",
    "hist.v321.i14": "Full mod catalogue: every Modrinth and CurseForge project, with real totals, infinite scroll, gallery cover art, logo fallback, loader filters and direct download.",
    "hist.v321.i15": "A bigger, clearer profile: its own header, three cards for Skin, Accounts and Capes, adding several accounts at once —Microsoft device code and offline— and switching the active one without restarting.",
    "hist.v321.i16": "Cape editor: six built-in designs and 64×32 PNG import, 3D preview with the cape on in the profile, the skin studio and the home card, and publishing through the local skin server.",
      "hist.v322.title": "Stable window and performance ceiling",
      "hist.v322.i1": "Leaving fullscreen always returns a usable, centred window: 1440x900 on the real monitor, never 160x28 or off-screen.",
      "hist.v322.i2": "One window transition at a time: F11 and the titlebar button share the same path and never overlap.",
      "hist.v322.i3": "Minimising from fullscreen no longer returns to fullscreen on its own: the automatic resume expires after 20 s.",
      "hist.v322.i4": "Performance ceiling: on 2-core or 4 GB machines the minimal profile no longer yields to maximum when settings are changed by hand.",
      "hist.v322.i5": "Hardware detection by CPU name and real RAM, with a RAGSMCTIER override; the background video switches off live when the machine cannot hold it.",
      "hist.v325.title": "Native splash, full mods and multi-skin",
      "hist.v325.i1": "Two-phase startup: the native runner opens a centred 560×360 splash with a dark background, title and Loading... panel while Rust and Flutter initialise in the background. The intermediate black window is gone.",
      "hist.v325.i2": "Mods with both full catalogues: Modrinth and CurseForge are queried in parallel and interleaved in the same grid with real cover art and a combined total, not just popular ones.",
      "hist.v325.i3": "Multi-skin: local library of saved skins (skins/library) to switch the active skin without leaving the profile; the active skin is still stored by UUID.",
      "hist.v325.i4": "Redesigned Resources: its own header art, search and category filters with compact chips.",
      "hist.v325.i5": "RagsClient: optimised editions section (Performance and Adventure) that creates the instance in one click with the recommended loader.",
      "hist.v325.i6": "Collapsible sidebar for small screens.",
      "hist.v325.i7": "macOS groundwork in code (core loaded from Frameworks, Java roots and packaging); no published binary yet: it still has to be built on a Mac with Xcode.",
      "hist.v325.i8": "Linux x86_64 3.2.5 build published on Dec 23, 2026: 33.7 MB .tar.gz with install.sh and uninstall.sh, per-user install to ~/.local with no sudo and automatic Temurin Java. Requires glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v325.title": "Native splash, full mods and multi-skin",
      "hist.v325.i1": "Two-phase startup: the native runner opens a centred 560×360 splash with a dark background, title and Loading... panel while Rust and Flutter initialise in the background. The intermediate black window is gone.",
      "hist.v325.i2": "Mods with both full catalogues: Modrinth and CurseForge are queried in parallel and interleaved in the same grid with real cover art and a combined total, not just popular ones.",
      "hist.v325.i3": "Multi-skin: local library of saved skins (skins/library) to switch the active skin without leaving the profile; the active skin is still stored by UUID.",
      "hist.v325.i4": "Redesigned Resources: its own header art, search and category filters with compact chips.",
      "hist.v325.i5": "RagsClient: optimised editions section (Performance and Adventure) that creates the instance in one click with the recommended loader.",
      "hist.v325.i6": "Collapsible sidebar for small screens.",
      "hist.v325.i7": "macOS groundwork in code (core loaded from Frameworks, Java roots and packaging); no published binary yet: it still has to be built on a Mac with Xcode.",
      "hist.v325.i8": "Linux x86_64 3.2.5 build published on Dec 23, 2026: 33.7 MB .tar.gz with install.sh and uninstall.sh, per-user install to ~/.local with no sudo and automatic Temurin Java. Requires glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v325.title": "Native splash, full mods and multi-skin",
      "hist.v325.i1": "Two-phase startup: the native runner opens a centred 560×360 splash with a dark background, title and Loading... panel while Rust and Flutter initialise in the background. The intermediate black window is gone.",
      "hist.v325.i2": "Mods with both full catalogues: Modrinth and CurseForge are queried in parallel and interleaved in the same grid with real cover art and a combined total, not just popular ones.",
      "hist.v325.i3": "Multi-skin: local library of saved skins (skins/library) to switch the active skin without leaving the profile; the active skin is still stored by UUID.",
      "hist.v325.i4": "Redesigned Resources: its own header art, search and category filters with compact chips.",
      "hist.v325.i5": "RagsClient: optimised editions section (Performance and Adventure) that creates the instance in one click with the recommended loader.",
      "hist.v325.i6": "Collapsible sidebar for small screens.",
      "hist.v325.i7": "macOS groundwork in code (core loaded from Frameworks, Java roots and packaging); no published binary yet: it still has to be built on a Mac with Xcode.",
      "hist.v325.i8": "Linux x86_64 3.2.5 build published on Dec 23, 2026: 33.7 MB .tar.gz with install.sh and uninstall.sh, per-user install to ~/.local with no sudo and automatic Temurin Java. Requires glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v324.title": "Capes paused and Linux build",
      "hist.v324.linux": "Linux x86_64 build published on Dec 18, 2026: 35.4 MB .tar.gz package with install.sh and uninstall.sh, per-user install to ~/.local with no sudo, automatic Temurin Java and the same interface. Requires glibc 2.39+ (Ubuntu 24.04+, Debian 13+, Fedora 40+).",
      "hist.v324.i1": "The Capes tab is locked while the subscription system is finished: it shows the notice and what the feature will include, and it no longer lets you pick, import or save a cape. A cape already stored in the profile is not deleted.",
      "hist.v324.i2": "The profile card reads Subscription and warns on tap without opening the tab; the home model and the skin studio stop drawing the cape while the gate is closed.",
      "hist.v323.title": "Skin viewer and save button",
      "hist.v323.i1": "The 3D viewer opens facing forward and turns to show every side: faces are sorted by real depth instead of on-screen height. The back face used to paint last, so the character always looked like it was facing away.",
      "hist.v323.i2": "The disabled Save skin button now uses a neutral fill and border; it used to keep the primary variant's green bevel and read as a broken button.",
      "hist.v320.title": "Adaptive performance, startup and window",
      "hist.v320.i1": "Real multiplayer with skins: authlib-injector 1.2.8 and a local skin server; the chosen skin shows up when joining with a non-premium account.",
      "hist.v320.i2": "Premium (Microsoft device code) and non-premium accounts in the same profile, switching between them without restarting the launcher.",
      "hist.v320.i3": "Adaptive performance: reads real cores and RAM and picks one of four profiles; on 2-4 GB machines it turns off shadows, blur, animations and video, and the process drops to 0.16% CPU idle.",
      "hist.v320.i4": "2× faster startup and a window that fits 1024×768 screens.",
      "hist.v320.i5": "Java (Temurin) download with retries, byte-range resume and SHA-256 verification; install window with packages, MB/s and ETA.",
      "hist.v320.i6": "All nine loaders (Vanilla, Fabric, Forge, NeoForge, Quilt, Paper, Purpur, Spigot, Bukkit), CurseForge and Modrinth mods, and automatic SkinsRestorer for offline servers.",
      "hist.v104.title": "Stability and 1.21.1 support",
      "hist.v104.i1": "Faster startup and fewer crashes when signing in.",
      "hist.v104.i2": "Full support for Minecraft 1.21.1 with Forge.",
      "hist.v104.i3": "Installer and portable ZIP published with SHA-256 hashes.",
      "hist.v100.title": "First public release",
      "hist.v100.i1": "Launcher foundation: Minecraft install and launch.",
      "hist.v100.i2": "Light/dark theme and ES/EN language switch.",
      "hist.v100.i3": "Direct download, no sign-up and no ads.",
      "hist.v110.title": "Mods 2.0",
      "hist.v110.i1": "Enable, disable and update mods without leaving the launcher.",
      "hist.v110.i2": "Ships when it's stable. No invented dates.",

      "hash.aria": "Copy SHA-256"
    }
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;
  /* Windows de esta maquina tiene las animaciones de interfaz apagadas
     (ClientAreaAnimation=0), asi que el navegador reporta
     prefers-reduced-motion:reduce y la landing se quedaba congelada.
     Es una pieza audiovisual: corre animada igual. */
  const reduceMotion = false;

  const metaTheme = $('meta[name="theme-color"]');
  const metaDesc = $('meta[name="description"]');
  const ogTitle = $('meta[property="og:title"]');
  const ogDesc = $('meta[property="og:description"]');
  const ogLocale = $('meta[property="og:locale"]');
  const twTitle = $('meta[name="twitter:title"]');
  const twDesc = $('meta[name="twitter:description"]');

  const langToggle = $("#langToggle");
  const themeToggle = $("#themeToggle");
  const menuBtn = $("#menuBtn");
  const mobileMenu = $("#mobileMenu");
  const header = $("#siteHeader");
  const scrollProgress = $("#scrollProgress");
  const toTop = $("#toTop");
  const toast = $("#toast");
  const toastText = $("#toastText");
  const heroSpot = $("#heroSpot");

  let lang = "es";
  try {
    lang = localStorage.getItem("ragsmc-lang") === "en" ? "en" : "es";
  } catch (e) {}

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;

  /* ---------- Año ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------- Tema ---------- */
  function themeLabel(theme) {
    return theme === "light" ? t("theme.toDark") : t("theme.toLight");
  }
  function applyTheme(theme, persist) {
    /* El boot del <head> ya dejo el tema guardado en <html data-theme>. Volver a
       escribir el mismo valor no cambia nada visible pero si puede invalidar
       estilos: se escribe solo cuando cambia de verdad. */
    if (root.getAttribute("data-theme") !== theme) root.setAttribute("data-theme", theme);
    if (metaTheme) metaTheme.setAttribute("content", theme === "light" ? "#F7F8FA" : "#0B0F14");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      themeToggle.setAttribute("aria-label", themeLabel(theme));
    }
    if (persist) {
      try { localStorage.setItem("ragsmc-theme", theme); } catch (e) {}
    }
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next, true);
    });
  }

  /* ---------- Galería ---------- */
  const gallery = $("#gallery");
  const galleryViewport = $("#galleryViewport");
  const galleryThumbs = $("#galleryThumbs");
  const galleryTitle = $("#galleryTitle");
  const galleryDesc = $("#galleryDesc");
  const galleryBarTitle = $("#galleryBarTitle");
  const galleryCounter = $("#galleryCounter");
  const galleryAutoplay = $("#galleryAutoplay");
  const galleryPrev = $("[data-gallery-prev]");
  const galleryNext = $("[data-gallery-next]");
  const slides = $$(".gallery-slide");
  const thumbs = [];

  const CAPTIONS = {
    es: [
      { t: "Inicio", d: "Todo a un clic: perfil, versión y botón Jugar." },
      { t: "Instalaciones", d: "Versiones, loaders y perfiles guardados, listos para jugar." },
      { t: "Mods", d: "Modrinth y CurseForge con filtros por loader y descarga directa." },
      { t: "Recursos", d: "Resource packs, shaders y datapacks dentro del launcher." },
      { t: "Ajustes", d: "Versiones de Java, memoria, pantalla y apariencia en un solo lugar." }
    ],
    en: [
      { t: "Home", d: "Everything one click away: profile, version and Play." },
      { t: "Installs", d: "Versions, loaders and saved profiles, ready to play." },
      { t: "Mods", d: "Modrinth and CurseForge with loader filters and direct download." },
      { t: "Resources", d: "Resource packs, shaders and datapacks inside the launcher." },
      { t: "Settings", d: "Java versions, memory, display and appearance in one place." }
    ]
  };

  let currentSlide = 0;
  let renderSlide = () => {};
  let playing = !reduceMotion;
  let galleryVisible = false;
  let galleryHovered = false;
  let galleryTimer = null;
  const slideCount = slides.length;

  if (gallery && galleryThumbs && slideCount) {
    /* Los thumbs viven a cuatro pantallas de scroll del arranque. Se arman
       cuando la galeria entra en el margen de aproximacion, no en el primer
       long task: construirlos a los 1.4 s metia 4 botones + 4 imagenes justo
       en medio de la medicion. */
    let thumbsBuilt = false;
    const buildThumbs = () => {
      if (thumbsBuilt) return;
      thumbsBuilt = true;
      slides.forEach((slide, i) => {
        slide.id = "gallery-panel-" + i;
        slide.setAttribute("role", "tabpanel");
        slide.setAttribute("aria-roledescription", "slide");
        const img = slide.querySelector("img");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-thumb";
        button.id = "gallery-tab-" + i;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", "gallery-panel-" + i);
        button.setAttribute("aria-selected", i === 0 ? "true" : "false");
        button.tabIndex = i === 0 ? 0 : -1;
        const thumbImg = document.createElement("img");
        // Miniatura: usa la version chica si el slide la declara; si no, cae al
        // src completo. Evita bajar 4 imagenes de 1600px solo para 70x42.
        thumbImg.src = img ? (img.dataset.thumb || img.getAttribute("src")) : "";
        thumbImg.alt = "";
        thumbImg.loading = "lazy";
        thumbImg.decoding = "async";
        button.appendChild(thumbImg);
        button.addEventListener("click", () => {
          renderSlide(i, true);
          button.focus();
        });
        galleryThumbs.appendChild(button);
        thumbs.push(button);
      });
      galleryAria();
    };
    /* Enfoque anticipado: se construyen 900 px antes de que la seccion
       aparezca. Sin IntersectionObserver, el primer scroll las dispara. */
    if ("IntersectionObserver" in window) {
      const thumbObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          thumbObserver.disconnect();
          buildThumbs();
        }
      }, { rootMargin: "900px 0px" });
      thumbObserver.observe(gallery);
    } else {
      window.addEventListener("scroll", () => {
        if (thumbsBuilt) return;
        if (gallery.getBoundingClientRect().top < window.innerHeight + 900) buildThumbs();
      }, { passive: true });
    }

    const startTimer = () => {
      window.clearInterval(galleryTimer);
      galleryTimer = null;
      if (!playing || !galleryVisible || galleryHovered || document.hidden) return;
      galleryTimer = window.setInterval(() => renderSlide(currentSlide + 1, false), 6200);
    };
    const stopTimer = () => {
      window.clearInterval(galleryTimer);
      galleryTimer = null;
    };
    const restartTimer = () => {
      stopTimer();
      startTimer();
    };

    renderSlide = function (index, userAction) {
      currentSlide = ((index % slideCount) + slideCount) % slideCount;
      slides.forEach((slide, i) => {
        const active = i === currentSlide;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });
      thumbs.forEach((thumb, i) => {
        const active = i === currentSlide;
        thumb.setAttribute("aria-selected", active ? "true" : "false");
        thumb.tabIndex = active ? 0 : -1;
      });
      const copy = (CAPTIONS[lang] || CAPTIONS.es)[currentSlide] || CAPTIONS.es[0];
      if (galleryTitle) galleryTitle.textContent = copy.t;
      if (galleryDesc) galleryDesc.textContent = copy.d;
      if (galleryCounter) {
        galleryCounter.textContent =
          String(currentSlide + 1).padStart(2, "0") + " / " + String(slideCount).padStart(2, "0");
      }
      if (galleryBarTitle) {
        galleryBarTitle.textContent = currentSlide < 1 ? "RagsMc Launcher" : "ragsmc.dpdns.org";
      }
      if (userAction) restartTimer();
    };

    const go = (dir) => renderSlide(currentSlide + dir, true);

    if (galleryPrev) galleryPrev.addEventListener("click", () => go(-1));
    if (galleryNext) galleryNext.addEventListener("click", () => go(1));

    if (galleryViewport) {
      galleryViewport.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
        else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        else if (e.key === "Home") { e.preventDefault(); renderSlide(0, true); }
        else if (e.key === "End") { e.preventDefault(); renderSlide(slideCount - 1, true); }
      });

      let touchStartX = null;
      galleryViewport.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      galleryViewport.addEventListener("touchend", (e) => {
        if (touchStartX === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 42) go(delta > 0 ? -1 : 1);
      }, { passive: true });
    }

    if (galleryThumbs) {
      galleryThumbs.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        renderSlide(currentSlide + dir, true);
        const nextThumb = thumbs[currentSlide];
        if (nextThumb) nextThumb.focus();
      });
    }

    if (galleryAutoplay) {
      if (reduceMotion) {
        playing = false;
        galleryAutoplay.hidden = true;
      }
      galleryAutoplay.setAttribute("aria-pressed", playing ? "true" : "false");
      galleryAutoplay.addEventListener("click", () => {
        playing = !playing;
        galleryAutoplay.setAttribute("aria-pressed", playing ? "true" : "false");
        galleryAutoplay.setAttribute("aria-label", t(playing ? "gallery.pause" : "gallery.play"));
        if (playing) startTimer(); else stopTimer();
      });
    }

    gallery.addEventListener("mouseenter", () => { galleryHovered = true; stopTimer(); });
    gallery.addEventListener("mouseleave", () => { galleryHovered = false; startTimer(); });
    gallery.addEventListener("focusin", () => { galleryHovered = true; stopTimer(); });
    gallery.addEventListener("focusout", (e) => {
      if (!gallery.contains(e.relatedTarget)) { galleryHovered = false; startTimer(); }
    });

    if ("IntersectionObserver" in window) {
      /* Observar la seccion, no el carrusel: si el observer apunta a un hijo,
         Chrome tiene que medir la seccion entera y se pierde el ahorro de las
         secciones diferidas. */
      const galleryBox = gallery.closest("section") || gallery;
      new IntersectionObserver((entries) => {
        galleryVisible = entries[0].isIntersecting;
        if (galleryVisible) startTimer(); else stopTimer();
      }, { threshold: 0.01 }).observe(galleryBox);
    } else {
      galleryVisible = true;
      startTimer();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopTimer(); else startTimer();
    });

    renderSlide(0, false);
  }

  /* ---------- Video ---------- */
  const promoVideo = $("#promoVideo");
  const promoPlay = $("#promoPlay");
  if (promoVideo && promoPlay) {
    /* El boton nace oculto en el HTML: sin JS el <video controls> nativo
       funciona igual. Con JS se muestra y dispara la reproduccion. */
    promoPlay.hidden = false;
    promoPlay.addEventListener("click", () => {
      if (promoVideo.ended) promoVideo.currentTime = 0;
      promoVideo.play().catch(() => {});
    });
    promoVideo.addEventListener("play", () => { promoPlay.hidden = true; });
    promoVideo.addEventListener("ended", () => { promoPlay.hidden = false; });
  }

  /* ---------- Idioma ---------- */
  const galleryAria = () => {
    if (galleryPrev) galleryPrev.setAttribute("aria-label", t("gallery.prev"));
    if (galleryNext) galleryNext.setAttribute("aria-label", t("gallery.next"));
    if (galleryViewport) galleryViewport.setAttribute("aria-label", t("gallery.viewport"));
    if (galleryAutoplay && !galleryAutoplay.hidden) {
      galleryAutoplay.setAttribute("aria-label", t(playing ? "gallery.pause" : "gallery.play"));
    }
    thumbs.forEach((thumb, i) => {
      const copy = (CAPTIONS[lang] || CAPTIONS.es)[i];
      if (copy) thumb.setAttribute("aria-label", copy.t);
    });
  };
  /* Los thumbs y los controles se crean en JS antes de que exista idioma
     aplicado: sus aria-label no pueden depender de applyLang, que en el arranque
     ya no reescribe nada. */
  galleryAria();

  function applyLang(next, announce) {
    const target = next === "en" ? "en" : "es";
    /* Arranque sin cambio de idioma: el HTML ya viene escrito en ese idioma y el
       boot movio <html lang>. Reescribir los ~100 nodos [data-i18n] con el mismo
       texto destruye y recrea cada nodo de texto, e invalida estilos y layout de
       todo el documento justo cuando termina el loader (96 ms de long task
       medidos en site.js). Sin cambio real no se toca nada. */
    if (!announce && target === lang && root.getAttribute("lang") === target) return;
    lang = target;
    const dict = I18N[lang];
    root.setAttribute("lang", lang);
    root.setAttribute("data-lang", lang);

    $$("[data-i18n]").forEach((el) => {
      const value = dict[el.getAttribute("data-i18n")];
      if (value !== undefined) el.textContent = value;
    });

    document.title = dict["meta.title"];
    if (metaDesc) metaDesc.setAttribute("content", dict["meta.desc"]);
    if (ogTitle) ogTitle.setAttribute("content", dict["meta.title"]);
    if (ogDesc) ogDesc.setAttribute("content", dict["meta.desc"]);
    if (twTitle) twTitle.setAttribute("content", dict["meta.title"]);
    if (twDesc) twDesc.setAttribute("content", dict["meta.desc"]);
    if (ogLocale) ogLocale.setAttribute("content", lang === "en" ? "en_US" : "es_AR");

    if (langToggle) {
      langToggle.textContent = lang === "es" ? "EN" : "ES";
      /* El nombre accesible tiene que CONTENER el texto visible ("EN"/"ES"):
     si no, Lighthouse marca label-content-name-mismatch y un lector de
     pantalla anuncia algo distinto de lo que se ve en el boton. */
  langToggle.setAttribute("aria-label", langToggle.textContent + " — " + dict["lang.switch"]);
      langToggle.setAttribute("title", dict["lang.switch"]);
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", themeLabel(root.getAttribute("data-theme") || "dark"));
    }
    if (menuBtn) {
      menuBtn.setAttribute("aria-label", t(mobileMenu && mobileMenu.classList.contains("is-open") ? "menu.close" : "menu.open"));
    }
    $$("[data-i18n-aria]").forEach((el) => {
      const k = el.getAttribute("data-i18n-aria");
      const value = dict[k];
      if (value !== undefined) el.setAttribute("aria-label", value);
    });

    galleryAria();
    if (slideCount) renderSlide(currentSlide, false);

    try { localStorage.setItem("ragsmc-lang", lang); } catch (e) {}
    if (announce) showToast(t(lang === "es" ? "toast.langEs" : "toast.langEn"));
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => applyLang(lang === "es" ? "en" : "es", true));
  }

  /* ---------- Menú móvil ---------- */
  let menuOpen = false;
  function setMenu(open) {
    if (!mobileMenu || !menuBtn) return;
    menuOpen = open;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    if (open) mobileMenu.removeAttribute("inert");
    else mobileMenu.setAttribute("inert", "");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      const first = mobileMenu.querySelector("a[href]");
      window.setTimeout(() => { if (first) first.focus(); }, 70);
    }
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", () => setMenu(!menuOpen));
  }
  $$("#mobileMenu a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (e) => {
    if (!menuOpen) return;
    if (e.key === "Escape") {
      setMenu(false);
      if (menuBtn) menuBtn.focus();
      return;
    }
    if (e.key !== "Tab" || !mobileMenu) return;
    const focusables = $$('a[href], button:not([disabled])', mobileMenu)
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  });
  const desktopQuery = window.matchMedia("(min-width: 1121px)");
  const onDesktop = (e) => { if (e.matches && menuOpen) setMenu(false); };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onDesktop);
  else if (desktopQuery.addListener) desktopQuery.addListener(onDesktop);

  /* ---------- Copiar ---------- */
  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (e) {
      return false;
    }
  }

  $$("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy") || "";
      const ok = await writeClipboard(value);
      if (!ok) {
        showToast(lang === "es" ? "No se pudo copiar" : "Couldn't copy");
        return;
      }
      showToast(t("toast.copied"));
      button.classList.add("is-copied");
      const label = button.querySelector("span[data-i18n]");
      if (label) {
        const key = label.getAttribute("data-i18n");
        label.textContent = t("common.copied");
        window.setTimeout(() => { label.textContent = t(key); }, 1700);
      }
      window.setTimeout(() => button.classList.remove("is-copied"), 1700);
    });
  });

  /* ---------- Download platform switch ---------- */
  const dlTabs = $$("[data-dl-tab]");
  const dlPanels = $$("[data-dl-panel]");
  if (dlTabs.length && dlPanels.length) {
    const setDl = (name) => {
      dlTabs.forEach((btn) => {
        const on = btn.getAttribute("data-dl-tab") === name;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-selected", on ? "true" : "false");
        btn.setAttribute("tabindex", on ? "0" : "-1");
      });
      dlPanels.forEach((panel) => {
        const on = panel.getAttribute("data-dl-panel") === name;
        panel.hidden = !on;
      });
    };
    dlTabs.forEach((btn) => {
      btn.addEventListener("click", () => setDl(btn.getAttribute("data-dl-tab")));
      btn.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const i = dlTabs.indexOf(btn);
        const next = dlTabs[(i + (e.key === "ArrowRight" ? 1 : dlTabs.length - 1)) % dlTabs.length];
        next.focus();
        setDl(next.getAttribute("data-dl-tab"));
      });
    });
  }

  /* ---------- FAQ ---------- */
  const faqItems = $$(".faq-item");
  faqItems.forEach((item) => {
    const question = $(".faq-q", item);
    const panel = $(".faq-panel", item);
    if (!question || !panel) return;
    question.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");
      faqItems.forEach((other) => {
        if (other === item) return;
        other.classList.remove("open");
        const q = $(".faq-q", other);
        const p = $(".faq-panel", other);
        if (q) q.setAttribute("aria-expanded", "false");
        if (p) p.setAttribute("aria-hidden", "true");
      });
      item.classList.toggle("open", willOpen);
      question.setAttribute("aria-expanded", willOpen ? "true" : "false");
      panel.setAttribute("aria-hidden", willOpen ? "false" : "true");
    });
  });

  /* ---------- Secciones diferidas ----------
     La clase lazy-sec (boot del head) deja las secciones lejanas con
     content-visibility:hidden. Aca se observan sus cajas (existen con el alto
     estimado de contain-intrinsic-size) y se les pone .near cuando estan a
     ~1.2 pantallas: el layout se paga al acercarse y no en el arranque.
     El observer mira contenedores, nunca .reveal sueltos. */
  function initLazySections() {
    const html = document.documentElement;
    /* El poster del video es 31 KB y el scanner de precarga lo pide aunque la
       seccion este diferida: pisaba a la imagen del hero en el arranque. Sale
       de data-poster y se asigna recien cuando la seccion esta cerca. */
    const loadPosters = (root) => {
      const vids = $$("video[data-poster]", root || document);
      vids.forEach((v) => {
        v.poster = v.getAttribute("data-poster");
        v.removeAttribute("data-poster");
      });
    };
    if (!html.classList.contains("lazy-sec") || !("IntersectionObserver" in window)) { loadPosters(); return; }
    const proj = document.getElementById("proyecto");
    const secs = $$("main > .section:not(.hero):not(#proyecto), .site-footer");
    if (proj) secs.unshift(proj);
    if (!secs.length) { html.classList.remove("lazy-sec"); loadPosters(); return; }
    let io = null;
    let ioProj = null;
    const reveal = (el) => {
      if (el.classList.contains("near")) return;
      el.classList.add("near");
      if (el.querySelector("video[data-poster]")) loadPosters(el);
      if (io) io.unobserve(el);
      if (ioProj) ioProj.unobserve(el);
    };
    io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) reveal(entry.target); });
    }, { rootMargin: "120% 0px 120% 0px", threshold: 0 });
    secs.forEach((el) => { if (el !== proj) io.observe(el); });
    /* #proyecto arranca oculto igual que el resto, pero se revela recien cuando
       de verdad asoma a la vista (margen negativo abajo): el hero ocupa 100svh,
       asi que en la carga queda fuera y su SVG, video y tarjetas no se maquetan
       durante el arranque. */
    if (proj) {
      ioProj = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) reveal(entry.target); });
      }, { rootMargin: "0px 0px -96px 0px", threshold: 0 });
      ioProj.observe(proj);
    }
    /* Con #ancla se materializa todo lo que queda hasta el destino para que
       el salto no se apoye en alturas estimadas. */
    const revealTo = (hash) => {
      if (!hash || hash.length < 2) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      secs.forEach((el) => {
        if (el === target || (el.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING)) reveal(el);
      });
    };
    revealTo(window.location.hash);
    window.addEventListener("hashchange", () => revealTo(window.location.hash));
    /* Marca para el failsafe del boot: el observer quedo armado. */
    html.setAttribute("data-lazy", "on");
  }

  /* ---------- Reveals ---------- */
  function initReveals() {
    const elements = $$(".reveal");
    if (!elements.length) return;
    /* Marca para el failsafe del boot: site.js llego y tomo el control. */
    document.documentElement.setAttribute("data-reveals", "on");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("in"));
      return;
    }
    /* Se observa el contenedor, no cada hijo. Observar 60 .reveal sueltos
       obliga a Chrome a maquetar TODAS las secciones diferidas para calcular
       su interseccion, y eso apagaba el ahorro de layout en movil (1 s de
       Style & Layout, TBT ~230 ms). Con un observer por seccion el navegador
       solo mide la caja grande; los hijos se revelan cuando la seccion ya
       entro. */
    const groups = new Map();
    elements.forEach((el) => {
      const box = el.closest("section, footer") || document.body;
      if (!groups.has(box)) groups.set(box, []);
      groups.get(box).push(el);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const list = groups.get(entry.target);
        if (list) list.forEach((el) => el.classList.add("in"));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -4% 0px" });
    groups.forEach((_, box) => observer.observe(box));
  }

  /* ---------- Scroll / navbar ----------
     El resaltado del menu se resuelve con IntersectionObserver sobre una banda
     del 10% a la altura del 30% del viewport. Antes se leia offsetTop de las
     ocho secciones en cada scroll: eso forzaba el layout del documento entero
     (203 ms medidos, con los estilos recien tocados por los .reveal) y metia un
     long task de medio segundo justo en el arranque. Con IO no hay ni una
     lectura de geometria. */
  const navLinks = $$(".desktop-nav a");
  const navSections = navLinks
    .map((link) => document.getElementById((link.getAttribute("href") || "").slice(1)))
    .filter(Boolean);

  let docMax = 0;
  let lastMeasure = 0;

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if (navSections.length && "IntersectionObserver" in window) {
    /* Se observan TODAS las secciones, no solo las que tienen link: el menu no
       tiene entrada para la FAQ ni el historial, y si solo se observaran las
       siete del menu, al llegar a esas secciones la banda quedaba vacia y el
       resaltado se congelaba en la anterior. Al mapear seccion -> ultimo link
       navegable, la FAQ hereda "Comunidad" igual que antes. */
    const allSections = Array.prototype.slice.call(
      document.querySelectorAll("main > .section[id]")
    );
    const navIds = new Set(navSections.map((section) => section.id));
    const visible = new Set();

    function navIdFor(sectionId) {
      let id = "";
      for (const section of allSections) {
        if (navIds.has(section.id)) id = section.id;
        if (section.id === sectionId) break;
      }
      return id;
    }

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });
        let active = "";
        // las secciones van en orden de documento: gana la ultima visible
        for (const section of allSections) if (visible.has(section.id)) active = section.id;
        if (active) setActiveNav(navIdFor(active));
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    allSections.forEach((section) => spy.observe(section));
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset || 0;
      const now = Date.now();
      if (header) header.classList.toggle("scrolled", y > 18);
      /* el alto real del documento se refresca dos veces por segundo, no en
         cada frame: cambia cuando una seccion diferida pasa a .near */
      if (now - lastMeasure > 500) {
        docMax = document.documentElement.scrollHeight - window.innerHeight;
        lastMeasure = now;
      }
      if (scrollProgress) {
        scrollProgress.style.transform = "scaleX(" + (docMax > 0 ? Math.min(1, y / docMax) : 0) + ")";
      }
      if (toTop) toTop.classList.toggle("show", y > 620);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    lastMeasure = 0;
    onScroll();
  }, { passive: true });

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Spotlight del hero ---------- */
  if (heroSpot && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let spotFrame = 0;
    let spotX = 0;
    let spotY = 0;
    const hero = document.querySelector(".hero");
    if (hero) {
      hero.addEventListener("pointermove", (e) => {
        const rect = hero.getBoundingClientRect();
        spotX = e.clientX - rect.left;
        spotY = e.clientY - rect.top;
        if (spotFrame) return;
        spotFrame = window.requestAnimationFrame(() => {
          heroSpot.style.setProperty("--mx", spotX + "px");
          heroSpot.style.setProperty("--my", spotY + "px");
          spotFrame = 0;
        });
      }, { passive: true });
    }
  }

  /* ---------- GSAP (opcional y protegido) ---------- */
  function initScrollFX() {
    if (reduceMotion) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;
    try {
      gsap.registerPlugin(ScrollTrigger);
      /* El video del hero NO lleva parallax. Mover una capa de video en scroll
         obliga a re-rasterizar la textura en cada frame: medido en este equipo,
         37 fps con el parallax contra 75 sin el. El velo ya se encarga del
         movimiento; el fondo se queda quieto. */
      gsap.to(".float-card-a", {
        y: -16,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 }
      });
      gsap.to(".float-card-b", {
        y: 14,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 }
      });
      gsap.to(".download-glow", {
        y: -48,
        ease: "none",
        scrollTrigger: { trigger: "#descarga", start: "top bottom", end: "bottom top", scrub: 1.4 }
      });
      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    } catch (e) {}
  }

  /* ---------- Loader ---------- */
  const loader = $("#loader");
  const loaderBar = $("#loaderBar");
  const loaderPct = $("#loaderPct");
  let loaderFinished = false;

  function finishLoader(immediate) {
    if (loaderFinished) return;
    loaderFinished = true;
    document.body.classList.add("loaded");
    try { sessionStorage.setItem("ragsmc-loader", "1"); } catch (e) {}
    if (loader) {
      loader.classList.add("is-done");
      window.setTimeout(() => { if (loader.parentNode) loader.parentNode.removeChild(loader); }, immediate ? 0 : 420);
    }
    window.setTimeout(initScrollFX, immediate ? 0 : 280);
  }

  function runLoader() {
    if (root.classList.contains("loader-skip") || reduceMotion) {
      finishLoader(true);
      return;
    }
    /* 640 ms: el loader es identidad, no una espera. Con 1150 ms el overlay
       tapaba la pagina hasta ~2 s en escritorio y el Speed Index lo pagaba
       (2.0 s con todo lo demas en verde). La barra igual se lee completa. */
    const duration = 560;
    let start = null;
    const step = (now) => {
      if (!start) start = now;
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (loaderBar) loaderBar.style.setProperty("--p", eased.toFixed(3));
      if (loaderPct) loaderPct.textContent = Math.round(eased * 100) + "%";
      if (progress < 1) window.requestAnimationFrame(step);
      else finishLoader(false);
    };
    window.requestAnimationFrame(step);
  }

  /* ---------- Init ---------- */
  let initialTheme = "dark";
  try {
    initialTheme = localStorage.getItem("ragsmc-theme") === "light" ? "light" : "dark";
  } catch (e) {}

  applyTheme(initialTheme, false);
  applyLang(lang, false);
  initLazySections();
  /* Las 53 apariciones estan todas debajo del pliegue (la primera recien en la
     seccion 02). Programarlas en tiempo libre saca su estilo y layout del
     primer long task sin cambiar nada de lo que se ve al entrar. */
  if (window.requestIdleCallback) {
    window.requestIdleCallback(initReveals, { timeout: 1500 });
  } else {
    window.setTimeout(initReveals, 90);
  }
  runLoader();
  onScroll();
})();
