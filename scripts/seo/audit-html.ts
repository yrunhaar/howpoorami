/**
 * Post-build audit of 100% of the built HTML for the pages in routes.json:
 * one <h1>, unique titles per locale, no placeholder text, canonical present,
 * hreflang reciprocal, every JSON-LD block parses. Any failure exits 1.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/site.config";
import { LOCALE_CODES } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { validateBlock } from "@family/seo/jsonld";
import type { ManifestEntry } from "@family/seo/manifest";

const root = process.cwd();
const entries = JSON.parse(readFileSync(join(root, "src/generated/routes.json"), "utf8")) as ManifestEntry[];
const BAD = /\bN\/A\b|\bNaN\b|\bundefined\b|\[object/;

const fileFor = (url: string) => join(root, "out", url === "/" ? "index.html" : `${url.replace(/^\//, "")}.html`);
const failures: string[] = [];
const fail = (url: string, msg: string) => failures.push(`${url}: ${msg}`);
const titles = new Map<string, string>();
const hreflangOf = new Map<string, Map<string, string>>();
let pages = 0;

for (const e of entries) {
  for (const locale of e.locales) {
    const url = localePath(locale, e.path);
    const file = fileFor(url);
    if (!existsSync(file)) { fail(url, "html file missing"); continue; }
    pages++;
    const html = readFileSync(file, "utf8");
    const body = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
    const h1 = (body.match(/<h1[\s>]/g) ?? []).length;
    if (h1 !== 1) fail(url, `${h1} <h1>`);
    const title = /<title>([^<]*)<\/title>/.exec(html)?.[1];
    if (!title) fail(url, "no <title>");
    else {
      const key = `${locale}|${title}`;
      const prev = titles.get(key);
      if (prev && prev !== url) fail(url, `duplicate title with ${prev}`);
      titles.set(key, url);
    }
    const text = body.replace(/<head[\s\S]*?<\/head>/, "").replace(/<[^>]+>/g, " ");
    const hit = BAD.exec(text);
    if (hit) fail(url, `placeholder text "${hit[0]}"`);
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
    if (canonical !== `${SITE_URL}${url === "/" ? "" : url}` && canonical !== `${SITE_URL}${url}`) fail(url, `canonical ${canonical ?? "missing"}`);
    const alts = new Map<string, string>();
    for (const m of html.matchAll(/<link rel="alternate"[^>]*>/g)) {
      const lang = /hrefLang="([^"]+)"/i.exec(m[0])?.[1];
      const href = /\shref="([^"]+)"/.exec(m[0])?.[1];
      if (lang && href) alts.set(lang, href);
    }
    if (e.locales.length > 1 && alts.size < e.locales.length) fail(url, `hreflang ${alts.size}/${e.locales.length}`);
    hreflangOf.set(`${SITE_URL}${url}`, alts);
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try { validateBlock(JSON.parse(m[1])); } catch (err) { fail(url, `JSON-LD invalid: ${err instanceof Error ? err.message.slice(0, 80) : "?"}`); }
    }
  }
}

const norm = (u: string) => u.replace(/\/+$/, "");
const byNorm = new Map([...hreflangOf].map(([k, v]) => [norm(k), v]));
// Reciprocity: every alternate must list this page back.
for (const [self, alts] of hreflangOf) {
  for (const [lang, href] of alts) {
    if (lang === "x-default" || href === self) continue;
    const back = byNorm.get(norm(href));
    if (back && ![...back.values()].some((v) => norm(v) === norm(self))) fail(self, `hreflang ${lang} -> ${href} is not reciprocal`);
  }
}

void LOCALE_CODES;
console.log(`audit-html: ${pages} pages, ${failures.length} failures`);
for (const f of failures.slice(0, 25)) console.error(`  ${f}`);
if (failures.length > 0) process.exit(1);
