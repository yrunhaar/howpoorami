import { CATALOG } from "@/lib/catalog";
import { DATA_PAGES } from "@family/i18n/data-pages";
import type { LocaleCode } from "@family/i18n/locales";

/** Generated "Sources and vintages" table plus the WID/PIP, PPP and uprating notes, appended to /methodology. */
export default function MethodologyDataSection({ locale }: { readonly locale: LocaleCode }) {
  const m = DATA_PAGES[locale].method;
  const cols = DATA_PAGES[locale].data.cols;
  return (
    <section className="bg-bg-primary text-text-primary px-4 pb-16">
      <div className="mx-auto max-w-4xl">
        <h2 id="sources-and-vintages" className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl">{m.sourcesHeading}</h2>
        <p className="mt-3 text-sm text-text-secondary">{m.sourcesIntro}</p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border-subtle">
          <table className="w-full text-sm text-left">
            <thead className="bg-bg-card text-text-secondary">
              <tr>{[cols.dataset, cols.source, cols.licence, cols.latest, cols.version].map((h) => <th key={h} scope="col" className="px-3 py-2 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {CATALOG.map((e) => (
                <tr key={e.id} className="border-t border-border-subtle">
                  <th scope="row" className="px-3 py-2 font-medium">{e.title}</th>
                  <td className="px-3 py-2">{e.publisher}</td>
                  <td className="px-3 py-2">{e.licence}</td>
                  <td className="px-3 py-2 font-mono">{e.latestYear}</td>
                  <td className="px-3 py-2 font-mono text-xs">{e.vintage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {[
          [m.widPipHeading, m.widPip],
          [m.pppHeading, m.ppp],
          [m.upratingHeading, m.uprating],
        ].map(([h, t]) => (
          <div key={h} className="mt-8">
            <h3 className="font-[family-name:var(--font-heading)] text-xl">{h}</h3>
            <p className="mt-2 text-text-secondary leading-relaxed">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
