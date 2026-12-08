import type { ReactNode } from "react";

export interface PullQuoteProps {
  /** Verbatim text, without quotation marks. */
  readonly text: string;
  /** "Name, role/institution, document". */
  readonly attribution: string;
  readonly year: number | string;
  readonly sourceUrl: string;
  readonly sourceLabel?: string;
}

/** Editorial pull quote: large italic display type, accent rule, attribution with source link and year. */
export function PullQuote({ text, attribution, year, sourceUrl, sourceLabel }: PullQuoteProps) {
  return (
    <figure className="container-page my-14 mx-auto max-w-3xl border-l-4 pl-6 sm:pl-8" style={{ borderColor: "var(--accent)" }}>
      <blockquote cite={sourceUrl}>
        <p className="font-display text-3xl italic leading-snug text-fg sm:text-4xl">{`“${text}”`}</p>
      </blockquote>
      <figcaption className="mt-4 text-sm text-fg-muted">
        {attribution}, {year}.{" "}
        <a href={sourceUrl} rel="noopener noreferrer" target="_blank" className="text-[color:var(--accent)] underline underline-offset-2">
          {sourceLabel ?? "Source"}
        </a>
      </figcaption>
    </figure>
  );
}

export interface DataCalloutProps {
  /** The one number, already formatted for the locale. */
  readonly figure: string;
  /** One comparison sentence. */
  readonly children: ReactNode;
  /** Source badge, normally a `SourceBadge`. */
  readonly badge: ReactNode;
}

/** One number, one comparison, source and year. */
export function DataCallout({ figure, children, badge }: DataCalloutProps) {
  return (
    <aside className="my-10 rounded-xl border border-hairline bg-surface-raised p-6" role="note">
      <p className="font-display text-5xl font-semibold leading-none text-[color:var(--accent)]">{figure}</p>
      <p className="mt-3 max-w-[62ch] leading-relaxed text-fg/80">{children}</p>
      <div className="mt-3 text-sm text-fg-muted">{badge}</div>
    </aside>
  );
}
