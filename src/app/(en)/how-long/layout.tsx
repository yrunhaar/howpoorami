import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";

export const metadata: Metadata = sectionMetadata("en", "how-long");

export default function HowLongLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
