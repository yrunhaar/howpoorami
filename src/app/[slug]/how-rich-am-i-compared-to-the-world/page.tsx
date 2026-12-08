import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocaleCode } from "@family/i18n/locales";
import LocaleLandingPage, { localeLandingMetadata, NON_EN_LOCALES, type NonEnLocale } from "@/lib/landing-locale";

const SLUG = "how-rich-am-i-compared-to-the-world";
interface Props { readonly params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return NON_EN_LOCALES.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return isLocaleCode(slug) && slug !== "en" ? localeLandingMetadata(SLUG, slug as NonEnLocale) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!isLocaleCode(slug) || slug === "en") notFound();
  return <LocaleLandingPage slug={SLUG} locale={slug as NonEnLocale} />;
}
