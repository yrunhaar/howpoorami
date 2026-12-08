import { describe, expect, it } from "vitest";
import { COUNTRIES } from "@family/i18n/countries";
import { getIncomePage, incomePageCodes, neighbourCodes, percentileOf, type IncomePageModel } from "../income-page";

const wid: IncomePageModel = {
  geo: "XX", source: "wid-income", concept: "pre-tax national income per adult", unit: "USD", year: 2025,
  medianUsd: 40000, meanUsd: 50000, gini: 0.4, shares: { top1: 10, top10: 35, middle40: 48, bottom50: 17 },
  thresholds: [{ p: 10, usd: 5000 }, { p: 50, usd: 40000 }, { p: 99, usd: 300000 }], deciles: null, wealth: false,
};

describe("percentileOf", () => {
  it("interpolates between thresholds", () => {
    expect(percentileOf(wid, 22500)).toEqual({ kind: "pct", pct: 30 });
  });
  it("reports the tails", () => {
    expect(percentileOf(wid, 1000)).toEqual({ kind: "bottom" });
    expect(percentileOf(wid, 400000)).toEqual({ kind: "top1" });
  });
  it("is null without thresholds or with bad input", () => {
    expect(percentileOf({ ...wid, thresholds: [] }, 1000)).toBeNull();
    expect(percentileOf(wid, -5)).toBeNull();
    expect(percentileOf(wid, Number.NaN)).toBeNull();
  });
});

describe("income page models", () => {
  it("covers every income country with a table entry and a median", () => {
    const codes = incomePageCodes();
    expect(codes.length).toBeGreaterThanOrEqual(150);
    const known = new Set(COUNTRIES.map((c) => c.iso2));
    for (const c of codes) {
      expect(known.has(c), c).toBe(true);
      const m = getIncomePage(c);
      expect(m?.medianUsd, c).toBeGreaterThan(0);
      expect(m?.year, c).toBeGreaterThan(2000);
    }
  });
  it("restores the eight income-only countries", () => {
    for (const c of ["AU", "BR", "CL", "CZ", "JP", "MX", "NZ", "SG"]) expect(getIncomePage(c)?.wealth, c).toBe(false);
  });
  it("labels survey-only countries as PIP with ten deciles", () => {
    const pip = incomePageCodes().map((c) => getIncomePage(c)).filter((m) => m?.source === "pip-dist");
    expect(pip.length).toBeGreaterThan(0);
    for (const m of pip) expect(m?.deciles).toHaveLength(10);
  });
  it("picks neighbours without the country itself", () => {
    const n = neighbourCodes("AU", 5);
    expect(n).toHaveLength(5);
    expect(n).not.toContain("AU");
  });
});
