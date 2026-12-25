/* andol.dev — interacción: menú, secciones activas, Gantt, filtros, copiar, galería */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tr = function (key) { return window.i18n ? window.i18n.t(key) : ""; };
  const fmt = function (key, vars) { return window.i18n ? window.i18n.fmt(key, vars) : ""; };

  /* -------------------------------------------------------- menú móvil */
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");

  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", tr(open ? "nav_close" : "nav_open"));
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 821px)").addEventListener("change", function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ------------------------------------------- sección activa en el menú */
  const navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
  const tracked = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && tracked.length) {
    const visible = new Map();
    const spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible.set(entry.target.id, entry.isIntersecting); });
      let active = null;
      tracked.forEach(function (sec) { if (!active && visible.get(sec.id)) active = sec.id; });
      navLinks.forEach(function (a) {
        if (a.getAttribute("href") === "#" + active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    tracked.forEach(function (sec) { spy.observe(sec); });
  }

  /* -------------------------------------------- Gantt: único momento animado */
  const gantt = document.getElementById("gantt");
  if (gantt && !reduceMotion && "IntersectionObserver" in window) {
    gantt.classList.add("is-pending");
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          gantt.classList.remove("is-pending");
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    io.observe(gantt);
  }

  /* ---------------------------------------------------------- filtros */
  const filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filters button[data-filter]"));
  const items = Array.prototype.slice.call(document.querySelectorAll(".case[data-cat], .other[data-cat]"));
  const othersTitle = document.querySelector(".others-title");
  const result = document.getElementById("filterResult");
  let currentFilter = "all";

  function matches(el, f) {
    return f === "all" || (" " + el.getAttribute("data-cat") + " ").indexOf(" " + f + " ") !== -1;
  }

  function filterName(f) {
    const btn = filterBtns.find(function (b) { return b.getAttribute("data-filter") === f; });
    const label = btn ? btn.querySelector("[data-i18n]") : null;
    if (!label) return f;
    const text = label.textContent.trim();
    // Siglas como "IoT" se conservan; el resto va en minúscula dentro de la frase.
    return /^[A-Z][A-Za-z]*[A-Z]/.test(text) ? text : text.toLowerCase();
  }

  function renderResult() {
    if (!result) return;
    const n = items.filter(function (el) { return matches(el, currentFilter); }).length;
    if (currentFilter === "all") result.textContent = fmt("filter_result_all", { n: n });
    else if (n === 1) result.textContent = fmt("filter_result_one", { cat: filterName(currentFilter) });
    else result.textContent = fmt("filter_result", { n: n, cat: filterName(currentFilter) });
  }

  function applyFilter(f) {
    currentFilter = f;
    filterBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === f ? "true" : "false");
    });
    items.forEach(function (el) { el.classList.toggle("is-hidden", !matches(el, f)); });
    if (othersTitle) {
      const anyOther = items.some(function (el) {
        return el.classList.contains("other") && !el.classList.contains("is-hidden");
      });
      othersTitle.classList.toggle("is-hidden", !anyOther);
    }
    // La primera fila visible no lleva separador superior.
    let first = true;
    document.querySelectorAll(".case").forEach(function (c) {
      c.style.borderTopColor = "";
      if (!c.classList.contains("is-hidden")) {
        if (first) c.style.borderTopColor = "transparent";
        first = false;
      }
    });
    renderResult();
  }

  if (filterBtns.length) {
    filterBtns.forEach(function (b) {
      const f = b.getAttribute("data-filter");
      const count = b.querySelector(".count");
      if (count) count.textContent = items.filter(function (el) { return matches(el, f); }).length;
      b.addEventListener("click", function () { applyFilter(f); });
    });
    applyFilter("all");
  }

  /* ----------------------------------------------------- copiar al portapapeles */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  function legacyCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const text = btn.getAttribute("data-copy");
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { showToast(tr("toast_copied")); },
          function () { showToast(tr(legacyCopy(text) ? "toast_copied" : "toast_copy_fail")); }
        );
      } else {
        showToast(tr(legacyCopy(text) ? "toast_copied" : "toast_copy_fail"));
      }
    });
  });

  /* ------------------------------------------------------------ galería */
  const dialog = document.getElementById("lightbox");
  const content = dialog ? dialog.querySelector(".lb-content") : null;

  function parseGallery(raw) {
    try {
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function openGallery(raw) {
    const list = parseGallery(raw);
    if (!list.length) return;
    if (!dialog || typeof dialog.showModal !== "function") {
      window.open(list[0].src, "_blank", "noopener");
      return;
    }
    content.textContent = "";
    list.forEach(function (item) {
      const fig = document.createElement("figure");
      const cap = document.createElement("figcaption");
      const title = item.t ? tr(item.t) : "";
      const sub = item.s ? tr(item.s) : "";
      if (title) { const s = document.createElement("strong"); s.textContent = title; cap.appendChild(s); }
      if (sub) { const p = document.createElement("span"); p.textContent = sub; cap.appendChild(p); }
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = title || "";
      img.decoding = "async";
      if (title || sub) fig.appendChild(cap);
      fig.appendChild(img);
      content.appendChild(fig);
    });
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  document.querySelectorAll("[data-gallery]").forEach(function (el) {
    el.addEventListener("click", function () { openGallery(el.getAttribute("data-gallery")); });
  });

  if (dialog) {
    // Clic sobre el fondo (fuera del contenido) cierra la galería.
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () { content.textContent = ""; });
  }

  /* ------------------------------------- textos que dependen del idioma */
  document.addEventListener("i18n:change", function () {
    renderResult();
    if (toggle) toggle.setAttribute("aria-label", tr(toggle.getAttribute("aria-expanded") === "true" ? "nav_close" : "nav_open"));
  });
})();
