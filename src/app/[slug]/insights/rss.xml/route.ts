import { notFound } from "next/navigation";
import { buildInsightsRss } from "@family/insights/rss";
import { isLocaleCode, LOCALES } from "@family/i18n/locales";
import { SITE_URL } from "@/site.config";
import { INSIGHTS_HUB, insightLocales, insights } from "@/lib/insights";
import { getDictionary } from "@/lib/i18n";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  const locales = insightLocales().filter((l) => l !== "en");
  return (locales.length > 0 ? locales : ["en"]).map((slug) => ({ slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en" || insights(slug).length === 0) notFound();
  const xml = buildInsightsRss({
    siteUrl: `${SITE_URL}/${slug}`, title: `${getDictionary(slug).meta.siteName}: ${INSIGHTS_HUB[slug].title}`, description: INSIGHTS_HUB[slug].description,
    language: LOCALES[slug].bcp47, posts: insights(slug),
  });
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
