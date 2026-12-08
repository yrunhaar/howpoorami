import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, appendFileSync } from "node:fs";
import { join } from "node:path";
import { ProvenanceSchema, SnapshotSchema, type Provenance, type Snapshot } from "./schema";
import { sha256 } from "./hash";

export interface Paths {
  readonly root: string;
}
const snapDir = (p: Paths, id: string) => join(p.root, "data", "snapshots", id);
const provFile = (p: Paths, id: string) => join(p.root, "data", "provenance", `${id}.json`);

export function readProvenance(p: Paths, id: string): Provenance | null {
  const f = provFile(p, id);
  return existsSync(f) ? ProvenanceSchema.parse(JSON.parse(readFileSync(f, "utf8"))) : null;
}

export function snapshotFile(p: Paths, id: string, vintage: string): string {
  return join(snapDir(p, id), `${vintage}.json`);
}

export function readSnapshot(p: Paths, id: string): { snapshot: Snapshot; text: string } | null {
  const prov = readProvenance(p, id);
  if (!prov) return null;
  const f = snapshotFile(p, id, prov.vintage);
  if (!existsSync(f)) return null;
  const text = readFileSync(f, "utf8");
  return { snapshot: SnapshotSchema.parse(JSON.parse(text)), text };
}

/** Keep the latest `keep` vintages as files on disk (older ones live in git history). */
export function listVintages(p: Paths, id: string): string[] {
  const d = snapDir(p, id);
  return existsSync(d) ? readdirSync(d).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort() : [];
}

export function writeSnapshot(p: Paths, id: string, vintage: string, text: string, prov: Provenance): void {
  mkdirSync(snapDir(p, id), { recursive: true });
  mkdirSync(join(p.root, "data", "provenance"), { recursive: true });
  writeFileSync(snapshotFile(p, id, vintage), text);
  writeFileSync(provFile(p, id), JSON.stringify(prov, null, 2) + "\n");
}

export function appendChange(p: Paths, line: Record<string, unknown>): void {
  appendFileSync(join(p.root, "data", "changes.jsonl"), JSON.stringify(line) + "\n");
}

export type VerifyProblem = { readonly dataset: string; readonly problem: string };

/** Re-parse a snapshot and compare its bytes to the recorded hash. */
export function verifySnapshot(p: Paths, id: string): VerifyProblem[] {
  const prov = readProvenance(p, id);
  if (!prov) return [{ dataset: id, problem: "missing provenance" }];
  const f = snapshotFile(p, id, prov.vintage);
  if (!existsSync(f)) return [{ dataset: id, problem: `missing snapshot ${prov.vintage}.json` }];
  const text = readFileSync(f, "utf8");
  const problems: VerifyProblem[] = [];
  if (sha256(text) !== prov.snapshot_sha256) problems.push({ dataset: id, problem: "snapshot_sha256 mismatch (file edited)" });
  const parsed = SnapshotSchema.safeParse(JSON.parse(text));
  if (!parsed.success) problems.push({ dataset: id, problem: `schema: ${parsed.error.issues[0]?.message ?? "invalid"}` });
  else if (parsed.data.rows.length !== prov.rows) problems.push({ dataset: id, problem: "row count mismatch" });
  return problems;
}
