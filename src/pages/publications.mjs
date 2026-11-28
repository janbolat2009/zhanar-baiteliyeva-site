import { themes } from "../data/site.mjs";
import { themesKk } from "../data/i18n.mjs";
import { publications } from "../data/publications.mjs";
import { esc, t } from "../lib/html.mjs";
import { pageHead } from "../lib/layout.mjs";
import { pubItem, groupOf } from "../lib/components.mjs";

// <option> cannot hold markup, so its two texts live in attributes and main.js swaps them.
const opt = (value, en, kk) => `<option value="${value}" data-en="${esc(en)}" data-kk="${esc(kk)}">${esc(en)}</option>`;

export function publicationsPage() {
  const total = publications.length;
  const byGroup = (g) => publications.filter((p) => groupOf(p.type) === g).length;
  const nArticles = byGroup("article");
  const nProc = byGroup("proceedings");
  const nBooks = byGroup("books");
  const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);

  const typeRadios = [
    ["", t("All types", "Барлық түрі"), total],
    ["article", t("Journal articles", "Журнал мақалалары"), nArticles],
    ["proceedings", t("Conference proceedings", "Конференция материалдары"), nProc],
    ["books", t("Books and materials", "Кітаптар мен құралдар"), nBooks],
  ]
    .map(
      ([v, l, n], i) => `
      <label class="choice"><input type="radio" name="type" value="${v}"${i === 0 ? " checked" : ""}><span>${l} <span class="choice-n">${n}</span></span></label>`
    )
    .join("");

  const yearOptions = years.map((y) => {
    const n = publications.filter((p) => p.year === y).length;
    return opt(y, `${y} (${n})`, `${y} (${n})`);
  }).join("");
  const themeOptions = Object.entries(themes)
    .map(([k, th]) => {
      const n = publications.filter((p) => (p.themes || []).includes(k)).length;
      return opt(k, `${th.label} (${n})`, `${themesKk[k][0]} (${n})`);
    })
    .join("");

  const groups = years
    .map((y) => {
      const items = publications.filter((p) => p.year === y).map((p, i) => pubItem(p, { i: Math.min(i, 6) })).join("");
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
  titleKk: "Жарияланымдар",
  lede: `${total} records transferred from the CV: ${nArticles} journal articles, ${nProc} papers in conference proceedings, and ${nBooks} books, textbooks, an online course and an encyclopedic work. Original titles, languages and bibliographic details are kept.`,
  ledeKk: `CV-ден алынған ${total} жазба: ${nArticles} журнал мақаласы, ${nProc} конференция материалы және ${nBooks} кітап, оқулық, онлайн курс пен энциклопедиялық басылым. Атаулары, тілі мен библиографиялық деректері түпнұсқадағыдай сақталды.`,
})}
<section class="section tone-sand pubs" aria-label="Publication list">
  <div class="container pubs-layout">
    <aside class="pub-filters" id="filters-panel" aria-label="Filters" data-sheet>
      <div class="sheet-head">
        <h2>${t("Filter publications", "Жарияланымдарды сүзу")}</h2>
        <button class="linklike sheet-close" type="button" data-sheet-close>${t("Done", "Дайын")}</button>
      </div>
      <div class="filters">
        <form class="filter-form" data-filters novalidate>
          <div class="field">
            <label for="f-q">${t("Search", "Іздеу")}</label>
            <input id="f-q" name="q" type="search" placeholder="Title, author or journal" data-ph-en="Title, author or journal" data-ph-kk="Атауы, авторы немесе журнал" autocomplete="off">
          </div>
          <fieldset class="field">
            <legend>${t("Type", "Түрі")}</legend>
            ${typeRadios}
          </fieldset>
          <div class="field">
            <label for="f-year">${t("Year", "Жылы")}</label>
            <select id="f-year" name="year">${opt("", "All years", "Барлық жылдар")}${yearOptions}</select>
          </div>
          <div class="field">
            <label for="f-theme">${t("Theme", "Тақырыбы")}</label>
            <select id="f-theme" name="theme">${opt("", "All themes", "Барлық тақырыптар")}${themeOptions}</select>
          </div>
          <button class="btn btn-secondary btn-small" type="reset" data-reset>${t("Clear filters", "Сүзгіні тазарту")}</button>
        </form>
      </div>
      <div class="sheet-foot">
        <button class="btn btn-primary" type="button" data-sheet-close>${t("Show", "Көрсету:")} <span data-count-copy>${total}</span></button>
      </div>
    </aside>
    <div class="sheet-backdrop" data-sheet-backdrop></div>
    <div class="pub-results">
      <div class="results-bar card">
        <p class="result-count" role="status" aria-live="polite"><span data-count>${total}</span> / ${total} ${t("publications shown", "жарияланым көрсетілді")}</p>
        <ul class="legend" aria-label="Colour key">
          <li><i></i>${t("Journal article", "Журнал мақаласы")}</li>
          <li class="l-proc"><i></i>${t("Conference proceedings", "Конференция материалы")}</li>
          <li class="l-book"><i></i>${t("Book or teaching material", "Кітап немесе оқу құралы")}</li>
        </ul>
        <button class="linklike" type="button" data-toggle-details aria-pressed="false">${t("Show all details", "Барлық мәліметті ашу")}</button>
      </div>
      <div data-empty hidden class="empty card">
        <p>${t(`No publication matches these filters. Clear them to see all ${total} records.`, `Бұл сүзгілерге сай жарияланым жоқ. Барлық ${total} жазбаны көру үшін сүзгіні тазартыңыз.`)}</p>
        <button class="btn btn-secondary btn-small" type="button" data-reset>${t("Clear filters", "Сүзгіні тазарту")}</button>
      </div>
      ${groups}
    </div>
  </div>
  <button class="filter-fab" type="button" data-sheet-open aria-controls="filters-panel" aria-expanded="false">${t("Filters", "Сүзгілер")}<span class="fab-n" data-active hidden></span></button>
</section>`;

  return {
    path: "/publications/",
    title: "Publications",
    titleKk: "Жарияланымдар",
    description: `Complete list of ${total} publications by Zhanar Baiteliyeva: journal articles, conference proceedings, monograph, textbooks and an online course. Filter by type, year and theme.`,
    body,
  };
}
