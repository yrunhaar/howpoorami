/**
 * Page metadata builder shared by the how* sites. Pure: callers pass the
 * already-localized strings, so this file imports no dictionaries.
 *
 * Rules enforced here:
 *   - the brand appears in the title exactly once (never twice);
 *   - hreflang lists every locale plus x-default, canonical is the page itself;
 *   - Open Graph locale matches the page locale.
 */
import type { Metadata } from "next";
import { LOCALES, LOCALE_CODES, type LocaleCode } from "../i18n/locales";
import { buildHreflangAlternates, localePath } from "../i18n/urls";

export interface PageMetadataInput {
  readonly siteUrl: string;
  /** Localized brand, e.g. "Wie arm bin ich?" */
  readonly brand: string;
  readonly locale: LocaleCode;
  /** Default-locale path of the page, e.g. "/how-long/germany". */
  readonly defaultPath: string;
  readonly title: string;
  readonly description: string;
  readonly ogTitle?: string;
  readonly ogDescription?: string;
  /** Absolute or site-relative image path. */
  readonly ogImage: string;
  readonly locales?: readonly LocaleCode[];
}

/** Brand without trailing punctuation ("How Poor Am I?" -> "how poor am i"). */
function brandStem(brand: string): string {
  return brand.replace(/[\s?？!！.。]+$/u, "").toLowerCase();
}

export function titleHasBrand(title: string, brand: string): boolean {
  return title.toLowerCase().includes(brandStem(brand));
}

/** Append `| brand` unless the title already carries it. */
export function withBrand(title: string, brand: string): string {
  const clean = title.trim();
  return titleHasBrand(clean, brand) ? clean : `${clean} | ${brand}`;
}

export function buildMetadata(input: PageMetadataInput): Metadata {
  const { siteUrl, brand, locale, defaultPath, description, ogImage } = input;
  const title = withBrand(input.title, brand);
  const ogTitle = withBrand(input.ogTitle ?? input.title, brand);
  const ogDescription = input.ogDescription ?? description;
  const url = `${siteUrl}${localePath(locale, defaultPath)}`;
  const image = ogImage.startsWith("http") ? ogImage : `${siteUrl}${ogImage}`;
  const locales = input.locales ?? LOCALE_CODES;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: buildHreflangAlternates(siteUrl, defaultPath, locales),
    },
    openGraph: {
      type: "website",
      title: ogTitle,
      description: ogDescription,
      siteName: brand,
      locale: LOCALES[locale].bcp47.replace("-", "_"),
      url,
      images: [{ url: image, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [image],
    },
  };
}
