import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllCountrySeo, resolveCountryCode, SITE_URL } from "@/lib/seo";
import { buildHreflangAlternates } from "@family/i18n/urls";
import { RICHEST_BY_COUNTRY } from "@/data/billionaires";
import CompareClient from "@/components/CompareClient";

interface HowLongCountryPageProps {
  readonly params: Promise<{ country: string }>;
}

export function generateStaticParams() {
  return getAllCountrySeo().map((c) => ({ country: c.slug }));
}

export async function generateMetadata({
  params,
}: HowLongCountryPageProps): Promise<Metadata> {
  const { country: slug } = await params;
  const code = resolveCountryCode(slug);
  if (!code) return {};

  const { name } = await import("@/data/countries-extended").then((m) => m.ALL_COUNTRY_MAP[code]);
  const richest = RICHEST_BY_COUNTRY[code];
  const url = `${SITE_URL}/how-long/${slug}`;

  const richestDesc = richest
    ? ` Compare your salary to ${richest.name} (${(richest.netWorth / 1e9).toFixed(1)}B).`
    : "";

  return {
    title: `How Long to Match the Richest in ${name}? — Billionaire Comparison`,
    description: `How many years would it take you to earn as much as the richest person in ${name}?${richestDesc} Enter your salary and find out.`,
    alternates: {
      canonical: url,
      languages: buildHreflangAlternates(SITE_URL, `/how-long/${slug}`),
    },
    openGraph: {
      type: "website",
      title: `How Long to Match the Richest in ${name}?`,
      description: `Enter your income and see how many years it would take to match the wealthiest person in ${name}.${richestDesc}`,
      url,
      siteName: "How Poor Am I?",
      locale: "en_US",
      images: [{ url: "https://howpoorami.org/og-image.png", width: 1200, height: 630, alt: `Billionaire comparison for ${name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `How Long to Match the Richest in ${name}?`,
      description: `Billionaire wealth comparison for ${name}. How many lifetimes would you need?`,
      images: [{ url: "https://howpoorami.org/og-image.png", width: 1200, height: 630, alt: `Billionaire comparison for ${name}` }],
    },
  };
}

export default async function HowLongCountryPage({ params }: HowLongCountryPageProps) {
  const { country: slug } = await params;
  const code = resolveCountryCode(slug);
  if (!code) notFound();

  const { name } = await import("@/data/countries-extended").then((m) => m.ALL_COUNTRY_MAP[code]);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "How Long?",
        item: `${SITE_URL}/how-long`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name,
        item: `${SITE_URL}/how-long/${slug}`,
      },
    ],
  };

  return (
    <>
      <Suspense>
        <CompareClient initialCountry={code} />
      </Suspense>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </>
  );
}
