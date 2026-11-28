// Static site generator. Run: node build.mjs
// Reads src/data and src/pages, writes the finished site to dist/. No dependencies.

import { mkdir, writeFile, cp, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { site } from "./src/data/site.mjs";
import { publications } from "./src/data/publications.mjs";
import { page } from "./src/lib/layout.mjs";
import { home } from "./src/pages/home.mjs";
import { about } from "./src/pages/about.mjs";
import { research } from "./src/pages/research.mjs";
import { publicationsPage } from "./src/pages/publications.mjs";
import { books } from "./src/pages/books.mjs";
import { conferences } from "./src/pages/conferences.mjs";
import { teaching } from "./src/pages/teaching.mjs";
import { awardsPage } from "./src/pages/awards.mjs";
import { mediaPage } from "./src/pages/media.mjs";
import { contact, notFound } from "./src/pages/contact.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, "dist");

// Data checks: fail the build on incomplete records instead of publishing them.
const ids = new Set();
for (const p of publications) {
  if (!p.authors || !p.title || !p.ref || !p.year) throw new Error(`Incomplete publication: ${JSON.stringify(p).slice(0, 120)}`);
  if (ids.has(p.id)) throw new Error(`Duplicate publication id ${p.id}`);
  ids.add(p.id);
  for (const [label, url] of p.links || []) {
    if (!label || !/^https?:\/\//.test(url)) throw new Error(`Bad link in ${p.id}: ${label} ${url}`);
  }
}

// Kazakh list translations must line up with their English sources.
{
  const svc = await import("./src/data/service.mjs");
  const tk = await import("./src/data/talks.mjs");
  const pr = await import("./src/data/profile.mjs");
  const kk = await import("./src/data/i18n-lists.mjs");
  const pairs = [
    ...svc.serviceGroups.map((g) => [g.id, g.items, kk.serviceKk[g.id]]),
    ["mentoring", svc.mentoring, kk.mentoringKk], ["fieldwork", svc.fieldwork, kk.fieldworkKk],
    ["development", svc.development, kk.developmentKk], ["grants", svc.grants, kk.grantsKk],
    ["presentations", tk.presentations, kk.presentationsKk], ["seminars", tk.seminars, kk.seminarsKk],
    ["invited", tk.invited, kk.invitedKk], ["awards", pr.awards, kk.awardsKk],
  ];
  for (const [name, en, kz] of pairs) if (!kz || kz.length !== en.length) throw new Error(`Kazakh list ${name}: ${kz && kz.length} vs ${en.length}`);
}

const pages = [home(), about(), research(), publicationsPage(), books(), conferences(), teaching(), awardsPage(), mediaPage(), contact()];
const notfound = notFound();

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

async function emit(rel, content) {
  const file = join(dist, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content, "utf8");
}

for (const p of pages) {
  const rel = p.path === "/" ? "index.html" : join(p.path, "index.html");
  await emit(rel, page(p));
}
await emit("404.html", page({ ...notfound, extraHead: '<meta name="robots" content="noindex">' }));

await cp(join(root, "src/assets"), join(dist, "assets"), { recursive: true });
await cp(join(root, "src/assets/favicon.svg"), join(dist, "favicon.svg"));

const lastmod = new Date().toISOString().slice(0, 10);
await emit(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${site.url}${p.path}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`
);
await emit("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`Built ${pages.length + 1} pages, ${publications.length} publications -> dist/ (site url: ${site.url})`);
