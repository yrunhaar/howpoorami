import { createHash } from "node:crypto";
import type { Row } from "./schema";

export function sha256(input: string | Uint8Array): string {
  return createHash("sha256").update(input).digest("hex");
}

/** Stable order: (geo, year, metric). Returns a new array. */
export function sortRows(rows: readonly Row[]): Row[] {
  return [...rows].sort(
    (a, b) =>
      a.geo.localeCompare(b.geo) || a.year - b.year || a.metric.localeCompare(b.metric),
  );
}

/** Canonical serialisation of a snapshot: sorted rows, fixed key order, trailing newline. */
export function serializeSnapshot(dataset: string, vintage: string, rows: readonly Row[]): string {
  const ordered = sortRows(rows).map((r) => ({
    geo: r.geo,
    year: r.year,
    metric: r.metric,
    value: r.value,
    ...(r.unit ? { unit: r.unit } : {}),
    ...(r.tag ? { tag: r.tag } : {}),
  }));
  return JSON.stringify({ dataset, vintage, rows: ordered }) + "\n";
}
