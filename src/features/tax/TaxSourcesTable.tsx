import { getCountryByIso2 } from "@family/i18n/countries";
import type { LocaleCode } from "@family/i18n/locales";
import { TAX_COPY } from "./copy";
import { TAX } from "./data";
import { sortedTaxCodes } from "./model";

/** Every country's source, year and a link to the publisher. Server component. */
export default function TaxSourcesTable({ locale }: { readonly locale: LocaleCode }) {
  const copy = TAX_COPY[locale];
  const name = (cc: string): string => getCountryByIso2(cc)?.forms[locale].name ?? cc;
  const codes = sortedTaxCodes(TAX, name);
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{copy.tableTitle}</caption>
        <thead>
          <tr className="border-b border-fg text-left text-xs font-semibold text-fg-subtle">
            <th scope="col" className="py-3 pr-3">{copy.colCountry}</th>
            <th scope="col" className="py-3 pr-3">{copy.colSource}</th>
            <th scope="col" className="w-16 py-3 text-right">{copy.colYear}</th>
          </tr>
        </thead>
        <tbody>
          {codes.map((cc) => {
            const e = TAX.countries[cc];
            return (
              <tr key={cc} className="border-b border-hairline align-top">
                <td className="whitespace-nowrap py-3 pr-3 font-medium text-fg">{name(cc)}</td>
                <td className="py-3 pr-3 text-xs leading-relaxed text-fg-muted">
                  {e.source}
                  {e.url ? (
                    <>
                      {" "}
                      <a href={e.url} target="_blank" rel="noopener noreferrer" className="link-draw whitespace-nowrap text-accent-text">{copy.sourceLink} ↗</a>
                    </>
                  ) : null}
                </td>
                <td className="num py-3 text-right text-xs text-fg-subtle">{e.year}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-4 max-w-[70ch] text-xs leading-relaxed text-fg-subtle">{copy.note} {TAX.citation}.</p>
    </div>
  );
}
