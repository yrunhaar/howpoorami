import { getCountryByIso2 } from "@family/i18n/countries";

/** URL slug for a country code: the English kebab name ("DE" -> "germany"). */
export function countrySlug(code: string): string {
  return getCountryByIso2(code)?.slug ?? code.toLowerCase();
}
