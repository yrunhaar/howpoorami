import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocaleCode, type LocaleCode } from "@/lib/i18n";
import { getFaqContent } from "@/lib/i18n/content/faq";
import FaqContent from "@/components/FaqContent";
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
  const route = router.resolve([slug, "faq"]);
  return route ? sectionMetadata(route.locale, "faq") : {};
}

export default async function LocaleFaqPage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return (
    <FaqContent content={getFaqContent(slug)} locale={slug as LocaleCode} />
  );
}
