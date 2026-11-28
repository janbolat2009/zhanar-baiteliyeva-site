import { awards } from "../data/profile.mjs";
import { awardKindKk } from "../data/i18n.mjs";
import { awardsKk, kkDate } from "../data/i18n-lists.mjs";
import { esc, t } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";

export function awardsPage() {
  const years = [...new Set(awards.map((a) => a.year))].sort((a, b) => b - a);
  const groups = years
    .map((y, gi) => {
      const items = awards
        .filter((a) => a.year === y)
        .map(
          (a, i) => `
      <li class="award card" data-anim style="--i:${Math.min(i, 5)}">
        <span class="award-kind">${t(a.kind, awardKindKk[a.kind])}</span>
        <p class="award-date">${t(a.date, kkDate(a.date))}</p>
        <p class="award-text">${t(a.text, awardsKk[awards.indexOf(a)].text)}</p>
        <p class="award-issuer">${t(a.issuer, awardsKk[awards.indexOf(a)].issuer)}</p>
      </li>`
        )
        .join("");
      return `
    <section class="award-year" aria-labelledby="a${y}">
      <h2 class="year-title" id="a${y}" data-anim>${y}</h2>
      <ul class="award-grid">${items}</ul>
    </section>`;
    })
    .join("");

  const body = `
${pageHead({
  title: "Awards & Honors",
  titleKk: "Марапаттар мен алғыс хаттар",
  lede: `All ${awards.length} awards, certificates and letters of appreciation listed in the CV, newest first.`,
  ledeKk: `CV-дегі барлық ${awards.length} марапат, грамота мен алғыс хат, соңғысынан бастап.`,
})}
<section class="section tone-sand" aria-label="Awards by year">
  <div class="container">${groups}</div>
</section>`;

  return {
    path: "/awards/",
    title: "Awards & Honors",
    titleKk: "Марапаттар мен алғыс хаттар",
    description: "Awards, certificates of honor and letters of appreciation received by Zhanar Baiteliyeva from Nazarbayev University, the Ministry of Education, Turksoy, KAZTEST and other organizations, 2003 to 2026.",
    body,
  };
}
