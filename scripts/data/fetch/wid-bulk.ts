/**
 * CI-only fallback for the WID API: build the same `WidResponse` from the
 * unzipped WID bulk download (`WID_data_XX.csv` + `WID_metadata_XX.csv`, one
 * pair per country, semicolon-separated). Activated by `WID_BULK_DIR`; the
 * data-refresh workflow downloads and unzips the zip only after the API path
 * failed. Series without a data-quality column fail loudly rather than being
 * published unscored.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { WidResponse, WidSeries } from "./common";

/** API variable "aptinc_p90p100_992_j" -> bulk keys (variable "aptinc992j", percentile "p90p100"). */
export function bulkKey(apiVariable: string): { variable: string; percentile: string } {
  const [series, percentile, age, pop] = apiVariable.split("_");
  if (!series || !percentile || !age || !pop) throw new Error(`wid-bulk: unexpected variable ${apiVariable}`);
  return { variable: `${series}${age}${pop}`, percentile };
}

const rows = (csv: string): string[][] =>
  csv.replace(/^﻿/, "").split(/\r?\n/).filter(Boolean).map((l) => l.split(";"));

function column(header: readonly string[], name: string): number {
  const i = header.findIndex((h) => h.trim().toLowerCase() === name);
  if (i < 0) throw new Error(`wid-bulk: column "${name}" missing`);
  return i;
}

/** Pure: one country's data + metadata CSV text -> series per API variable. */
export function seriesForCountry(
  dataCsv: string,
  metaCsv: string,
  variables: readonly string[],
): Map<string, WidSeries> {
  const wanted = new Map(variables.map((v) => [`${bulkKey(v).variable}|${bulkKey(v).percentile}`, v]));
  const [mh, ...mrows] = rows(metaCsv);
  const mi = { v: column(mh, "variable"), p: column(mh, "percentile"), q: mh.findIndex((h) => /quality/i.test(h)) };
  if (mi.q < 0) throw new Error("wid-bulk: metadata has no data-quality column");
  const quality = new Map<string, number>();
  for (const r of mrows) quality.set(`${r[mi.v]}|${r[mi.p]}`, Number(r[mi.q]));

  const [dh, ...drows] = rows(dataCsv);
  const di = { v: column(dh, "variable"), p: column(dh, "percentile"), y: column(dh, "year"), x: column(dh, "value") };
  const out = new Map<string, { y: number; v: number }[]>();
  for (const r of drows) {
    const key = `${r[di.v]}|${r[di.p]}`;
    const api = wanted.get(key);
    const value = Number(r[di.x]);
    if (api && Number.isFinite(value)) out.set(api, [...(out.get(api) ?? []), { y: Number(r[di.y]), v: value }]);
  }
  const result = new Map<string, WidSeries>();
  for (const [api, values] of out) {
    const { variable, percentile } = bulkKey(api);
    result.set(api, { meta: { data_quality_score: quality.get(`${variable}|${percentile}`) ?? 0 }, values });
  }
  return result;
}

/** Read every country in an unzipped bulk dir into the API response shape. */
export function widResponseFromBulk(dir: string, variables: readonly string[]): WidResponse {
  const response: Record<string, Record<string, WidSeries>[]> = {};
  for (const f of readdirSync(dir).filter((n) => /^WID_data_.+\.csv$/.test(n)).sort()) {
    const cc = f.slice("WID_data_".length, -".csv".length);
    const metaPath = join(dir, `WID_metadata_${cc}.csv`);
    if (!existsSync(metaPath)) continue;
    for (const [api, s] of seriesForCountry(readFileSync(join(dir, f), "utf8"), readFileSync(metaPath, "utf8"), variables)) {
      (response[api] ??= []).push({ [cc]: s });
    }
  }
  return response;
}
