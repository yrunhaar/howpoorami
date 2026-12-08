import { describe, expect, it } from "vitest";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { serializeSnapshot, sha256 } from "./hash";
import { validateRows } from "./validate";
import { verifySnapshot, writeSnapshot } from "./store";
import type { Provenance, Row } from "./schema";

const bounds = { mean: { min: 0, max: 1e6, maxDelta: 0.15 } };
const mk = (n: number, value = 100): Row[] =>
  Array.from({ length: n }, (_, i) => ({ geo: `C${String(i).padStart(2, "0")}`.slice(0, 3), year: 2024, metric: "mean", value }));
const base = { bounds, minRows: 10, minCountries: 10, vintage: "y2024" };

describe("validateRows", () => {
  const prev = { vintage: "y2024", rows: mk(100) };

  it("passes identical data", () => {
    expect(validateRows(mk(100), { ...base, previous: prev }).outcome).toBe("pass");
  });
  it("holds a +20% headline delta in the same vintage", () => {
    const r = validateRows(mk(100, 120), { ...base, previous: prev });
    expect(r.outcome).toBe("hold");
    expect(r.reasons[0]).toMatch(/delta/);
  });
  it("fails closed on NaN", () => {
    const rows = mk(100);
    rows[3] = { ...rows[3], value: NaN };
    expect(validateRows(rows, { ...base, previous: prev }).outcome).toBe("fail");
  });
  it("fails on out-of-bounds and unknown metrics", () => {
    expect(validateRows(mk(100, -5), base).outcome).toBe("fail");
    expect(validateRows(mk(100).map((r) => ({ ...r, metric: "zzz" })), base).outcome).toBe("fail");
  });
  it("holds a 3% country drop", () => {
    expect(validateRows(mk(97), { ...base, previous: prev }).outcome).toBe("hold");
  });
  it("tolerates a 1% country drop", () => {
    expect(validateRows(mk(99), { ...base, previous: prev }).outcome).toBe("pass");
  });
  it("passes a new vintage on bounds only (no delta check)", () => {
    const r = validateRows(mk(100, 150), { ...base, vintage: "y2025", previous: prev });
    expect(r.outcome).toBe("pass");
    expect(r.changes).toBe(100);
  });
  it("fails when too few rows or countries", () => {
    expect(validateRows(mk(5), base).outcome).toBe("fail");
  });
});

describe("verifySnapshot", () => {
  const setup = () => {
    const root = mkdtempSync(join(tmpdir(), "snap-"));
    mkdirSync(join(root, "data"), { recursive: true });
    const rows = mk(12);
    const text = serializeSnapshot("t", "y2024", rows);
    const prov: Provenance = {
      dataset: "t", source_id: "t", source_url: "https://x", licence: "CC", retrieved_at: "2026-12-08",
      checked_at: "2026-12-08", latest_year: 2024, vintage: "y2024", sha256: "a", snapshot_sha256: sha256(text),
      rows: rows.length, countries: 12, schema_v: 1, fetcher_v: 1, updated_at: "2026-12-08",
    };
    writeSnapshot({ root }, "t", "y2024", text, prov);
    return { root, file: join(root, "data", "snapshots", "t", "y2024.json") };
  };
  it("accepts an untouched snapshot", () => {
    expect(verifySnapshot({ root: setup().root }, "t")).toEqual([]);
  });
  it("fails when a snapshot byte is edited", () => {
    const { root, file } = setup();
    writeFileSync(file, readFileSync(file, "utf8").replace('"value":100', '"value":101'));
    const problems = verifySnapshot({ root }, "t");
    expect(problems[0]?.problem).toMatch(/sha256 mismatch/);
  });
});
