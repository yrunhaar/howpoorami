import type { TaxEntry } from "./model";
import { regressivityGap, taxBars } from "./model";
import type { TaxCopy } from "./copy";

export interface TaxRateChartProps {
  readonly entry: TaxEntry;
  readonly copy: TaxCopy;
  readonly fmtPct: (n: number) => string;
  readonly fmtGap: (n: number) => string;
}

/** Effective tax rate per wealth class as hairline bars; the richest class in accent. Draws in on scroll. */
export function TaxRateChart({ entry, copy, fmtPct, fmtGap }: TaxRateChartProps) {
  const bars = taxBars(entry);
  const max = Math.max(entry.nominalTopRate, ...bars.map((b) => b.rate)) * 1.08;
  const gap = regressivityGap(entry);
  return (
    <div>
      <ul className="grid gap-4">
        {bars.map((b, i) => {
          const last = i === bars.length - 1;
          return (
            <li key={b.key} className="grid grid-cols-[minmax(7rem,10rem)_1fr] items-center gap-4">
              <span className={`text-sm ${last ? "font-bold text-fg" : "font-medium text-fg-muted"}`}>{copy.classes[i]}</span>
              <span className="relative flex h-9 items-center bg-surface-sunken">
                <span className={`draw-bar block h-full ${last ? "bg-accent" : "bg-fg-subtle"}`} style={{ width: `${(b.rate / max) * 100}%`, ["--i" as string]: i }} />
                <span className="end-label num ml-2 text-sm font-semibold text-fg" style={{ ["--i" as string]: i - 6 }}>{fmtPct(b.rate)}</span>
              </span>
            </li>
          );
        })}
        <li className="grid grid-cols-[minmax(7rem,10rem)_1fr] items-center gap-4 border-t border-hairline pt-4">
          <span className="text-sm font-medium text-fg-subtle">{copy.statutory}</span>
          <span className="num text-sm font-semibold text-fg-muted">{fmtPct(entry.nominalTopRate)}</span>
        </li>
      </ul>
      {gap > 0 ? <p className="mt-4 max-w-[52ch] font-display text-lg italic leading-snug">{copy.peak.replace("{gap}", fmtGap(gap))}</p> : null}
    </div>
  );
}
