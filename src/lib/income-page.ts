/** Page model for countries published with income data only (WID income or World Bank PIP). */
import incomePages from "@/generated/income-pages.json";

export interface IncomeShares {
  readonly top1: number;
  readonly top10: number;
  readonly middle40: number;
  readonly bottom50: number;
}

export interface IncomePageModel {
  readonly geo: string;
  readonly source: "wid-income" | "pip-dist";
  /** WID: concept string. PIP: "consumption" | "income" survey tag. */
  readonly concept: string;
  readonly unit: string;
  readonly year: number;
  readonly medianUsd: number | null;
  readonly meanUsd: number | null;
  readonly gini: number | null;
  readonly shares: IncomeShares | null;
  readonly thresholds: readonly { readonly p: number; readonly usd: number }[];
  readonly deciles: readonly number[] | null;
  readonly wealth: boolean;
}

const MODELS = incomePages as unknown as Readonly<Record<string, IncomePageModel>>;

export function getIncomePage(iso2: string): IncomePageModel | undefined {
  return MODELS[iso2];
}

export function incomePageCodes(): readonly string[] {
  return Object.keys(MODELS).sort();
}

export type PercentileResult =
  | { readonly kind: "bottom" }
  | { readonly kind: "top1" }
  | { readonly kind: "pct"; readonly pct: number };

/**
 * Where an annual USD income falls among adults, by linear interpolation
 * between the published percentile thresholds (p10 ... p99). Null when the
 * model has no thresholds (survey-only countries) or the input is not a
 * positive finite number.
 */
export function percentileOf(model: IncomePageModel, usd: number): PercentileResult | null {
  const pts = model.thresholds;
  if (pts.length < 2 || !Number.isFinite(usd) || usd <= 0) return null;
  if (usd <= pts[0].usd) return { kind: "bottom" };
  const last = pts[pts.length - 1];
  if (usd >= last.usd) return { kind: "top1" };
  for (let i = 1; i < pts.length; i++) {
    const lo = pts[i - 1];
    const hi = pts[i];
    if (usd <= hi.usd) {
      const span = hi.usd - lo.usd;
      const t = span > 0 ? (usd - lo.usd) / span : 0;
      return { kind: "pct", pct: Math.round(lo.p + t * (hi.p - lo.p)) };
    }
  }
  return { kind: "top1" };
}

/** Up to `count` neighbouring published codes (alphabetical, wrapping), excluding `code`. */
export function neighbourCodes(code: string, count = 12): readonly string[] {
  const all = incomePageCodes();
  const i = all.indexOf(code);
  if (i < 0) return [];
  const out: string[] = [];
  for (let d = 1; out.length < Math.min(count, all.length - 1); d++) {
    out.push(all[(i + d) % all.length]);
  }
  return out;
}
