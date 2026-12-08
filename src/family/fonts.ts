import { Instrument_Sans, Newsreader } from "next/font/google";

/**
 * Family fonts (Direction A, Broadsheet), self-hosted by next/font at build time.
 *
 * - Newsreader (opsz 6-72, wght 200-800, roman + italic): display, big numbers,
 *   quotes and the sentence calculator.
 * - Instrument Sans (wdth 75-100, wght 400-700): UI, labels and chart text
 *   (charts condense ticks with `font-stretch: 85%`). No monospace face.
 *
 * Only the "latin" subset is loaded: it covers every glyph of the six Latin
 * locales (en es de fr pt it). CJK (ja, zh-cn) falls back to the system stacks
 * in tokens.css (0 font bytes). The italic is a separate instance with the same
 * family name and is not preloaded, so it is fetched only when a page uses it.
 */
export const newsreader = Newsreader({
  subsets: ["latin"],
  style: "normal",
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});

export const newsreaderItalic = Newsreader({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  variable: "--font-newsreader-italic",
  display: "swap",
  preload: false,
});

export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
  display: "swap",
});

/** className for <html>: exposes the font CSS variables. */
export const fontVariables = [
  newsreader.variable,
  newsreaderItalic.variable,
  instrumentSans.variable,
].join(" ");
