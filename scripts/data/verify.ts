/** Prebuild gate: every snapshot must match its provenance hash and schema. */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { verifySnapshot } from "@family/data";

const root = process.cwd();
const ids = readdirSync(join(root, "data", "provenance")).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5));
const problems = ids.flatMap((id) => verifySnapshot({ root }, id));
if (problems.length > 0) {
  for (const p of problems) console.error(`data:verify FAIL ${p.dataset}: ${p.problem}`);
  process.exit(1);
}
console.log(`data:verify ok (${ids.length} datasets)`);
