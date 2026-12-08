import type { ReactNode } from "react";

export interface SourceBadgeProps {
  /** Publisher and series, e.g. "WID.world, pre-tax national income". */
  readonly source: string;
  /** Latest data year of the figure. */
  readonly year: number | string;
  /** ISO date the values last changed (provenance `updated_at`). */
  readonly updated: string;
  readonly href?: string;
  /** Visible labels, already localized by the caller. */
  readonly labels?: { readonly source: string; readonly updated: string };
  readonly children?: ReactNode;
}

const DEFAULT_LABELS = { source: "Source", updated: "Updated" } as const;

/** One-line provenance under every figure: source, data year, last update. */
export function SourceBadge({ source, year, updated, href, labels = DEFAULT_LABELS, children }: SourceBadgeProps) {
  const name = href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2 hover:text-fg">
      {source}
    </a>
  ) : (
    source
  );
  return (
    <p data-source-badge className="mt-3 text-center font-mono text-[11px] leading-snug text-fg-subtle">
      <span className="sr-only">{labels.source}: </span>
      {name} <span aria-hidden="true">·</span> {year} <span aria-hidden="true">·</span> {labels.updated} {updated}
      {children}
    </p>
  );
}
