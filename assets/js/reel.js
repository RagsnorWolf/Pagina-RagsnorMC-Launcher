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

  function preload(v, src) {
    if (v.getAttribute("src") === src) return;
    v.setAttribute("src", src);
    try { v.load(); } catch (e) {}
  }

  /* el segundo video arranca con el primer frame ya pegado */
  preload(back, srcs[1]);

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
    /* se reanuda la capa que esta visible, no siempre la A: despues de un
       cruce el frente puede ser cualquiera de las dos */
    play(front);
    try { back.pause(); } catch (e) {}
    timer = window.setTimeout(advance, HOLD);
  }

  function stop() {
    stopped = true;
    if (timer) { window.clearTimeout(timer); timer = null; }
    /* sin esto las capas siguen decodificando fuera de pantalla */
    try { a.pause(); b.pause(); } catch (e) {}
  }

  /* solo corre mientras el hero esta en pantalla */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        stopped = false;
        start();
      } else {
        stop();
      }
    }, { threshold: 0.05 });
    io.observe(host);
  } else {
    start();
  }

  /* pestana oculta: se frena; al volver, sigue */
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else {
      stopped = false;
      start();
    }
  });

  window.__reel = { clips: srcs.length, hold: HOLD };
})();
