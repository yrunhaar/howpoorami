import { buildInsightsRss } from "@family/insights/rss";
import { SITE_URL } from "@/site.config";
import { insights } from "@/lib/insights";

export const dynamic = "force-static";

export function GET() {
  const xml = buildInsightsRss({ siteUrl: SITE_URL, title: "How Poor Am I? Insights", description: "Data-driven reads on how income and wealth are shared.", language: "en", posts: insights() });
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
