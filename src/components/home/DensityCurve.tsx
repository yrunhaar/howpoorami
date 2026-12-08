"use client";

import { useInView } from "@family/ui/motion/useInView";
import type { IncomePageModel } from "@/lib/income-page";
import { curveRange, densityPath, fitLogNormal, xFraction } from "@/lib/home-viz";

export interface DensityCurveProps {
  readonly model: IncomePageModel;
  readonly usd: number;
  readonly youLabel: string;
  readonly fmt: (n: number) => string;
}

const W = 400;
const H = 120;

/** Live income density for the country with the reader's share filled in accent and a "you" pin. */
export function DensityCurve({ model, usd, youLabel, fmt }: DensityCurveProps) {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const fit = fitLogNormal(model);
  if (!fit) return null;
  const d = densityPath(fit, W, H);
  const you = `${(xFraction(fit, usd) * 100).toFixed(2)}%`;
  const { lo, hi } = curveRange(fit);
  const medianAt = `${(xFraction(fit, Math.exp(fit.mu)) * 100).toFixed(2)}%`;
  const svg = (cls: string) => (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" className={`absolute left-0 top-0 h-[120px] w-[100cqw] ${cls}`}>
      <path d={d} />
    </svg>
  );
  return (
    <div ref={ref} className={`mt-8 ${inView ? "in" : ""}`} data-density>
      <div className="relative h-[156px] [container-type:inline-size]">
        {svg("fill-surface-sunken stroke-hairline [vector-effect:non-scaling-stroke]")}
        <div
          className="absolute left-0 top-0 h-[120px] overflow-hidden transition-[width] duration-[1100ms] ease-[var(--ease-out)]"
          style={{ width: inView ? you : "0%" }}
        >
          {svg("fill-accent opacity-90")}
        </div>
        <div
          className="absolute top-0 h-[120px] border-l-[1.5px] border-fg transition-[left,opacity] duration-[1100ms] ease-[var(--ease-out)]"
          style={{ left: inView ? you : "0%", opacity: inView ? 1 : 0 }}
        >
          <b className="absolute -top-1 left-2 whitespace-nowrap bg-surface py-0.5 text-xs font-semibold">{youLabel}</b>
        </div>
        <div className="num absolute inset-x-0 top-[130px] text-xs font-medium text-fg-subtle">
          <span className="absolute left-0">{fmt(Math.exp(lo))}</span>
          <span className="absolute -translate-x-1/2" style={{ left: medianAt }}>{fmt(Math.exp(fit.mu))}</span>
          <span className="absolute right-0">{fmt(Math.exp(hi))}</span>
        </div>
      </div>
    </div>
  );
}
