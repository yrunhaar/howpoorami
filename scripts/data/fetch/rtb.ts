import { decodeJson, defineFetcher, type Row } from "@family/data";
import { checkBillionaires, encodeTag, type Billionaire } from "../../../src/features/billionaires/check";

const BASE = "https://raw.githubusercontent.com/komed3/rtb-api/main/api";

/** Richest person per country, from Forbes Real-Time Billionaires via the MIT-licensed komed3/rtb-api mirror. */
export const forbesRtb = defineFetcher({
  id: "forbes-rtb",
  sourceId: "forbes-rtb",
  sourceUrl: "https://github.com/komed3/rtb-api",
  licence: "MIT (komed3/rtb-api); underlying estimates by Forbes",
  fetcherVersion: 1,
  async fetch(ctx) {
    const listRaw = await ctx.get(`${BASE}/stats/country/_list`);
    const lines = new TextDecoder().decode(listRaw).trim().split("\n");
    const top = lines.flatMap((line) => {
      const p = line.trim().split(/\s+/);
      const worth = Number(p[5]);
      return p.length >= 6 && /^[a-z]{2}$/.test(p[0]) && Number.isFinite(worth) ? [{ cc: p[0].toUpperCase(), slug: p[3], millions: worth }] : [];
    });
    const year = ctx.now.getUTCFullYear();
    const parts: Uint8Array[] = [listRaw];
    const list: Billionaire[] = [];
    for (const t of top) {
      let name = t.slug.replaceAll("-", " ");
      let source = "";
      try {
        const rawInfo = await ctx.get(`${BASE}/profile/${t.slug}/info`);
        parts.push(rawInfo);
        const info = decodeJson<{ name?: string; source?: string[] | string }>(rawInfo);
        name = info.name ?? name;
        source = Array.isArray(info.source) ? info.source.join(", ") : (info.source ?? "");
      } catch {
        // keep the slug-derived name; the net worth itself comes from the list
      }
      list.push({ country: t.cc, name, source, netWorth: Math.round(t.millions * 1e6) });
    }
    const problems = checkBillionaires(list);
    if (problems.length > 0) throw new Error(`forbes-rtb sanity check failed: ${problems.slice(0, 3).join("; ")}`);
    const rows: Row[] = list.map((b) => ({
      geo: b.country, year, metric: "top_net_worth_usd", value: b.netWorth, unit: "USD", tag: encodeTag(b.name, b.source),
    }));
    const total = parts.reduce((s, p) => s + p.length, 0);
    const raw = new Uint8Array(total);
    let at = 0;
    for (const p of parts) { raw.set(p, at); at += p.length; }
    return { raw, rows, vintage: ctx.now.toISOString().slice(0, 10) };
  },
});
