import { describe, expect, it } from "vitest";
import { TIME_REFERENCES } from "../time-comparisons";
import { TIME_IDS, TIME_TEXTS } from "../time-i18n";

const slots = (t: string): string[] => (t.match(/\{(n|name)\}/g) ?? []).sort();

describe("localized time comparisons", () => {
  it("lists the same ids, in the same order, as the English references", () => {
    expect(TIME_REFERENCES.map((r) => r.id)).toEqual([...TIME_IDS]);
  });

  it("covers the 7 non-English locales with 50 pairs each", () => {
    expect(Object.keys(TIME_TEXTS).sort()).toEqual(["de", "es", "fr", "it", "ja", "pt", "zh-cn"]);
    for (const texts of Object.values(TIME_TEXTS)) expect(texts).toHaveLength(50);
  });

  it("keeps the {n} and {name} placeholders of every English line", () => {
    for (const [locale, texts] of Object.entries(TIME_TEXTS)) {
      texts?.forEach((pair, i) => {
        const ref = TIME_REFERENCES[i];
        expect(slots(pair[0]), `${locale} ${ref.id} above`).toEqual(slots(ref.wittyTemplate));
        expect(slots(pair[1]), `${locale} ${ref.id} below`).toEqual(slots(ref.wittyTemplateBelow));
      });
    }
  });
});
