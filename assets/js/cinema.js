/* ============================================================
   RAGSMC LAUNCHER — cinema.js
   Capa cinematográfica del index: grano y viñeta de película,
   intro del hero con timeline, salida del hero en capas al
   scrollear, retícula de selección, contadores, consola que se
   escribe, roadmap dibujado, números fantasma de sección y
   marquesina de loaders.

   Regla de oro: si GSAP no está o algo falla, la página queda
   visible y funcionando. Nada se esconde por CSS.
   ============================================================ */
(function () {
  "use strict";

  /* Windows de esta maquina tiene las animaciones de interfaz apagadas
     (ClientAreaAnimation=0), asi que el navegador reporta
     prefers-reduced-motion:reduce y la landing se quedaba congelada.
     Es una pieza audiovisual: corre animada igual. */
  var reduce = false;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var root = document.documentElement;
  var gsap = window.gsap;
  var ST = window.ScrollTrigger;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------------------------------------------------------- 1. capa de película */
  function film() {
    if ($(".fx-film")) return;
    var layer = document.createElement("div");
    layer.className = "fx-film";
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML =
      '<span class="fx-grain"></span>' +
      '<span class="fx-grade"></span>' +
      '<span class="fx-vignette"></span>';
    document.body.appendChild(layer);
  }

  /* ---------------------------------------------------------- 2. retícula de selección */
  function reticle() {
    if (!fine || reduce) return;
    var el = document.createElement("div");
    el.className = "fx-reticle";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = "<i></i><i></i><i></i><i></i>";
    document.body.appendChild(el);

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var x = tx, y = ty, raf = 0, live = false;

    function loop() {
      raf = 0;
      x += (tx - x) * 0.24;
      y += (ty - y) * 0.24;
      el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) translate(-50%,-50%)";
      if (Math.abs(tx - x) > 0.35 || Math.abs(ty - y) > 0.35) raf = window.requestAnimationFrame(loop);
    }

    window.addEventListener("pointermove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!live) { live = true; el.classList.add("is-on"); }
      if (!raf) raf = window.requestAnimationFrame(loop);
    }, { passive: true });

    document.addEventListener("pointerover", function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var hot = t.closest("a, button, .card, .gallery-slide, .gallery-arrow, .mod-row, .chip, .switch, .req-row, .social-card, #galleryThumbs button");
      el.classList.toggle("is-hot", !!hot);
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      live = false;
      el.classList.remove("is-on");
    });
  }

  /* ---------------------------------------------------------- 2b. el render de Blender manda */
  function heroRender() {
    var v = document.getElementById("heroRender");
    if (!v) return;
    function on() { root.classList.add("has-hero-render"); }
    function off() { root.classList.remove("has-hero-render"); }
    if (v.readyState >= 2) on();
    v.addEventListener("playing", on);
    v.addEventListener("loadeddata", on);
    v.addEventListener("error", off);
    // si el navegador no decodifica el webm con alfa, queda la isla WebGL
    window.setTimeout(function () { if (v.readyState < 2) off(); }, 4000);
  }

  /* ---------------------------------------------------------- 3. números fantasma de sección */
  function ghosts() {
    $$(".sec-head").forEach(function (head) {
      var mono = $(".eyebrow .mono", head);
      if (!mono) return;
      var n = (mono.textContent || "").trim();
      if (/^\d+$/.test(n)) head.setAttribute("data-num", n);
    });
  }

  /* ---------------------------------------------------------- 4. contadores del hero */
  function counters() {
    if (reduce) return;
    $$(".hero-stats dd").forEach(function (dd) {
      var raw = (dd.textContent || "").trim();
      // "1.21.1" es una versión, no una cantidad: se deja quieta
      if ((raw.match(/\./g) || []).length > 1) return;
      var m = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (!m) return;
      var target = parseFloat(m[1]);
      var suffix = m[2] || "";
      var dec = (m[1].split(".")[1] || "").length;
      var t0 = 0;
      function tick(now) {
        if (!t0) t0 = now;
        var p = Math.min(1, (now - t0) / 1050);
        var eased = 1 - Math.pow(1 - p, 3);
        dd.textContent = (target * eased).toFixed(dec) + suffix;
        if (p < 1) window.requestAnimationFrame(tick);
        else dd.textContent = target.toFixed(dec) + suffix;
      }
      dd.textContent = (0).toFixed(dec) + suffix;
      window.setTimeout(function () { window.requestAnimationFrame(tick); }, 900);
    });
  }

  /* ---------------------------------------------------------- 5. intro del hero */
  function intro() {
    if (reduce || !gsap) return;
    if (root.getAttribute("data-cinema-intro") === "done") return;
    root.setAttribute("data-cinema-intro", "done");

    root.classList.add("cinema");

    var tl;
    try {
      tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.06 });
    } catch (e) {
      root.classList.remove("cinema");
      return;
    }

    var failsafe = window.setTimeout(function () {
      try {
        // si nunca arrancó, se suelta el control: la página queda visible
        if (tl.progress() === 0) { root.classList.remove("cinema"); return; }
        if (tl.progress() < 1) tl.progress(1);
      } catch (e) {}
    }, 6000);

    gsap.set(".hero-letterbox span", { scaleY: 1 });
    gsap.set(".hero-badge", { y: 22, opacity: 0 });
    gsap.set(".hero-title .line > span", { yPercent: 118, opacity: 0, skewY: 3.2 });
    gsap.set(".hero-sub", { y: 26, opacity: 0 });
    gsap.set(".hero-actions .btn", { y: 24, opacity: 0, scale: 0.97 });
    gsap.set(".hero-meta", { y: 16, opacity: 0 });
    gsap.set(".hero-visual", { y: 58, opacity: 0, rotateX: 11, scale: 0.955 });
    gsap.set(".float-card", { y: 28, opacity: 0, scale: 0.93 });
    gsap.set(".hero-stats > div", { y: 18, opacity: 0 });
    gsap.set(".hero-slate, .hero-scroll-cue", { opacity: 0, y: 10 });
    gsap.set(".hero-island", { scale: 0.88, y: 44 });

    tl.to(".hero-letterbox span", { scaleY: 0, duration: 0.95, ease: "expo.inOut", stagger: 0.04 }, 0)
      .to(".hero-slate", { opacity: 1, y: 0, duration: 0.7 }, 0.15)
      .to(".hero-badge", { y: 0, opacity: 1, duration: 0.7 }, 0.18)
      .to(".hero-title .line > span", {
        yPercent: 0, opacity: 1, skewY: 0, duration: 1.2, stagger: 0.13, ease: "expo.out"
      }, 0.24)
      .to(".hero-sub", { y: 0, opacity: 1, duration: 0.85 }, 0.62)
      .to(".hero-actions .btn", { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: 0.09 }, 0.74)
      .to(".hero-meta", { y: 0, opacity: 1, duration: 0.7 }, 0.9)
      .to(".hero-island", { scale: 1, y: 0, duration: 1.5, ease: "power2.out" }, 0.55)
      .to(".hero-visual", {
        y: 0, opacity: 1, rotateX: 0, scale: 1, duration: 1.25, ease: "expo.out"
      }, 0.68)
      .add(function () {
        // el globo de la app respira una sola vez al entrar
        gsap.fromTo(".hero-visual-glow", { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" });
      }, 0.8)
      .to(".float-card", { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.12 }, 1.0)
      .to(".hero-stats > div", { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 1.08)
      .to(".hero-scroll-cue", { opacity: 1, y: 0, duration: 0.7 }, 1.25)
      .add(function () { window.clearTimeout(failsafe); counters(); }, 1.3);
  }

  function introWhenLoaded() {
    if (document.body.classList.contains("loaded")) { intro(); return; }
    var obs = new MutationObserver(function () {
      if (!document.body.classList.contains("loaded")) return;
      obs.disconnect();
      intro();
    });
    obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    window.setTimeout(function () { obs.disconnect(); intro(); }, 3200);
  }

  /* ---------------------------------------------------------- 6. salida del hero en capas */
  function heroExit() {
    if (reduce || !gsap || !ST) return;
    try {
      gsap.registerPlugin(ST);
      var st = { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 };
      // immediateRender:false — si no, GSAP toma la opacidad del estado previo
      // al loader y deja la fila de datos invisible en reposo
      gsap.fromTo(".hero-copy", { y: 0, opacity: 1 },
        { y: -68, opacity: 0.14, ease: "none", immediateRender: false, scrollTrigger: st });
      gsap.fromTo(".hero-stats", { y: 0, opacity: 1 },
        { y: -26, opacity: 0.18, ease: "none", immediateRender: false, scrollTrigger: st });
      gsap.fromTo(".hero-visual", { y: 0, scale: 1, rotateX: 0 },
        { y: -118, scale: 0.94, rotateX: 8, ease: "none", immediateRender: false, scrollTrigger: st });
      gsap.fromTo(".hero-island", { y: 0, scale: 1 },
        { y: -74, scale: 1.08, ease: "none", immediateRender: false, scrollTrigger: st });
      // los videos del hero ya no se escalan con el scroll: cinco capas
      // redimensionandose por frame era el mayor costo de pintura del sitio
      gsap.fromTo(".hero-render-wrap", { y: 0 },
        { y: 34, ease: "none", immediateRender: false, scrollTrigger: st });
      gsap.fromTo(".hero-slate, .hero-scroll-cue", { opacity: 1 },
        { opacity: 0, ease: "none", immediateRender: false, scrollTrigger: st });
    } catch (e) {}
  }

  /* ---------------------------------------------------------- 7. scroll: roadmap, consola, imágenes */
  function scrollCinema() {
    if (reduce || !gsap || !ST) return;
    try {
      gsap.registerPlugin(ST);

      // roadmap: la línea se dibuja con el scroll (horizontal o vertical según el ancho)
      var rm = $(".roadmap");
      if (rm) {
        var line = $("#rmProgress");
        if (line) {
          var r = line.getBoundingClientRect();
          var vertical = r.height > r.width * 1.4;
          gsap.fromTo(line,
            vertical ? { scaleY: 0, transformOrigin: "top center" } : { scaleX: 0, transformOrigin: "left center" },
            vertical
              ? { scaleY: 1, ease: "none", scrollTrigger: { trigger: rm, start: "top 74%", end: "bottom 68%", scrub: 0.6 } }
              : { scaleX: 1, ease: "none", scrollTrigger: { trigger: rm, start: "top 74%", end: "bottom 68%", scrub: 0.6 } });
        }
        gsap.fromTo(".rm-item", { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, stagger: 0.13, ease: "power3.out",
          scrollTrigger: { trigger: rm, start: "top 80%", once: true }
        });
      }

      // consola: las líneas se escriben de a una
      var con = $(".console-mock");
      if (con) {
        var lines = $$(".console-body p", con);
        gsap.set(lines, { opacity: 0, x: -8 });
        gsap.to(lines, {
          opacity: 1, x: 0, duration: 0.32, stagger: 0.24, ease: "power2.out",
          scrollTrigger: { trigger: con, start: "top 88%", once: true }
        });
      }

      // imágenes que respiran con el scroll
      [".server-visual img", ".spec-card", ".install-card", ".dl-side"].forEach(function (sel) {
        $$(sel).forEach(function (el) {
          gsap.fromTo(el, { yPercent: -3 }, {
            yPercent: 3, ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.1 }
          });
        });
      });

      // el suelo de pasto se hunde distinto que el resto
      var ground = $(".mc-ground");
      if (ground) {
        gsap.fromTo(ground, { yPercent: -6 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: ground, start: "top bottom", end: "bottom top", scrub: 1 }
        });
      }
    } catch (e) {}
  }

  /* ---------------------------------------------------------- 8. navbar que se esconde */
  function navAway() {
    var header = $("#siteHeader");
    if (!header) return;
    var last = window.pageYOffset || 0;
    window.addEventListener("scroll", function () {
      var y = window.pageYOffset || 0;
      var down = y > last && y > 300;
      if (document.body.classList.contains("menu-open")) down = false;
      header.classList.toggle("nav-away", down);
      last = y;
    }, { passive: true });
  }

  /* ---------------------------------------------------------- 9. marquesina */
  function ribbon() {
    var track = $(".ribbon-track");
    if (!track || track.dataset.ready === "1") return;
    track.dataset.ready = "1";
    track.innerHTML = track.innerHTML + track.innerHTML;
  }

  /* ---------------------------------------------------------- 9. el hero sigue al puntero */
  function heroPointer() {
    if (!fine || reduce) return;
    var hero = $(".hero");
    var win = $("#heroApp");
    var cards = $$(".float-card");
    var island = $("#heroIsland");
    if (!hero || (!win && !cards.length)) return;

    var tx = 0, ty = 0, rx = 0, ry = 0, raf = 0, px = 0, py = 0;

    function step() {
      raf = 0;
      rx += (tx - rx) * 0.09;
      ry += (ty - ry) * 0.09;
      if (win) win.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      for (var i = 0; i < cards.length; i++) {
        var k = i === 0 ? 1 : -0.8;
        cards[i].style.translate = (px * 16 * k).toFixed(1) + "px " + (py * 11 * k).toFixed(1) + "px";
      }
      if (island) island.style.translate = (px * 10).toFixed(1) + "px " + (py * 6).toFixed(1) + "px";
      if (Math.abs(tx - rx) > 0.01 || Math.abs(ty - ry) > 0.01) raf = window.requestAnimationFrame(step);
    }

    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      tx = -py * 7.5;
      ty = px * 9;
      if (!raf) raf = window.requestAnimationFrame(step);
    }, { passive: true });

    hero.addEventListener("pointerleave", function () {
      tx = 0;
      ty = 0;
      px = 0;
      py = 0;
      if (!raf) raf = window.requestAnimationFrame(step);
    });
  }

  /* ---------------------------------------------------------- boot */
  function boot() {
    if (!reduce && gsap) root.classList.add("cinema");
    film();
    reticle();
    heroRender();
    ghosts();
    ribbon();
    heroPointer();
    introWhenLoaded();
    heroExit();
    scrollCinema();
    navAway();

    // si algo revienta antes de que la intro corra, nada queda escondido
    window.setTimeout(function () {
      if (root.getAttribute("data-cinema-intro") !== "done") root.classList.remove("cinema");
    }, 4200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
