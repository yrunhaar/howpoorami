/** howpoorami JSON-LD block sets, built from the family builders. */
import { SITE_URL, SITE_OG_IMAGE } from "@/site.config";
import { SITES } from "@family/sites";
import { DATA_PAGES } from "@family/i18n/data-pages";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { breadcrumbList, dataCatalog, dataset, organization, webSite, type DatasetInput, type JsonLdBlock } from "@family/seo/jsonld";
import type { Country } from "@family/i18n/countries";
import { isAllCountryCode } from "@/data/countries-extended";
import { getIncomePage } from "@/lib/income-page";
import { CATALOG, catalogEntry } from "@/lib/catalog";
import { getDictionary } from "@/lib/i18n";
import type { CatalogEntry } from "@family/seo/catalog";

const SITE = SITES.howpoorami;

export function datasetInput(e: CatalogEntry, overrides: Partial<DatasetInput> = {}): DatasetInput {
  return {
    name: e.title, description: e.metric, url: `${SITE_URL}/data#${e.id}`, sourceUrl: e.sourceUrl, publisher: e.publisher,
    licence: e.licence, citation: e.citation, dateModified: e.updatedAt, temporalCoverage: `/${e.latestYear}`, ...overrides,
  };
}

export function homeBlocks(locale: LocaleCode): JsonLdBlock[] {
  const meta = getDictionary(locale).meta;
  return [
    webSite({ name: meta.siteName, url: `${SITE_URL}${localePath(locale, "/")}`, inLanguage: LOCALES[locale].bcp47, description: meta.homeDescription }),
    organization({ name: SITE.brand, url: SITE_URL, logo: `${SITE_URL}${SITE_OG_IMAGE}` }),
  ];
}

export function sectionBlocks(locale: LocaleCode, section: string, title: string): JsonLdBlock[] {
  const home = DATA_PAGES[locale].home;
  return [breadcrumbList([
    { name: home, url: `${SITE_URL}${localePath(locale, "/")}` },
    { name: title, url: `${SITE_URL}${localePath(locale, `/${section}`)}` },
  ])];
}

export function dataPageBlocks(locale: LocaleCode): JsonLdBlock[] {
  const c = DATA_PAGES[locale].data;
  const url = `${SITE_URL}${localePath(locale, "/data")}`;
  return [
    ...sectionBlocks(locale, "data", c.h1),
    dataCatalog({ name: c.h1, url, description: c.description, datasets: CATALOG.map((e) => datasetInput(e, { url: `${url}#${e.id}` })) }),
  ];
}

export function countryBlocks(locale: LocaleCode, country: Country, code: string): JsonLdBlock[] {
  const form = country.forms[locale];
  const url = `${SITE_URL}${localePath(locale, `/${country.slug}`)}`;
  const id = isAllCountryCode(code) ? "wid-wealth" : getIncomePage(code)?.source;
  const entry = id ? catalogEntry(id) : undefined;
  return [
    breadcrumbList([
      { name: DATA_PAGES[locale].home, url: `${SITE_URL}${localePath(locale, "/")}` },
      { name: form.name, url },
    ]),
    ...(entry
      ? [dataset(datasetInput(entry, {
          name: `${country.forms.en.name}: ${entry.title}`, description: `${entry.metric} for ${country.forms.en.name}, latest year ${entry.latestYear}.`,
          url, spatialCoverage: country.forms.en.name, inLanguage: LOCALES[locale].bcp47,
        }))]
      : []),
  ];
}
