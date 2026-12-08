import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resolveCountryCode, SITE_URL } from "@/lib/seo";
import { nestedCountryMetadata } from "@/lib/page-meta";
import { router } from "@/site.config";
import CompareClient from "@/components/CompareClient";

interface HowLongCountryPageProps {
  readonly params: Promise<{ country: string }>;
}

export function generateStaticParams() {
  return router.englishNestedParams();
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: HowLongCountryPageProps): Promise<Metadata> {
  const { country } = await params;
  return nestedCountryMetadata("en", "how-long", country);
}

export default async function HowLongCountryPage({ params }: HowLongCountryPageProps) {
  const { country: slug } = await params;
  const route = router.resolve(["how-long", slug]);
  const code = route ? resolveCountryCode(slug) : null;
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
