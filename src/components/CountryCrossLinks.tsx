import sisters from "../../data/sisters.json";
import { CrossLinks } from "@family/ui/CrossLinks";
import { crossLinksFor, type FamilyIndex } from "@family/seo/cross-links";
import { DATA_PAGES } from "@family/i18n/data-pages";
import type { LocaleCode } from "@family/i18n/locales";

/** Same-country links to the sister sites (data/sisters.json, refreshed by `pnpm seo:sisters`). */
export default function CountryCrossLinks({ slug, locale }: { readonly slug: string; readonly locale: LocaleCode }) {
  const links = crossLinksFor("howpoorami", slug, locale, sisters as unknown as FamilyIndex[]);
  return <CrossLinks links={links} copy={{ heading: DATA_PAGES[locale].otherLenses }} />;
}
