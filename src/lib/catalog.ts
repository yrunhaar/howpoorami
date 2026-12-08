/** Generated dataset catalog, changelog and status (see scripts/data/catalog.ts). */
import catalogJson from "@/generated/catalog.json";
import changelogJson from "@/generated/changelog.json";
import type { CatalogEntry, ChangelogMonth } from "@family/seo/catalog";

export const CATALOG = catalogJson as unknown as readonly CatalogEntry[];
export const CHANGELOG = changelogJson as unknown as readonly ChangelogMonth[];

export function catalogEntry(id: string): CatalogEntry | undefined {
  return CATALOG.find((c) => c.id === id);
}
