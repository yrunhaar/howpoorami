import { COUNTRIES } from "@family/i18n/countries";

/**
 * Map of lowercase ISO2 -> slug for countries whose old two-letter URL ever
 * existed (appears in the captured legacy sitemap). Redirects are generated
 * only for these; a country added later never had an old URL to redirect.
 */
export function legacyIso2ToSlug(legacyUrls: readonly string[]): Readonly<Record<string, string>> {
  const seen = new Set<string>();
  for (const url of legacyUrls) {
    for (const seg of url.replace(/^https?:\/\/[^/]+/, "").split("/")) {
      if (/^[a-z]{2}$/.test(seg)) seen.add(seg);
    }
  }
  return Object.fromEntries(COUNTRIES.filter((c) => seen.has(c.iso2.toLowerCase())).map((c) => [c.iso2.toLowerCase(), c.slug]));
}
