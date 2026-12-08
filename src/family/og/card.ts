/**
 * Open Graph card as a satori element tree (plain objects, no JSX runtime).
 * 1200x630, paper background in both themes (design spec section 6, OgCard).
 * Pure and deterministic, so it is unit-testable without rendering.
 */
export interface OgCardInput {
  readonly locale: string;
  readonly brand: string;
  readonly domain: string;
  /** Country or page name. */
  readonly title: string;
  /** The big figure, already formatted for the locale. Omit for plain page cards. */
  readonly number?: string;
  /** Plain-language sentence, max two lines. */
  readonly sentence: string;
  /** "WID.world - 2024", mono footer. */
  readonly source: string;
  /** 0-100 position of the highlighted point on the percentile strip. */
  readonly strip?: number;
  readonly accent: string;
}

export interface OgNode {
  readonly type: string;
  readonly props: { readonly style?: Record<string, string | number>; readonly children?: OgNode | string | readonly (OgNode | string)[] };
}

export const OG_SIZE = { width: 1200, height: 630 } as const;
const PAPER = "#F5F0EB";
const INK = "#1C1917";
const MUTED = "#6B645E";
const HAIR = "#D6CFC7";
const FAMILY = ["#A13C4A", "#227358", "#3262AB"] as const;

const el = (type: string, style: Record<string, string | number>, children?: OgNode["props"]["children"]): OgNode => ({
  type,
  props: { style, ...(children === undefined ? {} : { children }) },
});

/** Font stack per locale: CJK locales fall back to their subset face for every glyph Instrument Sans lacks. */
export function fontStack(locale: string): { readonly text: string; readonly display: string } {
  const cjk = locale === "ja" ? "NotoJP" : locale === "zh-cn" ? "NotoSC" : null;
  return { text: cjk ? `${cjk}, InstrumentSans` : "InstrumentSans", display: cjk ? `Newsreader, ${cjk}` : "Newsreader" };
}

/** Width in Latin-glyph units: CJK and full-width glyphs are about twice as wide as Latin ones. */
export function visualLength(text: string): number {
  let n = 0;
  for (const ch of text) n += /[\u1100-\u11ff\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\ufe30-\ufe6f\uff00-\uffef]/u.test(ch) ? 2 : 1;
  return n;
}

/** Sentence size under the title: long or CJK sentences step down so two lines always fit in the box. */
export function sentenceFontSize(sentence: string, hasNumber: boolean): number {
  const base = hasNumber ? 40 : 34;
  const n = visualLength(sentence);
  return n <= 70 ? base : n <= 110 ? Math.round(base * 0.85) : Math.round(base * 0.72);
}

/** Shrink long titles so they stay inside the card. */
export function titleFontSize(title: string): number {
  const n = Math.ceil(visualLength(title));
  return n <= 28 ? 88 : n <= 48 ? 72 : n <= 80 ? 58 : 46;
}

/** Number size: long figures ("$123,456") step down so they never overflow the 1072px frame. */
export function numberFontSize(n: string): number {
  const len = Math.ceil(visualLength(n));
  return len <= 5 ? 200 : len <= 8 ? 168 : 128;
}

export function ogCard(i: OgCardInput): OgNode {
  const f = fontStack(i.locale);
  const hasNumber = i.number !== undefined;
  const strip = i.strip === undefined ? null : Math.min(100, Math.max(0, i.strip));
  return el("div", { display: "flex", flexDirection: "column", justifyContent: "space-between", width: OG_SIZE.width, height: OG_SIZE.height, padding: 64, background: PAPER, color: INK, fontFamily: f.text }, [
    el("div", { display: "flex", alignItems: "center", justifyContent: "space-between" }, [
      el("div", { display: "flex", fontFamily: f.display, fontSize: 40, fontWeight: 600 }, i.brand),
      el("div", { display: "flex" }, FAMILY.map((c) => el("div", { display: "flex", width: 20, height: 20, borderRadius: 10, background: c, marginLeft: 10 }))),
    ]),
    el("div", { display: "flex", flexDirection: "column" }, [
      el("div", { display: "flex", fontSize: hasNumber ? 36 : titleFontSize(i.title), fontFamily: hasNumber ? f.text : f.display, fontWeight: hasNumber ? 500 : 600, color: hasNumber ? MUTED : INK, lineHeight: 1.05 }, i.title),
      ...(hasNumber ? [el("div", { display: "flex", fontFamily: f.display, fontWeight: 600, fontSize: numberFontSize(i.number ?? ""), lineHeight: 1, letterSpacing: -4, color: i.accent }, i.number)] : []),
      el("div", { display: "flex", marginTop: 20, fontSize: sentenceFontSize(i.sentence, hasNumber), fontWeight: 500, lineHeight: 1.3, maxHeight: 130, overflow: "hidden", color: hasNumber ? INK : MUTED }, i.sentence),
    ]),
    ...(strip === null ? [] : [
      el("div", { display: "flex", position: "relative", width: 1072, height: 28, alignItems: "center" }, [
        el("div", { display: "flex", width: 1072, height: 4, background: HAIR, borderRadius: 2 }),
        el("div", { display: "flex", position: "absolute", left: 0, width: Math.round((strip / 100) * 1072), height: 4, background: i.accent, borderRadius: 2 }),
        el("div", { display: "flex", position: "absolute", left: Math.round((strip / 100) * 1072) - 14, width: 28, height: 28, borderRadius: 14, background: i.accent, border: `6px solid ${PAPER}` }),
      ]),
    ]),
    el("div", { display: "flex", justifyContent: "space-between", fontFamily: f.text, fontSize: 22, color: MUTED }, [
      el("div", { display: "flex" }, i.source),
      el("div", { display: "flex" }, i.domain),
    ]),
  ]);
}
