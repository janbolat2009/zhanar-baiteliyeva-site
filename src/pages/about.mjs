import { site, profiles, themes } from "../data/site.mjs";
import { education, employment } from "../data/profile.mjs";
import { esc, ext } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { split } from "../lib/components.mjs";

export function about() {
  const bio = `
    <p class="prose">Zhanar Baiteliyeva is Assistant Professor in the Department of Kazakh Language and Turkic Studies at Nazarbayev University in Astana, where she has taught since January 2012. She holds a BA in Kazakh Language and Literature (1997) and the degree of Candidate of Philological Sciences with a specialization in Turkic Languages (2008), both from the International Kazakh-Turkish University named after Khoja Akhmet Yassawi.</p>
    <p class="prose">Her earlier publications, from 2004 to about 2014, concern Kazakh ethnolinguistics and phraseology, above all the language of the horse in Kazakh culture, together with comparative notes on Kazakh and Turkish. Later work turns to sociolinguistics: language contact and multilingualism in Kazakhstan, the speech of Kazakh youth, the Kazakh national speech culture, and the Kazakh of the Bayan-Ölgii region of Mongolia.</p>
    <p class="prose">At Nazarbayev University she teaches Kazakh from basic to academic level and courses on language and ethnicity, Kazakh mythology and professional academic communication. With colleagues she carried out the project “Public speaking in Kazakh and ways to improve students’ elocution” and co-authored the monograph <span lang="kk">«Қазақ шаршысөзі және жастар тілі»</span> (2023). She also co-wrote the NU textbooks Kazakh B1 and Kazakh B2.2, and works as an expert for KAZTEST and for the Republican Center for Evaluation of the Content of Scientific and Practical Education.</p>`;

  const edu = `<ul class="entries">${education
    .map(
      (e) => `
    <li class="entry">
      <p class="entry-when">${esc(e.year)}</p>
      <div>
        <h3>${esc(e.title)}</h3>
        <p>${esc(e.org)}</p>
        ${e.note ? `<p class="entry-note">${esc(e.note)}</p>` : ""}
      </div>
    </li>`
    )
    .join("")}</ul>`;

  const career = `<ol class="timeline">${employment
    .map(
      (j, i) => `
    <li class="timeline-item${i === 0 ? " is-current" : ""}" style="--i:${i}">
      <p class="timeline-when">${esc(j.period)}</p>
      <div>
        <h3>${esc(j.role)}</h3>
        <p>${esc(j.org)}</p>
        <p class="timeline-place">${esc(j.place)}</p>
      </div>
    </li>`
    )
    .join("")}</ol>`;

  const themeList = `<ul class="plain-list">${Object.entries(themes)
    .map(([k, t]) => `<li><a href="/publications/?theme=${k}">${esc(t.label)}</a></li>`)
    .join("")}</ul>
    <p class="more"><a href="/research/">Research themes in detail</a></p>`;

  const metrics = `
    <dl class="facts">
      <div><dt>Scopus h-index</dt><dd>1, as of August 2026. Source: the 2026 CV.</dd></div>
      <div><dt>NU Research Portal</dt><dd>h-index 1 and 1 citation, calculated from Scopus citations of publications held in the portal. Checked 27 November 2026. Platform figures are reported separately and are not combined.</dd></div>
    </dl>
    <ul class="profile-links">
      <li>${ext("Nazarbayev University research profile", profiles.nu.url)}</li>
      <li>${ext("ORCID 0000-0002-8906-5876", profiles.orcid.url)}</li>
      <li>${ext("Scopus author profile", profiles.scopus.url)}</li>
      <li>${ext("ResearchGate", profiles.researchgate.url)}</li>
      <li>${ext("Academia.edu", profiles.academia.url)}</li>
    </ul>`;

  const body = `
${pageHead({
  title: "About",
  lede: `${esc(site.jobTitle)} in Kazakh and Turkic linguistics at ${esc(site.university)}, Astana.`,
})}
${split("biography", "Academic biography", bio)}
${split("education", "Education", edu)}
${split("career", "Professional path", career, { intro: "Positions and dates as listed in the CV." })}
${split("themes", "Research themes", themeList)}
${split("metrics", "Profiles and metrics", metrics)}`;

  return {
    path: "/about/",
    title: "About",
    description:
      "Academic biography of Zhanar Baiteliyeva: education, professional path from 1998 to the present, research themes and profiles. Assistant Professor at Nazarbayev University.",
    body,
  };
}
