import { CATALOG, CHANGELOG } from "@/lib/catalog";
import { DATA_PAGES } from "@family/i18n/data-pages";
import type { LocaleCode } from "@family/i18n/locales";
import { JsonLd } from "@family/ui/JsonLd";
import { sectionBlocks } from "@/lib/jsonld-site";
import { localePath } from "@family/i18n/urls";

/** /changelog: dated refresh records grouped by month; each entry links to its dataset row. */
export default function ChangelogPage({ locale }: { readonly locale: LocaleCode }) {
  const c = DATA_PAGES[locale].changelog;
  const title = (id: string) => CATALOG.find((d) => d.id === id)?.title ?? id;
  return (
    <main className="bg-bg-primary text-text-primary min-h-screen pt-20 pb-16 px-4">
      <JsonLd blocks={sectionBlocks(locale, "changelog", c.h1)} />
      <div className="mx-auto max-w-3xl">
        <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl">{c.h1}</h1>
        <p className="mt-4 text-text-secondary leading-relaxed">{c.intro}</p>
        <p className="mt-2 text-sm"><a href="/changelog/feed.xml" className="text-[color:var(--accent)] hover:underline">{c.feed}</a></p>
        {CHANGELOG.length === 0 && <p className="mt-8 text-text-secondary">{c.empty}</p>}
        {CHANGELOG.map((m) => (
          <section key={m.month} className="mt-10">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl">{m.month}</h2>
            <ul className="mt-3 divide-y divide-border-subtle border-y border-border-subtle">
              {m.entries.map((e) => (
                <li key={`${e.date}-${e.dataset}`} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3 text-sm">
                  <time dateTime={e.date} className="font-mono text-text-secondary">{e.date}</time>
                  <span className="rounded bg-bg-card px-2 py-0.5 text-xs">{e.kind === "added" ? c.added : c.updated}</span>
                  <a href={`${localePath(locale, "/data")}#${e.dataset}`} className="font-medium hover:underline">{title(e.dataset)}</a>
                  <span className="text-text-secondary">{e.vintage_to} · {e.rows.toLocaleString("en")} {c.rows}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
