/** Prebuild: tax-rates snapshot -> src/generated/tax-rates.json. Offline. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readProvenance, readSnapshot } from "@family/data";
import { checkTax, TAX_CLASSES, type TaxCurated, type TaxEntry } from "../../src/features/tax/model";

const root = process.cwd();
const snap = readSnapshot({ root }, "tax-rates");
const prov = readProvenance({ root }, "tax-rates");
if (!snap || !prov) throw new Error("tax: no snapshot; run pnpm data:refresh --dataset tax-rates");
const curated = JSON.parse(readFileSync(join(root, "data", "curated", "tax-rates.json"), "utf8")) as TaxCurated;

const by = new Map<string, Record<string, number>>();
const meta = new Map<string, { s: string; u: string; y: number }>();
for (const r of snap.snapshot.rows) {
  by.set(r.geo, { ...(by.get(r.geo) ?? {}), [r.metric.replace(/^tax_/, "")]: r.value });
  const t = JSON.parse(r.tag ?? "{}") as { s: string; u: string };
  meta.set(r.geo, { s: t.s, u: t.u, y: r.year });
}
const countries: Record<string, TaxEntry> = {};
for (const [cc, v] of by) {
  const m = meta.get(cc)!;
  const e = { ...Object.fromEntries([...TAX_CLASSES, "nominalTopRate"].map((k) => [k, v[k]])), source: m.s, year: m.y, ...(m.u ? { url: m.u } : {}) } as unknown as TaxEntry;
  countries[cc] = e;
}
const problems = checkTax(countries);
if (problems.length > 0) throw new Error(`tax: ${problems.slice(0, 3).join("; ")}`);
const out = join(root, "src", "generated");
mkdirSync(out, { recursive: true });
writeFileSync(
  join(out, "tax-rates.json"),
  JSON.stringify({
    retrievedAt: prov.retrieved_at,
    citation: `Effective tax rates by wealth class: ${curated.sources.slice(0, 3).join("; ")} and others, compiled ${prov.retrieved_at}`,
    methodology: curated.methodology,
    countries,
  }),
);
console.log(`tax: ${Object.keys(countries).length} countries`);
