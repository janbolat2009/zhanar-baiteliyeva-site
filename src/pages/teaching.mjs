import { courses, mentoring, serviceGroups, development } from "../data/service.mjs";
import { esc } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { split, rows } from "../lib/components.mjs";

export function teaching() {
  const courseList = `<ul class="course-list">${courses
    .map((c) => `<li>${c.code ? `<span class="course-code">${esc(c.code)}</span>` : ""}<span class="course-title">${esc(c.title)}</span></li>`)
    .join("")}</ul>`;

  const groups = serviceGroups
    .map((g) => split(g.id, g.title, rows(g.items), { intro: `${g.items.length} entries` }))
    .join("");

  const jump = `
  <nav class="jump" aria-label="Sections on this page">
    <ul>
      <li><a href="#courses">Courses</a></li>
      <li><a href="#mentoring">Mentoring</a></li>
      ${serviceGroups.map((g) => `<li><a href="#${g.id}">${esc(g.title)}</a></li>`).join("")}
      <li><a href="#development">Professional development</a></li>
    </ul>
  </nav>`;

  const body = `
${pageHead({
  title: "Teaching & Academic Service",
  lede: "Courses taught at Nazarbayev University, mentoring, peer review, assessment work and the organization of academic events, grouped by kind of activity.",
  crumbs: jump,
})}
${split("courses", "Courses at Nazarbayev University", `${courseList}<p class="entry-note">The CV lists these courses under “Teaching activities at NU” without years. Course and digital materials she developed are on the <a href="/books/#digital">Books page</a>.</p>`)}
${split("mentoring", "Mentoring and student research", rows(mentoring), {
  intro: "Individual students are not named here.",
})}
${groups}
${split(
  "development",
  "Professional development",
  `<details class="long-list">
    <summary>Show all ${development.length} trainings, seminars and courses</summary>
    ${rows(development)}
  </details>`,
  { intro: "Trainings, seminars and courses attended, as listed in the CV, newest first." }
)}`;

  return {
    path: "/teaching/",
    title: "Teaching & Academic Service",
    description:
      "Courses taught at Nazarbayev University, peer review, textbook expertise, KAZTEST and language testing work, conference organization and professional development of Zhanar Baiteliyeva.",
    body,
  };
}
