import type { MetadataRoute } from "next";
import { router, SITE_URL } from "@/site.config";
import { LOCALE_CODES } from "@family/i18n/locales";
import { buildHreflangAlternates } from "@family/i18n/urls";

export const dynamic = "force-static";

const PRIORITY: Readonly<Record<string, number>> = {
  home: 1.0,
  section: 0.8,
  country: 0.8,
  "nested-country": 0.7,
};

/**
 * One entry per route in the single route table, each with the full hreflang
 * set. Removed countries are not in the router, so they are not listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();
  return router.routes().map((route) => {
    const base = PRIORITY[route.kind] ?? 0.5;
    return {
      url: `${SITE_URL}${route.url}`,
      lastModified: now,
      changeFrequency: route.kind === "home" ? "weekly" : "monthly",
      priority: route.locale === "en" ? base : Math.max(0.1, +(base - 0.05).toFixed(2)),
      alternates: { languages: buildHreflangAlternates(SITE_URL, route.path, LOCALE_CODES) },
    };
  });
}
