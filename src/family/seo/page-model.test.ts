import { describe, expect, it } from "vitest";
import { assess } from "./quality";
import { countFacts, countryQuality, type CountryFacts } from "./page-model";

const full: CountryFacts = {
  medianUsd: 30000, meanUsd: 50000, gini: 0.6, shares: { top1: 17, top10: 50, middle40: 37, bottom50: 13 },
  thresholds: [{}, {}, {}], deciles: null, wealth: false, year: 2025,
};

describe("country quality model", () => {
  it("a full model is indexable", () => {
    expect(assess(countryQuality(full, 2, 1)).indexable).toBe(true);
  });
  it("a country with only a median (2 facts at most) is not indexable but still emitted (core)", () => {
    const thin: CountryFacts = { ...full, meanUsd: null, gini: null, shares: null, thresholds: [], medianUsd: 1000 };
    expect(countFacts(thin)).toBe(1);
    const r = assess(countryQuality(thin, 2, 1));
    expect(r.indexable).toBe(false);
    expect(r.emit).toBe(true);
  });
  it("flags null headlines", () => {
    expect(countryQuality({ ...full, medianUsd: null, meanUsd: null, gini: null }, 2, 1).nullHeadline).toBe(true);
  });
});
