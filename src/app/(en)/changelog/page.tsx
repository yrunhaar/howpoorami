import type { Metadata } from "next";
import ChangelogPage from "@/components/ChangelogPage";
import { sectionMetadata } from "@/lib/page-meta";

export const metadata: Metadata = sectionMetadata("en", "changelog");

export default function Page() {
  return <ChangelogPage locale="en" />;
}
