/** Fail when out/ exceeds the platform file limit; report the Workers Free (20k) and warn threshold. */
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const FREE_LIMIT = 20_000;
const WARN_AT = 18_000;
const HARD_LIMIT = 90_000;

function count(dir: string): number {
  return readdirSync(dir).reduce((n, name) => {
    const p = join(dir, name);
    return n + (statSync(p).isDirectory() ? count(p) : 1);
  }, 0);
}

const total = count(join(process.cwd(), "out"));
console.log(`budget: ${total} files in out/ (Workers Free ${FREE_LIMIT}, paid 100000, hard fail ${HARD_LIMIT})`);
if (total > HARD_LIMIT) {
  console.error("budget: out/ exceeds the hard file limit");
  process.exit(1);
}
if (total > WARN_AT) console.warn(`budget: over ${WARN_AT} files; Free plan limit is ${FREE_LIMIT}`);
