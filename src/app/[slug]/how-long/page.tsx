import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocaleCode, type LocaleCode } from "@/lib/i18n";
import CompareClient from "@/components/CompareClient";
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
  const route = router.resolve([slug, "how-long"]);
  return route ? sectionMetadata(route.locale, "how-long") : {};
}

export default async function LocaleHowLongPage({
  params,
}: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  // Locale prop forwarded; CompareClient uses LanguageProvider which derives
  // locale from the URL pathname.
  void (slug as LocaleCode);
  return (
    <Suspense>
      <CompareClient />
    </Suspense>
  );
}
