import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocaleCode, type LocaleCode } from "@/lib/i18n";
import { getMethodologyContent } from "@/lib/i18n/content/methodology";
import MethodologyContent from "@/components/MethodologyContent";
import MethodologyDataSection from "@/components/MethodologyDataSection";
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
  const route = router.resolve([slug, "methodology"]);
  return route ? sectionMetadata(route.locale, "methodology") : {};
}

export default async function LocaleMethodologyPage({
  params,
}: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return (
    <>
      <MethodologyContent content={getMethodologyContent(slug)} locale={slug as LocaleCode} />
      <MethodologyDataSection locale={slug as LocaleCode} />
    </>
  );
}
