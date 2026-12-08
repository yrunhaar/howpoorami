import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import { getFaqContent } from "@/lib/i18n/content/faq";
import FaqContent from "@/components/FaqContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = sectionMetadata("en", "faq");

export default function FaqPage() {
  return (
    <>
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }]} />
      <FaqContent content={getFaqContent("en")} locale="en" />
    </>
  );
}
