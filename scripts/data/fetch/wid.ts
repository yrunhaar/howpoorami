import { defineFetcher, type Row } from "@family/data";
import { concatBytes, latest, round, widRequest, type WidIndex } from "./common";

const SHARES = {
  top1: "p99p100",
  top10: "p90p100",
  bottom50: "p0p50",
} as const;
const THRESHOLD_PCTS = [10, 20, 30, 40, 60, 70, 80, 90, 95, 99] as const;
const MIN_YEAR = 2021;

const WID_META = {
  sourceId: "",
  sourceUrl: "https://wid.world/data/",
  licence: "CC BY 4.0",
  fetcherVersion: 1,
} as const;

function metricRows(
  idx: WidIndex,
  prefix: "ahweal" | "aptinc",
  map: Readonly<Record<string, readonly [string, string]>>,
  eligible: (cc: string) => boolean,
  ccs: readonly string[],
): Row[] {
  const rows: Row[] = [];
  for (const cc of ccs) {
    if (!eligible(cc)) continue;
    for (const [metric, [variable, unit]] of Object.entries(map)) {
      const l = latest(idx.get(variable)?.get(cc));
      if (l) rows.push({ geo: cc, year: l.y, metric, value: round(l.v), unit });
    }
  }
  void prefix;
  return rows;
}

function incomeVariables(kind: "wealth" | "income"): Record<string, readonly [string, string]> {
  const w = kind === "wealth";
  const a = w ? "ahweal" : "aptinc";
  const t = w ? "thweal" : "tptinc";
  const g = w ? "ghweal" : "gptinc";
  const s = w ? "shweal" : "sptinc";
  const m: Record<string, readonly [string, string]> = {
    mean: [`${a}_p0p100_992_j`, "LCU"],
    median: [`${t}_p50p100_992_j`, "LCU"],
    gini: [`${g}_p0p100_992_j`, "ratio"],
  };
  for (const [name, p] of Object.entries(SHARES)) m[name] = [`${s}_${p}_992_j`, "ratio"];
  if (w) {
    m.top01 = [`${s}_p99.9p100_992_j`, "ratio"];
    m.top001 = [`${s}_p99.99p100_992_j`, "ratio"];
    m.p99 = [`${t}_p99p100_992_j`, "LCU"];
  } else {
    for (const n of THRESHOLD_PCTS) m[`p${n}`] = [`${t}_p${n}p100_992_j`, "LCU"];
  }
  return m;
}

const countriesIn = (idx: WidIndex, variable: string): string[] => [...(idx.get(variable)?.keys() ?? [])].sort();

function vintageOf(rows: readonly Row[]): string {
  return `y${Math.max(...rows.map((r) => r.year))}`;
}

export const widWealth = defineFetcher({
  ...WID_META,
  id: "wid-wealth",
  sourceId: "wid-wealth",
  fetcherVersion: 1,
  async fetch(ctx) {
    const map = incomeVariables("wealth");
    const hist = Object.entries(SHARES).map(([k, p]) => [`hist_${k}`, `shweal_${p}_992_j`] as const);
    const vars = [...Object.values(map).map(([v]) => v), ...hist.map(([, v]) => v)];
    const { raws, index } = await widRequest(ctx, vars);
    const mean = incomeVariables("wealth").mean[0];
    const ccs = countriesIn(index, mean);
    const eligible = (cc: string) => latest(index.get(mean)?.get(cc), MIN_YEAR) !== null;
    const rows = metricRows(index, "ahweal", map, eligible, ccs);
    for (const cc of ccs.filter(eligible)) {
      for (const [metric, variable] of hist) {
        const s = index.get(variable)?.get(cc);
        if (!s || (s.meta.data_quality_score ?? 0) <= 0) continue;
        for (const v of s.values) {
          if (v.y >= 1900 && Number.isFinite(v.v)) rows.push({ geo: cc, year: v.y, metric, value: round(v.v), unit: "ratio" });
        }
      }
    }
    return { raw: concatBytes(raws), rows, vintage: vintageOf(rows.filter((r) => !r.metric.startsWith("hist_"))) };
  },
});

export const widIncome = defineFetcher({
  ...WID_META,
  id: "wid-income",
  sourceId: "wid-income",
  async fetch(ctx) {
    const map = incomeVariables("income");
    const { raws, index } = await widRequest(ctx, Object.values(map).map(([v]) => v));
    const mean = map.mean[0];
    const ccs = countriesIn(index, mean);
    const eligible = (cc: string) => latest(index.get(mean)?.get(cc), MIN_YEAR) !== null;
    const rows = metricRows(index, "aptinc", map, eligible, ccs);
    return { raw: concatBytes(raws), rows, vintage: vintageOf(rows) };
  },
});

export const widFx = defineFetcher({
  ...WID_META,
  id: "wid-fx-ppp",
  sourceId: "wid-fx-ppp",
  async fetch(ctx) {
    const defs = { fx_lcu_per_usd: "xlcusx_p0p100_999_i", ppp_lcu_per_intl: "xlcusp_p0p100_999_i" } as const;
    const { raws, index } = await widRequest(ctx, Object.values(defs));
    const rows: Row[] = [];
    for (const [metric, variable] of Object.entries(defs)) {
      for (const [cc, s] of index.get(variable) ?? []) {
        for (const v of s.values) {
          if (v.y >= 2018 && Number.isFinite(v.v) && v.v > 0) rows.push({ geo: cc, year: v.y, metric, value: round(v.v, 8), unit: "LCU" });
        }
      }
    }
    return { raw: concatBytes(raws), rows, vintage: vintageOf(rows) };
  },
});
