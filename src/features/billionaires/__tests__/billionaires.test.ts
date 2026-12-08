import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { BILLIONAIRE_COPY } from "../copy";
import { checkBillionaires, decodeTag, encodeTag, topBillionaires, type Billionaire } from "../check";
import { BILLIONAIRES, BILLIONAIRE_CITATION, richestFor } from "../data";
import { FUNNY, funnyPercentileLine, funnyYearsLine, pickLine, pickTier } from "../funny";
import { growthPerSecond, logPosition, yearsToMatch } from "../math";
import { TIME_REFERENCES } from "../time-comparisons";

const b = (country: string, netWorth: number, name = country): Billionaire => ({ country, name, source: "x", netWorth });
const sane = Array.from({ length: 12 }, (_, i) => b(`C${i}`, (i + 1) * 1e9));

describe("billionaire data validation", () => {
  it("accepts sane data", () => expect(checkBillionaires(sane)).toEqual([]));
  it("rejects non-positive net worth", () => {
    expect(checkBillionaires([...sane, b("ZZ", 0)]).join()).toMatch(/not positive/);
    expect(checkBillionaires([...sane, b("YY", -5)]).join()).toMatch(/not positive/);
    expect(checkBillionaires([...sane, b("XX", Number.NaN)]).join()).toMatch(/not positive/);
  });
  it("needs at least ten entries", () => expect(checkBillionaires(sane.slice(0, 5)).join()).toMatch(/need at least 10/));
  it("sorts the top 10 richest first", () => {
    const top = topBillionaires(sane, 10);
    expect(top).toHaveLength(10);
    expect(top[0].netWorth).toBe(12e9);
    for (let i = 1; i < top.length; i++) expect(top[i].netWorth).toBeLessThanOrEqual(top[i - 1].netWorth);
  });
  it("round-trips the name and source tag", () => {
    expect(decodeTag(encodeTag("A & B", "Tesla, SpaceX"))).toEqual({ name: "A & B", source: "Tesla, SpaceX" });
    expect(decodeTag(encodeTag("Pipe|Name", "S"))).toEqual({ name: "Pipe Name", source: "S" });
  });
  it("the committed snapshot passes the check and is cited", () => {
    expect(checkBillionaires(BILLIONAIRES)).toEqual([]);
    expect(BILLIONAIRE_CITATION).toMatch(/^Forbes Real-Time Billionaires, via komed3\/rtb-api, accessed \d{4}-\d{2}-\d{2}$/);
    expect(richestFor("GLOBAL")?.netWorth).toBe(BILLIONAIRES[0].netWorth);
    expect(richestFor("US")).not.toBeNull();
  });
});

describe("billionaire maths", () => {
  it("years to match and growth", () => {
    expect(yearsToMatch(1e9, 50_000)).toBe(20_000);
    expect(yearsToMatch(1e9, 0)).toBe(1e9);
    expect(growthPerSecond(365.25 * 24 * 3600 * 100, 0.08)).toBeCloseTo(8, 6);
    expect(logPosition(1)).toBe(0);
    expect(logPosition(1e12)).toBe(1);
  });
});

describe("funny lines filter", () => {
  const userMocking = /cereal|wallet|bank account|afford lunch|ramen|instagram|guac|401\(k\)|organic groceries|zip code|stepladder|whispering/i;
  it("has the same tier shape in all eight locales", () => {
    expect(LOCALE_CODES).toHaveLength(8);
    const shape = (l: (typeof LOCALE_CODES)[number]) => FUNNY[l].percentileTiers.map((t) => t.lines.length).join() + "|" + FUNNY[l].yearsTiers.map((t) => t.lines.length).join();
    for (const l of LOCALE_CODES) expect(shape(l), l).toBe(shape("en"));
  });
  it("keeps no English line that mocks the reader's own finances", () => {
    const all = [...FUNNY.en.percentileTiers, ...FUNNY.en.yearsTiers].flatMap((t) => t.lines);
    expect(all.filter((l) => userMocking.test(l))).toEqual([]);
  });
  it("keeps enough lines in every tier and only known placeholders", () => {
    for (const l of LOCALE_CODES) {
      for (const t of [...FUNNY[l].percentileTiers, ...FUNNY[l].yearsTiers]) {
        expect(t.lines.length, `${l} ${t.min}`).toBeGreaterThanOrEqual(4);
        for (const line of t.lines) expect(line.match(/\{(\w+)\}/g)?.every((p) => ["{country}", "{name}", "{years}"].includes(p)) ?? true).toBe(true);
      }
    }
  });
  it("picks deterministic lines and fills placeholders", () => {
    const tier = pickTier(FUNNY.en.yearsTiers, 5_000);
    expect(pickLine(tier, 3.7)).toBe(pickLine(tier, 3.7));
    expect(pickTier(FUNNY.en.percentileTiers, 100).max).toBeGreaterThan(99);
    const line = funnyYearsLine("en", 5_000, "Ada", "5,000");
    expect(line).not.toMatch(/\{(name|years)\}/);
    expect(funnyPercentileLine("en", 5, "Germany")).not.toMatch(/\{country\}/);
  });
});

describe("time comparisons", () => {
  it("restores all 50 reference points", () => expect(TIME_REFERENCES).toHaveLength(50));
});

describe("copy", () => {
  it("is complete and distinct in all eight locales", () => {
    const keys = Object.keys(BILLIONAIRE_COPY.en);
    for (const l of LOCALE_CODES) {
      expect(Object.keys(BILLIONAIRE_COPY[l]), l).toEqual(keys);
      if (l !== "en") expect(BILLIONAIRE_COPY[l].h1).not.toBe(BILLIONAIRE_COPY.en.h1);
    }
  });
});
