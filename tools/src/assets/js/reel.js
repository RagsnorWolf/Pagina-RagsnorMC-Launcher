/* ============================================================
   RAGSMCF — reel.js
   El fondo del hero rota entre varios clips de Minecraft con
   shaders. Dos capas de video alternan con un crossfade corto:
   nunca hay dos decodificando despues del cruce, y si un clip
   no carga, el que estaba sigue andando.
   ============================================================ */
(function () {
  "use strict";

  var a = document.getElementById("heroReelA");
  var b = document.getElementById("heroReelB");
  var host = document.getElementById("heroReel");
  if (!a || !b || !host) return;

  var srcs = (host.getAttribute("data-reels") || "")
    .split(",")
    .map(function (s) { return s.trim(); })
    .filter(Boolean);
  if (srcs.length < 2) return;

  var root = document.documentElement;
  var lite = false;

  /* variante liviana: 960 px. Se usa en celular, en pantallas angostas y si
     el gobernador baja la calidad en caliente. El archivo pesa la mitad. */
  function pick(src) {
    if (!lite && !(window.matchMedia && matchMedia("(max-width: 900px)").matches)) return src;
    return src.replace(/-(\d)\.webm$/, "-$1-sm.webm");
  }

  if (root.getAttribute("data-quality") !== "full") lite = true;
  window.addEventListener("perf:lite", function () { lite = true; }, { passive: true });

  /* el clip dura 6 s: el cruce arranca a los 5 s para que el saliente siga
     en movimiento mientras se disuelve. Con HOLD 6400 el clip terminaba y se
     congelaba 400 ms a la vista antes de empezar el fade. */
  var HOLD = 5000;      /* ms por clip */
  var FADE = 1000;      /* ms del cruce */
  var i = 0;
  var front = a;
  var back = b;
  var timer = null;
  var stopped = false;

  function play(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  function posterFor(url) {
    return url.replace("/videos/", "/images/").replace(/\.webm$/, "-poster.webp");
  }

  function preload(v, src) {
    var url = pick(src);
    if (!v.poster) v.poster = posterFor(url);
    if (v.getAttribute("src") === url) return;
    v.setAttribute("src", url);
    try { v.load(); } catch (e) {}
  }

  /* Las capas arrancan sin src a proposito: el primer clip se pide recien
     cuando la pagina termino de cargar (arm). Antes, preload() en el arranque
     le bajaba 605 KB al visitante a la vez que la imagen del LCP y el video
     le ganaba la prioridad: FCP y LCP pagaban ese pedido. La foto
     .hero-still cubre el fondo hasta que hay frame. */
  var primed = false;

  /* cuando el primer clip tiene frame, la foto de abajo deja de hacer falta */
  var media = document.querySelector(".hero-media");
  var live = function () {
    if (media) media.classList.add("reel-live");
  };
  if (a.readyState >= 3) live();
  else a.addEventListener("playing", live, { once: true });

  function advance() {
    if (stopped) return;
    var nextIndex = (i + 1) % srcs.length;
    var src = srcs[nextIndex];

    preload(back, src);

    var swapped = false;
    var commit = function () {
      if (swapped || stopped) return;
      swapped = true;
      back.classList.remove("reel-out");
      front.classList.add("reel-out");
      play(back);

      var dying = front;
      window.setTimeout(function () {
        try { dying.pause(); } catch (e) {}
      }, FADE + 260);

      front = back;
      back = dying;
      i = nextIndex;
      timer = window.setTimeout(advance, HOLD);
    };

    if (back.readyState >= 2) {
      commit();
    } else {
      var done = function () {
        back.removeEventListener("canplay", done);
        back.removeEventListener("error", fail);
        commit();
      };
      var fail = function () {
        back.removeEventListener("canplay", done);
        back.removeEventListener("error", fail);
        /* clip roto: se salta al siguiente sin romper el ciclo */
        i = nextIndex;
        timer = window.setTimeout(advance, 400);
      };
      back.addEventListener("canplay", done);
      back.addEventListener("error", fail);
      /* si el clip tarda demasiado, no congelamos el fondo */
      window.setTimeout(function () {
        if (!swapped) { i = nextIndex; timer = window.setTimeout(advance, 400); }
      }, 4000);
    }
  }

  function start() {
    if (timer || stopped) return;
    if (!primed) { primed = true; preload(front, srcs[i]); }
    /* se reanuda la capa que esta visible, no siempre la A: despues de un
       cruce el frente puede ser cualquiera de las dos */
    play(front);
    try { back.pause(); } catch (e) {}
    /* El reloj del cruce arranca cuando el clip realmente esta corriendo:
       en una conexion lenta, programarlo en el play() hacia que el primer
       clip se fuera antes de mostrarse entero. */
    var rotar = function () {
      if (!timer && !stopped) timer = window.setTimeout(advance, HOLD);
    };
    if (front.readyState >= 3) rotar();
    else front.addEventListener("playing", rotar, { once: true });
  }

  function stop() {
    stopped = true;
    if (timer) { window.clearTimeout(timer); timer = null; }
    /* sin esto las capas siguen decodificando fuera de pantalla */
    try { a.pause(); b.pause(); } catch (e) {}
  }

  /* El reel arranca recien cuando la pagina termino de cargar y se asento.
     Mientras tanto se ve la foto .hero-still, asi que no se nota. Arrancar
     antes solo competia por CPU contra el LCP y, para Lighthouse, dejaba el
     primer frame cambiando desde el segundo cero: el Speed Index no cierra
     nunca si el fondo se mueve desde el arranque. */
  var onScreen = false;
  var canRun = false;

  function arm() {
    canRun = true;
    if (!onScreen) return;
    stopped = false;
    start();
  }

  function ready() {
    window.setTimeout(arm, 1200);
  }

  if (document.readyState === "complete") ready();
  else window.addEventListener("load", ready, { once: true });

  /* solo corre mientras el hero esta en pantalla */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen && canRun) {
        stopped = false;
        start();
      } else if (!onScreen) {
        stop();
      }
    }, { threshold: 0.05 });
    io.observe(host);
  } else {
    onScreen = true;
  }

  /* pestana oculta: se frena; al volver, sigue */
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else if (onScreen && canRun) {
      stopped = false;
      start();
    }
  });

  window.__reel = { clips: srcs.length, hold: HOLD };
})();
