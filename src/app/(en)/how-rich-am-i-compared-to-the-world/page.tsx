import type { Metadata } from "next";
import LandingPage, { landingBySlug } from "@/components/LandingPage";
import { landingMetadata } from "@/lib/landing-meta";

const SLUG = "how-rich-am-i-compared-to-the-world";
export const metadata: Metadata = landingMetadata(landingBySlug(SLUG));

export default function Page() {
  return <LandingPage slug={SLUG} />;
}
