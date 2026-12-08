import incomePages from "@/generated/income-pages.json";
import { ALL_COUNTRY_MAP, type AllCountryCode, isAllCountryCode } from "@/data/countries-extended";
import { getCountryBySlug } from "@family/i18n/countries";
import { countrySlug } from "@/lib/country-slug";
import { SITE_URL } from "@/site.config";

export { SITE_URL, countrySlug };

/** All country codes that get their own page (excludes GLOBAL) */
export const SEO_COUNTRY_CODES: readonly AllCountryCode[] = Object.keys(ALL_COUNTRY_MAP).filter(
  (c): c is AllCountryCode => c !== "GLOBAL" && isAllCountryCode(c)
);

export interface CountrySeoData {
  readonly code: AllCountryCode;
  readonly name: string;
  readonly slug: string; // English kebab-case country name, e.g. "united-states"
}

export function getCountrySeo(code: AllCountryCode): CountrySeoData {
  const country = ALL_COUNTRY_MAP[code];
  return {
    code,
    name: country.name,
    slug: countrySlug(code),
  };
}

export function getAllCountrySeo(): readonly CountrySeoData[] {
  return SEO_COUNTRY_CODES.map(getCountrySeo);
}

/** Inverse of `countrySlug`; null for unknown slugs and for GLOBAL. */
export function resolveCountryCode(slug: string): AllCountryCode | null {
  const iso2 = getCountryBySlug(slug)?.iso2;
  if (iso2 && iso2 !== "GLOBAL" && (isAllCountryCode(iso2) || iso2 in incomePages)) return iso2;
  return null;
}
