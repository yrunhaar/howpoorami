"use client";

import sisters from "../../data/sisters.json";
import { SmartNotFound } from "@family/ui/SmartNotFound";
import type { FamilyIndex } from "@family/seo/cross-links";

/** Global 404, including removed countries (no redirect): explains why and links to the sisters that publish it. */
export default function NotFoundContent() {
  return <SmartNotFound site="howpoorami" sisters={sisters as unknown as readonly FamilyIndex[]} />;
}
