import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { nestedCountryMetadata } from "@/lib/page-meta";
import { resolveCountryCode } from "@/lib/seo";
import { router } from "@/site.config";
import CompareClient from "@/components/CompareClient";

interface Props {
  readonly params: Promise<{ slug: string; country: string }>;
}

export function generateStaticParams() {
  return router.localeNestedParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, country } = await params;
  const route = router.resolve([slug, "how-long", country]);
  if (!route?.countrySlug) return {};
  return nestedCountryMetadata(route.locale, "how-long", route.countrySlug);
}

export default async function LocaleHowLongCountryPage({ params }: Props) {
  const { slug, country } = await params;
  const route = router.resolve([slug, "how-long", country]);
  const code = route ? resolveCountryCode(country) : null;
  if (!code) notFound();
  return (
    <Suspense>
      <CompareClient initialCountry={code} />
    </Suspense>
  );
}
