import { awards } from "../data/profile.mjs";
import { esc } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";

export function awardsPage() {
  const years = [...new Set(awards.map((a) => a.year))].sort((a, b) => b - a);
  const groups = years
    .map((y) => {
      const items = awards
        .filter((a) => a.year === y)
        .map(
          (a) => `
      <li class="award">
        <p class="award-date">${esc(a.date)}</p>
        <div>
          <h3>${esc(a.kind)}</h3>
          <p>${esc(a.text)}</p>
          <p class="award-issuer">${esc(a.issuer)}</p>
        </div>
      </li>`
        )
        .join("");
      return `
    <section class="year-group" aria-labelledby="a${y}" data-reveal>
      <h2 class="year-title" id="a${y}">${y}</h2>
      <ul class="award-list">${items}</ul>
    </section>`;
    })
    .join("");

  const body = `
${pageHead({
  title: "Awards & Honors",
  lede: `All ${awards.length} awards, certificates and letters of appreciation listed in the CV, newest first, with the date and the issuing organization as given there.`,
})}
<section class="section" aria-label="Awards by year">
  <div class="container narrow-layout">${groups}</div>
</section>`;

  return {
    path: "/awards/",
    title: "Awards & Honors",
    description: `Awards, certificates of honor and letters of appreciation received by Zhanar Baiteliyeva from Nazarbayev University, the Ministry of Education, Turksoy, KAZTEST and other organizations, 2003 to 2026.`,
    body,
  };
}
