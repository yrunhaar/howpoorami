import { readFileSync } from "node:fs";
import { join } from "node:path";
import { defineFetcher, type Row } from "@family/data";
import { TAX_CLASSES, type TaxCurated } from "../../../src/features/tax/model";

const FILE = join(process.cwd(), "data", "curated", "tax-rates.json");

/** Hand-curated effective tax rates by wealth class (academic papers and tax agencies). Local file, no network. */
export const taxRates = defineFetcher({
  id: "tax-rates",
  sourceId: "tax-rates",
  sourceUrl: "https://www.taxobservatory.eu/",
  licence: "Published research figures, cited per country",
  fetcherVersion: 1,
  async fetch() {
    const raw = readFileSync(FILE);
    const doc = JSON.parse(raw.toString("utf8")) as TaxCurated;
    const rows: Row[] = Object.entries(doc.countries).flatMap(([geo, e]) =>
      [...TAX_CLASSES.map((k) => k as string), "nominalTopRate"].map((k) => ({
        geo,
        year: e.year,
        metric: `tax_${k}`,
        value: (e as unknown as Record<string, number>)[k],
        unit: "%",
        tag: JSON.stringify({ s: e.source, u: e.url ?? "" }),
      })),
    );
    return { raw: new Uint8Array(raw), rows, vintage: "2026-12-09" };
  },
});
