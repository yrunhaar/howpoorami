/** Fail the build when out/ exceeds 18,000 files (Workers Free allows 20,000 per version); warn above 15,000. */
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { FAIL_AT, FREE_LIMIT, TARGET, budgetVerdict, isSegmentPrefetchFile } from "./prune-segments-lib";

function walk(dir: string): { total: number; segments: number } {
  return readdirSync(dir).reduce(
    (acc, name) => {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) {
        const sub = walk(p);
        return { total: acc.total + sub.total, segments: acc.segments + sub.segments };
      }
      return { total: acc.total + 1, segments: acc.segments + (isSegmentPrefetchFile(name) ? 1 : 0) };
    },
    { total: 0, segments: 0 },
  );
}

const { total, segments } = walk(join(process.cwd(), "out"));
console.log(`budget: ${total} files in out/ (target ${TARGET}, fail ${FAIL_AT}, Workers Free ${FREE_LIMIT}); __next.* segment files: ${segments}`);
const verdict = budgetVerdict(total);
if (verdict === "fail") {
  console.error(`budget: out/ has ${total} files, over the ${FAIL_AT} limit. Did prune-segments run?`);
  process.exit(1);
}
if (verdict === "warn") console.warn(`budget: over the ${TARGET}-file target; headroom to the hard limit is ${FAIL_AT - total}`);
