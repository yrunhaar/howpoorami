/** Prebuild: committed snapshots -> src/generated/*.json (gitignored). Pure and offline. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { COUNTRIES, getCountryByIso2 } from "@family/i18n/countries";
import { readProvenance, readSnapshot, type Row } from "@family/data";
import { CURRENCY_BY_ISO2 } from "./currency";
import { assertMetadata, widIsOutlier, type MetaEntry } from "./metadata-checks";

const root = process.cwd();
const out = join(root, "src", "generated");
mkdirSync(out, { recursive: true });

function load(id: string): readonly Row[] {
  const s = readSnapshot({ root }, id);
  if (!s) throw new Error(`generate: dataset ${id} has no snapshot; run pnpm data:refresh`);
  return s.snapshot.rows;
}
type Table = Map<string, Map<string, { year: number; value: number; tag?: string }>>;
const latestTable = (rows: readonly Row[], only?: (r: Row) => boolean): Table => {
  const t: Table = new Map();
  for (const r of rows) {
    if (only && !only(r)) continue;
    const m = t.get(r.geo) ?? new Map();
    const cur = m.get(r.metric);
    if (!cur || r.year > cur.year) m.set(r.metric, { year: r.year, value: r.value, tag: r.tag });
    t.set(r.geo, m);
  }
  return t;
};
const get = (t: Table, geo: string, metric: string) => t.get(geo)?.get(metric);
const r1 = (n: number) => Math.round(n * 10) / 10;
const flag = (cc: string) => cc.length === 2 && cc !== "WO"
  ? String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)) : "\u{1F30D}";

const wealthRows = load("wid-wealth");
const incomeRows = load("wid-income");
const fxRows = load("wid-fx-ppp");
const pipRows = load("pip-dist");
const wealth = latestTable(wealthRows, (r) => !r.metric.startsWith("hist_"));
const income = latestTable(incomeRows);
const fxByGeo = new Map<string, Map<number, number>>();
for (const r of fxRows) {
  if (r.metric !== "fx_lcu_per_usd") continue;
  fxByGeo.set(r.geo, (fxByGeo.get(r.geo) ?? new Map()).set(r.year, r.value));
}
function toUsd(geo: string, year: number, lcu: number): number | null {
  if (geo === "WO" || geo === "US") return lcu;
  const m = fxByGeo.get(geo);
  if (!m) return null;
  const years = [...m.keys()].sort((a, b) => a - b);
  const y = [...years].reverse().find((v) => v <= year) ?? years[years.length - 1];
  const fx = m.get(y);
  return fx ? lcu / fx : null;
}
const usd = (t: Table, geo: string, metric: string): number | null => {
  const c = get(t, geo, metric);
  return c ? toUsd(geo, c.year, c.value) : null;
};

const pop = latestTable(load("wb-pop"));
const worldPop = [...pop.values()].reduce((s, m) => s + (m.get("population_millions")?.value ?? 0), 0);

// Published (wealth) = WID wealth coverage for any country in the family table.
const KNOWN: Record<string, true> = Object.fromEntries(COUNTRIES.map((c) => [c.iso2, true as const]));
const published = [...wealth.keys()].filter((g) => g !== "WO" && g in KNOWN).sort();

const eurostat = latestTable(load("eurostat-income"));
const metaOut: Record<string, unknown> = {};
const sharesOut: Record<string, unknown> = {};
const detailedOut: Record<string, unknown> = {};
const histOut: Record<string, unknown> = {};
const histVars = { hist_top1: "shweal_p99p100_992_j", hist_top10: "shweal_p90p100_992_j", hist_bottom50: "shweal_p0p50_992_j" } as const;

for (const geo of [...published, "WO"]) {
  const key = geo === "WO" ? "GLOBAL" : geo;
  const wv = (m: string) => get(wealth, geo, m)?.value ?? NaN;
  const iv = (m: string) => get(income, geo, m)?.value ?? NaN;
  const median = usd(wealth, geo, "median");
  const mean = usd(wealth, geo, "mean");
  const widI = usd(income, geo, "median");
  // WID income is rejected when it is > 2.5x Eurostat's EUR median (Luxembourg: 148k vs 50k EUR);
  // Eurostat equivalised disposable median (EUR/yr) is used instead and flagged via incomeBasis.
  const esRow = geo === "WO" ? undefined : get(eurostat, geo, "median_eur");
  const widEur = widI != null && esRow ? (widI * (fxByGeo.get("DE")?.get(get(income, geo, "median")?.year ?? 0) ?? NaN)) : NaN;
  const useEs = esRow != null && Number.isFinite(widEur) && widIsOutlier(widEur, esRow.value);
  const medI = useEs ? toUsd(geo, esRow.year, esRow.value) : widI;
  if (median == null || mean == null || medI == null) throw new Error(`generate: incomplete data for ${geo}`);
  metaOut[key] = {
    name: geo === "WO" ? "Global" : (getCountryByIso2(geo)?.forms.en.name ?? geo),
    flag: flag(geo),
    currency: CURRENCY_BY_ISO2[geo] ?? "USD",
    population: geo === "WO" ? Math.round(worldPop) : r1(get(pop, geo, "population_millions")?.value ?? NaN),
    medianIncome: Math.round(medI),
    incomeBasis: useEs ? "eurostat-median" : "wid-p50",
    medianWealthPerAdult: Math.round(median),
    meanWealthPerAdult: Math.round(mean),
    giniWealth: Math.round(wv("gini") * 100) / 100,
    giniIncome: Math.round(iv("gini") * 100) / 100,
    years: { wealth: get(wealth, geo, "mean")?.year, income: get(income, geo, "median")?.year },
  };
  const sh = (t: "wealth" | "income") => {
    const g = (m: string) => (t === "wealth" ? wv(m) : iv(m)) * 100;
    return { top1: r1(g("top1")), top10: r1(g("top10")), middle40: r1(100 - g("top10") - g("bottom50")), bottom50: r1(g("bottom50")) };
  };
  sharesOut[key] = { wealthShares: sh("wealth"), incomeShares: sh("income") };
  const p = (m: string) => wv(m) * 100;
  detailedOut[key] = {
    bottom50: r1(p("bottom50")), middle40: r1(100 - p("top10") - p("bottom50")), next9: r1(p("top10") - p("top1")),
    next09: r1(p("top1") - p("top01")), next009: r1(p("top01") - p("top001")), top001: r1(p("top001")),
  };
  if (geo !== "WO") {
    const h: Record<string, Record<string, number>> = {};
    for (const [metric, variable] of Object.entries(histVars)) {
      h[variable] = Object.fromEntries(wealthRows.filter((r) => r.geo === geo && r.metric === metric).map((r) => [String(r.year), r.value]));
    }
    histOut[geo] = h;
  }
}

// FX: ECB (Frankfurter) first, WID market rate for currencies the ECB does not publish.
const ecb = latestTable(load("frankfurter-fx"));
const ecbRates: Record<string, number> = {};
for (const [ccy, m] of ecb) ecbRates[ccy] = m.get("fx_lcu_per_usd")?.value ?? NaN;
const rates: Record<string, number> = { ...ecbRates };
for (const geo of published) {
  const ccy = CURRENCY_BY_ISO2[geo];
  const m = fxByGeo.get(geo);
  if (ccy && !(ccy in rates) && m) rates[ccy] = [...m.entries()].sort((a, b) => b[0] - a[0])[0][1];
}
const ecbDate = [...load("frankfurter-fx")][0]?.tag ?? "";
const ppp = latestTable(load("wb-ppp"));
const factors: Record<string, number> = {};
for (const geo of published) {
  const v = get(ppp, geo, "ppp_private")?.value;
  if (v) factors[geo] = v;
}

// Income coverage: WID where present (pre-tax, per adult), else PIP (survey consumption/income per person).
// WID writes Kosovo as KS; the family table uses ISO XK.
const iso2Of = (geo: string): string => (geo === "KS" ? "XK" : geo);
const pip = latestTable(pipRows);
{
  const pipMedians = [...pip.values()].map((m) => (m.get("median_day")?.value ?? NaN) * 365).filter((v) => Number.isFinite(v) && v > 0);
  const us = metaOut["US"] as MetaEntry | undefined;
  if (!us || pipMedians.length === 0) throw new Error("generate: cannot bound-check country-metadata (US or PIP missing)");
  assertMetadata(metaOut as Record<string, MetaEntry>, { usMedian: us.medianIncome, pipFloor: Math.min(...pipMedians), maxEurostatRatio: 2.5 });
}
const num = (v: number | null | undefined): number | null => (v == null || !Number.isFinite(v) ? null : v);
const sharesOf = (t: Table, geo: string, scale = 100) => {
  const g = (m: string) => (get(t, geo, m)?.value ?? NaN) * scale;
  const top10 = g("top10"), bottom50 = g("bottom50"), top1 = g("top1");
  return [top1, top10, bottom50].every(Number.isFinite)
    ? { top1: r1(top1), top10: r1(top10), middle40: r1(100 - top10 - bottom50), bottom50: r1(bottom50) } : null;
};
const WID_P = [10, 20, 30, 40, 60, 70, 80, 90, 95, 99] as const;
const incomePages: Record<string, unknown> = {};
for (const geo of [...new Set([...income.keys(), ...pip.keys()])].filter((g) => g !== "WO" && iso2Of(g) in KNOWN).sort()) {
  const iso2 = iso2Of(geo);
  const w = income.has(geo);
  const med = w ? usd(income, geo, "median") : num((get(pip, geo, "median_day")?.value ?? NaN) * 365);
  const tag = get(pip, geo, "median_day")?.tag ?? "survey";
  incomePages[iso2] = w
    ? {
        geo: iso2, source: "wid-income", concept: "pre-tax national income per adult", unit: "USD (market exchange rate)",
        year: get(income, geo, "median")?.year ?? 0,
        medianUsd: med == null ? null : Math.round(med),
        meanUsd: num(usd(income, geo, "mean")) == null ? null : Math.round(usd(income, geo, "mean") as number),
        gini: num(get(income, geo, "gini")?.value),
        shares: sharesOf(income, geo),
        thresholds: WID_P.map((p) => ({ p, usd: num(usd(income, geo, `p${p}`)) })).filter((x) => x.usd != null).map((x) => ({ p: x.p, usd: Math.round(x.usd as number) })),
        deciles: null, wealth: published.includes(iso2),
      }
    : {
        geo: iso2, source: "pip-dist", concept: tag, unit: "USD (2021 PPP)",
        year: get(pip, geo, "median_day")?.year ?? 0,
        medianUsd: med == null ? null : Math.round(med),
        meanUsd: Math.round((get(pip, geo, "mean_day")?.value ?? NaN) * 365) || null,
        gini: num(get(pip, geo, "gini")?.value),
        shares: null,
        thresholds: [],
        deciles: Array.from({ length: 10 }, (_, i) => r1((get(pip, geo, `decile${i + 1}`)?.value ?? NaN) * 100)),
        wealth: published.includes(iso2),
      };
}
const coverage = Object.values(incomePages) as { geo: string; source: string; concept: string; year: number; medianUsd: number | null; unit: string; wealth: boolean }[];

const provenance: Record<string, unknown> = {};
for (const id of ["wid-wealth", "wid-income", "wid-fx-ppp", "pip-dist", "wb-ppp", "wb-cpi", "wb-pop", "frankfurter-fx", "eurostat-income"]) {
  const p = readProvenance({ root }, id);
  if (p) provenance[id] = { source_id: p.source_id, source_url: p.source_url, licence: p.licence, retrieved_at: p.retrieved_at, updated_at: p.updated_at, latest_year: p.latest_year, vintage: p.vintage, sha: p.snapshot_sha256.slice(0, 12) };
}

const write = (name: string, v: unknown) => writeFileSync(join(out, name), JSON.stringify(v));
write("country-metadata.json", metaOut);
write("wealth-income-shares.json", sharesOut);
write("wid-historical.json", histOut);
write("wid-detailed-shares.json", detailedOut);
write("exchange-rates.json", { date: ecbDate, rates });
write("ppp-factors.json", { factors });
write("published.json", published);
write("income-coverage.json", coverage);
write("income-pages.json", incomePages);
write("provenance.json", provenance);
console.log(`data:generate ok: ${published.length} published countries (wealth), ${coverage.length} income countries`);
