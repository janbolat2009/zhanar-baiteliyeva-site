import { site, nav, profiles } from "../data/site.mjs";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { esc, ext, heading } from "./html.mjs";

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

const FONTS =
  "https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..800;1,400..700&family=Onest:wght@400..700&display=swap";

export const bookingIsPlaceholder = () => site.bookingUrl === "BOOKING_URL_HERE";

// A real booking URL opens in a new tab. While the placeholder is still in place the
// button falls back to an e-mail request, so visitors never land on a dead link.
export function bookingLink(label = "Book a meeting", cls = "btn btn-primary") {
  if (bookingIsPlaceholder()) {
    const href = `mailto:${site.email}?subject=${encodeURIComponent("Meeting request")}`;
    return `<a class="${cls}" href="${href}" data-booking="placeholder">${esc(label)}</a>`;
  }
  return ext(label, site.bookingUrl, cls);
}

function header(path) {
  const isHome = path === "/";
  const items = nav
    .map((n) => {
      const current = path.startsWith(n.href) ? ' aria-current="page"' : "";
      return `<li><a href="${n.href}"${current} title="${esc(n.title)}">${esc(n.label)}</a></li>`;
    })
    .join("");
  return `
<a class="skip-link" href="#main">Skip to main content</a>
<header class="site-header" data-header>
  <div class="container header-inner">
    <a class="brand" href="/"${isHome ? ' aria-current="page"' : ""} aria-label="${esc(site.name)}, home">${esc(site.name)}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" data-nav-toggle>
      <span class="nav-toggle-label">Menu</span>
      <span class="nav-toggle-bars" aria-hidden="true"></span>
    </button>
    <nav id="site-nav" class="site-nav" aria-label="Primary" data-nav>
      <ul>${items}</ul>
      ${bookingLink("Book a meeting", "btn btn-primary btn-small nav-cta")}
    </nav>
  </div>
</header>`;
}

function footer() {
  const links = ["nu", "orcid", "scopus", "researchgate", "academia"]
    .map((k) => `<li>${ext(profiles[k].short, profiles[k].url)}</li>`)
    .join("");
  const pages = nav.map((n) => `<li><a href="${n.href}">${esc(n.title)}</a></li>`).join("");
  return `
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-id">
      <p class="footer-name">${esc(site.name)}</p>
      <p>${esc(site.jobTitle)}, ${esc(site.department)}<br>${esc(site.school)}, ${esc(site.university)}<br>${esc(site.place)}</p>
      <p><a href="mailto:${site.email}">${esc(site.email)}</a></p>
    </div>
    <nav aria-label="Profiles and repositories">
      <p class="footer-head">Profiles</p>
      <ul>${links}</ul>
    </nav>
    <nav aria-label="Site pages">
      <p class="footer-head">Pages</p>
      <ul>${pages}</ul>
    </nav>
  </div>
  <div class="container footer-note">
    <p>Compiled from the 2026 curriculum vitae and the Nazarbayev University research profile. Last reviewed ${esc(site.lastReviewed)}. Metrics are shown with their source and date.</p>
  </div>
</footer>`;
}

export function page({ path, title, description, body, jsonld, ogImage = asset("img/og.png"), extraHead = "", pageScript = "" }) {
  const full = path === "/" ? `${site.name} | ${site.jobTitle}, ${site.university}` : `${title} | ${site.name}`;
  const url = site.url + path;
  const desc = description || site.description;
  const image = site.url + ogImage;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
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
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${asset("css/main.css")}">
<script>document.documentElement.classList.add("js")</script>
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
${pageScript}
</body>
</html>
`;
}

// Standard header of an inner page.
export function pageHead({ title, lede, crumbs = "" }) {
  return `
<section class="page-head">
  <div class="container page-head-inner">
    ${heading("h1", title, { mode: "load" })}
    ${lede ? `<p class="lede" data-hero style="--d:.25s">${lede}</p>` : ""}
    ${crumbs}
  </div>
</section>`;
}
