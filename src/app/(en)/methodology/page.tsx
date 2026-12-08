import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import { getMethodologyContent } from "@/lib/i18n/content/methodology";
import MethodologyContent from "@/components/MethodologyContent";
import MethodologyDataSection from "@/components/MethodologyDataSection";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = sectionMetadata("en", "methodology");

export default function MethodologyPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Methodology", path: "/methodology" }]} />
      <MethodologyContent content={getMethodologyContent("en")} locale="en" />
      <MethodologyDataSection locale="en" />
    </>
  );
}
