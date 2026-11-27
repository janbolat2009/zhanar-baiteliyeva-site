// Quality checks for the built site. Run: node build.mjs && node scripts/check.mjs [--external]
//  - every internal link and #anchor in dist/ resolves
//  - every page has a title, description, canonical URL, one h1, and images have alt text
//  - with --external: every external URL answers (blocked-by-bot answers are reported, not failed)

import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(fileURLToPath(new URL(".", import.meta.url)), "..", "dist");
const wantExternal = process.argv.includes("--external");

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const exists = async (p) => stat(p).then(() => true, () => false);
const files = (await walk(dist)).filter((f) => f.endsWith(".html"));
const problems = [];
const externals = new Map();
const ids = new Map();

for (const f of files) {
  const html = await readFile(f, "utf8");
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const f of files) {
  const html = await readFile(f, "utf8");
  const rel = "/" + relative(dist, f).replace(/\\/g, "/");

  if (!/<title>[^<]{5,}<\/title>/.test(html)) problems.push(`${rel}: missing <title>`);
  if (!/<meta name="description" content="[^"]{40,}"/.test(html)) problems.push(`${rel}: missing or short description`);
  if (!/<link rel="canonical" href="https?:\/\//.test(html)) problems.push(`${rel}: missing canonical`);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${rel}: ${h1s} <h1> elements`);
  for (const img of html.match(/<img\b[^>]*>/g) || []) if (!/\salt="[^"]+"/.test(img)) problems.push(`${rel}: image without alt`);
  for (const a of html.match(/<a\b[^>]*target="_blank"[^>]*>/g) || []) if (!/rel="noopener noreferrer"/.test(a)) problems.push(`${rel}: _blank without noopener: ${a.slice(0, 80)}`);
  if (/BOOKING_URL_HERE/.test(html) && !/data-booking="placeholder"|Online scheduling is not set up/.test(html)) problems.push(`${rel}: raw booking placeholder visible`);

  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (/^(mailto:|tel:)/.test(href)) continue;
    if (/^https?:\/\//.test(href)) {
      externals.set(href, (externals.get(href) || new Set()).add(rel));
      continue;
    }
    const [pathPart, hash] = href.split("#");
    const clean = pathPart.split("?")[0];
    let target = f;
    if (clean) {
      const p = join(dist, clean);
      target = clean.endsWith("/") ? join(p, "index.html") : p;
      if (!(await exists(target))) {
        problems.push(`${rel}: broken internal link ${href}`);
        continue;
      }
    }
    if (hash && target.endsWith(".html") && !ids.get(target)?.has(decodeURIComponent(hash))) problems.push(`${rel}: missing anchor ${href}`);
  }
}

console.log(`${files.length} pages, ${externals.size} distinct external links`);

if (wantExternal) {
  const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";
  const BOT_BLOCK = new Set([401, 403, 405, 406, 429, 999]);
  const results = { ok: [], blocked: [], failed: [] };
  const queue = [...externals.keys()];
  async function worker() {
    while (queue.length) {
      const url = queue.shift();
      try {
        const res = await fetch(url, { method: "GET", redirect: "follow", headers: { "User-Agent": UA, Accept: "text/html,*/*" }, signal: AbortSignal.timeout(25000) });
        if (res.ok) results.ok.push(url);
        else if (BOT_BLOCK.has(res.status)) results.blocked.push(`${res.status} ${url}`);
        else results.failed.push(`${res.status} ${url}`);
      } catch (e) {
        // Scopus drops non-browser connections; treat like the other bot walls.
        if (/scopus\.com/.test(url)) results.blocked.push(`ERR ${url}`);
        else results.failed.push(`ERR ${e.cause?.code || e.name} ${url}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log(`External: ${results.ok.length} ok, ${results.blocked.length} blocked for bots, ${results.failed.length} failed`);
  results.blocked.forEach((u) => console.log("  blocked ", u));
  results.failed.forEach((u) => { console.log("  FAILED  ", u); problems.push(`external link failed: ${u}`); });
}

if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  problems.forEach((p) => console.log(" - " + p));
  process.exit(1);
}
console.log("All checks passed.");
