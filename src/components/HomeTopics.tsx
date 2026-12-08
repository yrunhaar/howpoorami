import Link from "@family/ui/Link";
import { BookOpen, ChevronRight } from "@family/icons";
import { guides } from "@/lib/guides";
import { localePath } from "@family/i18n/urls";
import type { LocaleCode } from "@family/i18n/locales";

/** "Explore by topic": one card per guide. Server component, guides of the page locale only. */
export default function HomeTopics({ heading, allLabel, locale = "en" }: { readonly heading?: string; readonly allLabel?: string; readonly locale?: LocaleCode }) {
  const all = guides(locale);
  if (all.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-topics aria-label={heading}>
      {all.map((g) => (
        <li key={g.slug}>
          <Link href={localePath(locale, `/guides/${g.slug}`)} className="group flex h-full min-h-11 flex-col gap-3 rounded-lg border border-hairline bg-surface-raised p-6 transition-shadow hover:shadow-2">
            <BookOpen size={24} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className="text-accent-text" />
            <span className="font-display text-xl font-medium text-fg">{g.title}</span>
            <span className="inline-flex items-center gap-1 text-sm text-fg-muted">
              {allLabel ?? "Read"}
              <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
