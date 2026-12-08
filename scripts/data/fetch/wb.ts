import { decodeJson, defineFetcher, type Row } from "@family/data";
import { round, wbCountries } from "./common";

function wbFetcher(id: string, indicator: string, metric: string, unit: string, scale = 1) {
  return defineFetcher({
    id,
    sourceId: id,
    sourceUrl: `https://data.worldbank.org/indicator/${indicator}`,
    licence: "CC BY 4.0",
    fetcherVersion: 1,
    async fetch(ctx) {
      const raw = await ctx.get(
        `https://api.worldbank.org/v2/country/all/indicator/${indicator}?format=json&per_page=20000&date=2018:2026&mrnev=1`,
      );
      const iso = await wbCountries(ctx);
      const [, data] = decodeJson<[unknown, { countryiso3code: string; date: string; value: number | null }[]]>(raw);
      const rows: Row[] = [];
      for (const r of data ?? []) {
        const geo = iso.get(r.countryiso3code);
        if (!geo || r.value == null) continue;
        const value = round(r.value * scale, 9);
        if (value > 0) rows.push({ geo, year: Number(r.date), metric, value, unit });
      }
      return { raw, rows, vintage: `y${Math.max(...rows.map((r) => r.year))}` };
    },
  });
}

export const wbPpp = wbFetcher("wb-ppp", "PA.NUS.PRVT.PP", "ppp_private", "LCU per intl $");
export const wbCpi = wbFetcher("wb-cpi", "FP.CPI.TOTL", "cpi", "index (2010=100)");
export const wbPop = wbFetcher("wb-pop", "SP.POP.TOTL", "population_millions", "millions", 1e-6);
