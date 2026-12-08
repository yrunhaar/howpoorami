import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightHub } from "@family/insights/InsightHub";
import { isLocaleCode } from "@family/i18n/locales";
import { INSIGHTS_HUB, insightChromeFor, insightLocales, insights, insightsHubMetadata } from "@/lib/insights";

interface Props { readonly params: Promise<{ slug: string }> }

/** Locales with at least one translated insight. With none, a sentinel keeps the static export valid (the page 404s). */
export function generateStaticParams() {
  const locales = insightLocales().filter((l) => l !== "en");
  return (locales.length > 0 ? locales : ["en"]).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return isLocaleCode(slug) && slug !== "en" && insights(slug).length > 0 ? insightsHubMetadata(slug) : {};
}

export default async function LocaleInsightsPage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  const all = insights(slug);
  if (all.length === 0) notFound();
  const c = INSIGHTS_HUB[slug];
  return <InsightHub posts={all} chrome={insightChromeFor(slug)} title={c.title} intro={c.intro} description={c.description} locale={slug} />;
}
