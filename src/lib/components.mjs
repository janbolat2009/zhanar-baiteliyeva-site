import { esc, inline, langAttr, ext, heading } from "./html.mjs";
import { themes, typeLabels } from "../data/site.mjs";

export const groupOf = (type) =>
  ["book", "textbook", "course", "encyclopedia"].includes(type) ? "books" : type;

const languageOf = (p) => {
  const kk = /[Ѐ-ӿ]/.test(p.title);
  if (p.altTitle) return "Kazakh and English titles";
  return kk ? "Kazakh" : "English";
};

// One bibliographic record. Used by the Publications page, the home page and the Books page.
export function pubItem(p, { heading = "h3", filterable = true, details = true } = {}) {
  const group = groupOf(p.type);
  const themeKeys = p.themes || [];
  const links = (p.links || [])
    .map(([label, url]) => `<li>${ext(label, url)}</li>`)
    .join("");
  const themeLinks = themeKeys
    .map((k) => `<a href="/publications/?theme=${k}">${esc(themes[k].label)}</a>`)
    .join(", ");
  const rows = [
    ["Type", esc(typeLabels[p.type])],
    ["Year", String(p.year)],
    ["Language", esc(languageOf(p))],
    p.peer ? ["Peer review", "Marked as peer-reviewed in the CV"] : null,
    themeKeys.length ? ["Themes", themeLinks] : null,
    p.note ? ["Note", esc(p.note)] : null,
  ]
    .filter(Boolean)
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
    .join("");
  const data = filterable
    ? ` data-group="${group}" data-year="${p.year}" data-themes="${themeKeys.join(" ")}" data-text="${esc(
        [p.authors, p.title, p.altTitle, p.ref].filter(Boolean).join(" ").toLowerCase()
      )}"`
    : "";
  return `
<li class="pub pub-${group}" id="${p.id}"${data}>
  <p class="pub-authors">${esc(p.authors)}</p>
  <${heading} class="pub-title"${langAttr(p.title)}>${esc(p.title)}</${heading}>
  ${p.altTitle ? `<p class="pub-alt"${langAttr(p.altTitle)}>${esc(p.altTitle)}</p>` : ""}
  <p class="pub-ref">${inline(p.ref)}</p>
  <div class="pub-foot">
    ${links ? `<ul class="pub-links" aria-label="Links for this publication">${links}</ul>` : ""}
    <p class="pub-type">${filterable ? `<span class="sr-only">Type: </span>${esc(typeLabels[p.type])}${p.peer ? ", peer-reviewed" : ""}` : p.peer ? "Peer-reviewed" : ""}</p>
  </div>
  ${details ? `<details class="pub-more">
    <summary>Details</summary>
    <dl>${rows}</dl>
  </details>` : ""}
</li>`;
}

// Date/text rows used for service, awards and professional development.
export function rows(items, { link = true } = {}) {
  return `<ul class="rows">${items
    .map(
      (i) => `
  <li class="row">
    <p class="row-date">${esc(i.date)}</p>
    <div class="row-body">
      <p>${inline(i.text)}${link && i.link ? ` ${ext(i.link[0], i.link[1])}` : ""}</p>
    </div>
  </li>`
    )
    .join("")}</ul>`;
}

// A heading block that sits beside its content on wide screens.
export function split(id, title, content, { intro = "" } = {}) {
  return `
<section class="section split" id="${id}" aria-labelledby="${id}-h" data-reveal>
  <div class="container split-grid">
    <div class="split-head">
      ${heading("h2", title, { id: `${id}-h` })}
      ${intro ? `<p class="split-intro">${intro}</p>` : ""}
    </div>
    <div class="split-body">${content}</div>
  </div>
</section>`;
}
