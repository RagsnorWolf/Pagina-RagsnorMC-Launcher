/* ============================================================
   RAGSMCF — perf.js
   Gobernador de calidad. El atributo data-quality se decide en el
   boot (head) antes del primer paint; esto solo lo corrige en
   caliente si el equipo real no sostiene el ritmo.
   No toca el DOM del contenido: cambia un atributo y cada modulo
   (isla, videos, particulas) se adapta por CSS o por evento.
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var quality = root.getAttribute("data-quality") || "full";
  if (quality === "lite") { window.__perf = { quality: "lite", fps: 0, reason: "boot" }; return; }

  var frames = [];
  var last = 0;
  var warmup = 3600;          /* deja pasar loader y primer scroll */
  var window_ms = 2400;
  var start = 0;
  var done = false;

  function median(list) {
    var s = list.slice().sort(function (a, b) { return a - b; });
    return s[Math.floor(s.length * 0.6)] || 0;
  }

  function tick(now) {
    if (!last) last = now;
    var d = now - last;
    last = now;
    if (!start) start = now;

    /* Pestana en segundo plano: rAF se frena a 1 fps y el promedio se hunde.
       No es que el equipo no de: se reinicia la ventana y se vuelve a medir. */
    if (document.hidden) {
      start = now;
      frames.length = 0;
      requestAnimationFrame(tick);
      return;
    }

    if (now - start > window_ms) {
      frames.push(d);
      var med = median(frames);
      var fps = med > 0 ? 1000 / med : 60;
      /* 30 ms de mediana son 33 fps: por debajo de eso el equipo realmente no
         da. Antes el umbral era 24 ms (42 fps) y un bajon puntual de un
         portatil con la pantalla a 60 Hz apagaba el hero para siempre. */
      if (med > 30 && frames.length > 40) {
        done = true;
        root.setAttribute("data-quality", "lite");
        window.__perf = { quality: "lite", fps: Math.round(fps), reason: "governor" };
        try {
          window.dispatchEvent(new CustomEvent("perf:lite", { detail: { fps: fps } }));
        } catch (e) {}
        return;
      }
    }

    if (now - start < window_ms + warmup) {
      requestAnimationFrame(tick);
    } else if (!done) {
      done = true;
      window.__perf = { quality: root.getAttribute("data-quality"), fps: Math.round(1000 / (median(frames) || 16.7)), reason: "ok" };
    }
  }

  window.setTimeout(function () { requestAnimationFrame(tick); }, warmup);

  /* si el usuario prefiere menos movimiento, se apagan los adornos ya */
  if (window.matchMedia) {
    var rm = matchMedia("(prefers-reduced-motion: reduce)");
    if (rm.matches) root.setAttribute("data-motion", "off");
    if (rm.addEventListener) rm.addEventListener("change", function (e) {
      if (e.matches) root.setAttribute("data-motion", "off");
      else root.removeAttribute("data-motion");
    });
  }
})();
