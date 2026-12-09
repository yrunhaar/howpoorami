import { describe, expect, it } from "vitest";
import { ALL_COUNTRY_MAP } from "@/data/countries-extended";
import { currencyForCountry, fromUSD, toUSD } from "@/lib/currency";
import { formatCurrency } from "@/lib/format";
import { BILLIONAIRE_COPY } from "../copy";
import { richestFor } from "../data";
import { growthPerSecond, yearsToMatch } from "../math";

describe("how-long local currency", () => {
  it.each([
    ["NL", "EUR", "€"],
    ["CN", "CNY", "¥"],
  ])("%s uses %s and shows %s", (iso, ccy, sym) => {
    expect(currencyForCountry(ALL_COUNTRY_MAP[iso]?.currency)).toBe(ccy);
    const usdIncome = 50_000;
    const shown = formatCurrency(fromUSD(usdIncome, ccy), ccy);
    expect(shown).toContain(sym);
    expect(fromUSD(usdIncome, ccy)).not.toBe(usdIncome);
  });

  it("typed local salary converts to USD so years are currency-independent", () => {
    const worth = richestFor("NL")?.netWorth ?? 1e10;
    const usd = 40_000;
    for (const ccy of ["EUR", "CNY"]) {
      const typed = Math.round(fromUSD(usd, ccy));
      expect(yearsToMatch(worth, toUSD(typed, ccy)) / yearsToMatch(worth, usd)).toBeCloseTo(1, 2);
    }
    expect(formatCurrency(fromUSD(growthPerSecond(worth), "CNY"), "CNY")).toContain("¥");
  });

  it("salary label no longer names US dollars", () => {
    for (const c of Object.values(BILLIONAIRE_COPY)) expect(c.salaryLabel).not.toMatch(/\bUS\b|米ドル|美元|dollar|dólar|dollari/i);
  });
});
