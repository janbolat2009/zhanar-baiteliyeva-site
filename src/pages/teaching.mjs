import { courses, mentoring, serviceGroups, development } from "../data/service.mjs";
import { coursesKk, serviceTitleKk } from "../data/i18n.mjs";
import { serviceKk, mentoringKk, developmentKk } from "../data/i18n-lists.mjs";
import { esc, t } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { split, rows } from "../lib/components.mjs";

export function teaching() {
  const courseCards = `<div class="course-grid">${courses
    .map(
      (c, i) => `
    <div class="course-card" data-anim style="--i:${Math.min(i, 9)}">
      <span class="course-code">${c.code ? esc(c.code) : "NU"}</span>
      <span class="course-title">${t(c.title, coursesKk[c.title])}</span>
    </div>`
    )
    .join("")}</div>
    <p class="entry-note">${t(
      "The CV lists these courses without years. Course and digital materials are on the Books page.",
      "CV-де бұл курстар жылдарсыз көрсетілген. Курстық және цифрлық материалдар «Кітаптар» бетінде."
    )} <a href="/books/#digital">${t("Open", "Ашу")}</a></p>`;

  const tones = ["ivory", "sand"];
  const groups = serviceGroups
    .map((g, i) =>
      split(g.id, g.title, `<div class="card">${rows(g.items, { kk: serviceKk[g.id] })}</div>`, {
        kk: serviceTitleKk[g.id],
        tone: tones[(i + 1) % 2],
        intro: `${g.items.length} entries`,
        introKk: `${g.items.length} жазба`,
      })
    )
    .join("");

  const jump = `
  <nav class="jump" aria-label="Sections on this page">
    <ul>
      <li><a href="#courses">${t("Courses", "Курстар")}</a></li>
      <li><a href="#mentoring">${t("Mentoring", "Тәлімгерлік")}</a></li>
      ${serviceGroups.map((g) => `<li><a href="#${g.id}">${t(g.title, serviceTitleKk[g.id])}</a></li>`).join("")}
      <li><a href="#development">${t("Professional development", "Біліктілікті арттыру")}</a></li>
    </ul>
  </nav>`;

  const body = `
${pageHead({
  title: "Teaching & Academic Service",
  titleKk: "Оқыту және академиялық қызмет",
  lede: "Courses taught at Nazarbayev University, mentoring, peer review, assessment work and the organization of academic events.",
  ledeKk: "Назарбаев Университетіндегі курстар, тәлімгерлік, рецензиялау, тілдік бағалау және ғылыми іс-шараларды ұйымдастыру.",
  crumbs: jump,
})}
${split("courses", "Courses at Nazarbayev University", courseCards, { kk: "Назарбаев Университетіндегі курстар", tone: "teal" })}
${split("mentoring", "Mentoring and student research", `<div class="card">${rows(mentoring, { kk: mentoringKk })}</div>`, {
  kk: "Тәлімгерлік және студенттік зерттеулер",
  intro: "Individual students are not named here.",
  introKk: "Студенттердің аты-жөні көрсетілмейді.",
})}
${groups}
${split(
  "development",
  "Professional development",
  `<details class="long-list card"><summary>${t(`Show all ${development.length} trainings, seminars and courses`, `Барлық ${development.length} тренинг, семинар мен курсты көрсету`)}</summary>${rows(development, { kk: developmentKk })}</details>`,
  { kk: "Біліктілікті арттыру", tone: "paper", intro: "Trainings, seminars and courses attended, newest first.", introKk: "Қатысқан тренингтер, семинарлар мен курстар, соңғысынан бастап." }
)}`;

  return {
    path: "/teaching/",
    title: "Teaching & Academic Service",
    titleKk: "Оқыту және академиялық қызмет",
    description: "Courses taught at Nazarbayev University, peer review, textbook expertise, KAZTEST and language testing work, conference organization and professional development of Zhanar Baiteliyeva.",
    body,
  };
}
