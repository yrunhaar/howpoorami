/** Pure helpers for the Broadsheet home: density curve geometry and result tiers. */
import type { IncomePageModel, PercentileResult } from "@/lib/income-page";

export interface LogNormalFit {
  readonly mu: number;
  readonly sigma: number;
}

const Z90 = 1.2815515655446004;

/** Interpolated income at percentile `p` from the published thresholds (null outside their range). */
export function incomeAt(model: IncomePageModel, p: number): number | null {
  const pts = model.thresholds;
  for (let i = 1; i < pts.length; i++) {
    const lo = pts[i - 1];
    const hi = pts[i];
    if (p >= lo.p && p <= hi.p) {
      const t = hi.p === lo.p ? 0 : (p - lo.p) / (hi.p - lo.p);
      return lo.usd + t * (hi.usd - lo.usd);
    }
  }
  return null;
}

/**
 * Log-normal fitted through the median and the p90 threshold. Only the curve's
 * shape uses this fit; the "you" position and the headline number use the
 * published thresholds directly.
 */
export function fitLogNormal(model: IncomePageModel): LogNormalFit | null {
  const median = model.medianUsd ?? incomeAt(model, 50);
  const p90 = incomeAt(model, 90);
  if (!median || !p90 || median <= 0 || p90 <= median) return null;
  return { mu: Math.log(median), sigma: (Math.log(p90) - Math.log(median)) / Z90 };
}

/** Log-scale x range for the curve: from about p1 to p99.5 of the fit. */
export function curveRange(fit: LogNormalFit): { readonly lo: number; readonly hi: number } {
  return { lo: fit.mu - 2.33 * fit.sigma, hi: fit.mu + 2.6 * fit.sigma };
}

/** 0..1 position of an income on the curve's log axis (clamped). */
export function xFraction(fit: LogNormalFit, usd: number): number {
  const { lo, hi } = curveRange(fit);
  if (!(usd > 0)) return 0;
  return Math.min(1, Math.max(0, (Math.log(usd) - lo) / (hi - lo)));
}

/** Closed SVG area path of the density (normal in log space) in a w x h box. */
export function densityPath(fit: LogNormalFit, w: number, h: number, steps = 96): string {
  const { lo, hi } = curveRange(fit);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = lo + ((hi - lo) * i) / steps;
    const z = (x - fit.mu) / fit.sigma;
    const y = h - Math.exp(-0.5 * z * z) * (h - 4);
    pts.push(`${((w * i) / steps).toFixed(1)},${y.toFixed(1)}`);
  }
  return `M0,${h} L${pts.join(" L")} L${w},${h} Z`;
}

/** Headline percentile for a result: bottom -> 5, top1 -> 99. */
export function headlinePct(r: PercentileResult): number {
  if (r.kind === "bottom") return 5;
  if (r.kind === "top1") return 99;
  return r.pct;
}

/** Comedic-line tier 0..5 (<25, <50, <75, <90, <99, top 1%). */
export function quipTier(r: PercentileResult): 0 | 1 | 2 | 3 | 4 | 5 {
  if (r.kind === "bottom") return 0;
  if (r.kind === "top1") return 5;
  const p = r.pct;
  return p < 25 ? 0 : p < 50 ? 1 : p < 75 ? 2 : p < 90 ? 3 : p < 99 ? 4 : 5;
}

/** Which income-share group a percentile sits in: 0 bottom 50, 1 middle 40, 2 top 10, 3 top 1. */
export function shareGroup(r: PercentileResult): 0 | 1 | 2 | 3 {
  const p = headlinePct(r);
  return r.kind === "top1" ? 3 : p < 50 ? 0 : p < 90 ? 1 : 2;
}
