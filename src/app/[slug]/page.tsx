import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCountryBySlug } from "@family/i18n/countries";
import { countryMetadata, homeMetadata } from "@/lib/page-meta";
import { resolveCountryCode } from "@/lib/seo";
import { JsonLd } from "@family/ui/JsonLd";
import { countryBlocks, homeBlocks } from "@/lib/jsonld-site";
import { router } from "@/site.config";
import CountryCrossLinks from "@/components/CountryCrossLinks";
import HomeClient from "@/components/HomeClient";
import HomeOtherWays from "@/components/HomeOtherWays";
import HomeTopics from "@/components/HomeTopics";
import WealthCountryPage from "@/components/WealthCountryPage";
import IncomeCountryPage from "@/components/IncomeCountryPage";
import { isAllCountryCode } from "@/data/countries-extended";

interface SlugPageProps {
  readonly params: Promise<{ slug: string }>;
}

/**
 * Dispatcher for the one dynamic segment at the root. `router.resolve` decides:
 *   - a non-default locale code  -> that locale's home (`/de`)
 *   - an English country slug    -> the English country page (`/germany`)
 * Country slugs are English names, so they never collide with locale codes.
 */
export function generateStaticParams() {
  return router.rootSlugParams();
}

export const dynamicParams = false;

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const route = router.resolve([slug]);
  if (!route) return {};
  if (route.kind === "home") return homeMetadata(route.locale);
  return route.countrySlug ? countryMetadata(route.locale, route.countrySlug) : {};
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const route = router.resolve([slug]);
  if (!route) notFound();

  if (route.kind === "home") {
    return (
      <>
        <JsonLd blocks={homeBlocks(route.locale)} />
        <HomeClient initialLocale={route.locale} topics={<HomeTopics locale={route.locale} />} otherWays={<HomeOtherWays locale={route.locale} />} />
      </>
    );
  }

  const code = route.countrySlug ? resolveCountryCode(route.countrySlug) : null;
  const country = route.countrySlug ? getCountryBySlug(route.countrySlug) : undefined;
  if (!code || !country) notFound();

  return (
    <>
      {isAllCountryCode(code) ? <WealthCountryPage code={code} slug={country.slug} /> : <IncomeCountryPage code={code} />}
      <CountryCrossLinks slug={country.slug} locale={route.locale} />
      <JsonLd blocks={countryBlocks(route.locale, country, code)} />
    </>
  );
}
