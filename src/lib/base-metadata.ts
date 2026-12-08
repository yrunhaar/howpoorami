import type { Metadata } from "next";
import { SITE_URL } from "@/site.config";

/** Site-wide metadata shared by both root layouts. Page titles and
 *  descriptions come from `lib/page-meta.ts`, never from here, so the brand
 *  is appended exactly once. */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  keywords: [
    "how poor am I",
    "wealth inequality",
    "income inequality",
    "wealth distribution",
    "wealth percentile calculator",
    "income percentile",
    "wealth gap",
    "Gini coefficient",
    "how rich am I",
    "net worth percentile",
    "global wealth comparison",
    "billionaire wealth",
    "top 1 percent",
    "wealth concentration",
    "wealth inequality by country",
    "income distribution",
    "billionaire comparison",
    "median income comparison",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
