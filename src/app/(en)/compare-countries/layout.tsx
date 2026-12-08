import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";

export const metadata: Metadata = sectionMetadata("en", "compare-countries");

export default function CompareCountriesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
