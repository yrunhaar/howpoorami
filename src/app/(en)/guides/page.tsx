import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideHub } from "@family/guides/GuideHub";
import { guideChrome, guides, GUIDES_HUB, hubMetadata } from "@/lib/guides";

export const metadata: Metadata = hubMetadata("en");

export default function GuidesPage() {
  const all = guides("en");
  if (all.length === 0) notFound();
  return <GuideHub guides={all} chrome={guideChrome("en")} title={GUIDES_HUB.en.title} intro={GUIDES_HUB.en.intro} />;
}
