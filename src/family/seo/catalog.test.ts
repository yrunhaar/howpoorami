import { describe, expect, it } from "vitest";
import { buildCatalog, buildStatus, groupChangelog, type ChangeRecord, type ProvenanceRecord, type RegistrySource } from "./catalog";

const reg: RegistrySource[] = [{ id: "a", publisher: "P", title: "T", url_human: "https://p.org", licence: "CC BY 4.0", cadence: "annual", citation: "C" }];
const prov = (id: string): ProvenanceRecord => ({
  source_id: id, source_url: "https://p.org/x", licence: "CC BY 4.0", retrieved_at: "2026-12-08", checked_at: "2026-12-09",
  updated_at: "2026-12-08", latest_year: 2024, vintage: "y2024", snapshot_sha256: "abcdef0123456789", rows: 10, countries: 2,
});

describe("catalog", () => {
  it("joins registry and provenance, dropping datasets without a registry entry", () => {
    const c = buildCatalog(reg, [prov("a"), prov("zzz")]);
    expect(c).toHaveLength(1);
    expect(c[0]).toMatchObject({ id: "a", sha: "abcdef012345", redistributable: false, checkedAt: "2026-12-09" });
  });
  it("status generated = latest checked date", () => {
    expect(buildStatus(buildCatalog(reg, [prov("a")])).generated).toBe("2026-12-09");
  });
  it("groups changelog by month, newest first", () => {
    const mk = (date: string, dataset: string): ChangeRecord => ({ date, dataset, vintage_from: null, vintage_to: "v", kind: "added", changes: 0, rows: 1 });
    const g = groupChangelog([mk("2026-11-01", "b"), mk("2026-12-08", "a"), mk("2026-12-02", "c")]);
    expect(g.map((m) => m.month)).toEqual(["2026-12", "2026-11"]);
    expect(g[0].entries.map((e) => e.dataset)).toEqual(["a", "c"]);
  });
});
