import { themes } from "../data/site.mjs";
import { publications } from "../data/publications.mjs";
import { esc } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { pubItem, groupOf } from "../lib/components.mjs";

export function publicationsPage() {
  const total = publications.length;
  const byGroup = (g) => publications.filter((p) => groupOf(p.type) === g).length;
  const nArticles = byGroup("article");
  const nProc = byGroup("proceedings");
  const nBooks = byGroup("books");

  const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);

  const typeRadios = [
    ["", `All types`, total],
    ["article", "Journal articles", nArticles],
    ["proceedings", "Conference proceedings", nProc],
    ["books", "Books and materials", nBooks],
  ]
    .map(
      ([v, l, n], i) => `
      <label class="choice"><input type="radio" name="type" value="${v}"${i === 0 ? " checked" : ""}><span>${l} <span class="choice-n">${n}</span></span></label>`
    )
    .join("");

  const yearOptions = years
    .map((y) => `<option value="${y}">${y} (${publications.filter((p) => p.year === y).length})</option>`)
    .join("");

  const themeOptions = Object.entries(themes)
    .map(([k, t]) => `<option value="${k}">${esc(t.label)} (${publications.filter((p) => (p.themes || []).includes(k)).length})</option>`)
    .join("");

  const groups = years
    .map((y) => {
      const items = publications.filter((p) => p.year === y).map((p) => pubItem(p)).join("");
      return `
    <section class="year-group" data-year-group="${y}" aria-labelledby="y${y}">
      <h2 class="year-title" id="y${y}">${y}</h2>
      <ol class="pub-list">${items}</ol>
    </section>`;
    })
    .join("");

  const body = `
${pageHead({
  title: "Publications",
  lede: `${total} records transferred from the CV: ${nArticles} journal articles, ${nProc} papers in conference proceedings, and ${nBooks} books, textbooks, an online course and an encyclopedic work. Original titles, languages and bibliographic details are kept. Links lead to the article, DOI or catalogue record; entries without a link have none in the CV.`,
})}
<section class="section pubs" aria-label="Publication list">
  <div class="container pubs-layout">
    <aside class="pub-filters" id="filters-panel" aria-label="Filters" data-sheet>
      <div class="sheet-head">
        <h2>Filter publications</h2>
        <button class="linklike sheet-close" type="button" data-sheet-close>Done</button>
      </div>
      <div class="filters">
        <form class="filter-form" data-filters novalidate>
          <div class="field">
            <label for="f-q">Search</label>
            <input id="f-q" name="q" type="search" placeholder="Title, author or journal" autocomplete="off">
          </div>
          <fieldset class="field">
            <legend>Type</legend>
            ${typeRadios}
          </fieldset>
          <div class="field">
            <label for="f-year">Year</label>
            <select id="f-year" name="year"><option value="">All years</option>${yearOptions}</select>
          </div>
          <div class="field">
            <label for="f-theme">Theme</label>
            <select id="f-theme" name="theme"><option value="">All themes</option>${themeOptions}</select>
          </div>
          <button class="btn btn-secondary btn-small" type="reset" data-reset>Clear filters</button>
        </form>
      </div>
      <div class="sheet-foot">
        <button class="btn btn-primary" type="button" data-sheet-close>Show <span data-count-copy>${total}</span> publications</button>
      </div>
    </aside>
    <div class="sheet-backdrop" data-sheet-backdrop></div>
    <div class="pub-results">
      <p class="result-count" role="status" aria-live="polite"><span data-count>${total}</span> of ${total} publications shown</p>
      <ul class="legend" aria-label="Colour key for the bar at the left of each record">
        <li><i></i>Journal article</li>
        <li class="l-proc"><i></i>Conference proceedings</li>
        <li class="l-book"><i></i>Book or teaching material</li>
      </ul>
      <div data-empty hidden class="empty">
        <p>No publication matches these filters. Clear them to see all ${total} records.</p>
        <button class="btn btn-secondary btn-small" type="button" data-reset>Clear filters</button>
      </div>
      <div class="toolbar"><button class="linklike" type="button" data-toggle-details aria-pressed="false">Show all details</button></div>
      ${groups}
    </div>
  </div>
  <button class="filter-fab" type="button" data-sheet-open aria-controls="filters-panel" aria-expanded="false">Filters<span class="fab-n" data-active hidden></span></button>
</section>`;

  return {
    path: "/publications/",
    title: "Publications",
    description: `Complete list of ${total} publications by Zhanar Baiteliyeva: journal articles, conference proceedings, monograph, textbooks and an online course. Filter by type, year and theme.`,
    body,
  };
}
