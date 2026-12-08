import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import ReportContent from "@/components/ReportContent";

export const metadata: Metadata = sectionMetadata("en", "report");

export default function ReportPage() {
  return <ReportContent />;
}
