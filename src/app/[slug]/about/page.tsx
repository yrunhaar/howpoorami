import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocaleCode } from "@/lib/i18n";
import AboutLocale, { aboutMetadata } from "@/lib/about-locale";
import { ABOUT_COPY } from "@/lib/about-locale-copy";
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
  const route = router.resolve([slug, "about"]);
  return route && route.locale in ABOUT_COPY ? aboutMetadata(route.locale as keyof typeof ABOUT_COPY) : {};
}

export default async function LocaleAboutPage({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return <AboutLocale locale={slug as keyof typeof ABOUT_COPY} />;
}
