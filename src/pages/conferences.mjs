import { presentations, seminars, invited } from "../data/talks.mjs";
import { publications } from "../data/publications.mjs";
import { esc, ext, langAttr, normTitle, t } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { originalNote } from "../lib/components.mjs";

const procByTitle = new Map(publications.filter((p) => p.type === "proceedings").map((p) => [normTitle(p.title), p]));

function talk(x, i) {
  const proc = x.proc ? procByTitle.get(normTitle(x.title)) : null;
  const links = [
    ...(x.links || []).map(([l, u]) => `<li>${ext(l, u)}</li>`),
    proc ? `<li><a href="/publications/#${proc.id}">${t("Published in proceedings", "Материалдар жинағында жарияланған")}</a></li>` : "",
  ].join("");
  return `
  <li class="talk card" data-anim style="--i:${Math.min(i, 5)}">
    <div class="talk-date"><span>${esc(x.date)}</span>${x.where ? `<span class="talk-where">${esc(x.where)}</span>` : ""}</div>
    <div class="talk-body">
      ${x.authors ? `<p class="talk-authors">${esc(x.authors)}</p>` : ""}
      <h4 class="talk-title"${langAttr(x.title)}>${esc(x.title)}</h4>
      ${x.event ? `<p class="talk-event">${esc(x.event)}</p>` : ""}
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
      <summary><span class="fold-year">${y}</span><span class="fold-count">${group.length}</span></summary>
      <ul class="talk-list" id="${idPrefix}-${y}">${group.map(talk).join("")}</ul>
    </details>`;
    })
    .join("");
}

const block = (id, tone, en, kk, items, prefix) => `
<section class="section tone-${tone}" id="${id}" aria-labelledby="${id}-h" data-reveal>
  <div class="container">
    <header class="sec-head">
      <h2 id="${id}-h" class="sw sw-scroll">${t(en, kk)}</h2>
      <p class="sec-intro">${t(`${items.length} entries`, `${items.length} жазба`)}</p>
    </header>
    ${originalNote()}
    ${byYear(items, prefix)}
  </div>
</section>`;

export function conferences() {
  const body = `
${pageHead({
  title: "Conferences & Presentations",
  titleKk: "Конференциялар мен баяндамалар",
  lede: `${presentations.length} conference presentations, ${seminars.length} seminars and workshops, and ${invited.length} invited appearances, with dates and places as in the CV.`,
  ledeKk: `${presentations.length} конференция баяндамасы, ${seminars.length} семинар мен воркшоп және ${invited.length} шақырылған сөз сөйлеу; күні мен орны CV бойынша.`,
  crumbs: `<nav class="jump" aria-label="On this page"><ul>
    <li><a href="#presentations">${t("Conference presentations", "Конференция баяндамалары")}</a></li>
    <li><a href="#seminars">${t("Seminars and workshops", "Семинарлар мен воркшоптар")}</a></li>
    <li><a href="#invited">${t("Invited appearances", "Шақырылған сөз сөйлеулер")}</a></li>
    <li><button class="jump-btn" type="button" data-fold-all="open">${t("Expand all years", "Барлық жылдарды ашу")}</button></li>
  </ul></nav>`,
})}
${block("presentations", "ivory", "Conference presentations", "Конференция баяндамалары", presentations, "pres")}
${block("seminars", "sand", "Seminars and workshops", "Семинарлар мен воркшоптар", seminars, "sem")}
${block("invited", "ivory", "Invited appearances", "Шақырылған сөз сөйлеулер", invited, "inv")}`;

  return {
    path: "/conferences/",
    title: "Conferences & Presentations",
    titleKk: "Конференциялар мен баяндамалар",
    description: "Conference presentations, seminars and workshops by Zhanar Baiteliyeva from 2012 to 2026: Astana, Almaty, Aktau, Baku, Seoul, Nagoya, Florence and other venues.",
    body,
  };
}
