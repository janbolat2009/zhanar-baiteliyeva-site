import { site, profiles, themes } from "../data/site.mjs";
import { publications, articles } from "../data/publications.mjs";
import { mainProject } from "../data/service.mjs";
import { kk, themesKk, projectKk, reelKk } from "../data/i18n.mjs";
import { esc, ext, words, heading, plural, t } from "../lib/html.mjs";
import { bookingLink, asset } from "../lib/layout.mjs";
import { pubItem, split, groupOf } from "../lib/components.mjs";

const countFor = (key) => publications.filter((p) => (p.themes || []).includes(key)).length;
const nKk = (n, word) => `${n} ${word}`; // Kazakh nouns stay singular after numerals

// Publications per year, split by kind.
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
  const en = (c) =>
    `${c.y}: ${plural(c.total, "publication", "publications")} (${[
      c.art && plural(c.art, "journal article", "journal articles"),
      c.proc && plural(c.proc, "conference paper", "conference papers"),
      c.book && plural(c.book, "book or teaching material", "books or teaching materials"),
    ].filter(Boolean).join(", ")})`;
  const kz = (c) =>
    `${c.y}: ${nKk(c.total, "жарияланым")} (${[
      c.art && nKk(c.art, "журнал мақаласы"),
      c.proc && nKk(c.proc, "конференция материалы"),
      c.book && nKk(c.book, "кітап немесе оқу құралы"),
    ].filter(Boolean).join(", ")})`;

  const items = cols
    .map((c, i) => {
      const label = c.y % 5 === 0 ? `<span class="ry-label">${c.y}</span>` : "";
      if (!c.total) return `<li class="ry is-empty" style="--i:${i}"><span class="stack" aria-hidden="true"></span>${label}</li>`;
      return `
      <li class="ry" style="--i:${i};--h:${(c.total / max).toFixed(3)}">
        <a href="/publications/?year=${c.y}" data-readout-en="${esc(en(c))}" data-readout-kk="${esc(kz(c))}" aria-label="${esc(en(c))}">
          <span class="stack" aria-hidden="true">${c.book ? `<i class="s-book" style="flex-grow:${c.book}"></i>` : ""}${c.proc ? `<i class="s-proc" style="flex-grow:${c.proc}"></i>` : ""}${c.art ? `<i class="s-art" style="flex-grow:${c.art}"></i>` : ""}</span>${label}
        </a>
      </li>`;
    })
    .join("");

  return `
<section class="rhythm" data-inview aria-labelledby="rhythm-h">
  <div class="container">
    <div class="rhythm-head">
      ${heading("h2", `${publications.length} publications, ${first} to ${last}`, { id: "rhythm-h", kk: `${first}–${last} жылдардағы ${publications.length} жарияланым` })}
      <p class="rhythm-readout" data-readout-out aria-live="polite">${t("Point at a year, or tap it, to open that year’s publications.", "Сол жылдың жарияланымдарын ашу үшін бағанды нұсқаңыз немесе басыңыз.")}</p>
    </div>
    <div class="rhythm-scroll" data-rhythm-scroll tabindex="0" role="group" aria-label="Publications per year">
      <ol class="rhythm-chart" style="--n:${cols.length}" data-rhythm>${items}</ol>
    </div>
    <ul class="legend legend-dark" aria-label="Colour key">
      <li><i class="k-art"></i>${t("Journal articles", "Журнал мақалалары")}</li>
      <li><i class="k-proc"></i>${t("Conference papers", "Конференция материалдары")}</li>
      <li><i class="k-book"></i>${t("Books and teaching materials", "Кітаптар мен оқу құралдары")}</li>
    </ul>
  </div>
</section>`;
}

export function home() {
  const byGroup = (g) => publications.filter((p) => groupOf(p.type) === g).length;
  const stats = [
    [publications.length, t("publications in the CV", "CV-дегі жарияланым")],
    [byGroup("article"), t("journal articles", "журнал мақаласы")],
    [byGroup("proceedings"), t("conference papers", "конференция материалы")],
    [2012, t("at Nazarbayev University since", "жылдан бері Назарбаев Университетінде")],
  ];
  const statCards = stats
    .map(
      ([n, label], i) => `
    <div class="stat" data-anim style="--i:${i}">
      <span class="stat-n" data-count="${n}">${n}</span>
      <span class="stat-l">${label}</span>
    </div>`
    )
    .join("");

  const featuredThemes = ["youth", "multi", "ethno", "teach", "mongolia", "myth"];
  const themeCards = featuredThemes
    .map(
      (k, i) => `
    <a class="theme-card" href="/publications/?theme=${k}" data-anim style="--i:${i}">
      <span class="theme-n">${String(i + 1).padStart(2, "0")}</span>
      <h3>${t(themes[k].label, themesKk[k][0])}</h3>
      <p>${t(themes[k].text, themesKk[k][1])}</p>
      <span class="theme-count">${t(`${countFor(k)} publications`, `${countFor(k)} жарияланым`)}</span>
    </a>`
    )
    .join("");

  const recent = articles
    .filter((a) => a.year >= 2024)
    .map((a) => publications.find((p) => p.title === a.title && p.year === a.year));
  const recentHtml = recent.map((p, i) => pubItem(p, { filterable: false, details: false, i })).join("");
  const monograph = publications.find((p) => p.type === "book");

  const body = `
<section class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <div class="container hero-grid">
    <div class="hero-copy">
      <h1 class="hero-name sw sw-load">
        <span data-l="en"><span class="line">${words("Zhanar", 0)}</span><span class="line">${words("Baiteliyeva", 1)}</span></span>
        <span data-l="kk" lang="kk"><span class="line">${words(kk.nameLines[0], 0)}</span><span class="line">${words(kk.nameLines[1], 1)}</span></span>
      </h1>
      <p class="hero-role" data-hero style="--d:.5s">
        <strong>${t(site.jobTitle, kk.jobTitle)}</strong>
        <span>${t(site.department, kk.department)}</span>
        <span>${t(`${site.school}, ${site.university}`, `${kk.school}, ${kk.university}`)}</span>
        <span>${t(site.place, kk.place)}</span>
      </p>
      <p class="hero-lede" data-hero style="--d:.65s">${t(
        "Zhanar Baiteliyeva studies Kazakh and Turkic linguistics. Her work looks at the spoken Kazakh of multilingual youth, language contact and multilingualism, ethnolinguistics, and the teaching of Kazakh at university level.",
        "Жанар Байтелиева қазақ және түркі тіл білімін зерттейді. Оның еңбектері көптілді жастардың қазақша сөйлеу тіліне, тілдік контактілер мен көптілділікке, этнолингвистикаға және жоғары оқу орнында қазақ тілін оқытуға арналған."
      )}</p>
      <div class="hero-actions" data-hero style="--d:.8s">
        <a class="btn btn-primary" href="/publications/">${t("Explore publications", "Жарияланымдарды қарау")}</a>
        <a class="btn btn-secondary" href="/about/">${t("About", "Туралы")}</a>
        ${bookingLink(t("Book a meeting", "Кездесуге жазылу"), "btn btn-secondary")}
      </div>
    </div>
    <figure class="hero-portrait">
      <div class="portrait-frame" data-parallax>
        <div class="portrait-img"><img src="${asset("img/portrait.jpg")}" width="580" height="580" alt="Portrait of Zhanar Baiteliyeva" fetchpriority="high"></div>
        <div class="portrait-badge">
          <div class="badge-in" data-hero style="--d:1.2s">
            <span class="badge-k">${t("Candidate of Philological Sciences", "Филология ғылымдарының кандидаты")}</span>
            <span class="badge-v">${t("Turkic Languages, 2008", "Түркі тілдері, 2008")}</span>
          </div>
        </div>
      </div>
    </figure>
  </div>
</section>

<section class="stats-band" data-reveal aria-label="Key figures">
  <div class="container stats-grid">${statCards}</div>
</section>

${rhythm()}

${split(
  "research",
  "Research themes",
  `<div class="theme-grid">${themeCards}</div>
   <p class="more"><a href="/research/">${t("All research themes and the NU project", "Барлық зерттеу тақырыптары және NU жобасы")}</a></p>`,
  {
    kk: "Зерттеу тақырыптары",
    tone: "sand",
    intro: "From the ethnolinguistics of the horse in Kazakh culture, the subject of her candidate research, to how multilingual young people speak Kazakh today.",
    introKk: "Кандидаттық зерттеуінің тақырыбы болған қазақ мәдениетіндегі жылқы этнолингвистикасынан бастап, көптілді жастардың бүгінгі қазақша сөйлеуіне дейін.",
  }
)}

${split(
  "recent",
  "Recent publications",
  `<ol class="pub-grid">${recentHtml}</ol>
   <p class="more"><a href="/publications/">${t(`All ${publications.length} publications, with filters`, `Барлық ${publications.length} жарияланым, сүзгілерімен`)}</a></p>`,
  { kk: "Соңғы жарияланымдар", intro: "Journal articles from 2024 onward.", introKk: "2024 жылдан бергі журнал мақалалары." }
)}

<section class="section tone-ivory featured" data-reveal aria-label="Project and monograph">
  <div class="container featured-grid">
    <article class="feature-card feature-dark" data-anim data-anim-from="left">
      <p class="feature-k">${t("NU research project", "NU ғылыми жобасы")}</p>
      <h3>${esc(mainProject.title)}</h3>
      <p class="feature-meta">${t(mainProject.period, projectKk.period)}</p>
      <p>${t(mainProject.aim, projectKk.aim)}</p>
      <a class="feature-link" href="/research/#project">${t("Project team and outputs", "Жоба тобы мен нәтижелері")}</a>
    </article>
    <article class="feature-card feature-gold" data-anim data-anim-from="right">
      <p class="feature-k">${t("Monograph, 2023", "Монография, 2023")}</p>
      <h3 lang="kk">${esc(monograph.altTitle)}</h3>
      <p class="feature-meta">${t("With Kuralai Kuderinova, Astana", "Қ. Күдеринова бірге, Астана")}</p>
      <p>${t(
        `Listed in the CV as “${monograph.title}”. The KazNEB catalogue describes the national character, norms, structure and style of Kazakh public speaking and its present state.`,
        "Монографияда қазақ шаршысөзінің ұлттық ерекшелігі, сипаты, қазіргі жай-күйі, нормалары, құрылымы мен стилі баяндалады (KazNEB каталогы бойынша)."
      )}</p>
      <a class="feature-link" href="/books/">${t("Books and teaching materials", "Кітаптар мен оқу құралдары")}</a>
    </article>
  </div>
</section>

<section class="section tone-paper spotlight" data-reveal aria-labelledby="spot-h">
  <div class="container spotlight-grid">
    <div class="spot-date" data-anim data-anim-from="left">
      <span class="spot-day">24</span>
      <span class="spot-month">${t("November 2023", "Қараша 2023")}</span>
      <span class="spot-place">${t("National Museum of Kazakhstan", "ҚР Ұлттық музейі")}</span>
    </div>
    <div class="spot-body" data-anim data-anim-from="right">
      <p class="feature-k">${t("In the media", "Медиада")}</p>
      ${heading("h2", "Roundtable «Ғылымда өшпес із қалдырған»", { id: "spot-h", kk: reelKk.title })}
      <p>${t(
        "A memorial roundtable for the 55th anniversary of the ethnographer and publicist Serikbol Kondybay. According to the museum’s post, Zhanar Baiteliyeva spoke about research on the scholar’s legacy and about the interest in mythology among students of different majors.",
        reelKk.text
      )}</p>
      <div class="hero-actions">
        ${ext("Watch the reel", "https://www.instagram.com/reel/C0G2O58L5kj/", "btn btn-secondary")}
        <a class="btn btn-ghost" href="/media/">${t("All media", "Барлық медиа")}</a>
      </div>
    </div>
  </div>
</section>

<section class="contact-band" data-reveal aria-labelledby="contact-h">
  <div class="container contact-band-inner">
    <div data-anim data-anim-from="left">
      ${heading("h2", "Let’s talk", { id: "contact-h", kk: "Байланыс" })}
      <p>${t(
        "Questions about the publications, research collaboration, teaching materials or an invitation to speak are welcome.",
        "Жарияланымдар, ғылыми ынтымақтастық, оқу құралдары туралы сұрақтар мен баяндамаға шақырулар қабылданады."
      )}</p>
    </div>
    <div class="contact-band-actions" data-anim data-anim-from="right">
      <a class="contact-mail" href="mailto:${site.email}">${esc(site.email)}</a>
      <div class="hero-actions">
        ${bookingLink(t("Book a meeting", "Кездесуге жазылу"), "btn btn-light")}
        ${ext("NU research profile", profiles.nu.url, "btn btn-outline-light")}
      </div>
    </div>
  </div>
</section>`;

  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: kk.name,
    jobTitle: site.jobTitle,
    worksFor: { "@type": "CollegeOrUniversity", name: site.university, address: site.place },
    alumniOf: { "@type": "CollegeOrUniversity", name: "International Kazakh-Turkish University named after Khoja Akhmet Yassawi" },
    url: site.url + "/",
    sameAs: [profiles.nu.url, profiles.orcid.url, profiles.scopus.url, profiles.researchgate.url, profiles.academia.url],
    knowsAbout: ["Kazakh language", "Turkic languages", "Sociolinguistics", "Language contact", "Ethnolinguistics", "Teaching Kazakh as a second language"],
  };

  return { path: "/", title: "Home", titleKk: "Басты бет", body, jsonld };
}
