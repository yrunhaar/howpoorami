import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@family/guides/GuideArticle";
import { relatedGuides } from "@family/guides/loader";
import { isLocaleCode } from "@family/i18n/locales";
import { guideChrome, guideLocales, guideMetadata, guides } from "@/lib/guides";

interface Props { readonly params: Promise<{ slug: string; guide: string }> }

/** One page per translated guide. A locale without a translation gets no page; with none at all a sentinel keeps the export valid. */
export function generateStaticParams() {
  const params = guideLocales().filter((l) => l !== "en").flatMap((slug) => guides(slug).map((g) => ({ slug, guide: g.slug })));
  return params.length > 0 ? params : [{ slug: "en", guide: "-" }];
}

export const dynamicParams = false;

function find(slug: string, guide: string) {
  if (!isLocaleCode(slug) || slug === "en") return undefined;
  const g = guides(slug).find((x) => x.slug === guide);
  return g ? { locale: slug, g } : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, guide } = await params;
  const hit = find(slug, guide);
  return hit ? guideMetadata(hit.g, hit.locale) : {};
}

export default async function LocaleGuidePage({ params }: Props) {
  const { slug, guide } = await params;
  const hit = find(slug, guide);
  if (!hit) notFound();
  const all = guides(hit.locale);
  return (
    <GuideArticle guide={hit.g} related={relatedGuides(all, hit.g)} chrome={guideChrome(hit.locale)} locale={hit.locale} available={new Set(all.map((x) => x.slug))} />
  );
}
