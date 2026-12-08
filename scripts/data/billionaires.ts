/** Prebuild: forbes-rtb snapshot -> src/generated/billionaires.json (sorted richest first, sanity-checked). Offline. */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { readProvenance, readSnapshot } from "@family/data";
import { checkBillionaires, decodeTag, topBillionaires, type Billionaire } from "../../src/features/billionaires/check";

const root = process.cwd();
const snap = readSnapshot({ root }, "forbes-rtb");
const prov = readProvenance({ root }, "forbes-rtb");
if (!snap || !prov) throw new Error("billionaires: forbes-rtb has no snapshot; run pnpm data:refresh --dataset forbes-rtb");

const list: Billionaire[] = snap.snapshot.rows
  .filter((r) => r.metric === "top_net_worth_usd")
  .map((r) => ({ country: r.geo, netWorth: r.value, ...decodeTag(r.tag) }));
const problems = checkBillionaires(list);
if (problems.length > 0) throw new Error(`billionaires: ${problems.slice(0, 3).join("; ")}`);

const out = join(root, "src", "generated");
mkdirSync(out, { recursive: true });
writeFileSync(
  join(out, "billionaires.json"),
  JSON.stringify({
    retrievedAt: prov.retrieved_at,
    citation: `Forbes Real-Time Billionaires, via komed3/rtb-api, accessed ${prov.retrieved_at}`,
    items: topBillionaires(list, list.length),
  }),
);
console.log(`billionaires: ${list.length} countries, richest ${topBillionaires(list, 1)[0].name}`);
