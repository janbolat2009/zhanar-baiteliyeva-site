import { themes } from "../data/site.mjs";
import { publications } from "../data/publications.mjs";
import { mainProject, grants, fieldwork } from "../data/service.mjs";
import { themesKk, projectKk } from "../data/i18n.mjs";
import { fieldworkKk, grantsKk, outputsKk, relatedKk, projectNoteKk, kkDate } from "../data/i18n-lists.mjs";
import { esc, t } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { split, rows } from "../lib/components.mjs";

export function research() {
  const themeCards = Object.entries(themes)
    .map(([k, th], i) => {
      const n = publications.filter((p) => (p.themes || []).includes(k)).length;
      return `
    <a class="theme-card" href="/publications/?theme=${k}" data-anim style="--i:${i}">
      <span class="theme-n">${String(i + 1).padStart(2, "0")}</span>
      <h3>${t(th.label, themesKk[k][0])}</h3>
      <p>${t(th.text, themesKk[k][1])}</p>
      <span class="theme-count">${t(`${n} publications`, `${n} жарияланым`)}</span>
    </a>`;
    })
    .join("");

  const team = mainProject.team
    .map((m, i) => `<li><span class="team-name">${esc(m.name)}</span><span class="team-role">${t(m.role, projectKk.roles[i])}</span></li>`)
    .join("");

  const project = `
    <div class="project-grid">
      <article class="feature-card feature-dark" data-anim data-anim-from="left">
        <p class="feature-k">${t("Aim", "Мақсаты")}</p>
        <p class="project-aim">${t(mainProject.aim, projectKk.aim)}</p>
        <dl class="fact-list on-dark">
          <div><dt>${t("Period", "Мерзімі")}</dt><dd>${t(`${mainProject.period} (${mainProject.status.toLowerCase()})`, `${projectKk.period} (${projectKk.status})`)}</dd></div>
          <div><dt>${t("Programme", "Бағдарлама")}</dt><dd>${t(mainProject.program, projectKk.program)}</dd></div>
          <div><dt>${t("Unit", "Бөлімше")}</dt><dd>${t(mainProject.unit, projectKk.unit)}</dd></div>
        </dl>
        <a class="feature-link" href="${esc(mainProject.portal)}" target="_blank" rel="noopener noreferrer">${t("Project page on the NU Research Portal", "NU Research Portal-дағы жоба беті")}</a>
      </article>
      <div class="project-side">
        <div class="card" data-anim data-anim-from="right">
          <h3 class="card-title">${t("Team", "Жоба тобы")}</h3>
          <ul class="team">${team}</ul>
        </div>
        <div class="card card-gold" data-anim data-anim-from="right" style="--i:1">
          <h3 class="card-title">${t("Activities the CV links to the project", "CV-де жобамен байланыстырылған іс-шаралар")}</h3>
          <ul class="plain-list">${mainProject.outputs.map((o, i) => `<li>${t(o, outputsKk[i])}</li>`).join("")}</ul>
          <h3 class="card-title">${t("Related publications on the same topic", "Осы тақырыптағы жарияланымдар")}</h3>
          <ul class="plain-list">${mainProject.related.map((o, i) => `<li>${t(o, relatedKk[i])}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
    <p class="entry-note">${t(mainProject.note, projectNoteKk)}</p>`;

  const grantTable = `
    <div class="card table-card" data-anim>
      <div class="table-wrap">
        <table class="grid-table">
          <caption class="sr-only">Grant and project activity listed in the CV</caption>
          <thead><tr><th scope="col">${t("Period", "Мерзімі")}</th><th scope="col">${t("Project", "Жоба")}</th><th scope="col">${t("Organization", "Ұйым")}</th><th scope="col">${t("Position", "Рөлі")}</th></tr></thead>
          <tbody>${grants
            .map(
              (g, i) => `
            <tr${g.main ? ' class="is-main"' : ""}>
              <td data-label="Period">${t(g.period, kkDate(g.period))}</td>
              <th scope="row" data-label="Project">${t(g.title, grantsKk[i].title)}</th>
              <td data-label="Organization">${t(g.org, grantsKk[i].org)}</td>
              <td data-label="Position">${t(g.role, grantsKk[i].role)}</td>
            </tr>`
            )
            .join("")}</tbody>
        </table>
      </div>
    </div>`;

  const body = `
${pageHead({
  title: "Research",
  titleKk: "Зерттеулер",
  lede: "Kazakh and Turkic linguistics, from ethnolinguistics and phraseology to the spoken Kazakh of multilingual youth and the teaching of the language.",
  ledeKk: "Қазақ және түркі тіл білімі: этнолингвистика мен фразеологиядан көптілді жастардың сөйлеу тілі мен қазақ тілін оқытуға дейін.",
})}
${split("themes", "Themes", `<div class="theme-grid">${themeCards}</div>`, {
  kk: "Тақырыптар",
  tone: "sand",
  intro: "Each publication is tagged by title and abstract. Open a theme to see its publications.",
  introKk: "Әр жарияланым атауы мен аңдатпасы бойынша белгіленген. Тақырыпты ашып, оның жарияланымдарын көріңіз.",
})}
${split("project", mainProject.title, project, { intro: "The NU research project, as recorded on the NU Research Portal.", introKk: "NU Research Portal-да тіркелген Назарбаев Университетінің ғылыми жобасы." })}
${split("grants", "Grants and project activity", grantTable, { kk: "Гранттар мен жобалар", tone: "paper", intro: "The grant table of the CV, in CV order.", introKk: "CV-дегі гранттар кестесі, сол ретпен." })}
${split("fieldwork", "Fieldwork, ethics approvals and corpora", `<div class="card">${rows(fieldwork, { kk: fieldworkKk })}</div>`, { kk: "Далалық зерттеулер, этикалық рұқсаттар және корпустар", tone: "sand" })}`;

  return {
    path: "/research/",
    title: "Research",
    titleKk: "Зерттеулер",
    description: "Research themes of Zhanar Baiteliyeva: youth speech and public speaking, multilingualism and language contact, ethnolinguistics, teaching Kazakh, and the Kazakh of Mongolia. The NU public speaking project 2021–2024.",
    body,
  };
}
