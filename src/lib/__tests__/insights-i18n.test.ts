import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { loadInsights, parseInsight } from "@family/insights/loader";
import { LOCALE_CODES } from "@family/i18n/locales";
import { insights, linkLabelsFor } from "@/lib/insights";
import { localizeAccessed } from "@/lib/insights-accessed";
import ppp from "../../generated/ppp-factors.json";

const root = process.cwd();
const english = loadInsights(root);
const translated = LOCALE_CODES.filter((l) => l !== "en");

describe("translated insights", () => {
  it("has 8 posts in each of the 7 locales", () => {
    for (const loc of translated) expect(readdirSync(join(root, "content", "insights", loc)).filter((f) => f.endsWith(".md")), loc).toHaveLength(english.length);
  });

  it("parses all 56 files with a FAQ and the English source count", () => {
    let n = 0;
    for (const loc of translated) {
      for (const en of english) {
        const t = parseInsight(readFileSync(join(root, "content", "insights", loc, `${en.slug}.md`), "utf8"), loc);
        expect(t.slug).toBe(en.slug);
        expect(t.faq.length, `${loc}/${en.slug} faq`).toBeGreaterThanOrEqual(2);
        expect(t.faq.length, `${loc}/${en.slug} faq count`).toBe(en.faq.length);
        expect(t.sources.length, `${loc}/${en.slug} sources`).toBe(en.sources.length);
        expect(t.inShort, `${loc}/${en.slug} inShort`).not.toBe(t.description);
        n++;
      }
    }
    expect(n).toBe(56);
  });

  it("serves each locale with inherited links, dates and a localized accessed label", () => {
    for (const loc of translated) {
      const list = insights(loc);
      expect(list).toHaveLength(english.length);
      const labels = linkLabelsFor(loc, list);
      for (const p of list) {
        const en = english.find((e) => e.slug === p.slug);
        expect(p.date).toBe(en?.date);
        for (const l of p.links) expect(l.startsWith("/") ? labels[l] : "ok", `${loc}/${p.slug} ${l}`).toBeTruthy();
        for (const s of p.sources) expect(s.text, `${loc}/${p.slug}`).not.toMatch(/\(accessed /);
      }
    }
  });

  it("binds the salary post's country count to the published PPP factors", () => {
    const count = Object.keys(ppp.factors).length;
    for (const loc of LOCALE_CODES) {
      const p = insights(loc).find((x) => x.slug === "your-salary-in-ppp");
      expect(p?.title, loc).toContain(String(count));
    }
  });

  it("localizes the English accessed tail", () => {
    expect(localizeAccessed("WID (accessed 8 Dec 2026).", "de")).toContain("abgerufen am 8. Dez. 2026");
    expect(localizeAccessed("WID (accessed 8 Dec 2026).", "es")).toContain("accessed");
  });
});
