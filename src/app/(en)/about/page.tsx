import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import AboutEn from "@/lib/about-en";

export const metadata: Metadata = sectionMetadata("en", "about");

export default function AboutPage() {
  return <AboutEn />;
}
