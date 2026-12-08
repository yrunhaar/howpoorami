import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocaleCode } from "@/lib/i18n";
import ReportContent from "@/components/ReportContent";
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
  const route = router.resolve([slug, "report"]);
  return route ? sectionMetadata(route.locale, "report") : {};
}

export default async function LocaleReportPage({
  params,
}: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return <ReportContent />;
}
