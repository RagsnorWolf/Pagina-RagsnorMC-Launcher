/* ============================================================
   RAGSMC LAUNCHER — doc.js
   Comportamiento compartido por las páginas de lectura:
   tema claro/oscuro, año del footer y copiado al portapapeles.
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  var toggle = document.getElementById("themeToggle");
  var year = document.getElementById("year");
  var toast = document.getElementById("toast");
  var toastText = document.getElementById("toastText");
  var timer = null;

  var isEn = String(root.getAttribute("lang") || "").toLowerCase().indexOf("en") === 0;
  var STR = isEn
    ? {
        toLight: "Switch to light theme",
        toDark: "Switch to dark theme",
        copied: "Copied to clipboard",
        copyFail: "Couldn't copy",
        copiedShort: "Copied",
      }
    : {
        toLight: "Cambiar a tema claro",
        toDark: "Cambiar a tema oscuro",
        copied: "Copiado al portapapeles",
        copyFail: "No se pudo copiar",
        copiedShort: "Copiado",
      };

  if (year) year.textContent = String(new Date().getFullYear());

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", theme === "light" ? "#F7F8FA" : "#0B0F14");
    if (toggle) {
      toggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      toggle.setAttribute("aria-label", theme === "light" ? STR.toDark : STR.toLight);
    }
    if (persist) { try { localStorage.setItem("ragsmc-theme", theme); } catch (e) {} }
  }

  var stored = "dark";
  try { stored = localStorage.getItem("ragsmc-theme") === "light" ? "light" : "dark"; } catch (e) {}
  applyTheme(stored, false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light", true);
    });
  }

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(timer);
    timer = window.setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  function fallback(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (e) { return false; }
  }

  function writeClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallback(text); });
    }
    return Promise.resolve(fallback(text));
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (button) {
    button.addEventListener("click", function () {
      writeClipboard(button.getAttribute("data-copy") || "").then(function (ok) {
        if (!ok) { showToast(STR.copyFail); return; }
        showToast(STR.copied);
        var original = button.textContent;
        button.classList.add("is-copied");
        button.textContent = STR.copiedShort;
        window.setTimeout(function () {
          button.classList.remove("is-copied");
          button.textContent = original;
        }, 1700);
      });
    });
  });
})();
