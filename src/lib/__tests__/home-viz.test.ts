import { describe, expect, it } from "vitest";
import type { IncomePageModel } from "@/lib/income-page";
import { densityPath, fitLogNormal, headlinePct, incomeAt, quipTier, shareGroup, xFraction } from "@/lib/home-viz";

const NL: IncomePageModel = {
  geo: "NL", source: "wid-income", concept: "pre-tax", unit: "USD", year: 2025, medianUsd: 69482, meanUsd: 80873, gini: 0.4,
  shares: { top1: 6.6, top10: 28, middle40: 48.5, bottom50: 23.4 },
  thresholds: [{ p: 10, usd: 12676 }, { p: 50, usd: 69482 }, { p: 90, usd: 143882 }, { p: 99, usd: 331405 }],
  deciles: null, wealth: true,
};

describe("home-viz", () => {
  it("interpolates thresholds", () => {
    expect(incomeAt(NL, 90)).toBe(143882);
    expect(incomeAt(NL, 70)).toBeCloseTo((69482 + 143882) / 2);
    expect(incomeAt(NL, 5)).toBeNull();
  });
  it("fits a log-normal through median and p90", () => {
    const fit = fitLogNormal(NL);
    expect(fit).not.toBeNull();
    expect(Math.exp(fit!.mu)).toBeCloseTo(69482);
    expect(fit!.sigma).toBeGreaterThan(0);
    expect(fitLogNormal({ ...NL, thresholds: [] , medianUsd: null })).toBeNull();
  });
  it("places the median near the curve peak and clamps", () => {
    const fit = fitLogNormal(NL)!;
    const m = xFraction(fit, 69482);
    expect(m).toBeGreaterThan(0.4);
    expect(m).toBeLessThan(0.55);
    expect(xFraction(fit, 1)).toBe(0);
    expect(xFraction(fit, 1e12)).toBe(1);
    expect(xFraction(fit, -5)).toBe(0);
  });
  it("draws a closed area path", () => {
    const d = densityPath(fitLogNormal(NL)!, 400, 120, 10);
    expect(d.startsWith("M0,120 L")).toBe(true);
    expect(d.endsWith("L400,120 Z")).toBe(true);
  });
  it("maps results to tiers and groups", () => {
    expect(quipTier({ kind: "bottom" })).toBe(0);
    expect(quipTier({ kind: "pct", pct: 49 })).toBe(1);
    expect(quipTier({ kind: "pct", pct: 74 })).toBe(2);
    expect(quipTier({ kind: "pct", pct: 89 })).toBe(3);
    expect(quipTier({ kind: "pct", pct: 98 })).toBe(4);
    expect(quipTier({ kind: "top1" })).toBe(5);
    expect(headlinePct({ kind: "top1" })).toBe(99);
    expect(shareGroup({ kind: "pct", pct: 30 })).toBe(0);
    expect(shareGroup({ kind: "pct", pct: 60 })).toBe(1);
    expect(shareGroup({ kind: "pct", pct: 95 })).toBe(2);
    expect(shareGroup({ kind: "top1" })).toBe(3);
  });
});
