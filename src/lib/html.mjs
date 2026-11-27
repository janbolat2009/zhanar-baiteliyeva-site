// Small HTML helpers shared by all pages. No dependencies.

export const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Escapes text and turns *word* into <em>word</em>.
export const inline = (s = "") => esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>");

// Cyrillic text in this site is Kazakh; mark it so screen readers and browsers pick the right language.
export const langAttr = (s = "") => (/[Ѐ-ӿ]/.test(s) ? ' lang="kk"' : "");

export const slug = (s = "") =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// External link that opens in a new tab.
export const ext = (label, url, cls = "") =>
  `<a${cls ? ` class="${cls}"` : ""} href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="sr-only"> (opens in a new tab)</span></a>`;

export const internal = (label, href, cls = "") =>
  `<a${cls ? ` class="${cls}"` : ""} href="${esc(href)}">${esc(label)}</a>`;

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// Strip quote marks so a talk title can be matched to its proceedings entry.
export const normTitle = (s = "") => s.replace(/[«»“”"]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
