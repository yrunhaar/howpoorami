import { describe, expect, it } from "vitest";
import { assess, type QualityModel } from "./quality";

const good: QualityModel = { facts: 6, series: 1, hasComparison: true, sources: 2, links: 5, words: 300, nullHeadline: false, tier: "long-tail" };

describe("assess", () => {
  it("passes a full model", () => {
    expect(assess(good)).toEqual({ indexable: true, emit: true, reasons: [] });
  });
  it("a model with 2 facts is not indexable", () => {
    const r = assess({ ...good, facts: 2, tier: "core" });
    expect(r.indexable).toBe(false);
    expect(r.emit).toBe(true);
  });
  it("a long-tail page below the bar is not emitted", () => {
    const r = assess({ ...good, facts: 2 });
    expect(r.emit).toBe(false);
    expect(r.reasons[0]).toMatch(/facts/);
  });
  it("flags NaN headlines and thin text", () => {
    expect(assess({ ...good, nullHeadline: true, words: 10 }).reasons).toHaveLength(2);
  });
});
