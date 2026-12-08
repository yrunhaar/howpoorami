import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { baseMetadata } from "@/lib/base-metadata";

export const metadata: Metadata = baseMetadata;

/** Root layout for the English routes (served without a locale prefix). */
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="en">{children}</RootShell>;
}
