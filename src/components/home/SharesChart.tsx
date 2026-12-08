import type { IncomeShares } from "@/lib/income-page";

export interface SharesChartProps {
  readonly shares: IncomeShares;
  readonly labels: { readonly bottom50: string; readonly middle40: string; readonly top10: string; readonly top1: string };
  /** Index of the reader's group (0 bottom 50 .. 3 top 1). */
  readonly youGroup: number;
  readonly youLabel: string;
  readonly fmtPct: (n: number) => string;
}

/** Share of national income by group; bars draw in, the reader's group in accent. */
export function SharesChart({ shares, labels, youGroup, youLabel, fmtPct }: SharesChartProps) {
  const rows = [
    { label: labels.bottom50, v: shares.bottom50 },
    { label: labels.middle40, v: shares.middle40 },
    { label: labels.top10, v: shares.top10 },
    { label: labels.top1, v: shares.top1 },
  ];
  const max = Math.max(...rows.map((r) => r.v)) * 1.1;
  return (
    <ul className="grid gap-4">
      {rows.map((r, i) => {
        const you = i === youGroup;
        return (
          <li key={r.label} className="grid grid-cols-[minmax(7rem,10rem)_1fr] items-center gap-4">
            <span className={`text-sm ${you ? "font-bold text-fg" : "font-medium text-fg-muted"}`}>
              {r.label}
              {you ? <span className="ml-2 text-accent-text">{youLabel}</span> : null}
            </span>
            <span className="relative flex h-9 items-center bg-surface-sunken">
              <span
                className={`draw-bar block h-full ${you ? "bg-accent" : "bg-fg-subtle"}`}
                style={{ width: `${(r.v / max) * 100}%`, ["--i" as string]: i }}
              />
              <span className="end-label num ml-2 text-sm font-semibold text-fg" style={{ ["--i" as string]: i - 6 }}>
                {fmtPct(r.v)}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
