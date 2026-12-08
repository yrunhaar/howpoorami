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
import { landingCopyFor } from "@/lib/landings-i18n/copy";
import { ABOUT_COPY } from "@/lib/about-locale-copy";
import { renderOgPng } from "@family/og/render";
import { getDictionary } from "@/lib/i18n";
import { fmtCurrency, fmtPercent } from "@family/lib/format";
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

// OG images: one per locale (/og/{locale}/{key}.png). ja and zh-cn use the CJK subset faces in src/family/og/fonts.
const ACCENT = "#A13C4A";
async function renderOg(): Promise<number> {
  let n = 0;
  for (const e of entries.filter((x) => x.og === "own")) {
    // Guide cards stay English (translated guides point at /og/en/ and the title text is English).
    const ogLocales = e.kind === "guide" || e.kind === "guides-hub" || e.kind === "insight" || e.kind === "insights-hub" ? e.locales.filter((l) => l === "en") : e.locales;
    for (const locale of ogLocales) {
      const dict = getDictionary(locale);
      const brand = dict.meta.siteName;
      let title = e.title.replace(/\s*\|.*$/, "").replace(/\.\s*How poor am I\?$/i, "");
      let sentence = e.description;
      let number: string | undefined;
      let strip: number | undefined;
      let source = `WID.world \u00b7 ${site.domain}`;
      if (e.key === "home") {
        title = dict.meta.homeOgTitle;
        sentence = dict.meta.homeOgDescription;
      } else if (e.kind === "data" || e.kind === "changelog") {
        const c = DATA_PAGES[locale][e.kind];
        title = c.h1;
        sentence = c.description;
      } else if (e.kind === "landing" && locale !== "en") {
        const [lt, ld] = landingCopyFor(locale, e.key);
        title = lt;
        sentence = ld;
      } else if (e.kind === "country") {
        const c = getCountryBySlug(e.key);
        const model = c ? getIncomePage(c.iso2) : undefined;
        if (c) title = c.forms[locale].name;
        if (model) {
          const p = dict.incomePage;
          if (model.medianUsd !== null) number = fmtCurrency(locale, model.medianUsd);
          sentence = model.shares ? `${p.statMedian}. ${p.statTop10}: ${fmtPercent(locale, model.shares.top10, 0)}` : p.statMedian;
          strip = 50;
          source = `${model.source === "wid-income" ? "WID.world" : "World Bank PIP"} \u00b7 ${model.year}`;
        }
      }
      const max = locale === "ja" || locale === "zh-cn" ? 60 : 120;
      if ([...sentence].length > max) sentence = `${[...sentence].slice(0, max - 1).join("").trimEnd()}\u2026`;
      write(`og/${locale}/${e.key}.png`, await renderOgPng({ locale, brand, domain: site.domain, title, number, sentence, source, strip, accent: ACCENT }));
      n++;
    }
  }
  // English About card (title and description from the dictionary), then the 7 localized ones.
  {
    const m = getDictionary("en").meta;
    const sentence = [...m.aboutDescription].length > 120 ? `${[...m.aboutDescription].slice(0, 119).join("").trimEnd()}\u2026` : m.aboutDescription;
    write("og/en/about.png", await renderOgPng({ locale: "en", brand: m.siteName, domain: site.domain, title: m.aboutTitle.replace(/\s*\|.*$/, ""), sentence, source: `WID.world \u00b7 ${site.domain}`, accent: ACCENT }));
    n++;
  }
  for (const [locale, c] of Object.entries(ABOUT_COPY) as [keyof typeof ABOUT_COPY, (typeof ABOUT_COPY)[keyof typeof ABOUT_COPY]][]) {
    const max = locale === "ja" || locale === "zh-cn" ? 60 : 120;
    const sentence = [...c.description].length > max ? `${[...c.description].slice(0, max - 1).join("").trimEnd()}\u2026` : c.description;
    write(`og/${locale}/about.png`, await renderOgPng({ locale, brand: getDictionary(locale).meta.siteName, domain: site.domain, title: c.title, sentence, source: `WID.world \u00b7 ${site.domain}`, accent: ACCENT }));
    n++;
  }
  return n;
}

renderOg().then((n) => {
  console.log(`postbuild: ${files.length} sitemaps (${files.reduce((a, f) => a + f.urls, 0)} urls), ${countries.length} family countries, ${n} og images`);
});
