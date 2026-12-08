/** Pure joins of registry + provenance + changes into the public catalog, changelog and status models. */
export interface RegistrySource {
  readonly id: string; readonly publisher: string; readonly title: string; readonly metric?: string; readonly url_human: string;
  readonly licence: string; readonly cadence: string; readonly citation: string;
}
export interface ProvenanceRecord {
  readonly source_id: string; readonly source_url: string; readonly licence: string; readonly retrieved_at: string;
  readonly checked_at: string; readonly updated_at: string; readonly latest_year: number; readonly vintage: string;
  readonly snapshot_sha256: string; readonly rows: number; readonly countries: number;
}
export interface ChangeRecord {
  readonly date: string; readonly dataset: string; readonly vintage_from: string | null; readonly vintage_to: string;
  readonly kind: string; readonly changes: number; readonly rows: number;
}

export interface CatalogEntry {
  readonly id: string; readonly title: string; readonly publisher: string; readonly metric: string; readonly sourceUrl: string;
  readonly licence: string; readonly cadence: string; readonly citation: string; readonly latestYear: number;
  readonly updatedAt: string; readonly checkedAt: string; readonly vintage: string; readonly sha: string;
  readonly rows: number; readonly countries: number;
  /** Derived downloads are offered only when the licence allows redistribution; none are flagged yet. */
  readonly redistributable: boolean;
}

export function buildCatalog(registry: readonly RegistrySource[], provenance: readonly ProvenanceRecord[]): CatalogEntry[] {
  const byId = new Map(registry.map((r) => [r.id, r]));
  return provenance.flatMap((p) => {
    const r = byId.get(p.source_id);
    if (!r) return [];
    return [{
      id: r.id, title: r.title, publisher: r.publisher, metric: r.metric ?? r.title, sourceUrl: r.url_human || p.source_url,
      licence: p.licence || r.licence, cadence: r.cadence, citation: r.citation, latestYear: p.latest_year,
      updatedAt: p.updated_at, checkedAt: p.checked_at, vintage: p.vintage, sha: p.snapshot_sha256.slice(0, 12),
      rows: p.rows, countries: p.countries, redistributable: false,
    }];
  }).sort((a, b) => a.id.localeCompare(b.id));
}

export interface ChangelogMonth { readonly month: string; readonly entries: readonly ChangeRecord[] }

/** Newest month first, newest entry first within a month. */
export function groupChangelog(changes: readonly ChangeRecord[]): ChangelogMonth[] {
  const sorted = [...changes].sort((a, b) => b.date.localeCompare(a.date) || a.dataset.localeCompare(b.dataset));
  const months = new Map<string, ChangeRecord[]>();
  for (const c of sorted) months.set(c.date.slice(0, 7), [...(months.get(c.date.slice(0, 7)) ?? []), c]);
  return [...months].map(([month, entries]) => ({ month, entries }));
}

export interface StatusModel {
  readonly generated: string;
  readonly datasets: readonly { readonly id: string; readonly updatedAt: string; readonly checkedAt: string; readonly latestYear: number; readonly vintage: string }[];
}

export function buildStatus(catalog: readonly CatalogEntry[]): StatusModel {
  return {
    generated: catalog.map((c) => c.checkedAt).sort().at(-1) ?? "",
    datasets: catalog.map((c) => ({ id: c.id, updatedAt: c.updatedAt, checkedAt: c.checkedAt, latestYear: c.latestYear, vintage: c.vintage })),
  };
}

export function datasetsLastUpdated(catalog: readonly CatalogEntry[]): string[] {
  return catalog.map((c) => c.updatedAt);
}
