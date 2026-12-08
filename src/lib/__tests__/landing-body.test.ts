import { describe, expect, it } from "vitest";
import { landingBody, textSize } from "@/lib/landing-body";
import { landingCopy, LANDING_SLUGS, NON_EN_LOCALES } from "@/lib/landing-locale";
import { COMMON } from "@/lib/landings-i18n/common";

/** Minimum size of the localized long-form text: 250 words (Latin scripts) or 450 characters (zh-cn, ja). */
const MIN = (loc: string) => (loc === "zh-cn" || loc === "ja" ? 450 : 250);

describe("localized landing bodies", () => {
  it("every locale/landing has 2 sections, >= 5 FAQ, no unfilled placeholders and meets the minimum size", () => {
    for (const loc of NON_EN_LOCALES) {
      for (const slug of LANDING_SLUGS) {
        const b = landingBody(loc, slug);
        expect(b.s.length, `${loc}/${slug} sections`).toBe(2);
        expect(b.f.length, `${loc}/${slug} faq`).toBeGreaterThanOrEqual(5);
        const c = COMMON[loc];
        const text = [landingCopy(loc, slug)[2], c.tableIntro, c.methodText, ...b.s.flat(), ...b.f.flat()].join(" ");
        expect(text, `${loc}/${slug}`).not.toMatch(/\{\w+\}|undefined|NaN/);
        expect(textSize(loc, text), `${loc}/${slug} size`).toBeGreaterThanOrEqual(MIN(loc));
      }
    }
  });

  it("fills the data placeholders with locale-formatted numbers", () => {
    const top = landingBody("de", "top-1-percent").f[3][1];
    expect(top).toMatch(/\d+,\d\s%/);
    expect(landingBody("ja", "how-rich-am-i-compared-to-the-world").f[1][1]).toMatch(/\$|US\$|＄/);
  });
});
