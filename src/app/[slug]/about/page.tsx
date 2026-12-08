import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocaleCode, type LocaleCode } from "@/lib/i18n";
import { getAboutContent } from "@/lib/i18n/content/about";
import AboutContent from "@/components/AboutContent";
import { sectionMetadata } from "@/lib/page-meta";
import { router } from "@/site.config";

interface Props {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return router.localeParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = router.resolve([slug, "about"]);
  return route ? sectionMetadata(route.locale, "about") : {};
}

export default async function LocaleAboutPage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return (
    <AboutContent content={getAboutContent(slug)} locale={slug as LocaleCode} />
  );
}
