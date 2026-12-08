/**
 * Generate src/generated/routes.json, the page manifest. Sitemaps, llms.txt,
 * OG rendering, IndexNow and family.json all read it; nothing else lists URLs.
 * Runs after data:generate (needs published.json, income-pages.json, catalog.json).
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { router, SECTIONS } from "@/site.config";
import { getCountryBySlug } from "@family/i18n/countries";
import { LOCALE_CODES } from "@family/i18n/locales";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { getIncomePage } from "@/lib/income-page";
import { CATALOG } from "@/lib/catalog";
import { countryMetadata, sectionMetadata } from "@/lib/page-meta";
import { loadGuides } from "@family/guides/loader";
import { GUIDES_HUB } from "@/lib/guides-hub";
import { insightReviewed } from "@family/insights/loader";
import { insights as loadLocaleInsights } from "@/lib/insights";
import { INSIGHTS_HUB } from "@/lib/insights-hub";
import { LANDINGS } from "@/lib/landings";
import { lastmodOf } from "@family/seo/sitemap";
import { assess } from "@family/seo/quality";
import { countryQuality } from "@family/seo/page-model";
import type { ManifestEntry } from "@family/seo/manifest";

/** Bump by hand when a template changes materially; never the build time. */
export const TEMPLATE_VERSION = "2026-12-08";

const updated = (ids: readonly string[]) => CATALOG.filter((c) => ids.includes(c.id)).map((c) => c.updatedAt);
const text = (v: unknown): string => (typeof v === "string" ? v : typeof v === "object" && v !== null && "absolute" in v ? String((v as { absolute: unknown }).absolute) : "");

const entries: ManifestEntry[] = [];

entries.push({
  key: "home", kind: "core", path: "/", locales: LOCALE_CODES, indexable: true, lastmod: lastmodOf(updated(["wid-wealth", "wid-income"]), TEMPLATE_VERSION),
  og: "own", title: "How Poor Am I?", description: "Where do you stand? Compare your income and wealth with your country's distribution.",
  datasets: ["wid-wealth", "wid-income"], facts: 0, words: 0, links: 0,
});

for (const section of SECTIONS) {
  const md = sectionMetadata("en", section);
  const isData = section === "data" || section === "changelog";
  entries.push({
    key: section, kind: section === "data" ? "data" : section === "changelog" ? "changelog" : "core", path: `/${section}`,
    locales: LOCALE_CODES, indexable: true,
    lastmod: lastmodOf(isData || section === "methodology" ? CATALOG.map((c) => c.updatedAt) : [], TEMPLATE_VERSION),
    og: section === "data" ? "own" : "home",
    title: isData ? DATA_PAGES.en[section].title : text(md.title) || section,
    description: isData ? DATA_PAGES.en[section].description : String(md.description ?? ""), datasets: [], facts: 0, words: 0, links: 0,
  });
}

const slugs = router.config.countrySlugs;
let thin = 0;
slugs.forEach((slug) => {
  const country = getCountryBySlug(slug);
  const model = country ? getIncomePage(country.iso2) : undefined;
  if (!country || !model) throw new Error(`routes: ${slug} has no income page model`);
  const q = assess(countryQuality(model, 2, 1));
  if (!q.indexable) thin++;
  if (!q.emit) return;
  const md = countryMetadata("en", slug);
  const ds = [model.wealth ? "wid-wealth" : model.source, "wid-fx-ppp"];
  entries.push({
    key: slug, kind: "country", path: `/${slug}`, locales: LOCALE_CODES, indexable: q.indexable, lastmod: lastmodOf(updated(ds), TEMPLATE_VERSION),
    og: "own", title: text(md.title) || slug, description: String(md.description ?? ""), datasets: ds,
    facts: countryQuality(model, 2, 1).facts, words: countryQuality(model, 2, 1).words, links: 5,
  });
});

const guideSets = LOCALE_CODES.map((locale) => ({ locale, list: loadGuides(process.cwd(), undefined, locale) })).filter((x) => x.list.length > 0);
const english = guideSets.find((x) => x.locale === "en")?.list ?? [];
if (english.length > 0) {
  entries.push({
    key: "guides", kind: "guides-hub", path: "/guides", locales: guideSets.map((x) => x.locale), indexable: true,
    lastmod: english.map((g) => g.reviewed).sort().at(-1) ?? TEMPLATE_VERSION, og: "own", title: GUIDES_HUB.en.title, description: GUIDES_HUB.en.description,
    datasets: [], facts: 0, words: 0, links: 0,
  });
  for (const g of english) {
    entries.push({
      key: `guides-${g.slug}`, kind: "guide", path: `/guides/${g.slug}`,
      locales: guideSets.filter((x) => x.list.some((t) => t.slug === g.slug)).map((x) => x.locale), indexable: true, lastmod: g.reviewed, og: "own",
      title: g.title, description: g.description, datasets: [], facts: 0, words: 0, links: g.related.length,
    });
  }
}

const insightSets = LOCALE_CODES.map((locale) => ({ locale, list: loadLocaleInsights(locale) })).filter((x) => x.list.length > 0);
const insightPosts = insightSets.find((x) => x.locale === "en")?.list ?? [];
if (insightPosts.length > 0) {
  entries.push({
    key: "insights", kind: "insights-hub", path: "/insights", locales: insightSets.map((x) => x.locale), indexable: true,
    lastmod: insightPosts.map(insightReviewed).sort().at(-1) ?? TEMPLATE_VERSION, og: "own", title: INSIGHTS_HUB.en.title, description: INSIGHTS_HUB.en.description,
    datasets: [], facts: 0, words: 0, links: insightPosts.length,
  });
  for (const p of insightPosts) {
    entries.push({
      key: `insights-${p.slug}`, kind: "insight", path: `/insights/${p.slug}`, locales: insightSets.filter((x) => x.list.some((t) => t.slug === p.slug)).map((x) => x.locale), indexable: true, lastmod: insightReviewed(p), og: "own",
      title: p.title, description: p.description, datasets: [], facts: 3, words: p.body.split(/\s+/).length, links: p.links.length,
    });
  }
}
for (const l of LANDINGS) {
  entries.push({
    key: l.slug, kind: "landing", path: `/${l.slug}`, locales: LOCALE_CODES, indexable: true, lastmod: l.updated, og: "own",
    title: l.title, description: l.description, datasets: [], facts: 3, words: l.words, links: l.related.length,
  });
}

writeFileSync(join(process.cwd(), "src/generated/routes.json"), JSON.stringify(entries));
console.log(`routes: ${entries.length} entries (${entries.filter((e) => e.kind === "country").length} countries, ${thin} noindex)`);
