/* Progressive enhancement only: the site reads and navigates without this file. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  var header = document.querySelector("[data-header]");
  if (toggle && nav) {
    var label = toggle.querySelector(".nav-toggle-label");
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      nav.classList.toggle("is-open", open);
      if (label) label.textContent = open ? "Close" : "Menu";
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
      if (window.innerWidth >= 1120) setOpen(false);
    });
  }

  /* ---------- Gentle reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("reveal-ready");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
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
          el.classList.add("is-visible");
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

  /* ---------- Expand / collapse all details ---------- */
  var detailsToggle = document.querySelector("[data-toggle-details]");
  if (detailsToggle) {
    detailsToggle.addEventListener("click", function () {
      var open = detailsToggle.getAttribute("aria-pressed") !== "true";
      document.querySelectorAll(".pub:not([hidden]) .pub-more").forEach(function (d) { d.open = open; });
      detailsToggle.setAttribute("aria-pressed", open ? "true" : "false");
      detailsToggle.textContent = open ? "Hide all details" : "Show all details";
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
  var panel = document.getElementById("filters");

  if (panel && window.matchMedia && window.matchMedia("(max-width: 959px)").matches) panel.open = false;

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

    items.forEach(function (li) {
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
    });

    groups.forEach(function (g) {
      g.hidden = !g.querySelector(".pub:not([hidden])");
    });
    if (countEl) countEl.textContent = String(shown);
    if (emptyEl) emptyEl.hidden = shown !== 0;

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
