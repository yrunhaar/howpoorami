/** Fetch the sister sites' /family.json into data/sisters.json (bounded; failures keep the old file). */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITES } from "@family/sites";
import { parseFamilyIndex, type FamilyIndex } from "@family/seo/cross-links";

const target = join(process.cwd(), "data/sisters.json");
const prev = JSON.parse(readFileSync(target, "utf8")) as FamilyIndex[];

async function main() {
  const next: FamilyIndex[] = [];
  for (const s of Object.values(SITES).filter((x) => x.id !== "howpoorami")) {
    try {
      const res = await fetch(`${s.url}/family.json`, { signal: AbortSignal.timeout(30_000) });
      const parsed = res.ok ? parseFamilyIndex(await res.json()) : null;
      next.push(parsed ?? prev.find((p) => p.site === s.id) ?? { site: s.id, domain: s.domain, countries: [] });
      console.log(`sisters: ${s.domain} ${parsed ? `${parsed.countries.length} countries` : "unavailable, kept previous"}`);
    } catch {
      next.push(prev.find((p) => p.site === s.id) ?? { site: s.id, domain: s.domain, countries: [] });
      console.log(`sisters: ${s.domain} fetch failed, kept previous`);
    }
  }
  writeFileSync(target, `${JSON.stringify(next, null, 2)}\n`);
}
void main();
