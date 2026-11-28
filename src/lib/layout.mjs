import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { site, nav, profiles } from "../data/site.mjs";
import { kk, navKk } from "../data/i18n.mjs";
import { esc, ext, heading, t, th } from "./html.mjs";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..800;1,400..700&family=Onest:wght@400..700&display=swap";

// Assets are cached for a year, so every URL carries a fingerprint of the file's
// content. A changed file gets a new URL and browsers can never mix old and new.
const fingerprints = new Map();
export function asset(path) {
  if (!fingerprints.has(path)) {
    const buf = readFileSync(new URL(`../assets/${path}`, import.meta.url));
    fingerprints.set(path, createHash("sha1").update(buf).digest("hex").slice(0, 10));
  }
  return `/assets/${path}?v=${fingerprints.get(path)}`;
}

export const bookingIsPlaceholder = () => site.bookingUrl === "BOOKING_URL_HERE";
const BOOK = t("Book a meeting", "Кездесуге жазылу");

// A real booking URL opens in a new tab; the placeholder falls back to an e-mail request.
export function bookingLink(label = BOOK, cls = "btn btn-primary") {
  if (bookingIsPlaceholder()) {
    const href = `mailto:${site.email}?subject=${encodeURIComponent("Meeting request")}`;
    return `<a class="${cls}" href="${href}" data-booking="placeholder">${label}</a>`;
  }
  return `<a class="${cls}" href="${esc(site.bookingUrl)}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (opens in a new tab)</span></a>`;
}

const langSwitch = () => `
<div class="lang-switch" role="group" aria-label="Language / Тіл" data-lang-switch>
  <span class="lang-thumb" aria-hidden="true"></span>
  <button type="button" data-set-lang="en" lang="en" aria-pressed="true">EN</button>
  <button type="button" data-set-lang="kk" lang="kk" aria-pressed="false">ҚАЗ</button>
</div>`;

function header(path) {
  const items = nav
    .map((n) => {
      const current = path.startsWith(n.href) ? ' aria-current="page"' : "";
      const [label] = navKk[n.href];
      return `<li><a href="${n.href}"${current}>${t(n.label, label)}</a></li>`;
    })
    .join("");
  return `
<a class="skip-link" href="#main">${t("Skip to main content", "Негізгі мазмұнға өту")}</a>
<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="/"${path === "/" ? ' aria-current="page"' : ""}>${t(site.name, kk.name)}</a>
    <nav id="site-nav" class="site-nav" aria-label="Primary" data-nav>
      <ul>${items}</ul>
      ${bookingLink(BOOK, "btn btn-primary btn-small nav-cta")}
    </nav>
    <div class="header-tools">
      ${langSwitch()}
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
        <span class="nav-toggle-label">${t("Menu", "Мәзір")}</span>
        <span class="nav-toggle-bars" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</header>`;
}

function footer() {
  const links = ["nu", "orcid", "scopus", "researchgate", "academia"]
    .map((k) => `<li>${ext(profiles[k].short, profiles[k].url)}</li>`)
    .join("");
  const pages = nav.map((n) => `<li><a href="${n.href}">${t(n.title, navKk[n.href][1])}</a></li>`).join("");
  return `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-id">
      <p class="footer-name">${t(site.name, kk.name)}</p>
      <p>${t(site.jobTitle, kk.jobTitle)}<br>${t(site.department, kk.department)}<br>${t(site.university, kk.university)}, ${t(site.place, kk.place)}</p>
      <p><a class="footer-mail" href="mailto:${site.email}">${esc(site.email)}</a></p>
    </div>
    <nav aria-label="Profiles">
      <p class="footer-head">${t("Profiles", "Профильдер")}</p>
      <ul>${links}</ul>
    </nav>
    <nav aria-label="Pages">
      <p class="footer-head">${t("Pages", "Беттер")}</p>
      <ul class="footer-pages">${pages}</ul>
    </nav>
  </div>
  <div class="container footer-note">
    <p>${t(
      `Compiled from the 2026 curriculum vitae and the Nazarbayev University research profile. Last reviewed ${site.lastReviewed}. Metrics are shown with their source and date.`,
      "Мазмұн 2026 жылғы түйіндеме мен Назарбаев Университетінің ғылыми профилі негізінде құрастырылды. Соңғы тексеру: 2026 жылғы 27 қараша. Көрсеткіштер дереккөзі мен күнімен беріледі."
    )}</p>
  </div>
</footer>`;
}

export function page({ path, title, titleKk, description, body, jsonld, ogImage = asset("img/og.png"), extraHead = "" }) {
  const full = path === "/" ? `${site.name} | ${site.jobTitle}, ${site.university}` : `${title} | ${site.name}`;
  const fullKk = path === "/" ? `${kk.name} | ${kk.jobTitle}, ${kk.university}` : `${titleKk || title} | ${kk.name}`;
  const url = site.url + path;
  const desc = description || site.description;
  const image = site.url + ogImage;
  return `<!doctype html>
<html lang="en" data-lang="en" data-title-en="${esc(full)}" data-title-kk="${esc(fullKk)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>(function(d){d.classList.add("js");try{if(localStorage.getItem("lang")==="kk"){d.setAttribute("data-lang","kk");d.lang="kk";document.title=d.getAttribute("data-title-kk");}}catch(e){}})(document.documentElement)</script>
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta name="theme-color" content="#0f3d44">
<meta name="color-scheme" content="light">
<meta property="og:type" content="${path === "/" ? "profile" : "website"}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Zhanar Baiteliyeva, Assistant Professor in Kazakh and Turkic linguistics at Nazarbayev University, Astana.">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="kk_KZ">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${asset("css/main.css")}">
<link rel="stylesheet" href="${asset("css/design.css")}">
${extraHead}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ""}
</head>
<body>
${header(path)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
<script src="${asset("js/main.js")}" defer></script>
</body>
</html>
`;
}

// Header band of an inner page: deep teal, large title, short introduction.
export function pageHead({ title, titleKk, lede, ledeKk, crumbs = "" }) {
  return `
<section class="page-head">
  <div class="container page-head-inner">
    ${heading("h1", title, { mode: "load", kk: titleKk })}
    ${lede ? `<p class="lede" data-hero style="--d:.25s">${th(lede, ledeKk)}</p>` : ""}
    ${crumbs}
  </div>
  <div class="page-head-glow" aria-hidden="true"></div>
</section>`;
}
