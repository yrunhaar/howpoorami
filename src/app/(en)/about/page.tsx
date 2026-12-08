import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import { getAboutContent } from "@/lib/i18n/content/about";
import AboutContent from "@/components/AboutContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = sectionMetadata("en", "about");

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
      <AboutContent content={getAboutContent("en")} locale="en" />
    </>
  );
}
