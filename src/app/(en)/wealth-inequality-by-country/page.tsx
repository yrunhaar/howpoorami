import type { Metadata } from "next";
import LandingPage, { landingBySlug } from "@/components/LandingPage";
import { landingMetadata } from "@/lib/landing-meta";

const SLUG = "wealth-inequality-by-country";
export const metadata: Metadata = landingMetadata(landingBySlug(SLUG));

export default function Page() {
  return <LandingPage slug={SLUG} />;
}
