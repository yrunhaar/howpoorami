/** Prebuild: committed snapshots -> src/generated/*.json (gitignored). Pure and offline. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { COUNTRY_META } from "@family/i18n/country-meta";
import { COUNTRY_NAMES } from "@family/i18n/countries";
import { readProvenance, readSnapshot, type Row } from "@family/data";
import { CURRENCY_BY_ISO2 } from "./currency";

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

// Published = wealth coverage (WID, quality>0) that the site has localized grammar for.
const published = [...wealth.keys()].filter((g) => g !== "WO" && g in COUNTRY_META).sort();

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
  const medI = usd(income, geo, "median");
  if (median == null || mean == null || medI == null) throw new Error(`generate: incomplete data for ${geo}`);
  metaOut[key] = {
    name: geo === "WO" ? "Global" : (COUNTRY_NAMES[geo]?.en ?? geo),
    flag: flag(geo),
    currency: CURRENCY_BY_ISO2[geo] ?? "USD",
    population: geo === "WO" ? Math.round(worldPop) : r1(get(pop, geo, "population_millions")?.value ?? NaN),
    medianIncome: Math.round(medI),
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
const pip = latestTable(pipRows);
const coverage = [...new Set([...income.keys(), ...pip.keys()])].filter((g) => g !== "WO").sort().map((geo) => {
  const w = income.has(geo);
  const med = w ? usd(income, geo, "median") : (get(pip, geo, "median_day")?.value ?? 0) * 365;
  return {
    geo,
    source: w ? "wid-income" : "pip-dist",
    concept: w ? "pre-tax national income per adult" : `${get(pip, geo, "median_day")?.tag ?? "survey"} per person`,
    year: (w ? get(income, geo, "median") : get(pip, geo, "median_day"))?.year ?? 0,
    median_usd: med == null ? null : Math.round(med),
    unit: w ? "USD (market exchange rate)" : "USD (2021 PPP)",
    wealth: published.includes(geo),
  };
});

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
write("provenance.json", provenance);
console.log(`data:generate ok: ${published.length} published countries (wealth), ${coverage.length} income countries`);
