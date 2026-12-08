/** howpoorami insights: the shared engine plus this site's chrome, for every locale. */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { loadInsights, parseInsight, type Insight } from "@family/insights/loader";
import { INSIGHT_LABELS } from "@family/insights/labels";
import type { InsightChrome } from "@family/insights/InsightArticle";
import { buildMetadata } from "@family/seo/metadata";
import { LOCALE_CODES, LOCALES, type LocaleCode } from "@family/i18n/locales";
import { getCountryBySlug } from "@family/i18n/countries";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import { guides } from "@/lib/guides";
import { INSIGHTS_HUB } from "@/lib/insights-hub";
import { localizeAccessed } from "@/lib/insights-accessed";
import { landingCopyFor, type NonEnLocale } from "@/lib/landings-i18n/copy";
import type { Metadata } from "next";

export { INSIGHTS_HUB };

const cache = new Map<LocaleCode, readonly Insight[]>();

/**
 * Insights for one locale. A translation (content/insights/<locale>/<slug>.md) carries slug, title, description, body, FAQ and
 * sources; date, review date, bindings and related links are inherited from the English original so they cannot drift.
 */
export function insights(locale: LocaleCode = "en"): readonly Insight[] {
  const hit = cache.get(locale);
  if (hit) return hit;
  const english = loadInsights(process.cwd());
  if (locale === "en") { cache.set(locale, english); return english; }
  const dir = join(process.cwd(), "content", "insights", locale);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")) : [];
  const out = files.flatMap((f): Insight[] => {
    const base = english.find((p) => `${p.slug}.md` === f);
    if (!base) throw new Error(`insight ${locale}/${f}: no English original`);
    const t = parseInsight(readFileSync(join(dir, f), "utf8"), locale);
    const links = base.links.filter((l) => !l.startsWith("/guides/") || guides(locale).some((g) => `/guides/${g.slug}` === l));
    const sources = t.sources.map((s) => ({ ...s, text: localizeAccessed(s.text, locale) }));
    return [{ ...t, sources, links, date: base.date, reviewed: base.reviewed, dataYear: base.dataYear, bindings: base.bindings, draft: base.draft }];
  });
  const result = out.filter((p) => english.some((e) => e.slug === p.slug)).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  cache.set(locale, result);
  return result;
}

/** Locales with at least one insight (English first). */
export const insightLocales = (): readonly LocaleCode[] => LOCALE_CODES.filter((l) => insights(l).length > 0);
/** Locales in which `slug` exists. */
export const slugLocales = (slug: string): readonly LocaleCode[] => LOCALE_CODES.filter((l) => insights(l).some((p) => p.slug === slug));

export const insightChrome: InsightChrome = {
  siteUrl: SITE_URL, brand: getDictionary("en").meta.siteName, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: INSIGHT_LABELS.en,
};

export function insightChromeFor(locale: LocaleCode): InsightChrome {
  return { ...insightChrome, brand: getDictionary(locale).meta.siteName, labels: INSIGHT_LABELS[locale] };
}


export const LINK_LABELS: Readonly<Record<string, string>> = {
  "/how-rich-am-i": "How rich am I?", "/top-1-percent": "How much to be in the top 1%?", "/net-worth-percentile": "Net worth percentile calculator",
  "/united-states": "United States", "/netherlands": "Netherlands", "/south-africa": "South Africa", "/guides/income-vs-wealth": "Guide: income vs wealth",
  "/income-percentile-calculator": "Income percentile calculator", "/am-i-middle-class": "Am I middle class?",
  "/how-much-am-i-worth": "How much am I worth?", "/median-net-worth": "Median net worth by country", "/top-10-percent": "Am I in the top 10%?",
  "/compare-countries": "Compare countries", "/guides/ppp-explained": "Guide: PPP explained", "/guides/median-vs-mean-income": "Guide: median vs mean income",
  "/india": "India", "/germany": "Germany", "/denmark": "Denmark", "/ireland": "Ireland", "/sweden": "Sweden", "/switzerland": "Switzerland", "/united-kingdom": "United Kingdom",
  "/insights/average-vs-typical-wealth": "Why the average is richer than most", "/insights/who-owns-what": "Who owns what?", "/changelog": "Data changelog",
  "/about#sources": "About: sources", "/about#corrections": "About: corrections",
  "howgreenami.org/insights/emissions-and-income": "howgreenami.org: emissions and income",
};

/** Related-link labels in the page locale: landing titles, country names and guide titles come from the localized data. */
export function linkLabelsFor(locale: LocaleCode, posts: readonly Insight[] = insights(locale)): Readonly<Record<string, string>> {
  if (locale === "en") return LINK_LABELS;
  const nonEn = locale as NonEnLocale;
  const dict = getDictionary(locale);
  const out: Record<string, string> = { ...LINK_LABELS };
  for (const key of Object.keys(LINK_LABELS)) {
    const slug = key.replace(/^\//, "");
    const country = getCountryBySlug(slug);
    if (country) { out[key] = country.forms[locale].name; continue; }
    try { out[key] = landingCopyFor(nonEn, slug)[0]; continue; } catch { /* not a landing */ }
    const g = key.startsWith("/guides/") ? guides(locale).find((x) => `/guides/${x.slug}` === key) : undefined;
    if (g) out[key] = g.title;
    const post = key.startsWith("/insights/") ? posts.find((x) => `/insights/${x.slug}` === key) : undefined;
    if (post) out[key] = post.title;
  }
  out["/compare-countries"] = dict.nav.compareCountries;
  out["/changelog"] = DATA_PAGES[locale].changelog.h1;
  out["/about#sources"] = dict.footer.about;
  out["/about#corrections"] = dict.footer.about;
  return out;
}

export function insightMetadata(p: Insight, locale: LocaleCode = "en"): Metadata {
  const m = buildMetadata({
    siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteName, locale, defaultPath: `/insights/${p.slug}`, title: p.title, description: p.description,
    ogImage: `/og/en/insights-${p.slug}.png`, locales: slugLocales(p.slug),
  });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.reviewed ?? p.date } };
}

export function insightsHubMetadata(locale: LocaleCode = "en"): Metadata {
  const c = INSIGHTS_HUB[locale];
  return buildMetadata({
    siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteName, locale, defaultPath: "/insights", title: c.title, description: c.description,
    ogImage: "/og/en/insights.png", locales: insightLocales(),
  });
}

export const insightLanguage = (locale: LocaleCode): string => LOCALES[locale].bcp47;
