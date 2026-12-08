"use client";

import { SourceBadge } from "@family/ui/SourceBadge";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_COPY } from "@family/i18n/ui-copy";
import provenance from "@/generated/provenance.json";

type Provenance = { source_url: string; licence?: string; updated_at: string; latest_year: number };
const P = provenance as unknown as Record<string, Provenance>;

const LABELS: Readonly<Record<string, string>> = {
  "wid-wealth": "WID.world, net personal wealth per adult",
  "wid-income": "WID.world, pre-tax national income per adult",
  "pip-dist": "World Bank PIP, survey consumption or income per person",
  "frankfurter-fx": "ECB reference rates via Frankfurter",
  "wb-ppp": "World Bank, PPP conversion factor",
  "wb-pop": "World Bank, population",
};

/** Source - year - updated date for a dataset, read from committed provenance. */
export default function ProvenanceBadge({ dataset }: { readonly dataset: keyof typeof LABELS }) {
  const p = P[dataset];
  const { locale } = useLanguage();
  if (!p) return null;
  const ui = UI_COPY[locale];
  const label = LABELS[dataset];
  const [publisher, ...rest] = label.split(", ");
  return (
    <SourceBadge
      source={label}
      year={p.latest_year}
      updated={p.updated_at}
      href={p.source_url}
      locale={locale}
      labels={{ source: ui.source, updated: ui.updated }}
      citation={{ title: rest.join(", ") || label, publisher, year: p.latest_year, url: p.source_url, licence: p.licence }}
    />
  );
}
