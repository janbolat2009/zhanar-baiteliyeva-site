/* Progressive enhancement only: the site reads and navigates without this file. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  // Both languages live in the page; dynamic text is written as an en/kk pair too.
  function bi(en, kk) { return '<span data-l="en">' + en + '</span><span data-l="kk" lang="kk">' + kk + "</span>"; }

  /* ---------- Language switch ---------- */
  function applyLang(lang) {
    root.setAttribute("data-lang", lang);
    root.lang = lang;
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    document.querySelectorAll("[data-ph-" + lang + "]").forEach(function (el) { el.placeholder = el.getAttribute("data-ph-" + lang); });
    document.querySelectorAll("option[data-" + lang + "]").forEach(function (o) { o.textContent = o.getAttribute("data-" + lang); });
    document.querySelectorAll("[data-set-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang ? "true" : "false"); });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  applyLang(root.getAttribute("data-lang") === "kk" ? "kk" : "en");
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      var lang = b.getAttribute("data-set-lang");
      if (lang === root.getAttribute("data-lang")) return;
      if (reduceMotion) { applyLang(lang); return; }
      root.classList.add("lang-out");
      window.setTimeout(function () {
        applyLang(lang);
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () { root.classList.remove("lang-out"); });
        });
      }, 280);
    });
  });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var header = document.querySelector("[data-header]");
  if (toggle && nav) {
    var label = toggle.querySelector(".nav-toggle-label");
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
      if (label) label.innerHTML = open ? bi("Close", "Жабу") : bi("Menu", "Мәзір");
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (header && !header.contains(e.target)) setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1280) setOpen(false);
    });
  }

  /* ---------- Gentle reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal], [data-inview], [data-anim]"));
  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("reveal-ready");
    // Count a figure up from a little below its value.
    var countUp = function (el) {
      var end = parseInt(el.getAttribute("data-count"), 10);
      if (!end) return;
      var start = end > 1000 ? end - 40 : 0;
      var t0 = null;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1400);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(start + (end - start) * eased));
        if (p < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };
    var revealEl = function (el) {
      el.classList.add("is-visible");
      if (el.hasAttribute("data-anim")) {
        el.classList.add("in");
        // Once the entrance has played, drop the start state so hover effects work freely.
        el.addEventListener("transitionend", function done(e) {
          if (e.propertyName !== "transform") return;
          el.removeAttribute("data-anim");
          el.removeAttribute("data-anim-from");
          el.classList.remove("in");
          el.removeEventListener("transitionend", done);
        });
      }
      el.querySelectorAll("[data-count]").forEach(countUp);
    };
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            revealEl(en.target);
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
    );
    revealEls.forEach(function (el) { io.observe(el); });

    // Safety net: if the observer is throttled (background tab, hidden window), reveal
    // whatever is already on screen by position so that no content stays invisible.
    var sweep = function () {
      var limit = window.innerHeight * 0.94;
      revealEls.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var r = el.getBoundingClientRect();
        if (r.top < limit && r.bottom > 0) {
          revealEl(el);
          io.unobserve(el);
        }
      });
    };
    sweep();
    window.setTimeout(sweep, 400);
    window.setTimeout(sweep, 1500);
    window.addEventListener("load", sweep);
    window.addEventListener("hashchange", function () { window.setTimeout(sweep, 50); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) sweep(); });
    window.addEventListener("scroll", sweep, { passive: true });
    window.addEventListener("beforeprint", function () {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    });
  }

  /* ---------- Gentle parallax on the portrait ---------- */
  var para = document.querySelector("[data-parallax]");
  if (para && !reduceMotion) {
    var ptick = false;
    window.addEventListener("scroll", function () {
      if (ptick) return;
      ptick = true;
      window.requestAnimationFrame(function () {
        ptick = false;
        var y = Math.min(window.scrollY, 900);
        para.style.transform = "translateY(" + (y * -0.06).toFixed(1) + "px)";
      });
    }, { passive: true });
  }

  /* ---------- Reading progress and header shadow ---------- */
  var bar = document.querySelector("[data-progress]");
  var ticking = false;
  function paintScroll() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(paintScroll);
    }
  }, { passive: true });
  window.addEventListener("resize", paintScroll);
  paintScroll();

  /* ---------- Publications-by-year chart ---------- */
  var chart = document.querySelector("[data-rhythm]");
  if (chart) {
    var out = document.querySelector("[data-readout-out]");
    var fallback = out ? out.innerHTML : "";
    var show = function (e) {
      var a = e.target.closest("a[data-readout-en]");
      if (a && out) out.innerHTML = bi(a.getAttribute("data-readout-en"), a.getAttribute("data-readout-kk"));
    };
    var reset = function () { if (out) out.innerHTML = fallback; };
    chart.addEventListener("mouseover", show);
    chart.addEventListener("focusin", show);
    chart.addEventListener("mouseleave", reset);
    chart.addEventListener("focusout", reset);
    // On narrow screens the chart scrolls sideways; start at the recent years.
    var scroller = document.querySelector("[data-rhythm-scroll]");
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;
  }

  /* ---------- Expand / collapse all details ---------- */
  var detailsToggle = document.querySelector("[data-toggle-details]");
  if (detailsToggle) {
    detailsToggle.addEventListener("click", function () {
      var open = detailsToggle.getAttribute("aria-pressed") !== "true";
      document.querySelectorAll(".pub:not([hidden]) .pub-more").forEach(function (d) { d.open = open; });
      detailsToggle.setAttribute("aria-pressed", open ? "true" : "false");
      detailsToggle.innerHTML = open ? bi("Hide all details", "Мәліметтерді жасыру") : bi("Show all details", "Барлық мәліметті ашу");
    });
  }

  document.querySelectorAll("[data-fold-all]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("data-fold-all") === "open";
      document.querySelectorAll("[data-fold]").forEach(function (d) { d.open = open; });
    });
  });

  // Open a collapsed year when the page is reached through a link to one of its items.
  function openForHash() {
    if (!location.hash) return;
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    var fold = target.closest("[data-fold]");
    if (fold) fold.open = true;
  }
  openForHash();
  window.addEventListener("hashchange", openForHash);

  /* ---------- Publication filters ---------- */
  var form = document.querySelector("[data-filters]");
  if (!form) return;

  var items = Array.prototype.slice.call(document.querySelectorAll(".pubs .pub"));
  var groups = Array.prototype.slice.call(document.querySelectorAll("[data-year-group]"));
  var countEl = document.querySelector("[data-count]");
  var emptyEl = document.querySelector("[data-empty]");
  var countCopy = document.querySelector("[data-count-copy]");
  var activeEl = document.querySelector("[data-active]");
  var firstApply = true;

  /* Bottom sheet on phones: a floating button opens the same filter panel. */
  var sheet = document.querySelector("[data-sheet]");
  var backdrop = document.querySelector("[data-sheet-backdrop]");
  var fab = document.querySelector("[data-sheet-open]");
  var narrow = window.matchMedia ? window.matchMedia("(max-width: 959px)") : { matches: false };
  function setSheet(open) {
    if (!sheet || !fab) return;
    sheet.classList.toggle("is-open", open);
    if (backdrop) backdrop.classList.toggle("is-open", open);
    document.body.classList.toggle("sheet-open", open && narrow.matches);
    fab.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && narrow.matches) {
      sheet.setAttribute("role", "dialog");
      sheet.setAttribute("aria-modal", "true");
      var first = sheet.querySelector("input, select");
      if (first) window.setTimeout(function () { first.focus({ preventScroll: true }); }, 60);
    } else {
      sheet.removeAttribute("role");
      sheet.removeAttribute("aria-modal");
      if (!open && narrow.matches) fab.focus({ preventScroll: true });
    }
  }
  if (sheet && fab) {
    fab.addEventListener("click", function () { setSheet(true); });
    document.querySelectorAll("[data-sheet-close]").forEach(function (b) { b.addEventListener("click", function () { setSheet(false); }); });
    if (backdrop) backdrop.addEventListener("click", function () { setSheet(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sheet.classList.contains("is-open")) setSheet(false);
    });
    window.addEventListener("resize", function () { if (!narrow.matches) setSheet(false); });
  }

  function selectedType() {
    var r = form.querySelector('input[name="type"]:checked');
    return r ? r.value : "";
  }

  function apply(updateUrl) {
    var q = form.elements.q.value.trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    var type = selectedType();
    var year = form.elements.year.value;
    var theme = form.elements.theme.value;
    var shown = 0;

    var enter = 0;
    items.forEach(function (li) {
      var wasHidden = li.hidden;
      var ok = true;
      if (type && li.dataset.group !== type) ok = false;
      if (ok && year && li.dataset.year !== year) ok = false;
      if (ok && theme && (" " + li.dataset.themes + " ").indexOf(" " + theme + " ") === -1) ok = false;
      if (ok && words.length) {
        var hay = li.dataset.text;
        for (var i = 0; i < words.length; i++) {
          if (hay.indexOf(words[i]) === -1) { ok = false; break; }
        }
      }
      li.hidden = !ok;
      if (ok) shown++;
      // Records that come back after a filter change rise in one after another.
      if (ok && wasHidden && !firstApply && !reduceMotion && enter < 14) {
        li.style.setProperty("--e", enter * 32 + "ms");
        li.classList.add("is-entering");
        li.addEventListener("animationend", function done() {
          li.classList.remove("is-entering");
          li.removeEventListener("animationend", done);
        });
        enter++;
      }
    });
    firstApply = false;

    groups.forEach(function (g) {
      g.hidden = !g.querySelector(".pub:not([hidden])");
    });
    if (countEl) countEl.textContent = String(shown);
    if (countCopy) countCopy.textContent = String(shown);
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (activeEl) {
      var active = (q ? 1 : 0) + (type ? 1 : 0) + (year ? 1 : 0) + (theme ? 1 : 0);
      activeEl.hidden = active === 0;
      activeEl.textContent = String(active);
    }

    if (updateUrl !== false && window.history && history.replaceState) {
      var p = new URLSearchParams();
      if (q) p.set("q", form.elements.q.value.trim());
      if (type) p.set("type", type);
      if (year) p.set("year", year);
      if (theme) p.set("theme", theme);
      var qs = p.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    }
  }

  function readUrl() {
    var p = new URLSearchParams(location.search);
    var type = p.get("type");
    if (type) {
      var radio = form.querySelector('input[name="type"][value="' + type + '"]');
      if (radio) radio.checked = true;
    }
    ["year", "theme"].forEach(function (name) {
      var v = p.get(name);
      var sel = form.elements[name];
      if (v && sel.querySelector('option[value="' + v + '"]')) sel.value = v;
    });
    if (p.get("q")) form.elements.q.value = p.get("q");
  }

  form.addEventListener("input", function () { apply(); });
  form.addEventListener("change", function () { apply(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  document.querySelectorAll("[data-reset]").forEach(function (b) {
    b.addEventListener("click", function () {
      form.reset();
      apply();
      form.elements.q.focus();
    });
  });
  form.addEventListener("reset", function () { window.setTimeout(apply, 0); });

  readUrl();
  apply(false);

  // A link to a single record must not land on a filtered-out item.
  function revealHashTarget() {
    if (!location.hash) return;
    var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el && el.hidden) {
      form.reset();
      apply();
    }
    if (el) el.scrollIntoView({ block: "center" });
  }
  revealHashTarget();
  window.addEventListener("hashchange", revealHashTarget);
})();
