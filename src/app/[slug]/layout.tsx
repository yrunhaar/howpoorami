import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { baseMetadata } from "@/lib/base-metadata";
import { isLocaleCode, type LocaleCode } from "@family/i18n/locales";

export const metadata: Metadata = baseMetadata;

/**
 * Root layout for `/{locale}/...` pages and for the English country pages
 * (`/germany`). `[slug]` is a locale code or an English country slug, so the
 * language is known at build time and lands in the static `<html lang>`.
 */
export default async function SlugLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const locale: LocaleCode = isLocaleCode(slug) ? slug : "en";
  return <RootShell locale={locale}>{children}</RootShell>;
}
