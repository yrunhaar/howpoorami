import { decodeJson, defineFetcher, type Row } from "@family/data";
import { round } from "./common";

export const frankfurterFx = defineFetcher({
  id: "frankfurter-fx",
  sourceId: "frankfurter-fx",
  sourceUrl: "https://frankfurter.dev/",
  licence: "ECB reference rates, free reuse with attribution",
  fetcherVersion: 1,
  async fetch(ctx) {
    const raw = await ctx.get("https://api.frankfurter.dev/v1/latest?base=USD");
    const j = decodeJson<{ date: string; rates: Record<string, number> }>(raw);
    const year = Number(j.date.slice(0, 4));
    const rows: Row[] = [
      { geo: "USD", year, metric: "fx_lcu_per_usd", value: 1, unit: "LCU per USD", tag: j.date },
      ...Object.entries(j.rates).map(([geo, v]) => ({
        geo,
        year,
        metric: "fx_lcu_per_usd",
        value: round(v, 6),
        unit: "LCU per USD",
        tag: j.date,
      })),
    ];
    return { raw, rows, vintage: j.date };
  },
});
