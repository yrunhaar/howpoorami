import { describe, expect, it } from "vitest";
import { indexWid, latest, type WidResponse } from "../fetch/common";
import { SPECS } from "../schemas";
import { FETCHERS } from "../fetch";

const resp: WidResponse = {
  v: [
    { US: { meta: { data_quality_score: 5 }, values: [{ y: 2020, v: 1 }, { y: 2024, v: 4 }, { y: 2022, v: 2 }] } },
    { DE: { meta: { data_quality_score: 0 }, values: [{ y: 2024, v: 9 }] } },
    { "XX-A": { meta: { data_quality_score: 5 }, values: [{ y: 2024, v: 9 }] } },
    { QB: { meta: { data_quality_score: 5 }, values: [{ y: 2024, v: 9 }] } },
    { "WO-MER": { meta: { data_quality_score: 1.3 }, values: [{ y: 2023, v: 7 }] } },
  ],
};

describe("WID transforms", () => {
  const idx = indexWid(resp);
  it("keeps national codes and maps WO-MER to WO; drops regions", () => {
    expect([...(idx.get("v")?.keys() ?? [])].sort()).toEqual(["DE", "US", "WO"]);
  });
  it("takes the latest year from unsorted values", () => {
    expect(latest(idx.get("v")?.get("US"))).toEqual({ y: 2024, v: 4 });
  });
  it("excludes quality score 0 (imputed) and stale years", () => {
    expect(latest(idx.get("v")?.get("DE"))).toBeNull();
    expect(latest(idx.get("v")?.get("US"), 2025)).toBeNull();
  });
});

describe("registry wiring", () => {
  it("every fetcher has a validation spec", () => {
    for (const f of FETCHERS) expect(SPECS[f.id], f.id).toBeDefined();
  });
});
