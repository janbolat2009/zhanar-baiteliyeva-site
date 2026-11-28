import { media } from "../data/profile.mjs";
import { mediaKk } from "../data/i18n.mjs";
import { profiles } from "../data/site.mjs";
import { esc, ext, t } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";

export function mediaPage() {
  const items = media
    .map((m, i) => {
      const k = mediaKk[i] || {};
      return `
    <li class="media-card card" data-anim data-anim-from="${i % 2 ? "right" : "left"}">
      <div class="media-side"><span class="media-year">${m.year}</span><span class="media-kind">${t(m.kind, k.kind)}</span></div>
      <div class="media-main">
        <h2>${t(m.title, k.title)}</h2>
        <p>${t(m.text, k.text)}</p>
        ${m.links.length ? `<ul class="pub-links">${m.links.map(([l, u]) => `<li>${ext(l, u)}</li>`).join("")}</ul>` : ""}
      </div>
    </li>`;
    })
    .join("");

  const profileLinks = ["nu", "orcid", "scopus", "researchgate", "academia"]
    .map((k) => `<li>${ext(profiles[k].label, profiles[k].url)}</li>`)
    .join("");

  const body = `
${pageHead({
  title: "News / Media",
  titleKk: "Жаңалықтар / Медиа",
  lede: "Talks, interviews and web publications that can be confirmed from the CV or from the linked pages.",
  ledeKk: "CV немесе сілтемедегі беттер арқылы расталатын баяндамалар, сұхбаттар мен веб-жарияланымдар.",
})}
<section class="section tone-sand" aria-label="Media items">
  <div class="container"><ol class="media-list">${items}</ol></div>
</section>
<section class="section tone-teal" aria-labelledby="elsewhere-h" data-reveal>
  <div class="container">
    <header class="sec-head">
      <h2 id="elsewhere-h" class="sw sw-scroll">${t("Research profiles", "Ғылыми профильдер")}</h2>
      <p class="sec-intro">${t("Figures differ between platforms because each counts different sources.", "Платформалардағы көрсеткіштер әртүрлі, себебі әрқайсысы түрлі дереккөзді есептейді.")}</p>
    </header>
    <ul class="chip-links">${profileLinks}</ul>
  </div>
</section>`;

  return {
    path: "/media/",
    title: "News / Media",
    titleKk: "Жаңалықтар / Медиа",
    description: "Talks, interviews and web publications of Zhanar Baiteliyeva, including the 2023 roundtable at the National Museum of Kazakhstan and the 2015 conference paper on multilingualism in Kazakhstan.",
    body,
  };
}
