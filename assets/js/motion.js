/* ============================================================
   RAGSMC LAUNCHER — motion.js
   Capa de movimiento: parallax del hero, inclinación 3D de las
   tarjetas con brillo que sigue al cursor, botones magnéticos y
   barra de progreso de lectura. Todo opcional: si algo falta,
   la página sigue funcionando igual.
   ============================================================ */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- 1. Parallax del hero ---------- */
  function heroDepth() {
    var gsap = window.gsap;
    var ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    try {
      gsap.registerPlugin(ST);
      var st = { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.1 };
      if (document.getElementById("heroFx")) {
        gsap.to("#heroFx", { yPercent: 14, scale: 1.04, ease: "none", scrollTrigger: st });
      }
      if (document.querySelector(".hero-grid-lines")) {
        gsap.to(".hero-grid-lines", { yPercent: 8, ease: "none", scrollTrigger: st });
      }
      if (document.querySelector(".hero-visual")) {
        gsap.to(".hero-visual", { yPercent: -6, ease: "none", scrollTrigger: st });
      }
    } catch (e) {}
  }

  /* ---------- 2. Inclinación 3D + brillo ---------- */
  function tilt() {
    if (!fine || reduce) return;
    var cards = document.querySelectorAll(".card, .server-card, .download-card");
    if (!cards.length) return;

    var MAX = 4.2;

    Array.prototype.forEach.call(cards, function (card) {
      var raf = 0, rx = 0, ry = 0, tx = 0, ty = 0;
      var glow = null;

      card.addEventListener("pointerenter", function () {
        if (!card.classList.contains("in") && card.classList.contains("reveal")) return;
        card.style.willChange = "transform";
      });

      card.addEventListener("pointermove", function (e) {
        if (!fine) return;
        if (!card.classList.contains("in") && card.classList.contains("reveal")) return;
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        tx = (0.5 - py) * MAX * 2;
        ty = (px - 0.5) * MAX * 2;
        if (!glow) {
          glow = document.createElement("span");
          glow.className = "card-sheen";
          glow.setAttribute("aria-hidden", "true");
          if (getComputedStyle(card).position === "static") card.style.position = "relative";
          card.appendChild(glow);
        }
        glow.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        glow.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        glow.style.opacity = "1";
        if ("ontouchstart" in window) return;
        if (!raf) raf = requestAnimationFrame(step);
      });

      card.addEventListener("pointerleave", function () {
        tx = 0;
        ty = 0;
        if (glow) glow.style.opacity = "0";
        if (!raf) raf = requestAnimationFrame(step);
        card.style.willChange = "";
      });

      function step() {
        raf = 0;
        rx += (tx - rx) * 0.16;
        ry += (ty - ry) * 0.16;
        card.style.transform =
          "perspective(1100px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
        if (Math.abs(rx - tx) > 0.02 || Math.abs(ry - ty) > 0.02) {
          raf = requestAnimationFrame(step);
        } else if (tx === 0 && ty === 0) {
          card.style.transform = "";
        }
      }
    });
  }

  /* ---------- 3. Botones magnéticos ---------- */
  function magnetic() {
    if (!fine || reduce) return;
    var btns = document.querySelectorAll(".btn-primary.btn-xl, .nav-cta");
    Array.prototype.forEach.call(btns, function (btn) {
      var raf = 0;
      var dx = 0, dy = 0;

      function apply() {
        raf = 0;
        btn.style.transform = dx || dy
          ? "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)"
          : "";
      }

      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        dx = ((e.clientX - r.left) / r.width - 0.5) * 9;
        dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        if (!raf) raf = requestAnimationFrame(apply);
      });

      btn.addEventListener("pointerleave", function () {
        dx = 0;
        dy = 0;
        if (!raf) raf = requestAnimationFrame(apply);
      });
    });
  }

  /* ---------- 4. Barra de progreso ---------- */
  function progress() {
    if (!document.querySelector(".hero")) return;
    var bar = document.createElement("div");
    bar.className = "read-bar";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    var ticking = false;
    function update() {
      ticking = false;
      var h = document.documentElement;
      var max = h.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, h.scrollTop || document.body.scrollTop) / max) : 0;
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- 5. Parallax de la galería ---------- */
  function galleryParallax() {
    if (reduce) return;
    var viewport = document.querySelector(".gallery-viewport");
    if (!viewport) return;
    var ticking = false;
    function update() {
      ticking = false;
      var r = viewport.getBoundingClientRect();
      var progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      var shift = (progress - 0.5) * 18;
      var slide = viewport.querySelector(".gallery-slide.is-active img");
      if (slide) slide.style.transform = "scale(1.06) translateY(" + shift.toFixed(1) + "px)";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 6. Diorama del hero (capa atmosférica estática) ---------- */
  function diorama() {
    var box = document.getElementById("heroDiorama");
    if (!box || reduce) return;
    var gsap = window.gsap;
    var ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    try {
      gsap.registerPlugin(ST);
      gsap.to(box, {
        yPercent: 7, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 }
      });
    } catch (e) {}
  }

  function boot() {
    heroDepth();
    tilt();
    magnetic();
    progress();
    galleryParallax();
    diorama();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
