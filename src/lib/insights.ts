/** howpoorami insights: the shared engine plus this site's chrome. */
import { loadInsights, type Insight } from "@family/insights/loader";
import { INSIGHT_LABELS } from "@family/insights/labels";
import type { InsightChrome } from "@family/insights/InsightArticle";
import { buildMetadata } from "@family/seo/metadata";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import type { Metadata } from "next";

let cache: readonly Insight[] | undefined;
export function insights(): readonly Insight[] {
  cache ??= loadInsights(process.cwd());
  return cache;
}

export const INSIGHTS_HUB = {
  title: "Insights: how income and wealth are shared",
  description: "Data-driven reads on who owns what, built on open research data, with the source and year for every number.",
  intro: "Short, sourced reads on how income and wealth are shared. Every figure is bound to the data on this site, labelled with its year and linked to its source.",
} as const;

export const insightChrome: InsightChrome = {
  siteUrl: SITE_URL, brand: getDictionary("en").meta.siteName, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: INSIGHT_LABELS.en,
};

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

export function insightMetadata(p: Insight): Metadata {
  const m = buildMetadata({ siteUrl: SITE_URL, brand: insightChrome.brand, locale: "en", defaultPath: `/insights/${p.slug}`, title: p.title, description: p.description, ogImage: `/og/en/insights-${p.slug}.png`, locales: ["en"] });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.reviewed ?? p.date } };
}

export function insightsHubMetadata(): Metadata {
  return buildMetadata({ siteUrl: SITE_URL, brand: insightChrome.brand, locale: "en", defaultPath: "/insights", title: INSIGHTS_HUB.title, description: INSIGHTS_HUB.description, ogImage: "/og/en/insights.png", locales: ["en"] });
}
