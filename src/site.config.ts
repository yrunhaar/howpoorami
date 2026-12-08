/**
 * Site-level configuration for howpoorami. The only place that knows which
 * countries are published; everything else asks the router.
 */
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { COUNTRIES, type Country } from "@family/i18n/countries";
import { createRouter } from "@family/i18n/routes";

export const SITE_URL = "https://howpoorami.org";
export const SITE_OG_IMAGE = "/og-image.png";

/** Top-level static pages (each has an English and a localized version). */
export const SECTIONS = [
  "how-long",
  "compare-countries",
  "report",
  "map",
  "about",
  "faq",
  "methodology",
] as const;

/** Sections that also have a `/{section}/{country}` page. */
export const NESTED_COUNTRY_SECTIONS = ["how-long"] as const;

/**
 * Which countries get pages. Today: every country in the bundled dataset.
 * P3 replaces this with the countries that have sourced data in
 * `data/registry.json`; nothing else needs to change.
 */
export type PublishedCountrySource = () => readonly Country[];

export const currentDatasetCountries: PublishedCountrySource = () =>
  COUNTRIES.filter((c) => c.iso2 in ALL_COUNTRY_MAP);

export function createSiteRouter(source: PublishedCountrySource = currentDatasetCountries) {
  return createRouter({
    sections: SECTIONS,
    nestedCountrySections: NESTED_COUNTRY_SECTIONS,
    countrySlugs: source().map((c) => c.slug),
  });
}

export const router = createSiteRouter();
