import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import NotFoundContent from "@/components/NotFoundContent";
import { baseMetadata } from "@/lib/base-metadata";

export const metadata: Metadata = { ...baseMetadata, title: { absolute: "404 | How Poor Am I?" } };

/** Rendered for every unknown URL, including removed countries (404, no redirect). */
export default function GlobalNotFound() {
  return (
    <RootShell locale="en" deferChrome>
      <NotFoundContent />
    </RootShell>
  );
}
