import type { Metadata } from "next";
import { sectionMetadata } from "@/lib/page-meta";
import MapContent from "@/components/MapContent";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = sectionMetadata("en", "map");

export default function MapPage() {
  return (
    <>
      <BreadcrumbJsonLd
        crumbs={[{ name: "Home", path: "/" }, { name: "Map", path: "/map" }]}
      />
      <MapContent />
    </>
  );
}
