/**
 * After `next build` (static export in out/): write sitemaps, robots.txt, llms.txt,
 * family.json, data/status.json, changelog feed and the per-page OG PNGs.
 * Everything is derived from src/generated/routes.json.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/site.config";
import { SITES } from "@family/sites";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { getCountryBySlug } from "@family/i18n/countries";
import { getIncomePage } from "@/lib/income-page";
import { CATALOG, CHANGELOG } from "@/lib/catalog";
import { buildSitemapIndex, buildSitemaps } from "@family/seo/sitemap";
import { buildRobots } from "@family/seo/robots";
import { buildLlmsFull, buildLlmsTxt } from "@family/seo/llms";
import { buildStatus } from "@family/seo/catalog";
import { renderOgPng } from "@family/og/render";
import type { ManifestEntry } from "@family/seo/manifest";

const root = process.cwd();
const out = join(root, "out");
const entries = JSON.parse(readFileSync(join(root, "src/generated/routes.json"), "utf8")) as ManifestEntry[];
const write = (rel: string, data: string | Buffer) => {
  const p = join(out, rel);
  mkdirSync(join(p, ".."), { recursive: true });
  writeFileSync(p, data);
};
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const site = SITES.howpoorami;

// Sitemaps (index + per kind/locale), robots, llms.
rmSync(join(out, "sitemaps"), { recursive: true, force: true });
const files = buildSitemaps(SITE_URL, entries);
for (const f of files) write(`sitemaps/${f.name}`, f.xml);
write("sitemap.xml", buildSitemapIndex(SITE_URL, files));
write("robots.txt", buildRobots(SITE_URL));
const llmsInput = { name: site.brand, siteUrl: SITE_URL, summary: "Compare your income and wealth with your country's distribution, using open data (WID.world, World Bank PIP) with sources and years on every figure.", entries };
write("llms.txt", buildLlmsTxt(llmsInput));
const m = DATA_PAGES.en.method;
write("llms-full.txt", buildLlmsFull(llmsInput, [
  { heading: m.widPipHeading, text: m.widPip }, { heading: m.pppHeading, text: m.ppp }, { heading: m.upratingHeading, text: m.uprating },
  { heading: "Sources", text: CATALOG.map((c) => `- ${c.citation} (${c.licence}; latest year ${c.latestYear}; updated ${c.updatedAt})`).join("\n") },
]));

// Machine-readable index for the sister sites and verify-deploy.
const countries = entries.filter((e) => e.kind === "country" && e.indexable).flatMap((e) => {
  const c = getCountryBySlug(e.key);
  const model = c ? getIncomePage(c.iso2) : undefined;
  if (!c || !model) return [];
  const headline = model.medianUsd !== null
    ? { label: "Median income per adult", value: model.medianUsd, unit: "USD", year: model.year }
    : model.meanUsd !== null ? { label: "Mean income per adult", value: model.meanUsd, unit: "USD", year: model.year } : null;
  return headline ? [{ iso2: c.iso2, slug: c.slug, locales: e.locales, headline }] : [];
});
write("family.json", JSON.stringify({ site: site.id, domain: site.domain, countries }));
write("data/status.json", JSON.stringify(buildStatus(CATALOG)));

// Changelog RSS.
const items = CHANGELOG.flatMap((mo) => mo.entries).map((e) => {
  const t = CATALOG.find((c) => c.id === e.dataset)?.title ?? e.dataset;
  return `<item><title>${esc(`${t}: ${e.kind} ${e.vintage_to}`)}</title><link>${SITE_URL}/data#${e.dataset}</link><guid isPermaLink="false">${esc(`${e.dataset}-${e.date}-${e.vintage_to}`)}</guid><pubDate>${new Date(`${e.date}T00:00:00Z`).toUTCString()}</pubDate></item>`;
}).join("");
write("changelog/feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(DATA_PAGES.en.changelog.h1)}</title><link>${SITE_URL}/changelog</link><description>${esc(DATA_PAGES.en.changelog.description)}</description>${items}</channel></rss>\n`);

// OG images: English only (the card font has no CJK glyphs); every locale points at /og/en/.
async function renderOg(): Promise<number> {
  let n = 0;
  for (const e of entries.filter((x) => x.og === "own")) {
    let title = e.title.replace(/\s*\|.*$/, "").replace(/\.\s*How Poor Am I\?$/i, "");
    let subtitle = e.description;
    if (e.kind === "country") {
      const c = getCountryBySlug(e.key);
      const model = c ? getIncomePage(c.iso2) : undefined;
      title = c?.forms.en.name ?? title;
      subtitle = model
        ? [model.medianUsd !== null ? `Median income $${Math.round(model.medianUsd).toLocaleString("en")} per adult` : null, model.shares ? `top 10% hold ${model.shares.top10}%` : null, `${model.year}`].filter(Boolean).join(" · ")
        : subtitle;
    }
    if (subtitle.length > 120) subtitle = `${subtitle.slice(0, 117).trimEnd()}...`;
    write(`og/en/${e.key}.png`, await renderOgPng({ brand: site.brand, domain: site.domain, title, subtitle, accent: "#EB8891" }));
    n++;
  }
  return n;
}

renderOg().then((n) => {
  console.log(`postbuild: ${files.length} sitemaps (${files.reduce((a, f) => a + f.urls, 0)} urls), ${countries.length} family countries, ${n} og images`);
});
