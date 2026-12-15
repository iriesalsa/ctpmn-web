(function () {
  "use strict";

  /* 1. Modo Claro / Oscuro 100% coherente en toda la página */
  var btnTheme = document.getElementById("btn-theme");
  var iconTheme = document.getElementById("theme-icon");
  var saved = null;
  try { saved = localStorage.getItem("ctpmn_theme_v2"); } catch (_e) {}

  function applyTheme(mode) {
    var isDark = mode === "dark";
    document.body.classList.toggle("theme-dark", isDark);
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    if (iconTheme) iconTheme.textContent = isDark ? "☀️" : "🌙";
    if (btnTheme) {
      btnTheme.setAttribute("aria-label", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
      btnTheme.setAttribute("title", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    }
  }
  applyTheme(saved === "dark" ? "dark" : "light");

  if (btnTheme) {
    btnTheme.addEventListener("click", function () {
      var next = document.body.classList.contains("theme-dark") ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("ctpmn_theme_v2", next); } catch (_e) {}
    });
  }

  /* 2. Emblema dinámico automático de Aniversario (Fundado el 8 de febrero de 2012) */
  (function renderAniversarioDinamico() {
    var FUNDACION = 2012;
    var hoy = new Date();
    var anio = hoy.getFullYear();
    var mes = hoy.getMonth() + 1;
    var dia = hoy.getDate();
    var cumplidos = anio - FUNDACION;
    if (mes < 2 || (mes === 2 && dia < 8)) {
      cumplidos = Math.max(1, cumplidos - 1);
    }
    var esDiaAniv = (mes === 2 && dia === 8);
    var selloSuperior = esDiaAniv ? "¡FELIZ ANIVERSARIO!" : "FUNDADO EN 2012";

    var slotSvg = document.getElementById("aniversario-svg-slot");
    if (slotSvg) {
      slotSvg.innerHTML =
        '<svg width="106" height="106" viewBox="0 0 120 120" role="img" aria-label="CTP Mercedes Norte: ' + cumplidos + ' años, fundado en 2012">' +
        '  <defs>' +
        '    <linearGradient id="ctpmnGold" x1="0" y1="0" x2="1" y2="1">' +
        '      <stop offset="0%" stop-color="#fde68a"/>' +
        '      <stop offset="50%" stop-color="#d4a024"/>' +
        '      <stop offset="100%" stop-color="#9a6b11"/>' +
        '    </linearGradient>' +
        '    <linearGradient id="ctpmnVinoMed" x1="0" y1="0" x2="0" y2="1">' +
        '      <stop offset="0%" stop-color="#8f143e"/>' +
        '      <stop offset="100%" stop-color="#560924"/>' +
        '    </linearGradient>' +
        '  </defs>' +
        '  <circle cx="60" cy="56" r="46" fill="url(#ctpmnVinoMed)" stroke="url(#ctpmnGold)" stroke-width="3.5"/>' +
        '  <circle cx="60" cy="56" r="40" fill="none" stroke="#fde68a" stroke-opacity="0.7" stroke-width="1.2" stroke-dasharray="3 2.5"/>' +
        '  <path d="M24,74 C16,58 19,36 33,24 M96,74 C104,58 101,36 87,24" fill="none" stroke="url(#ctpmnGold)" stroke-width="2.5" stroke-linecap="round"/>' +
        '  <text x="60" y="36" text-anchor="middle" fill="#fde68a" font-family="Inter,system-ui,sans-serif" font-size="6.1" font-weight="800" letter-spacing="0.4">' + selloSuperior + '</text>' +
        '  <text x="60" y="65" text-anchor="middle" fill="#ffffff" font-family="Georgia,serif" font-size="31" font-weight="900">' + cumplidos + '</text>' +
        '  <text x="60" y="77" text-anchor="middle" fill="#fde68a" font-family="Inter,system-ui,sans-serif" font-size="8.2" font-weight="900" letter-spacing="1.2">AÑOS</text>' +
        '  <rect x="16" y="88" width="88" height="19" rx="9.5" fill="#1e293b" stroke="url(#ctpmnGold)" stroke-width="1.6"/>' +
        '  <text x="60" y="100.5" text-anchor="middle" fill="#ffffff" font-family="Inter,system-ui,sans-serif" font-size="8.5" font-weight="800">' + FUNDACION + ' – ' + anio + '</text>' +
        '</svg>';
    }

    var textSlot = document.getElementById("aniversario-texto");
    if (textSlot) {
      textSlot.textContent = "Fundado el 8 de febrero de 2012 · " + cumplidos + " años formando talento técnico en Heredia";
    }
  })();

  /* 3. Filtros de Galería Fotográfica Real + Lightbox de ampliación */
  var filterBtns = document.querySelectorAll(".gal-filter");
  var galItems = document.querySelectorAll(".gal-item");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-cat") || "all";
      filterBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
      galItems.forEach(function (card) {
        var c = card.getAttribute("data-cat") || "";
        card.style.display = (cat === "all" || c === cat) ? "" : "none";
      });
    });
  });

  var lb = document.getElementById("ctpmn-lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbClose = document.getElementById("lb-close");

  function closeLightbox() {
    if (lb) lb.classList.remove("open");
  }
  document.querySelectorAll(".zoomable-photo").forEach(function (img) {
    img.addEventListener("click", function () {
      if (!lb || !lbImg || !lbCap) return;
      lbImg.src = img.getAttribute("src") || "";
      lbImg.alt = img.getAttribute("alt") || "";
      lbCap.textContent = img.getAttribute("data-caption") || img.getAttribute("alt") || "";
      lb.classList.add("open");
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) {
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") closeLightbox();
  });

  /* 4. Formulario institucional directo al correo oficial MEP */
  var form = document.getElementById("ctpmn-contact-form");
  var statusEl = document.getElementById("ctpmn-form-status");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var nom = (document.getElementById("f-nombre") || {}).value || "";
      var cor = (document.getElementById("f-correo") || {}).value || "";
      var asu = (document.getElementById("f-asunto") || {}).value || "Consulta Web CTP Mercedes Norte";
      var msg = (document.getElementById("f-mensaje") || {}).value || "";
      var body = "Nombre: " + nom.trim() + "\nCorreo de contacto: " + cor.trim() + "\n\nMensaje:\n" + msg.trim();
      var mailtoUrl = "mailto:ctp.mercedes.norte@mep.go.cr?subject=" + encodeURIComponent("[Web CTPMN] " + asu) + "&body=" + encodeURIComponent(body);
      if (statusEl) {
        statusEl.textContent = "Listo: abriendo tu cliente de correo hacia ctp.mercedes.norte@mep.go.cr.";
      }
      window.location.href = mailtoUrl;
    });
  }
})();
