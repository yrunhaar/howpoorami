/**
 * The how* family: one entry per site. Pure data, no site-specific imports.
 * Domains are canonical (no hub domain). The wordmark is never translated,
 * because it is the domain name.
 */

export type SiteId = "howpoorami" | "howgreenami" | "howaffordable";

export interface SiteInfo {
  readonly id: SiteId;
  readonly domain: string;
  readonly url: string;
  /** Wordmark split around the lens word: "How" + "poor" + "am I?". */
  readonly wordmark: { readonly pre: string; readonly lens: string; readonly post: string };
  /** Plain-text brand name, e.g. for aria-labels. */
  readonly brand: string;
  /** Lens label shown in the family bar; deliberately English (a proper noun here). */
  readonly lens: "Income" | "Carbon" | "Housing";
  /** Name of the CSS colour token carrying this site's accent (see tokens.css). */
  readonly colorToken: "how-poor" | "how-green" | "how-afford";
  readonly glyph: "poor" | "green" | "afford";
}

export const SITES: Readonly<Record<SiteId, SiteInfo>> = {
  howpoorami: {
    id: "howpoorami",
    domain: "howpoorami.org",
    url: "https://howpoorami.org",
    wordmark: { pre: "How", lens: "poor", post: "am I?" },
    brand: "How poor am I?",
    lens: "Income",
    colorToken: "how-poor",
    glyph: "poor",
  },
  howgreenami: {
    id: "howgreenami",
    domain: "howgreenami.org",
    url: "https://howgreenami.org",
    wordmark: { pre: "How", lens: "green", post: "am I?" },
    brand: "How green am I?",
    lens: "Carbon",
    colorToken: "how-green",
    glyph: "green",
  },
  howaffordable: {
    id: "howaffordable",
    domain: "howaffordable.org",
    url: "https://howaffordable.org",
    wordmark: { pre: "How", lens: "affordable", post: "?" },
    brand: "How affordable?",
    lens: "Housing",
    colorToken: "how-afford",
    glyph: "afford",
  },
};

export const SITE_ORDER: readonly SiteId[] = ["howpoorami", "howgreenami", "howaffordable"];
