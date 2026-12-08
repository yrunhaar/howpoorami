import type { MetricBounds } from "@family/data";

const ratio: MetricBounds = { min: -0.25, max: 1 };
const gini: MetricBounds = { min: 0.1, max: 1 };
const lcu: MetricBounds = { min: -1e9, max: 1e13, maxDelta: 0.2 };
const fxB: MetricBounds = { min: 1e-6, max: 1e7, maxDelta: 0.3 };

const wealthMetrics = ["mean", "median", "p99"];
const incomeThresholds = [10, 20, 30, 40, 60, 70, 80, 90, 95, 99].map((n) => `p${n}`);

function build(entries: Record<string, MetricBounds>): Record<string, MetricBounds> {
  return entries;
}

export interface DatasetSpec {
  readonly bounds: Record<string, MetricBounds>;
  readonly minRows: number;
  readonly minCountries: number;
}

export const SPECS: Readonly<Record<string, DatasetSpec>> = {
  "wid-wealth": {
    minRows: 400,
    minCountries: 30,
    bounds: build({
      ...Object.fromEntries(wealthMetrics.map((m) => [m, lcu])),
      gini,
      top1: ratio,
      top10: ratio,
      bottom50: ratio,
      top01: ratio,
      top001: ratio,
      hist_top1: ratio,
      hist_top10: ratio,
      hist_bottom50: ratio,
    }),
  },
  "wid-income": {
    minRows: 1500,
    minCountries: 140,
    bounds: build({
      mean: lcu,
      median: lcu,
      ...Object.fromEntries(incomeThresholds.map((m) => [m, lcu])),
      gini,
      top1: ratio,
      top10: ratio,
      bottom50: ratio,
    }),
  },
  "wid-fx-ppp": {
    minRows: 1000,
    minCountries: 150,
    bounds: build({ fx_lcu_per_usd: fxB, ppp_lcu_per_intl: fxB }),
  },
  "pip-dist": {
    minRows: 500,
    minCountries: 80,
    bounds: build({
      median_day: { min: 0.1, max: 500 },
      mean_day: { min: 0.1, max: 800 },
      gini,
      headcount_3: { min: 0, max: 1 },
      ...Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`decile${i + 1}`, { min: 0, max: 0.8 }])),
    }),
  },
  "wb-ppp": { minRows: 150, minCountries: 150, bounds: build({ ppp_private: { min: 1e-9, max: 1e6, maxDelta: 0.3 } }) },
  "wb-cpi": { minRows: 150, minCountries: 150, bounds: build({ cpi: { min: 1, max: 1e6, maxDelta: 0.3 } }) },
  "wb-pop": { minRows: 150, minCountries: 150, bounds: build({ population_millions: { min: 0.001, max: 1600, maxDelta: 0.1 } }) },
  "frankfurter-fx": { minRows: 20, minCountries: 20, bounds: build({ fx_lcu_per_usd: { min: 0.01, max: 20000, maxDelta: 0.3 } }) },
  "forbes-rtb": { minRows: 30, minCountries: 30, bounds: build({ top_net_worth_usd: { min: 5e8, max: 1e12, maxDelta: 0.5 } }) },
  "tax-rates": { minRows: 100, minCountries: 15, bounds: build({ tax_bottom50: { min: 1, max: 70, maxDelta: 0.5 }, tax_middle40: { min: 1, max: 70, maxDelta: 0.5 }, tax_top10to1: { min: 1, max: 70, maxDelta: 0.5 }, tax_top1to01: { min: 1, max: 70, maxDelta: 0.5 }, tax_top01to001: { min: 1, max: 70, maxDelta: 0.5 }, tax_top001: { min: 1, max: 70, maxDelta: 0.5 }, tax_nominalTopRate: { min: 1, max: 80, maxDelta: 0.5 } }) },
  "eurostat-income": { minRows: 20, minCountries: 20, bounds: build({ median_eur: { min: 500, max: 200000, maxDelta: 0.2 } }) },
};
