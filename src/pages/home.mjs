import { site, profiles, themes } from "../data/site.mjs";
import { publications, articles } from "../data/publications.mjs";
import { mainProject } from "../data/service.mjs";
import { esc, ext } from "../lib/html.mjs";
import { bookingLink } from "../lib/layout.mjs";
import { pubItem, split } from "../lib/components.mjs";

const LETTERS = [
  ["Ә", "ә"], ["Ғ", "ғ"], ["Қ", "қ"], ["Ң", "ң"], ["Ө", "ө"],
  ["Ұ", "ұ"], ["Ү", "ү"], ["Һ", "һ"], ["І", "і"],
];

const countFor = (key) => publications.filter((p) => (p.themes || []).includes(key)).length;

export function home() {
  const featuredThemes = ["youth", "multi", "ethno", "teach", "mongolia"];
  const themeRows = featuredThemes
    .map(
      (k) => `
    <li class="theme-row">
      <div>
        <h3>${esc(themes[k].label)}</h3>
        <p>${esc(themes[k].text)}</p>
      </div>
      <a class="theme-count" href="/publications/?theme=${k}">${countFor(k)} publications<span class="sr-only"> on ${esc(themes[k].label)}</span></a>
    </li>`
    )
    .join("");

  const recent = articles.filter((a) => a.year >= 2024).map((a) => publications.find((p) => p.title === a.title && p.year === a.year));
  const recentHtml = recent.map((p) => pubItem(p, { filterable: false })).join("");
  const monograph = publications.find((p) => p.type === "book");

  const body = `
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <h1 class="hero-name"><span>Zhanar</span> <span>Baiteliyeva</span></h1>
      <p class="hero-role">${esc(site.jobTitle)}, ${esc(site.department)}<br>${esc(site.school)}, ${esc(site.university)}, ${esc(site.place)}</p>
      <p class="hero-lede">Zhanar Baiteliyeva studies Kazakh and Turkic linguistics. Her work looks at the spoken Kazakh of multilingual youth, language contact and multilingualism, ethnolinguistics, and the teaching of Kazakh at university level. She holds the degree of Candidate of Philological Sciences in Turkic Languages.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="/publications/">Explore publications</a>
        <a class="btn btn-secondary" href="/about/">About</a>
        ${bookingLink("Book a meeting", "btn btn-secondary")}
      </div>
    </div>
    <figure class="hero-portrait">
      <div class="portrait-frame">
        <img src="/assets/img/portrait.jpg" width="324" height="392" alt="Portrait of Zhanar Baiteliyeva" fetchpriority="high">
      </div>
    </figure>
  </div>
</section>

<section class="letters" aria-label="The nine additional letters of the Kazakh Cyrillic alphabet">
  <div class="container">
    <div class="letters-row" role="img" aria-label="Ә ә, Ғ ғ, Қ қ, Ң ң, Ө ө, Ұ ұ, Ү ү, Һ һ, І і" lang="kk">
      ${LETTERS.map(([u, l], i) => `<span class="letter" style="--i:${i}" aria-hidden="true">${u}${l}</span>`).join("")}
    </div>
    <p class="letters-caption">The nine letters that Kazakh adds to the Russian Cyrillic alphabet.</p>
  </div>
</section>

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
