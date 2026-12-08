export interface CompareRow {
  readonly label: string;
  readonly value: number;
  /** Pre-formatted in the reader's locale. */
  readonly display: string;
  readonly role: "you" | "ref" | "other";
  readonly delta?: string;
}

const FILL = { you: "bg-accent", ref: "bg-data-ref", other: "bg-data-dist" } as const;

/** 2-6 labelled horizontal bars on a shared scale; the "you" row is the accent, the rest recede. */
export function CompareBars({ rows, max }: { readonly rows: readonly CompareRow[]; readonly max?: number }) {
  const top = max ?? Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className="flex flex-col gap-4" data-compare-bars>
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[minmax(0,7rem)_1fr_auto] items-center gap-3 sm:grid-cols-[10rem_1fr_auto]">
          <span className={`text-sm ${r.role === "you" ? "font-medium text-fg" : "text-fg-muted"}`}>{r.label}</span>
          <span className="h-3 rounded-full bg-surface-sunken" aria-hidden="true">
            <span className={`bar-fill block h-full rounded-full ${FILL[r.role]}`} style={{ width: `${Math.max(1.5, (r.value / top) * 100)}%` }} />
          </span>
          <span className="num text-sm font-medium text-fg">
            {r.display}
            {r.delta ? <span className="hairline-pill ml-2 text-label text-fg-muted">{r.delta}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
