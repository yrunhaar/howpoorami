import type { Metadata } from "next";
import { homeMetadata } from "@/lib/page-meta";
import HomeClient from "@/components/HomeClient";
import HomeOtherWays from "@/components/HomeOtherWays";
import HomeTopics from "@/components/HomeTopics";
import { JsonLd } from "@family/ui/JsonLd";
import { homeBlocks } from "@/lib/jsonld-site";

export const metadata: Metadata = homeMetadata("en");

export default function Home() {
  return (
    <>
      <JsonLd blocks={homeBlocks("en")} />
      <HomeClient topics={<HomeTopics />} otherWays={<HomeOtherWays />} />
    </>
  );
}
