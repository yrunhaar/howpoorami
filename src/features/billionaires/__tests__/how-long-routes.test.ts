import { describe, expect, it } from "vitest";
import { LOCALE_CODES } from "@family/i18n/locales";
import { router, SECTIONS } from "@/site.config";
import { sectionMetadata } from "@/lib/page-meta";
import { BILLIONAIRE_COPY } from "../copy";

describe("/how-long in 8 locales", () => {
  it("is a section with a route per locale", () => {
    expect(SECTIONS).toContain("how-long");
    for (const l of LOCALE_CODES) {
      const route = router.resolve(l === "en" ? ["how-long"] : [l, "how-long"]);
      expect(route?.locale, l).toBe(l);
    }
    expect(router.localeParams().length).toBe(LOCALE_CODES.length - 1);
  });
  it("has a localized title and description per locale", () => {
    for (const l of LOCALE_CODES) {
      const m = sectionMetadata(l, "how-long");
      const title = typeof m.title === "string" ? m.title : JSON.stringify(m.title);
      expect(title).toContain(BILLIONAIRE_COPY[l].metaTitle.slice(0, 10));
      expect(m.description).toBe(BILLIONAIRE_COPY[l].metaDescription);
    }
  });
});
