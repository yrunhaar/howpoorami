// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { EUROSTAT_NOTE, incomeBasisNote, incomeBasisOf } from "@/lib/income-basis";
import { LOCALE_CODES, type LocaleCode } from "@family/i18n/locales";

let current: LocaleCode = "en";
vi.mock("@/components/LanguageProvider", () => ({ useLanguage: () => ({ locale: current }) }));
vi.mock("@/components/ProvenanceBadge", () => ({ default: ({ dataset }: { dataset: string }) => <span data-testid="badge">{dataset}</span> }));

import IncomeBasisNote from "@/components/IncomeBasisNote";

describe("income basis caveat", () => {
  it("flags Luxembourg as Eurostat-based and everything else as WID", () => {
    expect(incomeBasisOf("LU")).toBe("eurostat-median");
    expect(incomeBasisOf("DE")).toBe("wid-p50");
  });

  it("has a non-empty localized note for all eight locales", () => {
    for (const l of LOCALE_CODES) expect(EUROSTAT_NOTE[l].length, l).toBeGreaterThan(30);
    expect(EUROSTAT_NOTE.en).toBe("Eurostat median equivalised disposable income; WID series excluded as an outlier.");
  });

  it("returns a note only for eurostat-median countries", () => {
    expect(incomeBasisNote("LU", "de")).toBe(EUROSTAT_NOTE.de);
    expect(incomeBasisNote("US", "en")).toBeNull();
  });

  it("renders the caveat with the Eurostat source badge for Luxembourg, localized, and nothing for the US", () => {
    for (const l of LOCALE_CODES) {
      current = l;
      const { container, unmount } = render(<IncomeBasisNote code="LU" />);
      expect(container.textContent, l).toContain(EUROSTAT_NOTE[l]);
      expect(screen.getByTestId("badge").textContent).toBe("eurostat-income");
      unmount();
    }
    current = "en";
    const { container } = render(<IncomeBasisNote code="US" />);
    expect(container.textContent).toBe("");
  });
});
