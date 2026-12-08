/**
 * howpoorami page metadata: picks the localized dictionary strings and hands
 * them to the family builder, which owns brand, canonical and hreflang.
 */
import type { Metadata } from "next";
import { getDictionary, interpolate, type Dictionary } from "@/lib/i18n";
import { getCountryBySlug } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { buildMetadata } from "@family/seo/metadata";
import { RICHEST_BY_COUNTRY } from "@/data/billionaires";
import { SITE_OG_IMAGE, SITE_URL } from "@/site.config";
import { resolveCountryCode } from "@/lib/seo";

type Meta = Dictionary["meta"];

const SECTION_KEYS: Readonly<Record<string, readonly [keyof Meta, keyof Meta]>> = {
  "how-long": ["compareTitle", "compareDescription"],
  "compare-countries": ["compareCountriesTitle", "compareCountriesDescription"],
  report: ["reportTitle", "reportDescription"],
  map: ["mapTitle", "mapDescription"],
  about: ["aboutTitle", "aboutDescription"],
  faq: ["faqTitle", "faqDescription"],
  methodology: ["methodologyTitle", "methodologyDescription"],
};

function base(locale: LocaleCode, defaultPath: string) {
  const meta = getDictionary(locale).meta;
  return { meta, common: { siteUrl: SITE_URL, brand: meta.siteName, locale, defaultPath, ogImage: SITE_OG_IMAGE } };
}

export function homeMetadata(locale: LocaleCode): Metadata {
  const { meta, common } = base(locale, "/");
  return buildMetadata({
    ...common,
    title: meta.homeTitle,
    description: meta.homeDescription,
    ogTitle: meta.homeOgTitle,
    ogDescription: meta.homeOgDescription,
  });
}

export function sectionMetadata(locale: LocaleCode, section: string): Metadata {
  const keys = SECTION_KEYS[section];
  if (!keys) return {};
  const { meta, common } = base(locale, `/${section}`);
  return buildMetadata({ ...common, title: meta[keys[0]], description: meta[keys[1]] });
}

export function countryMetadata(locale: LocaleCode, countrySlug: string): Metadata {
  const country = getCountryBySlug(countrySlug);
  if (!country) return {};
  const { meta, common } = base(locale, `/${countrySlug}`);
  const form = country.forms[locale];
  const vars = { country: form.name, inCountry: form.in };
  return buildMetadata({
    ...common,
    title: interpolate(meta.countryTitleTemplate, vars),
    description: interpolate(meta.countryDescriptionTemplate, vars),
    ogTitle: interpolate(meta.countryOgTitleTemplate, vars),
    ogDescription: interpolate(meta.countryOgDescriptionTemplate, vars),
  });
}

export function nestedCountryMetadata(locale: LocaleCode, section: string, countrySlug: string): Metadata {
  const country = getCountryBySlug(countrySlug);
  const code = resolveCountryCode(countrySlug);
  if (!country || !code || section !== "how-long") return {};
  const { meta, common } = base(locale, `/${section}/${countrySlug}`);
  const richest = RICHEST_BY_COUNTRY[code];
  const richestSuffix = richest ? ` (${richest.name}, ${(richest.netWorth / 1e9).toFixed(1)}B USD)` : "";
  const vars = { country: country.forms[locale].name, richestSuffix };
  return buildMetadata({
    ...common,
    title: interpolate(meta.compareCountryTitleTemplate, vars),
    description: interpolate(meta.compareCountryDescriptionTemplate, vars),
  });
}
