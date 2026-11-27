import { site, profiles, themes } from "../data/site.mjs";
import { publications, articles } from "../data/publications.mjs";
import { mainProject } from "../data/service.mjs";
import { esc, ext, words, heading, plural } from "../lib/html.mjs";
import { bookingLink, asset } from "../lib/layout.mjs";
import { pubItem, split, groupOf } from "../lib/components.mjs";

const countFor = (key) => publications.filter((p) => (p.themes || []).includes(key)).length;

// Publications per year, split by kind. Drawn as the signature chart under the hero.
function rhythm() {
  const years = publications.map((p) => p.year);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const cols = [];
  for (let y = first; y <= last; y++) {
    const list = publications.filter((p) => p.year === y);
    cols.push({
      y,
      art: list.filter((p) => groupOf(p.type) === "article").length,
      proc: list.filter((p) => groupOf(p.type) === "proceedings").length,
      book: list.filter((p) => groupOf(p.type) === "books").length,
      total: list.length,
    });
  }
  const max = Math.max(...cols.map((c) => c.total));
  const detail = (c) =>
    [
      c.art && plural(c.art, "journal article", "journal articles"),
      c.proc && plural(c.proc, "conference paper", "conference papers"),
      c.book && plural(c.book, "book or teaching material", "books or teaching materials"),
    ]
      .filter(Boolean)
      .join(", ");

  const items = cols
    .map((c, i) => {
      const tick = c.y % 5 === 0;
      const label = tick ? `<span class="ry-label">${c.y}</span>` : "";
      if (!c.total)
        return `<li class="ry is-empty" style="--i:${i}"><span class="stack" aria-hidden="true"></span>${label}</li>`;
      const text = `${c.y}: ${plural(c.total, "publication", "publications")} (${detail(c)})`;
      return `
      <li class="ry" style="--i:${i};--h:${(c.total / max).toFixed(3)}">
        <a href="/publications/?year=${c.y}" data-readout="${esc(text)}" aria-label="${esc(text)}">
          <span class="stack" aria-hidden="true">
            ${c.book ? `<i class="s-book" style="flex-grow:${c.book}"></i>` : ""}${c.proc ? `<i class="s-proc" style="flex-grow:${c.proc}"></i>` : ""}${c.art ? `<i class="s-art" style="flex-grow:${c.art}"></i>` : ""}
          </span>${label}
        </a>
      </li>`;
    })
    .join("");

  return `
<section class="rhythm" data-inview aria-labelledby="rhythm-h">
  <div class="container">
    <div class="rhythm-head">
      ${heading("h2", `${publications.length} publications, ${first} to ${last}`, { id: "rhythm-h", mode: "scroll" })}
      <p class="rhythm-readout" data-readout-out aria-live="polite" data-default="Point at a year, or tap it, to open that year’s publications.">Point at a year, or tap it, to open that year’s publications.</p>
    </div>
    <div class="rhythm-scroll" data-rhythm-scroll tabindex="0" role="group" aria-label="Publications per year, scrollable">
      <ol class="rhythm-chart" style="--n:${cols.length}" data-rhythm>${items}</ol>
    </div>
    <ul class="legend legend-dark" aria-label="Colour key">
      <li><i class="k-art"></i>Journal articles</li>
      <li><i class="k-proc"></i>Conference papers</li>
      <li><i class="k-book"></i>Books and teaching materials</li>
    </ul>
  </div>
</section>`;
}

export function home() {
  const featuredThemes = ["youth", "multi", "ethno", "teach", "mongolia"];
  const themeRows = featuredThemes
    .map(
      (k, i) => `
    <li class="theme-row" style="--i:${i}">
      <div>
        <h3>${esc(themes[k].label)}</h3>
        <p>${esc(themes[k].text)}</p>
      </div>
      <a class="theme-count" href="/publications/?theme=${k}">${countFor(k)} publications<span class="sr-only"> on ${esc(themes[k].label)}</span></a>
    </li>`
    )
    .join("");

  const recent = articles.filter((a) => a.year >= 2024).map((a) => publications.find((p) => p.title === a.title && p.year === a.year));
  const recentHtml = recent.map((p) => pubItem(p, { filterable: false, details: false })).join("");
  const monograph = publications.find((p) => p.type === "book");

  const body = `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <h1 class="hero-name sw sw-load" aria-label="${esc(site.name)}"><span class="line" aria-hidden="true">${words("Zhanar", 0)}</span><span class="line" aria-hidden="true">${words("Baiteliyeva", 1)}</span></h1>
      <p class="hero-role" data-hero style="--d:.5s"><strong>${esc(site.jobTitle)}</strong><span>${esc(site.department)}</span><span>${esc(site.school)}, ${esc(site.university)}</span><span>${esc(site.place)}</span></p>
      <p class="hero-lede" data-hero style="--d:.7s">Zhanar Baiteliyeva studies Kazakh and Turkic linguistics. Her work looks at the spoken Kazakh of multilingual youth, language contact and multilingualism, ethnolinguistics, and the teaching of Kazakh at university level. She holds the degree of Candidate of Philological Sciences in Turkic Languages.</p>
      <div class="hero-actions" data-hero style="--d:.85s">
        <a class="btn btn-primary" href="/publications/">Explore publications</a>
        <a class="btn btn-secondary" href="/about/">About</a>
        ${bookingLink("Book a meeting", "btn btn-secondary")}
      </div>
    </div>
    <figure class="hero-portrait">
      <div class="portrait-frame">
        <div class="portrait-img"><img src="${asset("img/portrait.jpg")}" width="580" height="580" alt="Portrait of Zhanar Baiteliyeva" fetchpriority="high"></div>
      </div>
    </figure>
  </div>
</section>

${rhythm()}

${split(
  "research",
  "Research",
  `<p class="prose">Her publications run from the ethnolinguistics of the horse in Kazakh culture, the subject of her candidate research, to present work on how multilingual young people speak Kazakh and on teaching and testing the language.</p>
   <ul class="theme-list">${themeRows}</ul>
   <p class="more"><a href="/research/">All research themes and the NU project</a></p>`
)}

${split(
  "recent",
  "Recent publications",
  `<ol class="pub-list" aria-label="Recent journal articles">${recentHtml}</ol>
   <p class="more"><a href="/publications/">All ${publications.length} publications, with filters</a></p>`,
  { intro: "Journal articles from 2024 onward." }
)}

<section class="section featured" data-reveal aria-labelledby="featured-h">
  <div class="container">
    <h2 id="featured-h" class="sr-only">Project and monograph</h2>
    <div class="featured-grid">
      <article class="featured-item">
        <h3>${esc(mainProject.title)}</h3>
        <p class="featured-meta">NU research project, ${esc(mainProject.period)}</p>
        <p>${esc(mainProject.aim)}</p>
        <p class="more"><a href="/research/#project">Project team and outputs</a></p>
      </article>
      <article class="featured-item">
        <h3 lang="kk">${esc(monograph.altTitle)}</h3>
        <p class="featured-meta">Monograph with Kuralai Kuderinova, Astana, 2023</p>
        <p>Listed in the CV as “${esc(monograph.title)}”. The KazNEB catalogue summarises it as a description of the national character, norms, structure and style of Kazakh public speaking and of its present state.</p>
        <p class="more"><a href="/books/">Books and teaching materials</a></p>
      </article>
    </div>
  </div>
</section>

<section class="contact-band" data-reveal aria-labelledby="contact-h">
  <div class="container contact-band-inner">
    <div>
      <h2 id="contact-h">Contact</h2>
      <p>Questions about the publications, research collaboration, teaching materials or an invitation to speak are welcome. Write by e-mail or arrange a meeting.</p>
    </div>
    <div class="contact-band-actions">
      <a class="contact-mail" href="mailto:${site.email}">${esc(site.email)}</a>
      <div class="hero-actions">
        ${bookingLink("Book a meeting", "btn btn-primary")}
        ${ext("NU research profile", profiles.nu.url, "btn btn-secondary")}
      </div>
    </div>
  </div>
</section>`;

  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    worksFor: { "@type": "CollegeOrUniversity", name: site.university, address: site.place },
    alumniOf: { "@type": "CollegeOrUniversity", name: "International Kazakh-Turkish University named after Khoja Akhmet Yassawi" },
    url: site.url + "/",
    sameAs: [profiles.nu.url, profiles.orcid.url, profiles.scopus.url, profiles.researchgate.url, profiles.academia.url],
    knowsAbout: ["Kazakh language", "Turkic languages", "Sociolinguistics", "Language contact", "Ethnolinguistics", "Teaching Kazakh as a second language"],
  };

  return { path: "/", title: "Home", body, jsonld };
}
