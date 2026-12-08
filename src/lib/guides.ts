/** howpoorami guides: the shared engine plus this site's chrome, for every locale. */
import { loadGuides, type Guide } from "@family/guides/loader";
import { GUIDE_LABELS } from "@family/guides/labels";
import type { GuideChrome } from "@family/guides/GuideArticle";
import { LOCALE_CODES, type LocaleCode } from "@family/i18n/locales";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { buildMetadata } from "@family/seo/metadata";
import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n";
import { GUIDES_HUB } from "@/lib/guides-hub";

export { GUIDES_HUB };
export const guidesHub = GUIDES_HUB.en;

const cache = new Map<LocaleCode, readonly Guide[]>();
export function guides(locale: LocaleCode = "en"): readonly Guide[] {
  const hit = cache.get(locale);
  if (hit) return hit;
  const loaded = loadGuides(process.cwd(), undefined, locale);
  cache.set(locale, loaded);
  return loaded;
}

/** Locales that have at least one guide (English first). */
export function guideLocales(): readonly LocaleCode[] {
  return LOCALE_CODES.filter((l) => guides(l).length > 0);
}

/** Locales in which `slug` exists. */
export function slugLocales(slug: string): readonly LocaleCode[] {
  return LOCALE_CODES.filter((l) => guides(l).some((g) => g.slug === slug));
}

export const BRAND = "How poor am I?";

export function guideChrome(locale: LocaleCode = "en"): GuideChrome {
  return {
    siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteName, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: GUIDE_LABELS[locale],
  };
}

export function guideMetadata(g: Guide, locale: LocaleCode = "en"): Metadata {
  const m = buildMetadata({
    siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteName, locale, defaultPath: `/guides/${g.slug}`, title: g.seoTitle, description: g.description,
    ogImage: `/og/en/guides-${g.slug}.png`, locales: slugLocales(g.slug),
  });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: g.date, modifiedTime: g.reviewed } };
}

export function hubMetadata(locale: LocaleCode = "en"): Metadata {
  const c = GUIDES_HUB[locale];
  return buildMetadata({
    siteUrl: SITE_URL, brand: getDictionary(locale).meta.siteName, locale, defaultPath: "/guides", title: c.title, description: c.description,
    ogImage: "/og/en/guides.png", locales: guideLocales(),
  });
}
