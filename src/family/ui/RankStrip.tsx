export interface RankMarker { readonly p: number; readonly label: string }

export interface RankStripProps {
  /** 0-100, where the reader (or the median) sits. */
  readonly you: RankMarker;
  readonly markers?: readonly RankMarker[];
  readonly reference?: RankMarker;
  /** Optional density, one value per bin from the poorest to the richest. */
  readonly density?: readonly number[];
  readonly label: string;
}

const clamp = (p: number) => Math.min(100, Math.max(0, p));

/** Percentile axis 0-100 with a "you" pin. Pure CSS, readable without JS, exposed as an image with a text label. */
export function RankStrip({ you, markers = [], reference, density, label }: RankStripProps) {
  const max = density ? Math.max(...density, 1) : 1;
  return (
    <figure role="img" aria-label={`${label}: ${you.label}`} className="relative w-full pt-9 pb-8" data-rank-strip>
      <div className="relative h-14 flex items-end gap-px">
        {(density ?? Array.from({ length: 40 }, () => 0.35)).map((d, i, a) => {
          const filled = (i + 0.5) / a.length * 100 <= you.p;
          return (
            <span
              key={i}
              className={`flex-1 rounded-t-[2px] ${filled ? "bg-accent/80" : "bg-data-dist-fill"}`}
              style={{ height: `${Math.max(8, (d / max) * 100)}%` }}
            />
          );
        })}
      </div>
      <div className="h-px w-full bg-hairline-strong" />
      {markers.map((m) => (
        <span key={m.p} className="absolute bottom-0 -translate-x-1/2 text-label text-fg-subtle" style={{ left: `${clamp(m.p)}%` }}>
          {m.label}
        </span>
      ))}
      {reference ? (
        <span className="absolute top-0 -translate-x-1/2 text-label text-data-ref" style={{ left: `${clamp(reference.p)}%` }}>
          {reference.label}
        </span>
      ) : null}
      <span className="you-pin absolute top-0 bottom-6 flex w-0 -translate-x-1/2 flex-col items-center" style={{ left: `${clamp(you.p)}%` }}>
        <span className="whitespace-nowrap rounded-xs bg-accent px-2 py-0.5 text-label text-accent-fg">{you.label}</span>
        <span className="w-0.5 flex-1 bg-accent" />
        <span className="size-2.5 rounded-full bg-accent ring-4 ring-surface" />
      </span>
    </figure>
  );
}
