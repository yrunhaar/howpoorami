import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";

/**
 * Family fonts, self-hosted by next/font at build time.
 * CJK (ja, zh-cn) uses system stacks defined in tokens.css (0 font bytes).
 */
export const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
  variable: "--font-fraunces",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

/** className for <html>: exposes the three font CSS variables. */
export const fontVariables = `${fraunces.variable} ${inter.variable} ${plexMono.variable}`;
