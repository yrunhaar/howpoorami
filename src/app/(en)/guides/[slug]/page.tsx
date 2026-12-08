import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@family/guides/GuideArticle";
import { relatedGuides } from "@family/guides/loader";
import { guideChrome, guideMetadata, guides } from "@/lib/guides";

interface Props {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides().map((g) => ({ slug: g.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = guides().find((x) => x.slug === slug);
  return g ? guideMetadata(g) : {};
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const g = guides().find((x) => x.slug === slug);
  if (!g) notFound();
  return <GuideArticle guide={g} related={relatedGuides(guides(), g)} chrome={guideChrome} />;
}
