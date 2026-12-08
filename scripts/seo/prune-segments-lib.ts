/** Pure helpers for the out/ file budget (see prune-segments.ts and budget.ts). */

/** Next's per-segment prefetch payloads in a static export: `__next.<segment path>.txt`. */
export const isSegmentPrefetchFile = (name: string): boolean => name.startsWith("__next.") && name.endsWith(".txt");

/**
 * Directories (relative to out/, "/"-separated, "" = root) whose segment files we keep: the header
 * nav targets in every locale. Every page prefetches these, so keeping ~30 pages' worth (~220 files)
 * preserves instant navigation where it is used most and avoids most prefetch 404s.
 */
export function keptSegmentDirs(locales: readonly string[], navPaths: readonly string[]): ReadonlySet<string> {
  const rel = (p: string) => p.replace(/^\/+|\/+$/g, "");
  return new Set(locales.flatMap((l) => navPaths.map((p) => rel(l === "en" ? p : `/${l}${p === "/" ? "" : p}`))));
}

/** True when `name` in out/`relDir` is a segment prefetch file outside the kept directories. */
export const shouldPrune = (relDir: string, name: string, keep: ReadonlySet<string>): boolean =>
  isSegmentPrefetchFile(name) && !keep.has(relDir);

/** Cloudflare Workers static assets allow 20,000 files per version on the Free plan; keep 2k headroom. */
export const FREE_LIMIT = 20_000;
export const FAIL_AT = 18_000;
export const TARGET = 15_000;

export type BudgetVerdict = "ok" | "warn" | "fail";

export function budgetVerdict(files: number): BudgetVerdict {
  if (files > FAIL_AT) return "fail";
  return files > TARGET ? "warn" : "ok";
}
