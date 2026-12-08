import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocaleCode, type LocaleCode } from "@/lib/i18n";
import CrossCountryCompare from "@/components/CrossCountryCompare";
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
  const route = router.resolve([slug, "compare-countries"]);
  return route ? sectionMetadata(route.locale, "compare-countries") : {};
}

export default async function LocaleCompareCountriesPage({
  params,
}: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  void (slug as LocaleCode);
  return <CrossCountryCompare />;
}
