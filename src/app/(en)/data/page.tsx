import type { Metadata } from "next";
import DataPage from "@/components/DataPage";
import { sectionMetadata } from "@/lib/page-meta";

export const metadata: Metadata = sectionMetadata("en", "data");

export default function Page() {
  return <DataPage locale="en" />;
}
