import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { countryMetadata } from "@/lib/page-meta";
import { resolveCountryCode } from "@/lib/seo";
import { router } from "@/site.config";
import HomeClient from "@/components/HomeClient";
import IncomeCountryPage from "@/components/IncomeCountryPage";
import { isAllCountryCode } from "@/data/countries-extended";

interface LocaleCountryPageProps {
  readonly params: Promise<{ slug: string; child: string }>;
}

/**
 * `/{locale}/{country}` for non-default locales (`/de/germany`). Static
 * siblings under `[slug]` (about, faq, how-long, ...) take precedence; this
 * route only ever receives a country slug, which `router.resolve` verifies.
 */
export function generateStaticParams() {
  return router.localeCountryParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LocaleCountryPageProps): Promise<Metadata> {
  const { slug, child } = await params;
  const route = router.resolve([slug, child]);
  if (route?.kind !== "country" || !route.countrySlug) return {};
  return countryMetadata(route.locale, route.countrySlug);
}

export default async function LocaleCountryPage({ params }: LocaleCountryPageProps) {
  const { slug, child } = await params;
  const route = router.resolve([slug, child]);
  const code = route?.kind === "country" ? resolveCountryCode(child) : null;
  if (!route || !code) notFound();
  return isAllCountryCode(code) ? (
    <HomeClient initialLocale={route.locale} initialCountry={code} />
  ) : (
    <IncomeCountryPage code={code} />
  );
}
