import { describe, expect, it } from "vitest";
import { budgetVerdict, isSegmentPrefetchFile, keptSegmentDirs, shouldPrune } from "./prune-segments-lib";

describe("isSegmentPrefetchFile", () => {
  it("matches Next segment prefetch payloads", () => {
    for (const n of ["__next._tree.txt", "__next._full.txt", "__next._head.txt", "__next._index.txt", "__next.!KGVuKQ.about.__PAGE__.txt", "__next.$d$slug.txt"]) {
      expect(isSegmentPrefetchFile(n)).toBe(true);
    }
  });
  it("keeps the per-page RSC payload that soft navigation fetches, and everything else", () => {
    for (const n of ["about.txt", "index.txt", "about.html", "robots.txt", "_headers", "__next.png", "home.png", "896c1a5e90628c6629a8f19bf0b0716b.txt"]) {
      expect(isSegmentPrefetchFile(n)).toBe(false);
    }
  });
});

describe("budgetVerdict", () => {
  it("passes at or under 15k, warns to 18k, fails above", () => {
    expect(budgetVerdict(5_000)).toBe("ok");
    expect(budgetVerdict(15_000)).toBe("ok");
    expect(budgetVerdict(15_001)).toBe("warn");
    expect(budgetVerdict(18_000)).toBe("warn");
    expect(budgetVerdict(18_001)).toBe("fail");
  });
});

describe("keptSegmentDirs / shouldPrune", () => {
  const keep = keptSegmentDirs(["en", "de", "zh-cn"], ["/", "/compare"]);
  it("maps nav paths to out/ directories per locale", () => {
    expect([...keep].sort()).toEqual(["", "compare", "de", "de/compare", "zh-cn", "zh-cn/compare"]);
  });
  it("prunes segment files outside the kept directories only", () => {
    expect(shouldPrune("", "__next._tree.txt", keep)).toBe(false);
    expect(shouldPrune("de/compare", "__next._tree.txt", keep)).toBe(false);
    expect(shouldPrune("germany", "__next._tree.txt", keep)).toBe(true);
    expect(shouldPrune("de/germany", "__next._full.txt", keep)).toBe(true);
    expect(shouldPrune("germany", "about.txt", keep)).toBe(false);
  });
});
