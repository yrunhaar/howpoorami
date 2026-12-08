import { decodeJson, type FetchContext } from "@family/data";
import { widResponseFromBulk } from "./wid-bulk";

export const WID_API = "https://rfap9nitz6.execute-api.eu-west-1.amazonaws.com/prod/countries-variables";
/** Public shared key shipped with the open-source wid-r-tool package. Override via WID_API_KEY. */
export const WID_PUBLIC_KEY = "rYFByOB0ioaPATwHtllMI71zLOZSK0Ic5veQonJP";

export interface WidSeries {
  readonly meta: { readonly unit?: string; readonly data_quality_score?: number | null };
  readonly values: readonly { readonly y: number; readonly v: number }[];
}
export type WidResponse = Record<string, readonly Record<string, WidSeries>[]>;

/** variable -> iso2 -> series (national codes only, plus WO-MER as "WO"). */
export type WidIndex = ReadonlyMap<string, ReadonlyMap<string, WidSeries>>;

export function indexWid(json: WidResponse): WidIndex {
  const out = new Map<string, Map<string, WidSeries>>();
  for (const [variable, blocks] of Object.entries(json)) {
    const m = new Map<string, WidSeries>();
    for (const blk of blocks) {
      for (const [cc, s] of Object.entries(blk)) {
        if (cc === "WO-MER") m.set("WO", s);
        else if (/^[A-Z]{2}$/.test(cc) && !/^[QXOW]/.test(cc)) m.set(cc, s);
      }
    }
    out.set(variable, m);
  }
  return out;
}

export function latest(s: WidSeries | undefined, minYear = 0): { y: number; v: number } | null {
  if (!s || (s.meta.data_quality_score ?? 0) <= 0 || s.values.length === 0) return null;
  const l = s.values.reduce((a, b) => (b.y > a.y ? b : a));
  return l.y >= minYear && Number.isFinite(l.v) ? { y: l.y, v: l.v } : null;
}

export async function widRequest(
  ctx: FetchContext,
  variables: readonly string[],
): Promise<{ raws: Uint8Array[]; index: WidIndex }> {
  if (ctx.env.WID_BULK_DIR) {
    // CI fallback after an API failure: same shape from the unzipped bulk download.
    const json = widResponseFromBulk(ctx.env.WID_BULK_DIR, variables);
    return { raws: [new TextEncoder().encode(JSON.stringify(json))], index: indexWid(json) };
  }
  const key = ctx.env.WID_API_KEY || WID_PUBLIC_KEY;
  const raws: Uint8Array[] = [];
  const merged: WidResponse = {};
  for (const countries of ["all", "WO-MER"]) {
    for (let i = 0; i < variables.length; i += 6) {
      const vars = variables.slice(i, i + 6).join(",");
      const raw = await ctx.get(`${WID_API}?countries=${countries}&variables=${encodeURIComponent(vars)}`, {
        headers: { "x-api-key": key },
      });
      raws.push(raw);
      const json = decodeJson<WidResponse>(raw);
      for (const [v, blocks] of Object.entries(json)) merged[v] = [...(merged[v] ?? []), ...blocks];
    }
  }
  return { raws, index: indexWid(merged) };
}

export function concatBytes(parts: readonly Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

export const round = (n: number, d = 6): number => Math.round(n * 10 ** d) / 10 ** d;

/** World Bank ISO3 -> ISO2 for real countries (no aggregates). */
export async function wbCountries(ctx: FetchContext): Promise<Map<string, string>> {
  const raw = await ctx.get("https://api.worldbank.org/v2/country?format=json&per_page=400");
  const [, rows] = decodeJson<[unknown, { id: string; iso2Code: string; region: { id: string } }[]]>(raw);
  const out = new Map<string, string>();
  for (const c of rows) if (c.region.id !== "NA") out.set(c.id, c.iso2Code);
  return out;
}
