/* ============================================================
   RAGSMCF — detail.js
   El panel "DETALLE" del hero no lleva un segundo video: dibuja
   sobre un canvas un recorte ampliado del clip que esta en
   pantalla. Un decodificador menos, mismo efecto de lente viva.
   ============================================================ */
(function () {
  "use strict";

  var canvas = document.getElementById("heroDetail");
  if (!canvas) return;

  /* mismo criterio que la isla: en calidad media/baja o con movimiento
     reducido no se dibuja el recorte vivo */
  var rootEl = document.documentElement;
  var q = rootEl.getAttribute("data-quality");
  if (q === "lite" || q === "mid" ||
      rootEl.getAttribute("data-motion") === "off" ||
      (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  var ctx = canvas.getContext("2d", { alpha: false });
  var host = document.getElementById("heroReel");
  var a = document.getElementById("heroReelA");
  var b = document.getElementById("heroReelB");
  if (!ctx || !host || !a || !b) return;

  var FPS = 12;             /* el panel es chico: 12 alcanza y no cuesta */
  var ZOOM = 2.4;           /* cuanto acerca el recorte cuadrado */
  var ANCHOR = 0.42;        /* 0.5 = centro; menos = un poco arriba */
  var visible = false;
  var raf = 0;
  var last = 0;
  var ok = false;

  function front() {
    var ak = parseFloat(getComputedStyle(a).opacity) || 0;
    var bk = parseFloat(getComputedStyle(b).opacity) || 0;
    if (bk > ak) return b;
    return a;
  }

  function paint(v) {
    var vw = v.videoWidth;
    var vh = v.videoHeight;
    if (!vw || !vh || v.readyState < 2) return false;
    var side = Math.min(vw, vh) / ZOOM;
    var sx = (vw - side) / 2;
    var sy = (vh - side) * ANCHOR;
    try {
      ctx.drawImage(v, sx, sy, side, side, 0, 0, canvas.width, canvas.height);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* primer cuadro: el poster del clip que arranca, sin esperar al video */
  var poster = a.getAttribute("poster");
  if (poster) {
    var img = new Image();
    img.onload = function () {
      if (ok) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ok = true;
    };
    img.src = poster;
  }

  function loop(now) {
    raf = 0;
    if (!visible || document.hidden) return;
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / FPS) return;
    last = now;
    ok = paint(front()) || ok;
  }

  function start() {
    if (raf) return;
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }, { threshold: 0.05 }).observe(host);
  } else {
    visible = true;
    start();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else if (visible) start();
  });

  window.__detail = { fps: FPS, zoom: ZOOM };
})();
