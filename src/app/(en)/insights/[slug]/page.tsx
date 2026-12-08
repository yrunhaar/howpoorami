import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticle } from "@family/insights/InsightArticle";
import { LINK_LABELS, insightChrome, insightMetadata, insights } from "@/lib/insights";

interface Props { readonly params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return insights().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = insights().find((x) => x.slug === slug);
  return p ? insightMetadata(p) : {};
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const p = insights().find((x) => x.slug === slug);
  if (!p) notFound();
  return <InsightArticle post={p} chrome={insightChrome} linkLabels={LINK_LABELS} />;
}
