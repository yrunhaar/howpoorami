import type { Metadata } from "next";
import { buildMetadata } from "@family/seo/metadata";
import { SITE_URL } from "@/site.config";
import { getDictionary } from "@/lib/i18n";
import type { Landing } from "@/lib/landings";

export function landingMetadata(l: Landing): Metadata {
  return buildMetadata({
    siteUrl: SITE_URL, brand: getDictionary("en").meta.siteName, locale: "en", defaultPath: `/${l.slug}`, title: l.seoTitle, description: l.description,
    ogImage: `/og/en/${l.slug}.png`, locales: ["en"],
  });
}
