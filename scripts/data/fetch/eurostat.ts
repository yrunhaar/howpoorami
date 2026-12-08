import { decodeJson, defineFetcher, type Row } from "@family/data";

interface JsonStat {
  value: Record<string, number>;
  id: string[];
  size: number[];
  dimension: Record<string, { category: { index: Record<string, number> } }>;
}
const GEO_FIX: Record<string, string> = { EL: "GR", UK: "GB" };

export const eurostatIncome = defineFetcher({
  id: "eurostat-income",
  sourceId: "eurostat-income",
  sourceUrl: "https://ec.europa.eu/eurostat/databrowser/view/ilc_di01",
  licence: "CC BY 4.0",
  fetcherVersion: 1,
  async fetch(ctx) {
    const url =
      "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/ilc_di01?format=JSON&lang=en&quant_inc=D5&statinfo=TC&unit=EUR&sinceTimePeriod=2021";
    const raw = await ctx.get(url);
    const d = decodeJson<JsonStat>(raw);
    const geos = Object.entries(d.dimension.geo.category.index);
    const times = Object.entries(d.dimension.time.category.index);
    const rows: Row[] = [];
    for (const [geo, gi] of geos) {
      if (!/^[A-Z]{2}$/.test(geo) || geo.startsWith("EU") || geo.startsWith("EA")) continue;
      let best: { y: number; v: number } | null = null;
      for (const [t, ti] of times) {
        const v = d.value[String(gi * times.length + ti)];
        if (typeof v === "number" && (!best || Number(t) > best.y)) best = { y: Number(t), v };
      }
      if (best) rows.push({ geo: GEO_FIX[geo] ?? geo, year: best.y, metric: "median_eur", value: best.v, unit: "EUR/year" });
    }
    return { raw, rows, vintage: `y${Math.max(...rows.map((r) => r.year))}` };
  },
});
