import { media } from "../data/profile.mjs";
import { profiles } from "../data/site.mjs";
import { esc, ext } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";

export function mediaPage() {
  const items = media
    .map(
      (m) => `
    <li class="media-item">
      <p class="media-year">${m.year}</p>
      <div>
        <p class="media-kind">${esc(m.kind)}</p>
        <h2>${esc(m.title)}</h2>
        <p>${esc(m.text)}</p>
        ${m.links.length ? `<ul class="pub-links">${m.links.map(([l, u]) => `<li>${ext(l, u)}</li>`).join("")}</ul>` : ""}
      </div>
    </li>`
    )
    .join("");

  const profileLinks = ["nu", "orcid", "scopus", "researchgate", "academia"]
    .map((k) => `<li>${ext(profiles[k].label, profiles[k].url)}</li>`)
    .join("");

  const body = `
${pageHead({
  title: "News / Media",
  lede: "Talks, interviews and web publications that can be confirmed from the CV or from the linked pages. Nothing is listed without a source.",
})}
<section class="section" aria-label="Media items">
  <div class="container narrow-layout">
    <ol class="media-list">${items}</ol>
  </div>
</section>
<section class="section" aria-labelledby="elsewhere-h" data-reveal>
  <div class="container narrow-layout">
    <h2 id="elsewhere-h">Research profiles</h2>
    <p class="prose">Publication lists and metrics also appear on these platforms. Figures differ between platforms because each counts different sources.</p>
    <ul class="profile-links">${profileLinks}</ul>
  </div>
</section>`;

  return {
    path: "/media/",
    title: "News / Media",
    description:
      "Talks, interviews and web publications of Zhanar Baiteliyeva, including the 2015 conference paper on multilingualism in Kazakhstan on Academia.edu and a 2018 interview about online Kazakh resources.",
    body,
  };
}
