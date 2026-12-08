/**
 * Orchestrator: fetch -> validate -> (write | hold | fail) for every dataset.
 *   pnpm data:refresh [--dry-run] [--dataset <id>] [--force]
 * Writes a machine-readable summary to $REFRESH_RESULT (default data/.refresh-result.json,
 * gitignored) so the workflow can open PRs/issues.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  appendChange, httpGet, listVintages, readProvenance, readSnapshot, serializeSnapshot, sha256, validateRows,
  writeSnapshot, type FetchContext, type Outcome, type Provenance,
} from "@family/data";
import { FETCHERS } from "./fetch";
import { SPECS } from "./schemas";

const root = process.cwd();
const args = process.argv.slice(2);
const dry = args.includes("--dry-run");
const force = args.includes("--force");
const only = args.includes("--dataset") ? args[args.indexOf("--dataset") + 1] : undefined;
const today = new Date().toISOString().slice(0, 10);

const ctx: FetchContext = { now: new Date(), env: process.env, get: (u, i) => httpGet(u, i) };

interface Report { dataset: string; outcome: Outcome | "unchanged"; reasons: readonly string[]; rows: number; changes: number }

async function runOne(id: string): Promise<Report> {
  const f = FETCHERS.find((x) => x.id === id);
  const spec = SPECS[id];
  if (!f || !spec) return { dataset: id, outcome: "fail", reasons: ["no fetcher/spec"], rows: 0, changes: 0 };
  try {
    const res = await f.fetch(ctx);
    const prevSnap = readSnapshot({ root }, id);
    const verdict = validateRows(res.rows, {
      ...spec,
      vintage: res.vintage,
      previous: prevSnap ? { vintage: prevSnap.snapshot.vintage, rows: prevSnap.snapshot.rows } : undefined,
    });
    if (verdict.outcome !== "pass") return { dataset: id, outcome: verdict.outcome, reasons: verdict.reasons, rows: res.rows.length, changes: verdict.changes };
    const text = serializeSnapshot(id, res.vintage, res.rows);
    const snapSha = sha256(text);
    const prev = readProvenance({ root }, id);
    const unchanged = prev?.snapshot_sha256 === snapSha;
    const latestYear = Math.max(...res.rows.map((r) => r.year));
    const prov: Provenance = {
      dataset: id, source_id: f.sourceId, source_url: f.sourceUrl, licence: f.licence,
      retrieved_at: unchanged && prev ? prev.retrieved_at : today,
      checked_at: today, latest_year: latestYear, vintage: res.vintage, sha256: sha256(res.raw),
      snapshot_sha256: snapSha, rows: res.rows.length, countries: new Set(res.rows.map((r) => r.geo)).size,
      schema_v: 1, fetcher_v: f.fetcherVersion, updated_at: unchanged && prev ? prev.updated_at : today,
    };
    if (unchanged) {
      const stale = prev && (Date.parse(today) - Date.parse(prev.checked_at)) / 864e5 >= 7;
      if (!dry && (stale || force) && prev) writeSnapshot({ root }, id, res.vintage, text, { ...prev, checked_at: today });
      return { dataset: id, outcome: "unchanged", reasons: [], rows: res.rows.length, changes: 0 };
    }
    if (!dry) {
      writeSnapshot({ root }, id, res.vintage, text, prov);
      appendChange({ root }, {
        date: today, dataset: id, source_id: f.sourceId, vintage_from: prev?.vintage ?? null,
        vintage_to: res.vintage, kind: prev ? (prev.vintage === res.vintage ? "revised" : "new-vintage") : "added",
        changes: verdict.changes, rows: res.rows.length,
      });
      void listVintages;
    }
    return { dataset: id, outcome: "pass", reasons: [], rows: res.rows.length, changes: verdict.changes };
  } catch (e) {
    return { dataset: id, outcome: "fail", reasons: [(e as Error).message.slice(0, 300)], rows: 0, changes: 0 };
  }
}

async function main(): Promise<void> {
  const ids = FETCHERS.map((f) => f.id).filter((id) => !only || id === only);
  const reports: Report[] = [];
  for (const id of ids) {
    const r = await runOne(id);
    reports.push(r);
    console.log(`${r.outcome.toUpperCase().padEnd(9)} ${id.padEnd(16)} rows=${r.rows} changes=${r.changes} ${r.reasons.slice(0, 2).join(" | ")}`);
  }
  writeFileSync(process.env.REFRESH_RESULT ?? join(root, "data", ".refresh-result.json"), JSON.stringify({ date: today, dry, reports }, null, 2));
  if (reports.some((r) => r.outcome === "fail")) process.exitCode = 2;
  else if (reports.some((r) => r.outcome === "hold")) process.exitCode = 3;
}

void main();
