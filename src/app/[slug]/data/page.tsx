import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DataPage from "@/components/DataPage";
import { isLocaleCode } from "@/lib/i18n";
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
  const route = router.resolve([slug, "data"]);
  return route ? sectionMetadata(route.locale, "data") : {};
}

export default async function LocalePage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return <DataPage locale={slug} />;
}
