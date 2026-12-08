import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideHub } from "@family/guides/GuideHub";
import { guideChrome, guides, guidesHub, hubMetadata } from "@/lib/guides";

export const metadata: Metadata = hubMetadata();

export default function GuidesPage() {
  const all = guides();
  if (all.length === 0) notFound();
  return <GuideHub guides={all} chrome={guideChrome} title={guidesHub.title} intro={guidesHub.intro} />;
}
