import { describe, expect, it } from "vitest";
import { buildMetadata, titleHasBrand, withBrand } from "./metadata";

const base = {
  siteUrl: "https://example.org",
  brand: "How poor am I?",
  locale: "en" as const,
  defaultPath: "/about",
  description: "d",
  ogImage: "/og-image.png",
};

describe("withBrand", () => {
  it("appends the brand once", () => {
    expect(withBrand("About", "How poor am I?")).toBe("About | How poor am I?");
  });
  it("does not append when the title already carries the brand", () => {
    expect(withBrand("How poor am I in Germany? Wealth", "How poor am I?")).toBe(
      "How poor am I in Germany? Wealth",
    );
    expect(titleHasBrand("Wie arm bin ich in Deutschland?", "Wie arm bin ich?")).toBe(true);
  });
});

describe("buildMetadata", () => {
  it("never repeats the brand in the title", () => {
    const m = buildMetadata({ ...base, title: "About. How poor am I?" });
    expect(m.title).toEqual({ absolute: "About. How poor am I?" });
    const plain = buildMetadata({ ...base, title: "Methodology" });
    expect(plain.title).toEqual({ absolute: "Methodology | How poor am I?" });
  });

  it("emits canonical, 8 hreflang entries and x-default", () => {
    const m = buildMetadata({ ...base, locale: "fr", defaultPath: "/united-states", title: "t" });
    expect(m.alternates?.canonical).toBe("https://example.org/fr/united-states");
    const langs = m.alternates?.languages as Record<string, string>;
    expect(Object.keys(langs).sort()).toEqual(
      ["de", "en", "es", "fr", "it", "ja", "pt", "x-default", "zh-CN"].sort(),
    );
    expect(langs["x-default"]).toBe("https://example.org/united-states");
    expect(langs["zh-CN"]).toBe("https://example.org/zh-cn/united-states");
  });

  it("localizes the Open Graph locale and uses an absolute image", () => {
    const m = buildMetadata({ ...base, locale: "zh-cn", title: "t" });
    expect(m.openGraph).toMatchObject({ locale: "zh_CN", url: "https://example.org/zh-cn/about" });
    expect(m.twitter?.images).toEqual(["https://example.org/og-image.png"]);
  });
});
