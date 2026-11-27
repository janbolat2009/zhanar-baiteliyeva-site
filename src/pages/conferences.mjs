import { presentations, seminars, invited } from "../data/talks.mjs";
import { publications } from "../data/publications.mjs";
import { esc, ext, langAttr, normTitle } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";

const procByTitle = new Map(
  publications.filter((p) => p.type === "proceedings").map((p) => [normTitle(p.title), p])
);

function talk(t) {
  const proc = t.proc ? procByTitle.get(normTitle(t.title)) : null;
  const links = [
    ...(t.links || []).map(([l, u]) => `<li>${ext(l, u)}</li>`),
    proc ? `<li><a href="/publications/#${proc.id}">Published in proceedings</a></li>` : "",
  ].join("");
  return `
  <li class="talk">
    <p class="talk-date">${esc(t.date)}</p>
    <div class="talk-body">
      ${t.authors ? `<p class="talk-authors">${esc(t.authors)}</p>` : ""}
      <h4 class="talk-title"${langAttr(t.title)}>${esc(t.title)}</h4>
      ${t.event ? `<p class="talk-event">${esc(t.event)}</p>` : ""}
      ${t.where ? `<p class="talk-where">${esc(t.where)}</p>` : ""}
      ${links ? `<ul class="pub-links">${links}</ul>` : ""}
    </div>
  </li>`;
}

function byYear(items, idPrefix) {
  const years = [...new Set(items.map((i) => i.year))].sort((a, b) => b - a);
  return years
    .map((y, idx) => {
      const group = items.filter((i) => i.year === y);
      return `
    <details class="year-fold" data-fold${idx < 2 ? " open" : ""}>
      <summary><span class="fold-year">${y}</span><span class="fold-count">${group.length} ${group.length === 1 ? "item" : "items"}</span></summary>
      <ul class="talk-list" id="${idPrefix}-${y}">${group.map(talk).join("")}</ul>
    </details>`;
    })
    .join("");
}

export function conferences() {
  const body = `
${pageHead({
  title: "Conferences & Presentations",
  lede: `${presentations.length} conference presentations, ${seminars.length} seminars and workshops, and ${invited.length} invited appearances, with dates and places as in the CV. Papers printed in proceedings are listed under <a href="/publications/?type=proceedings">Publications</a>.`,
})}
<section class="section talks" aria-label="Talks by year">
  <div class="container talks-layout">
    <nav class="talks-nav" aria-label="On this page">
      <ul>
        <li><a href="#presentations">Conference presentations</a></li>
        <li><a href="#seminars">Seminars and workshops</a></li>
        <li><a href="#invited">Invited appearances</a></li>
      </ul>
      <div class="fold-controls">
        <button class="linklike" type="button" data-fold-all="open">Expand all years</button>
        <button class="linklike" type="button" data-fold-all="close">Collapse all years</button>
      </div>
    </nav>
    <div class="talks-main">
      <section id="presentations" aria-labelledby="presentations-h" data-reveal>
        <h2 id="presentations-h">Conference presentations</h2>
        ${byYear(presentations, "pres")}
      </section>
      <section id="seminars" aria-labelledby="seminars-h" data-reveal>
        <h2 id="seminars-h">Seminars and workshops</h2>
        ${byYear(seminars, "sem")}
      </section>
      <section id="invited" aria-labelledby="invited-h" data-reveal>
        <h2 id="invited-h">Invited appearances</h2>
        ${byYear(invited, "inv")}
      </section>
    </div>
  </div>
</section>`;

  return {
    path: "/conferences/",
    title: "Conferences & Presentations",
    description:
      "Conference presentations, seminars and workshops by Zhanar Baiteliyeva from 2012 to 2026: Astana, Almaty, Aktau, Baku, Seoul, Nagoya, Florence and other venues.",
    body,
  };
}
