/**
 * Site-level configuration for howpoorami. The only place that knows which
 * countries are published; everything else asks the router.
 */
import publishedCodes from "@/generated/published.json";
import { COUNTRIES, type Country } from "@family/i18n/countries";
import { createRouter } from "@family/i18n/routes";

export const SITE_URL = "https://howpoorami.org";
export const SITE_OG_IMAGE = "/og-image.png";

/** Top-level static pages (each has an English and a localized version). */
export const SECTIONS = [
  "compare-countries",
  "report",
  "map",
  "about",
  "faq",
  "methodology",
] as const;

/** Sections that also have a `/{section}/{country}` page. */
export const NESTED_COUNTRY_SECTIONS = [] as const;

/** Removed features: legacy section -> nearest relevant page (301). The billionaire comparison has no open source. */
export const REMOVED_SECTIONS: Readonly<Record<string, string>> = { "how-long": "/compare-countries" };

/**
 * Which countries get pages: those with sourced wealth data (WID, quality > 0)
 * in the committed snapshots, as built into `src/generated/published.json`.
 * Countries without a sourced figure are not emitted (404, no redirect).
 */
export type PublishedCountrySource = () => readonly Country[];

export const currentDatasetCountries: PublishedCountrySource = () =>
  COUNTRIES.filter((c) => (publishedCodes as readonly string[]).includes(c.iso2));

export function createSiteRouter(source: PublishedCountrySource = currentDatasetCountries) {
  return createRouter({
    sections: SECTIONS,
    nestedCountrySections: NESTED_COUNTRY_SECTIONS,
    countrySlugs: source().map((c) => c.slug),
  });
}

export const router = createSiteRouter();
