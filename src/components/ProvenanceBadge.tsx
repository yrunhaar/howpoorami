"use client";

import { SourceBadge } from "@family/ui/SourceBadge";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY } from "@family/i18n/ui-copy";
import { CONCEPTS, PUBLISHERS, type ProvenanceDataset } from "@/lib/i18n/provenance-labels";
import provenance from "@/generated/provenance.json";

type Provenance = { source_url: string; licence?: string; updated_at: string; latest_year: number };
const P = provenance as unknown as Record<string, Provenance>;

/** Source - year - updated date for a dataset, read from committed provenance. */
export default function ProvenanceBadge({ dataset, year, concept }: {
  readonly dataset: ProvenanceDataset;
  /** The figure's own observation year; defaults to the dataset's latest year. */
  readonly year?: number;
  /** Localized concept (and unit) shown after the publisher, replacing the English default. */
  readonly concept?: string;
}) {
  const p = P[dataset];
  const { locale } = useLanguage();
  if (!p) return null;
  const ui = UI_COPY[locale];
  const publisher = PUBLISHERS[dataset];
  const rest = concept ?? CONCEPTS[locale][dataset];
  const label = `${publisher}, ${rest}`;
  const shownYear = year ?? p.latest_year;
  return (
    <SourceBadge
      source={label}
      year={shownYear}
      updated={p.updated_at}
      href={p.source_url}
      locale={locale}
      labels={{ source: ui.source, updated: ui.updated }}
      citation={{ title: rest, publisher, year: shownYear, url: p.source_url, licence: p.licence }}
    />
  );
}
