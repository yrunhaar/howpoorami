/** howpoorami guides: the shared engine plus this site's chrome. English only. */
import { loadGuides, type Guide } from "@family/guides/loader";
import { GUIDE_LABELS_EN, type GuideChrome } from "@family/guides/GuideArticle";
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { buildMetadata } from "@family/seo/metadata";
import type { Metadata } from "next";
import { guidesHub } from "@/lib/guides-hub";

export { guidesHub };

let cache: Guide[] | null = null;
export function guides(): readonly Guide[] {
  cache ??= loadGuides();
  return cache;
}

export const BRAND = "How Poor Am I?";

export const guideChrome: GuideChrome = {
  siteUrl: SITE_URL, brand: BRAND, ogImage: SITE_OG_IMAGE, logo: `${SITE_URL}${SITE_OG_IMAGE}`, labels: GUIDE_LABELS_EN,
};


export function guideMetadata(g: Guide): Metadata {
  const m = buildMetadata({
    siteUrl: SITE_URL, brand: BRAND, locale: "en", defaultPath: `/guides/${g.slug}`, title: g.seoTitle, description: g.description,
    ogImage: `/og/en/guides-${g.slug}.png`, locales: ["en"],
  });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: g.date, modifiedTime: g.reviewed } };
}

export function hubMetadata(): Metadata {
  return buildMetadata({
    siteUrl: SITE_URL, brand: BRAND, locale: "en", defaultPath: "/guides", title: guidesHub.title, description: guidesHub.description,
    ogImage: "/og/en/guides.png", locales: ["en"],
  });
}
