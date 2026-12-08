import { CATALOG } from "@/lib/catalog";
import { DATA_PAGES } from "@family/i18n/data-pages";
import type { LocaleCode } from "@family/i18n/locales";
import { JsonLd } from "@family/ui/JsonLd";
import { dataPageBlocks } from "@/lib/jsonld-site";

/** /data: generated from the source registry and provenance of the last refresh. */
export default function DataPage({ locale }: { readonly locale: LocaleCode }) {
  const c = DATA_PAGES[locale].data;
  return (
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <JsonLd blocks={dataPageBlocks(locale)} />
      <div className="mx-auto max-w-5xl">
        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl">{c.h1}</h1>
        <p className="mt-4 max-w-3xl text-text-secondary leading-relaxed">{c.intro}</p>
        <div className="mt-8 overflow-x-auto rounded-xl border border-border-subtle">
          <table className="w-full text-sm text-left">
            <thead className="bg-bg-card text-text-secondary">
              <tr>
                {[c.cols.dataset, c.cols.source, c.cols.licence, c.cols.latest, c.cols.updated, c.cols.checked, c.cols.version].map((h) => (
                  <th key={h} scope="col" className="px-3 py-2 font-medium whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CATALOG.map((e) => (
                <tr key={e.id} id={e.id} className="border-t border-border-subtle align-top">
                  <th scope="row" className="px-3 py-2 font-medium">
                    <a href={e.sourceUrl} rel="noopener noreferrer" target="_blank" className="text-[color:var(--accent)] hover:underline">{e.title}</a>
                    <span className="block text-xs font-normal text-text-secondary mt-1">{c.cadence}: {e.cadence}</span>
                  </th>
                  <td className="px-3 py-2">{e.publisher}</td>
                  <td className="px-3 py-2">{e.licence}</td>
                  <td className="px-3 py-2 font-mono">{e.latestYear}</td>
                  <td className="px-3 py-2 font-mono whitespace-nowrap"><time dateTime={e.updatedAt}>{e.updatedAt}</time></td>
                  <td className="px-3 py-2 font-mono whitespace-nowrap"><time dateTime={e.checkedAt}>{e.checkedAt}</time></td>
                  <td className="px-3 py-2 font-mono text-xs">{e.vintage}<span className="block text-text-secondary">{e.sha}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="mt-10 font-[family-name:var(--font-heading)] text-2xl">{c.cite}</h2>
        <ul className="mt-3 space-y-2 text-sm text-text-secondary">
          {CATALOG.map((e) => <li key={e.id}>{e.citation}</li>)}
        </ul>
      </div>
    </main>
  );
}
