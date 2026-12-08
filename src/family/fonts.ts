import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";

/**
 * Family fonts, self-hosted by next/font at build time.
 *
 * Only the "latin" subset is loaded: it covers every glyph of the six Latin
 * locales (en es de fr pt it). latin-ext would add ~240 KB of preloaded files
 * for glyphs none of them use. CJK (ja, zh-cn) uses system stacks defined in
 * tokens.css (0 font bytes).
 *
 * Fraunces roman is preloaded; the italic (lens word, emphasis) is a separate
 * instance with the same family name so it is fetched only when used.
 * WONK is dropped (spec Open Q1: the 3-axis file was over the ~120 KB budget).
 */
export const fraunces = Fraunces({
  subsets: ["latin"],
  style: "normal",
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});

export const frauncesItalic = Fraunces({
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces-italic",
  display: "swap",
  preload: false,
});

export const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

/** className for <html>: exposes the font CSS variables. */
export const fontVariables = [
  fraunces.variable,
  frauncesItalic.variable,
  inter.variable,
  plexMono.variable,
].join(" ");
