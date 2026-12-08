"use client";

import ProvenanceBadge from "@/components/ProvenanceBadge";
import { useLanguage } from "@/components/LanguageProvider";
import { incomeBasisNote } from "@/lib/income-basis";

/** One-line caveat plus source badge, shown only where the median income is not the WID series. */
export default function IncomeBasisNote({ code }: { readonly code: string }) {
  const { locale } = useLanguage();
  const note = incomeBasisNote(code, locale);
  if (!note) return null;
  return (
    <p className="text-fg-muted text-xs mt-3 flex flex-wrap items-center justify-center gap-2" data-testid="income-basis-note">
      <span>{note}</span>
      <ProvenanceBadge dataset="eurostat-income" />
    </p>
  );
}
