import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideHub } from "@family/guides/GuideHub";
import { isLocaleCode } from "@family/i18n/locales";
import { guideChrome, guideLocales, guides, GUIDES_HUB, hubMetadata } from "@/lib/guides";

interface Props { readonly params: Promise<{ slug: string }> }

/** Locales with at least one translated guide. With none, a sentinel keeps the static export valid (the page 404s). */
export function generateStaticParams() {
  const locales = guideLocales().filter((l) => l !== "en");
  return (locales.length > 0 ? locales : ["en"]).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return isLocaleCode(slug) && slug !== "en" && guides(slug).length > 0 ? hubMetadata(slug) : {};
}

export default async function LocaleGuidesPage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  const all = guides(slug);
  if (all.length === 0) notFound();
  return <GuideHub guides={all} chrome={guideChrome(slug)} title={GUIDES_HUB[slug].title} intro={GUIDES_HUB[slug].intro} locale={slug} />;
}
