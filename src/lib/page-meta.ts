/**
 * howpoorami page metadata: picks the localized dictionary strings and hands
 * them to the family builder, which owns brand, canonical and hreflang.
 */
import type { Metadata } from "next";
import { getDictionary, interpolate, type Dictionary } from "@/lib/i18n";
import { getCountryBySlug } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { buildMetadata } from "@family/seo/metadata";
import { SITE_URL } from "@/site.config";
import { resolveCountryCode } from "@/lib/seo";
import { getIncomePage } from "@/lib/income-page";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { BILLIONAIRE_COPY } from "@/features/billionaires/copy";

type Meta = Dictionary["meta"];

const SECTION_KEYS: Readonly<Record<string, readonly [keyof Meta, keyof Meta]>> = {
  "compare-countries": ["compareCountriesTitle", "compareCountriesDescription"],
  report: ["reportTitle", "reportDescription"],
  map: ["mapTitle", "mapDescription"],
  about: ["aboutTitle", "aboutDescription"],
  faq: ["faqTitle", "faqDescription"],
  methodology: ["methodologyTitle", "methodologyDescription"],
};

function base(locale: LocaleCode, defaultPath: string) {
  const meta = getDictionary(locale).meta;
  return { meta, common: { siteUrl: SITE_URL, brand: meta.siteName, locale, defaultPath, ogImage: `/og/${locale}/home.png` } };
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
  const { meta, common } = base(locale, `/${section}`);
  if (section === "data" || section === "changelog") {
    const c = DATA_PAGES[locale][section];
    return buildMetadata({ ...common, title: c.title, description: c.description, ogImage: `/og/${locale}/${section === "data" ? "data" : "home"}.png` });
  }
  if (section === "how-long") {
    const c = BILLIONAIRE_COPY[locale];
    return buildMetadata({ ...common, title: c.metaTitle, description: c.metaDescription });
  }
  const keys = SECTION_KEYS[section];
  if (!keys) return {};
  return buildMetadata({ ...common, ...(section === "about" ? { ogImage: `/og/${locale}/about.png` } : {}), title: meta[keys[0]], description: meta[keys[1]] });
}

export function countryMetadata(locale: LocaleCode, countrySlug: string): Metadata {
  const country = getCountryBySlug(countrySlug);
  if (!country) return {};
  const { meta, common } = base(locale, `/${countrySlug}`);
  const form = country.forms[locale];
  const vars = { country: form.name, inCountry: form.in };
  // Income-only countries have no wealth page, so the wealth wording of the curated templates would be wrong.
  const neutral = country.grammar === "neutral" || getIncomePage(country.iso2)?.wealth !== true;
  return buildMetadata({
    ...common,
    ogImage: `/og/${locale}/${countrySlug}.png`,
    title: interpolate(neutral ? meta.countryNeutralTitleTemplate : meta.countryTitleTemplate, vars),
    description: interpolate(neutral ? meta.countryNeutralDescriptionTemplate : meta.countryDescriptionTemplate, vars),
    ogTitle: interpolate(neutral ? meta.countryNeutralOgTitleTemplate : meta.countryOgTitleTemplate, vars),
    ogDescription: interpolate(neutral ? meta.countryNeutralOgDescriptionTemplate : meta.countryOgDescriptionTemplate, vars),
  });
}
