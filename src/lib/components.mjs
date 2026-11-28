import { esc, inline, langAttr, ext, heading, t, th } from "./html.mjs";
import { themes, typeLabels } from "../data/site.mjs";
import { themesKk, typeKk } from "../data/i18n.mjs";
import { kkDate } from "../data/i18n-lists.mjs";

export const groupOf = (type) =>
  ["book", "textbook", "course", "encyclopedia"].includes(type) ? "books" : type;

const languageOf = (p) => {
  if (p.altTitle) return t("Kazakh and English titles", "Қазақша және ағылшынша атаулары");
  return /[Ѐ-ӿ]/.test(p.title) ? t("Kazakh", "Қазақ тілі") : t("English", "Ағылшын тілі");
};

export const typeLabel = (type) => t(typeLabels[type], typeKk[type]);
export const themeLabel = (k) => t(themes[k].label, themesKk[k][0]);

// One bibliographic record, shown as a card.
export function pubItem(p, { heading: h = "h3", filterable = true, details = true, i = 0 } = {}) {
  const group = groupOf(p.type);
  const themeKeys = p.themes || [];
  const links = (p.links || []).map(([label, url]) => `<li>${ext(label, url)}</li>`).join("");
  const themeLinks = themeKeys.map((k) => `<a href="/publications/?theme=${k}">${themeLabel(k)}</a>`).join(", ");
  const rows = [
    [t("Type", "Түрі"), typeLabel(p.type)],
    [t("Year", "Жылы"), String(p.year)],
    [t("Language", "Тілі"), languageOf(p)],
    p.peer ? [t("Peer review", "Рецензия"), t("Marked as peer-reviewed in the CV", "CV-де рецензияланған деп белгіленген")] : null,
    themeKeys.length ? [t("Themes", "Тақырыптары"), themeLinks] : null,
    p.note ? [t("Note", "Ескерту"), esc(p.note)] : null,
  ]
    .filter(Boolean)
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("");
  const data = filterable
    ? ` data-group="${group}" data-year="${p.year}" data-themes="${themeKeys.join(" ")}" data-text="${esc(
        [p.authors, p.title, p.altTitle, p.ref].filter(Boolean).join(" ").toLowerCase()
      )}"`
    : "";
  const meta = filterable
    ? `${typeLabel(p.type)}${p.peer ? `<span class="pub-peer">${t("Peer-reviewed", "Рецензияланған")}</span>` : ""}`
    : p.peer
      ? `<span class="pub-peer">${t("Peer-reviewed", "Рецензияланған")}</span>`
      : "";
  return `
<li class="pub pub-${group}" id="${p.id}"${data} data-anim style="--i:${i}">
  <div class="pub-top">
    <span class="pub-year">${p.year}</span>
    <p class="pub-type">${meta}</p>
  </div>
  <p class="pub-authors">${esc(p.authors)}</p>
  <${h} class="pub-title"${langAttr(p.title)}>${esc(p.title)}</${h}>
  ${p.altTitle ? `<p class="pub-alt"${langAttr(p.altTitle)}>${esc(p.altTitle)}</p>` : ""}
  <p class="pub-ref">${inline(p.ref)}</p>
  ${links ? `<ul class="pub-links" aria-label="Links">${links}</ul>` : ""}
  ${details ? `<details class="pub-more"><summary>${t("Details", "Толығырақ")}</summary><dl>${rows}</dl></details>` : ""}
</li>`;
}

// Date and text rows (service, development, fieldwork). Text stays as in the CV.
export function rows(items, { link = true, kk = null } = {}) {
  return `<ul class="rows">${items
    .map(
      (it, i) => `
  <li class="row" data-anim style="--i:${Math.min(i, 8)}">
    <p class="row-date">${t(it.date, kkDate(it.date))}</p>
    <div class="row-body"><p>${th(inline(it.text), kk && kk[i] ? esc(kk[i]) : null)}${link && it.link ? ` ${ext(it.link[0], it.link[1])}` : ""}</p></div>
  </li>`
    )
    .join("")}</ul>`;
}

// A full-width section with its own background tone and a heading row.
// tone: "ivory" | "sand" | "teal" | "paper"
export function split(id, title, content, { intro = "", introKk = null, kk = null, tone = "ivory", note = "" } = {}) {
  return `
<section class="section tone-${tone}" id="${id}" aria-labelledby="${id}-h" data-reveal>
  <div class="container">
    <header class="sec-head">
      ${heading("h2", title, { id: `${id}-h`, kk })}
      ${intro ? `<p class="sec-intro">${th(intro, introKk)}</p>` : ""}
    </header>
    <div class="sec-body">${content}</div>
    ${note}
  </div>
</section>`;
}

// Notice shown in Kazakh above lists kept in the CV's original language.
export const originalNote = (text = "Бұл бөлімдегі жазбалар CV-дегі түпнұсқа тілінде (ағылшынша) берілген.") =>
  `<p class="orig-note" data-l="kk" lang="kk">${text}</p>`;

export const card = (inner, cls = "") => `<div class="card${cls ? ` ${cls}` : ""}" data-anim>${inner}</div>`;
