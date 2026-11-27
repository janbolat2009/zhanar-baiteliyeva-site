import { themes } from "../data/site.mjs";
import { publications } from "../data/publications.mjs";
import { mainProject, grants, fieldwork } from "../data/service.mjs";
import { esc, ext } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { split, rows } from "../lib/components.mjs";

export function research() {
  const themeBlocks = Object.entries(themes)
    .map(([k, t], i) => {
      const n = publications.filter((p) => (p.themes || []).includes(k)).length;
      return `
    <li class="theme-row" style="--i:${i}">
      <div>
        <h3>${esc(t.label)}</h3>
        <p>${esc(t.text)}</p>
      </div>
      <a class="theme-count" href="/publications/?theme=${k}">${n} publications<span class="sr-only"> on ${esc(t.label)}</span></a>
    </li>`;
    })
    .join("");

  const team = `<ul class="team">${mainProject.team
    .map((m) => `<li><span class="team-name">${esc(m.name)}</span><span class="team-role">${esc(m.role)}</span></li>`)
    .join("")}</ul>`;

  const project = `
    <dl class="facts">
      <div><dt>Period</dt><dd>${esc(mainProject.period)} (${esc(mainProject.status.toLowerCase())})</dd></div>
      <div><dt>Programme</dt><dd>${esc(mainProject.program)}</dd></div>
      <div><dt>Unit</dt><dd>${esc(mainProject.unit)}</dd></div>
    </dl>
    <h3 class="sub">Team</h3>
    ${team}
    <h3 class="sub">Aim</h3>
    <p class="prose">${esc(mainProject.aim)}</p>
    <h3 class="sub">Activities the CV links to the project</h3>
    <ul class="plain-list">${mainProject.outputs.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
    <h3 class="sub">Related publications on the same topic</h3>
    <p class="entry-note">Same subject and co-authors; the CV does not describe them as project outputs.</p>
    <ul class="plain-list">${mainProject.related.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
    <p class="entry-note">${esc(mainProject.note)}</p>
    <p class="more">${ext("Project page on the NU Research Portal", mainProject.portal)}</p>`;

  const grantTable = `
    <div class="table-wrap">
      <table class="grid-table">
        <caption class="sr-only">Grant and project activity listed in the CV</caption>
        <thead><tr><th scope="col">Period</th><th scope="col">Project</th><th scope="col">Organization</th><th scope="col">Position</th></tr></thead>
        <tbody>${grants
          .map(
            (g) => `
          <tr${g.main ? ' class="is-main"' : ""}>
            <td data-label="Period">${esc(g.period)}</td>
            <th scope="row" data-label="Project">${esc(g.title)}</th>
            <td data-label="Organization">${esc(g.org)}</td>
            <td data-label="Position">${esc(g.role)}</td>
          </tr>`
          )
          .join("")}</tbody>
      </table>
    </div>`;

  const body = `
${pageHead({
  title: "Research",
  lede: "Kazakh and Turkic linguistics, from ethnolinguistics and phraseology to the spoken Kazakh of multilingual youth and the teaching of the language.",
})}
${split("themes", "Themes", `<ul class="theme-list">${themeBlocks}</ul>`, {
  intro: "Each publication is tagged by title and abstract. Counts include articles, proceedings and books.",
})}
${split("project", mainProject.title, project, { intro: "The research project at Nazarbayev University, as recorded on the NU Research Portal." })}
${split("grants", "Grants and project activity", grantTable, { intro: "The grant table of the CV, in CV order." })}
${split("fieldwork", "Fieldwork, ethics approvals and corpora", rows(fieldwork))}`;

  return {
    path: "/research/",
    title: "Research",
    description:
      "Research themes of Zhanar Baiteliyeva: youth speech and public speaking, multilingualism and language contact, ethnolinguistics, teaching Kazakh, and the Kazakh of Mongolia. The NU public speaking project 2021–2024.",
    body,
  };
}
