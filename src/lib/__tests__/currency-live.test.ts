import { describe, expect, it } from "vitest";
import { mergeLiveRates } from "@/lib/currency";

describe("mergeLiveRates", () => {
  const base = { USD: 1, EUR: 0.85, GBP: 0.74 };
  it("applies a plausible live rate", () => {
    expect(mergeLiveRates(base, { EUR: 0.86 }).EUR).toBe(0.86);
  });
  it("ignores a >30% move, NaN and non-positive values", () => {
    const out = mergeLiveRates(base, { EUR: 2, GBP: NaN, USD: -1 });
    expect(out).toEqual(base);
  });
  it("does not mutate the base", () => {
    mergeLiveRates(base, { EUR: 0.9 });
    expect(base.EUR).toBe(0.85);
  });
});
