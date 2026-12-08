/** Freshness SLO check: prints one line per dataset older than its allowed age; exit 1 on any breach. */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { readProvenance } from "@family/data";

/** Max age in days of `retrieved_at`, per dataset (slow annual releases get a year plus slack). */
export const SLO_DAYS: Readonly<Record<string, number>> = {
  "frankfurter-fx": 10,
  "wid-wealth": 400,
  "wid-income": 400,
  "wid-fx-ppp": 400,
  "pip-dist": 400,
  "wb-ppp": 400,
  "wb-cpi": 400,
  "wb-pop": 400,
  "eurostat-income": 400,
};

export function breaches(
  entries: readonly { readonly id: string; readonly retrievedAt: string }[],
  now: Date,
): readonly string[] {
  return entries.flatMap(({ id, retrievedAt }) => {
    const limit = SLO_DAYS[id] ?? 400;
    const age = Math.floor((now.getTime() - new Date(retrievedAt).getTime()) / 86_400_000);
    return Number.isFinite(age) && age <= limit ? [] : [`${id}: retrieved ${retrievedAt}, ${age} days old, limit ${limit}`];
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = process.cwd();
  const ids = readdirSync(join(root, "data", "provenance")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
  const entries = ids.flatMap((id) => {
    const p = readProvenance({ root }, id);
    return p ? [{ id, retrievedAt: p.retrieved_at }] : [];
  });
  const out = breaches(entries, new Date());
  for (const line of out) console.log(line);
  if (out.length > 0) process.exit(1);
  console.log(`slo ok (${entries.length} datasets)`);
}
