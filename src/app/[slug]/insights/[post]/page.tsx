import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticle } from "@family/insights/InsightArticle";
import { isLocaleCode } from "@family/i18n/locales";
import { insightChromeFor, insightLocales, insightMetadata, insights, linkLabelsFor } from "@/lib/insights";

interface Props { readonly params: Promise<{ slug: string; post: string }> }

/** One page per translated insight. With none at all a sentinel keeps the export valid. */
export function generateStaticParams() {
  const params = insightLocales().filter((l) => l !== "en").flatMap((slug) => insights(slug).map((p) => ({ slug, post: p.slug })));
  return params.length > 0 ? params : [{ slug: "en", post: "-" }];
}

export const dynamicParams = false;

function find(slug: string, post: string) {
  if (!isLocaleCode(slug) || slug === "en") return undefined;
  const p = insights(slug).find((x) => x.slug === post);
  return p ? { locale: slug, p } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, post } = await params;
  const hit = find(slug, post);
  return hit ? insightMetadata(hit.p, hit.locale) : {};
}

export default async function LocaleInsightPage({ params }: Props) {
  const { slug, post } = await params;
  const hit = find(slug, post);
  if (!hit) notFound();
  return <InsightArticle post={hit.p} chrome={insightChromeFor(hit.locale)} linkLabels={linkLabelsFor(hit.locale)} locale={hit.locale} />;
}
