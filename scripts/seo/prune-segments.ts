/**
 * Postbuild: delete Next's per-segment prefetch files (`__next.*.txt`) from out/.
 *
 * Why: `output: "export"` writes ~7 of these per page (`_tree`, `_head`, `_index`, `_full`, one per
 * layout segment and `__PAGE__`), about 70% of out/ and the reason we approach the Workers Free cap
 * of 20,000 files per version. Next 16.2 has no config switch for them (collectSegmentData always
 * runs during prerender).
 *
 * What the client does without them (next/dist/client/components/segment-cache/cache.js and
 * navigation.js, 16.2.1): a <Link> prefetch sends HEAD <page> then GET <page>/__next._tree.txt;
 * the 404 marks the route entry Rejected (retried after 10 s). On click, navigateToUnknownRoute
 * calls fetchServerResponse, which in export mode requests `<page>.txt` (kept: we only delete the
 * `__next.*` files). So client navigation behaves as before (soft within a root layout, hard across
 * the (en)/[slug] root layouts, which is pre-existing); we lose instant prefetch only. The header nav
 * targets keep their segment files (KEEP below), since every page prefetches them.
 */
import { readdirSync, rmdirSync, statSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { LOCALE_CODES } from "@family/i18n/locales";
import { keptSegmentDirs, shouldPrune } from "./prune-segments-lib";

/** Header nav targets (src/components/Navigation.tsx): prefetched from every page, so keep their segments. */
const NAV_PATHS = ["/", "/compare-countries", "/map", "/report"] as const;
const KEEP = keptSegmentDirs(LOCALE_CODES, NAV_PATHS);

function prune(dir: string, rel = ""): { removed: number; left: number } {
  let removed = 0;
  let left = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      const sub = prune(p, rel === "" ? name : `${rel}/${name}`);
      removed += sub.removed;
      left += sub.left;
      if (sub.left === 0) rmdirSync(p);
    } else if (shouldPrune(rel, name, KEEP)) {
      unlinkSync(p);
      removed++;
    } else {
      left++;
    }
  }
  return { removed, left };
}

const { removed, left } = prune(join(process.cwd(), "out"));
console.log(`prune-segments: removed ${removed} __next.* segment files, ${left} files left in out/`);
