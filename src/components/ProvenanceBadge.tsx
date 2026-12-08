import { SourceBadge } from "@family/ui/SourceBadge";
import provenance from "@/generated/provenance.json";

type Provenance = { source_url: string; updated_at: string; latest_year: number };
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
  if (!p) return null;
  return <SourceBadge source={LABELS[dataset]} year={p.latest_year} updated={p.updated_at} href={p.source_url} />;
}
