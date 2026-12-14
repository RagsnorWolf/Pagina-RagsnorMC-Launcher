/* ============================================================
   RAGSMCF — perf.js
   Gobernador de calidad en caliente. SOLO corre en `full`: en
   `mid`/`lite` ya no hay nada pesado que apagar y cambiar el
   atributo a mitad de sesion forzaba un recalculo de estilo de
   todo el documento (~800 ms en un telefono). Ese recalculo era
   el pico de TBT que hacia bailar el puntaje entre 86 y 99.
   ============================================================ */
(function () {
  "use strict";
  var root = document.documentElement;
  var quality = root.getAttribute("data-quality") || "full";

  /* En movil el boot ya eligio mid/lite: no hay governor que correr. */
  if (quality !== "full") {
    window.__perf = { quality: quality, fps: 0, reason: "boot" };
    return;
  }

  var samples = [];
  var last = 0;
  var warmup = 3600;
  var windowMs = 2400;
  var first = 0;
  var done = false;

  function median(list) {
    var sorted = list.slice().sort(function (a, b) { return a - b; });
    return sorted[Math.floor(sorted.length * 0.6)] || 0;
  }

  function tick(now) {
    if (!last) last = now;
    var delta = now - last;
    last = now;
    if (!first) first = now;
    if (document.hidden) {
      first = now;
      samples.length = 0;
      requestAnimationFrame(tick);
      return;
    }
    if (now - first > windowMs) {
      samples.push(delta);
      var med = median(samples);
      var fps = med > 0 ? 1000 / med : 60;
      if (med > 30 && samples.length > 40) {
        done = true;
        root.setAttribute("data-quality", "lite");
        window.__perf = { quality: "lite", fps: Math.round(fps), reason: "governor" };
        try {
          window.dispatchEvent(new CustomEvent("perf:lite", { detail: { fps: fps } }));
        } catch (e) {}
        return;
      }
    }
    if (now - first < windowMs + warmup) {
      requestAnimationFrame(tick);
    } else if (!done) {
      done = true;
      window.__perf = {
        quality: root.getAttribute("data-quality"),
        fps: Math.round(1000 / (median(samples) || 16.7)),
        reason: "ok",
      };
    }
  }

  window.setTimeout(function () { requestAnimationFrame(tick); }, warmup);

  if (window.matchMedia) {
    var reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) root.setAttribute("data-motion", "off");
    if (reduce.addEventListener) {
      reduce.addEventListener("change", function (e) {
        if (e.matches) root.setAttribute("data-motion", "off");
        else root.removeAttribute("data-motion");
      });
    }
  }
})();
