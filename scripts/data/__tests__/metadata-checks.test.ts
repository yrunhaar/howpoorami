import { describe, expect, it } from "vitest";
import { assertMetadata, isRawCode, validateMetadata, widIsOutlier, type MetaEntry } from "../metadata-checks";

const b = { usMedian: 50000, pipFloor: 1000, maxEurostatRatio: 2.5 };
const ok = (over: Partial<MetaEntry> = {}): MetaEntry => ({ name: "Germany", medianIncome: 40000, incomeBasis: "wid-p50", ...over });

describe("metadata checks", () => {
  it("accepts plausible entries", () => {
    expect(validateMetadata({ DE: ok(), GLOBAL: ok({ name: "Global", medianIncome: 4000 }) }, b)).toEqual([]);
  });
  it("flags raw ISO codes and empty names", () => {
    expect(isRawCode("LU", "LU")).toBe(true);
    expect(isRawCode("", "LU")).toBe(true);
    expect(isRawCode("Luxembourg", "LU")).toBe(false);
    expect(validateMetadata({ LU: ok({ name: "LU" }) }, b)).toHaveLength(1);
  });
  it("flags income above 3x US or below 0.5x PIP floor", () => {
    expect(validateMetadata({ LU: ok({ medianIncome: 174475 }) }, b)[0]).toMatch(/3x US/);
    expect(validateMetadata({ XX: ok({ medianIncome: 400 }) }, b)[0]).toMatch(/PIP/);
  });
  it("flags non-positive or NaN income", () => {
    expect(validateMetadata({ DE: ok({ medianIncome: NaN }) }, b)).toHaveLength(1);
  });
  it("assertMetadata throws on violations", () => {
    expect(() => assertMetadata({ LU: ok({ name: "LU" }) }, b)).toThrow(/sanity failed/);
  });
  it("detects WID outliers against Eurostat", () => {
    expect(widIsOutlier(148032, 50046)).toBe(true);
    expect(widIsOutlier(39872, 28891)).toBe(false);
    expect(widIsOutlier(1, undefined)).toBe(false);
  });
});
