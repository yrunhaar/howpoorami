import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChangelogPage from "@/components/ChangelogPage";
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
  const route = router.resolve([slug, "changelog"]);
  return route ? sectionMetadata(route.locale, "changelog") : {};
}

export default async function LocalePage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return <ChangelogPage locale={slug} />;
}
