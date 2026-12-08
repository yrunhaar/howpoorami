import type { ReactNode } from "react";
import type { LocaleCode } from "../i18n/locales";

export interface Citation {
  readonly title: string;
  readonly publisher: string;
  readonly year: number | string;
  readonly url: string;
  readonly licence?: string;
}

export interface SourceBadgeProps {
  /** Publisher and series, e.g. "WID.world, pre-tax national income". */
  readonly source: string;
  /** The figure's own observation year, never the dataset's latest year. */
  readonly year: number | string;
  /** ISO date the values last changed (provenance `updated_at`). */
  readonly updated: string;
  readonly href?: string;
  /** Visible labels, already localized by the caller. */
  readonly labels?: { readonly source: string; readonly updated: string };
  /** Full citation shown in a disclosure popover. */
  readonly citation?: Citation;
  readonly locale?: LocaleCode;
  readonly children?: ReactNode;
}

const DEFAULT_LABELS = { source: "Source", updated: "Updated" } as const;

interface CiteCopy { readonly cite: string; readonly title: string; readonly publisher: string; readonly year: string; readonly licence: string; readonly link: string }
const CITE: Readonly<Record<LocaleCode, CiteCopy>> = {
  en: { cite: "Cite", title: "Title", publisher: "Publisher", year: "Year", licence: "Licence", link: "URL" },
  es: { cite: "Citar", title: "Título", publisher: "Editor", year: "Año", licence: "Licencia", link: "URL" },
  de: { cite: "Zitieren", title: "Titel", publisher: "Herausgeber", year: "Jahr", licence: "Lizenz", link: "URL" },
  fr: { cite: "Citer", title: "Titre", publisher: "Éditeur", year: "Année", licence: "Licence", link: "URL" },
  pt: { cite: "Citar", title: "Título", publisher: "Editor", year: "Ano", licence: "Licença", link: "URL" },
  it: { cite: "Cita", title: "Titolo", publisher: "Editore", year: "Anno", licence: "Licenza", link: "URL" },
  ja: { cite: "引用", title: "タイトル", publisher: "発行元", year: "年", licence: "ライセンス", link: "URL" },
  "zh-cn": { cite: "引用", title: "标题", publisher: "发布方", year: "年份", licence: "许可", link: "URL" },
};

/** One-line provenance under every figure: source, data year, last update, with a citation popover. */
export function SourceBadge({ source, year, updated, href, labels = DEFAULT_LABELS, citation, locale = "en", children }: SourceBadgeProps) {
  const c = CITE[locale];
  const name = href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 hover:text-fg">
      {source}
    </a>
  ) : (
    source
  );
  return (
    <div data-source-badge className="relative mt-3 text-left font-mono text-[11px] leading-relaxed text-fg-subtle">
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <span className="sr-only">{labels.source}: </span>
        <span>{name}</span>
        <span aria-hidden="true">·</span>
        <span>{year}</span>
        <span aria-hidden="true">·</span>
        <span>{labels.updated} {updated}</span>
        {citation ? (
          <details className="group relative inline-block">
            <summary className="inline-flex min-h-6 cursor-pointer list-none items-center rounded-sm border border-hairline px-1.5 text-fg-muted hover:text-fg">
              {c.cite}
            </summary>
            <dl className="absolute left-0 top-full z-20 mt-2 grid w-72 max-w-[85vw] grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-md border border-hairline-strong bg-surface-raised p-3 text-xs text-fg shadow-2">
              <dt className="text-fg-muted">{c.title}</dt><dd>{citation.title}</dd>
              <dt className="text-fg-muted">{c.publisher}</dt><dd>{citation.publisher}</dd>
              <dt className="text-fg-muted">{c.year}</dt><dd>{citation.year}</dd>
              <dt className="text-fg-muted">{c.link}</dt><dd className="break-all"><a href={citation.url} target="_blank" rel="noopener noreferrer" className="underline">{citation.url}</a></dd>
              {citation.licence ? (<><dt className="text-fg-muted">{c.licence}</dt><dd>{citation.licence}</dd></>) : null}
            </dl>
          </details>
        ) : null}
        {children}
      </div>
    </div>
  );
}
