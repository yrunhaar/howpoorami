import { describe, expect, it } from "vitest";
import { parseInsight } from "./insights/loader";
import { checkReferences } from "./guides/references";
import { httpUrlRe, MD_LINK_SRC } from "./urlPattern";

const insight = (sourceLine: string) => parseInsight(
  `---\nslug: demo-post\ntitle: "A demo post about wealth shares"\ndescription: "A description that is comfortably longer than thirty characters."\ntype: BlogPosting\nlinks: [/how-rich-am-i, howgreenami.org/insights/x]\n---\n\n# A demo post about wealth shares\n\n**In short:** the top holds more than the bottom half.\n\n## First section\nText.\n\n## Sources\n1. ${sourceLine}\n`,
);

describe("balanced-paren URLs", () => {
  const find = (s: string) => httpUrlRe().exec(s)?.[0];
  it("keeps balanced parentheses", () => {
    expect(find("see https://x.org/a_(PPPs) now")).toBe("https://x.org/a_(PPPs)");
  });
  it("drops an unbalanced trailing paren", () => {
    expect(find("(see https://x.org/a)")).toBe("https://x.org/a");
    expect(find("(https://x.org/a_(b))")).toBe("https://x.org/a_(b)");
  });
  it("plain URL", () => expect(find("go https://x.org/a?b=1 end")).toBe("https://x.org/a?b=1"));
  it("markdown link with balanced parens", () => {
    const m = new RegExp(MD_LINK_SRC).exec("[l](https://x.org/a_(b)) tail");
    expect(m?.[0]).toBe("[l](https://x.org/a_(b))");
  });
  it("insight sources keep the full URL", () => {
    expect(insight("Eurostat, https://x.org/Glossary:PPPs_(PPPs) (accessed 2026-01-01)").sources[0].url).toBe("https://x.org/Glossary:PPPs_(PPPs)");
    expect(insight("Eurostat (https://x.org/plain)").sources[0].url).toBe("https://x.org/plain");
  });
  it("guide reference check matches parenthesised links", () => {
    const src = [{ title: "E", url: "https://x.org/a_(b)" }] as never;
    expect(checkReferences("Text [[1]] [e](https://x.org/a_(b)).", src)).toEqual([]);
  });
});
