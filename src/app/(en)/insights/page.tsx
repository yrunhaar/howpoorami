import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightHub } from "@family/insights/InsightHub";
import { INSIGHTS_HUB, insightChrome, insights, insightsHubMetadata } from "@/lib/insights";

export const metadata: Metadata = insightsHubMetadata();

export default function InsightsPage() {
  const all = insights();
  if (all.length === 0) notFound();
  return <InsightHub posts={all} chrome={insightChrome} title={INSIGHTS_HUB.en.title} intro={INSIGHTS_HUB.en.intro} description={INSIGHTS_HUB.en.description} />;
}
