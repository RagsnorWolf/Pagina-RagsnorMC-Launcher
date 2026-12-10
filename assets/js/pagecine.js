/* ============================================================
   RAGSMC LAUNCHER — pagecine.js
   Enciende la atmosfera de cada seccion solo cuando esta en
   cuadro, y apaga los videos que no se ven. Nada de esto es
   obligatorio: si falla, la pagina queda igual, quieta.
   ============================================================ */
(function () {
  "use strict";

  var blocks = Array.prototype.slice.call(
    document.querySelectorAll(".hero, .section, .site-footer")
  );

  /* ---------- 1. cine-live: animacion solo en cuadro ---------- */
  if (!("IntersectionObserver" in window)) {
    blocks.forEach(function (el) { el.classList.add("cine-live"); });
  } else {
    var blockIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        e.target.classList.toggle("cine-live", e.isIntersecting);
      });
    }, { rootMargin: "160px 0px 160px 0px", threshold: 0 });
    blocks.forEach(function (el) { blockIO.observe(el); });
  }

  /* ---------- 2. videos de seccion: cargan y corren solo cerca ---------- */
  var lazyVideos = Array.prototype.slice.call(
    document.querySelectorAll("video[data-cine-src]")
  );

  function wake(v) {
    if (v.dataset.cineLoaded === "1") return;
    v.dataset.cineLoaded = "1";
    v.src = v.getAttribute("data-cine-src");
    try { v.load(); } catch (e) {}
  }
  function play(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  if (lazyVideos.length && "IntersectionObserver" in window) {
    var videoIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { wake(v); play(v); }
        else if (!v.paused) { v.pause(); }
      });
    }, { rootMargin: "320px 0px 320px 0px", threshold: 0 });
    lazyVideos.forEach(function (v) { videoIO.observe(v); });
  } else {
    lazyVideos.forEach(function (v) { wake(v); play(v); });
  }

  /* ---------- 3. el hero no decodifica video cuando ya no se ve ---------- */
  var hero = document.querySelector(".hero");
  /* las dos capas del reel quedan fuera: las maneja reel.js, que solo deja
     un decodificador vivo por vez. Si entran aca, pagecine les da play a las
     dos y el hero paga dos decodificaciones de 960x540 al mismo tiempo. */
  var heroVideos = Array.prototype.slice.call(
    document.querySelectorAll(".hero video")
  ).filter(function (v) { return !v.closest(".hero-reel"); });

  if (hero && heroVideos.length && "IntersectionObserver" in window) {
    var heroIO = new IntersectionObserver(function (entries) {
      var on = entries[0].isIntersecting;
      heroVideos.forEach(function (v) {
        if (on) play(v);
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.01 });
    heroIO.observe(hero);
  }

  /* ---------- 3b. PARALLAX - la pagina se siente que baja ----------
     Se mueve `translate`, que es una propiedad aparte de `transform`: asi el
     parallax convive con las animaciones CSS sin pisarlas.
     Importante: las posiciones se cachean al inicio y en cada resize. Leer
     getBoundingClientRect() de 40 capas en cada frame obligaba a un layout
     sincronico por frame (596 layouts en 6 s de scroll). Con la posicion
     guardada, el frame solo escribe translate cuando el valor cambia. */
  var layers = Array.prototype.slice.call(
    document.querySelectorAll(".sc-aur, .sc-video, .srv-fog, .footer-cine")
  ).map(function (el) {
    return { el: el, depth: el.classList.contains("sc-video") ? -46 : 26, top: 0, h: 0, last: 1e9 };
  });

  if (layers.length) {
    var on = true;
    var measure = function () {
      for (var i = 0; i < layers.length; i++) {
        var o = layers[i];
        var r = o.el.getBoundingClientRect();
        o.top = r.top + (window.scrollY || window.pageYOffset || 0);
        o.h = r.height;
        o.last = 1e9;
      }
    };

    var ticking = false;
    var apply = function () {
      ticking = false;
      if (!on) return;
      var vh = window.innerHeight || 800;
      var cy = (window.scrollY || window.pageYOffset || 0) + vh / 2;
      for (var i = 0; i < layers.length; i++) {
        var o = layers[i];
        var c0 = o.top + o.h / 2;
        if (c0 < cy - vh * 1.4 || c0 > cy + vh * 1.4) continue;
        var p = (c0 - cy) / vh;
        if (p > 1) p = 1; else if (p < -1) p = -1;
        var y = Math.round(p * o.depth);
        if (y === o.last) continue;
        o.last = y;
        o.el.style.translate = "0 " + y + "px";
      }
    };
    var schedule = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(apply);
    };

    measure();
    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", function () { measure(); schedule(); }, { passive: true });
    /* fuentes e imagenes mueven la pagina despues de cargar */
    window.addEventListener("load", function () { measure(); apply(); });
    window.setTimeout(function () { measure(); apply(); }, 1800);

    window.__pagecine_parallax = function (v) { on = v !== false; if (on) apply(); };
  }

  /* ---------- 4. pestana oculta: todo quieto ---------- */
  document.addEventListener("visibilitychange", function () {
    var all = Array.prototype.slice.call(document.querySelectorAll("video"));
    if (document.hidden) {
      all.forEach(function (v) { if (!v.paused) v.pause(); });
    } else {
      heroVideos.forEach(play);
      lazyVideos.forEach(function (v) {
        var r = v.getBoundingClientRect();
        if (r.bottom > -320 && r.top < window.innerHeight + 320) play(v);
      });
    }
  }, { passive: true });

  window.__pagecine = { blocks: blocks.length, lazyVideos: lazyVideos.length };
})();
