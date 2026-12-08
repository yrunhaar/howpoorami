import { decodeJson, defineFetcher, type Row } from "@family/data";
import { round, wbCountries } from "./common";

const VERSION = "20260922_2021_01_02_PROD";
interface PipRow {
  country_code: string;
  reporting_year: number;
  reporting_level: string;
  welfare_type: string;
  median: number | null;
  mean: number | null;
  gini: number | null;
  headcount: number | null;
  [decile: string]: unknown;
}

export const pipDist = defineFetcher({
  id: "pip-dist",
  sourceId: "pip-dist",
  sourceUrl: "https://pip.worldbank.org/",
  licence: "CC BY 4.0",
  fetcherVersion: 1,
  async fetch(ctx) {
    const url = `https://api.worldbank.org/pip/v1/pip?country=all&year=all&povline=3&fill_gaps=false&format=json&version=${VERSION}`;
    const raw = await ctx.get(url);
    const iso = await wbCountries(ctx);
    const best = new Map<string, PipRow>();
    for (const r of decodeJson<PipRow[]>(raw)) {
      if (r.reporting_level !== "national" || r.reporting_year < 2019) continue;
      const prev = best.get(r.country_code);
      if (!prev || r.reporting_year > prev.reporting_year) best.set(r.country_code, r);
    }
    const rows: Row[] = [];
    for (const [iso3, r] of best) {
      const geo = iso.get(iso3);
      if (!geo) continue;
      const base = { geo, year: r.reporting_year, tag: r.welfare_type };
      const add = (metric: string, v: unknown, unit: string) => {
        if (typeof v === "number" && Number.isFinite(v)) rows.push({ ...base, metric, value: round(v), unit });
      };
      add("median_day", r.median, "USD2021PPP/day");
      add("mean_day", r.mean, "USD2021PPP/day");
      add("gini", r.gini, "ratio");
      add("headcount_3", r.headcount, "ratio");
      for (let i = 1; i <= 10; i += 1) add(`decile${i}`, r[`decile${i}`], "ratio");
    }
    return { raw, rows, vintage: VERSION.slice(0, 8) };
  },
});
