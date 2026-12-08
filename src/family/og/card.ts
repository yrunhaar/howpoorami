/**
 * Open Graph card as a satori element tree (plain objects, no JSX runtime).
 * 1200x630. Pure and deterministic, so it is unit-testable without rendering.
 */
export interface OgCardInput {
  readonly brand: string;
  readonly domain: string;
  readonly title: string;
  readonly subtitle: string;
  /** Accent colour hex for the brand mark. */
  readonly accent: string;
}

export interface OgNode {
  readonly type: string;
  readonly props: { readonly style?: Record<string, string | number>; readonly children?: OgNode | string | readonly (OgNode | string)[] };
}

export const OG_SIZE = { width: 1200, height: 630 } as const;

const el = (type: string, style: Record<string, string | number>, children?: OgNode["props"]["children"]): OgNode => ({
  type,
  props: { style, ...(children === undefined ? {} : { children }) },
});

/** Shrink long titles so they stay inside the card. */
export function titleFontSize(title: string): number {
  const n = title.length;
  return n <= 28 ? 88 : n <= 48 ? 72 : n <= 80 ? 58 : 46;
}

export function ogCard(i: OgCardInput): OgNode {
  return el("div", { display: "flex", flexDirection: "column", justifyContent: "space-between", width: OG_SIZE.width, height: OG_SIZE.height, padding: 72, background: "#0f1420", color: "#f4f1ea", fontFamily: "Geist" }, [
    el("div", { display: "flex", alignItems: "center", fontSize: 34, letterSpacing: -0.5 }, [
      el("div", { display: "flex", width: 18, height: 18, borderRadius: 9, background: i.accent, marginRight: 16 }),
      i.brand,
    ]),
    el("div", { display: "flex", flexDirection: "column" }, [
      el("div", { display: "flex", fontSize: titleFontSize(i.title), lineHeight: 1.05, letterSpacing: -2 }, i.title),
      el("div", { display: "flex", marginTop: 28, fontSize: 32, color: "#b9b4a8", lineHeight: 1.3 }, i.subtitle),
    ]),
    el("div", { display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8d887c" }, [
      el("div", { display: "flex" }, i.domain),
      el("div", { display: "flex", width: 160, height: 6, background: i.accent, borderRadius: 3 }),
    ]),
  ]);
}
