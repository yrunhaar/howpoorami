/**
 * Site-level configuration for howpoorami. The only place that knows which
 * countries are published; everything else asks the router.
 */
import publishedCodes from "@/generated/published.json";
import incomePages from "@/generated/income-pages.json";
import { COUNTRIES, type Country } from "@family/i18n/countries";
import { createRouter } from "@family/i18n/routes";

export const SITE_URL = "https://howpoorami.org";
/** Publisher text shown on About and in citations. The single place to change it; no placeholder may ship. */
export const publisher = "an independent, non-commercial project";
export const REPO_URL = "https://github.com/yrunhaar/howpoorami";

export const SITE_OG_IMAGE = "/og/en/home.png";

/** Top-level static pages (each has an English and a localized version). */
export const SECTIONS = [
  "compare-countries",
  "how-long",
  "report",
  "map",
  "about",
  "faq",
  "methodology",
  "data",
  "changelog",
] as const;

/** Sections that also have a `/{section}/{country}` page. */
export const NESTED_COUNTRY_SECTIONS = [] as const;

/** Legacy per-country sections that now fold into one page: `/how-long/{country}` -> `/how-long` (301). The billionaire comparison is sourced from Forbes RTB via komed3/rtb-api. */
export const REMOVED_SECTIONS: Readonly<Record<string, string>> = { "how-long": "/how-long" };

/**
 * Which countries get pages: those with sourced wealth data (WID, quality > 0,
 * `published.json`) plus those with sourced income data only (WID income or
 * World Bank PIP, `income-pages.json`). Countries without a sourced figure
 * are not emitted (404, no redirect).
 */
const PUBLISHED_ISO2: ReadonlySet<string> = new Set([
  ...(publishedCodes as readonly string[]),
  ...Object.keys(incomePages),
]);

export type PublishedCountrySource = () => readonly Country[];

export const currentDatasetCountries: PublishedCountrySource = () =>
  COUNTRIES.filter((c) => PUBLISHED_ISO2.has(c.iso2));

export function createSiteRouter(source: PublishedCountrySource = currentDatasetCountries) {
  return createRouter({
    sections: SECTIONS,
    nestedCountrySections: NESTED_COUNTRY_SECTIONS,
    countrySlugs: source().map((c) => c.slug),
  });
}

export const router = createSiteRouter();
