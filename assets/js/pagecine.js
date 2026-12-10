/* ============================================================
   RAGSMC LAUNCHER — pagecine.js
   Enciende la atmosfera de cada seccion solo cuando esta en
   cuadro, y apaga los videos que no se ven. Nada de esto es
   obligatorio: si falla, la pagina queda igual, quieta.
   ============================================================ */
(function () {
  "use strict";

  function play(v) {
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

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

  /* ---------- 2. videos de seccion: aparecen con el scroll ----------
     No se encienden por interseccion: se dibujan segun cuanto entro la
     seccion, asi el paisaje aparece de a poco mientras se baja. El source se
     pide recien cuando la seccion esta a media pantalla, y se pausa apenas
     sale, para no tener dos decodificadores vivos nunca. */
  var secVideos = Array.prototype.slice.call(
    document.querySelectorAll("video[data-cine-src]")
  ).map(function (v) {    return {
      v: v,
      sec: v.closest("section") || v.parentNode,
      loaded: false,
      playing: false,
      op: -1
    };
  });

  /* en calidad lite no se cargan los videos de seccion: el CSS ya los oculta
     y bajar 4 clips para no mostrarlos es peso tirado */
  var secOn = document.documentElement.getAttribute("data-quality") !== "lite";

  if (secVideos.length && secOn) {
    var vWake = function (it) {
      if (it.loaded) return;
      it.loaded = true;
      var src = it.v.getAttribute("data-cine-src");
      it.v.src = src;
      /* el poster se pide recien aca: en el HTML solo costaba 163 KB en
         celular para un video que la media query esconde */
      if (!it.v.poster) it.v.poster = src.replace("/videos/", "/images/").replace(/\.webm$/, "-poster.webp");
      /* play() antes de tener datos rebota: se reintenta cuando hay cuadro */
      it.v.addEventListener("canplay", function () {
        if (it.op > 0.04) vPlay(it);
      }, { once: true });
      try { it.v.load(); } catch (e) {}
    };
    var vPlay = function (it) {
      if (it.playing) return;
      it.playing = true;
      var pr = it.v.play();
      if (pr && pr.catch) pr.catch(function () {});
    };
    var vPause = function (it) {
      if (!it.playing) return;
      it.playing = false;
      try { it.v.pause(); } catch (e) {}
    };

    var vTick = false;
    var vFrame = function () {
      vTick = false;
      var vh = window.innerHeight || 800;
      var n = secVideos.length;
      var ops = new Array(n);

      /* Dos pasadas: primero se leen TODOS los rects y despues se escribe.
         Leer y escribir alternado obliga al navegador a recalcular layout en
         cada vuelta (el forced reflow que marcaba Lighthouse). */
      for (var i = 0; i < n; i++) {
        var it = secVideos[i];
        var r = it.sec.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) { ops[i] = -1; continue; }
        /* entra por abajo: 0 al asomar, 1 al llegar al 40% de la pantalla */
        var enter = (vh * 0.96 - r.top) / (vh * 0.56);
        /* se apaga cuando la seccion termina de salir por arriba */
        var leave = (r.bottom - vh * 0.06) / (vh * 0.42);
        var p = Math.min(enter, leave);
        if (p < 0) p = 0; else if (p > 1) p = 1;
        ops[i] = Math.round(p * 20) / 20;   /* pasos de 5%: menos escrituras */
      }

      for (var j = 0; j < n; j++) {
        var item = secVideos[j];
        var op = ops[j];
        if (op < 0) { vPause(item); continue; }
        if (op !== item.op) {
          item.op = op;
          item.sec.style.setProperty("--cine-op", op);
        }
        if (op > 0.04) {
          vWake(item);
          if (item.v.readyState >= 2) vPlay(item);
        } else {
          vPause(item);
        }
      }
    };
    var vSchedule = function () {
      if (vTick) return;
      vTick = true;
      requestAnimationFrame(vFrame);
    };

    vFrame();
    window.addEventListener("scroll", vSchedule, { passive: true });
    window.addEventListener("resize", vSchedule, { passive: true });
    window.addEventListener("load", vSchedule);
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
    document.querySelectorAll(".sc-aur, .srv-fog, .footer-cine")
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
      secVideos.forEach(function (it) { it.playing = false; });
    } else {
      heroVideos.forEach(play);
      if (vSchedule) vSchedule();
    }
  }, { passive: true });

  window.__pagecine = { blocks: blocks.length, secVideos: secVideos.length };
})();
