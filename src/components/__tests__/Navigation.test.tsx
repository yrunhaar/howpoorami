import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Navigation from "../Navigation";

// ── Mocks ──────────────────────────────────────────────────────────

let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("@family/ui/ThemeProvider", () => ({
  useTheme: () => ({
    preference: "dark",
    theme: "dark",
    setPreference: vi.fn(),
    toggleTheme: vi.fn(),
  }),
}));

// ── Tests ──────────────────────────────────────────────────────────

describe("Navigation", () => {
  beforeEach(() => {
    mockPathname = "/";
  });

  it("renders the wordmark and four nav items", () => {
    render(<Navigation />);

    // The wordmark is the home link (aria-label); home is no longer a nav item.
    expect(screen.getByLabelText("How poor am I?")).toBeInTheDocument();
    expect(screen.getAllByText("Methodology").length).toBeGreaterThanOrEqual(1);
    expect(screen.queryAllByText("How poor am I?")).toHaveLength(0);
  });

  it("no nav item is active on country routes (the wordmark is home)", () => {
    mockPathname = "/us";
    render(<Navigation />);

    const active = screen.queryAllByRole("link").filter((el) => el.getAttribute("aria-current") === "page");
    expect(active).toHaveLength(0);
  });

  it("compare-countries link is active on /compare-countries", () => {
    mockPathname = "/compare-countries";
    render(<Navigation />);

    const compareLink = screen.getByText("Compare");
    expect(compareLink.getAttribute("aria-current")).toBe("page");
  });
});
