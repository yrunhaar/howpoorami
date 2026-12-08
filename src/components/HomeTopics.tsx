import Link from "next/link";
import { BookOpen, ChevronRight } from "@family/icons";
import { guides } from "@/lib/guides";

/** "Explore by topic": one card per guide. Server component, guides are English-only. */
export default function HomeTopics({ heading, allLabel }: { readonly heading?: string; readonly allLabel?: string }) {
  const all = guides();
  if (all.length === 0) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-topics aria-label={heading}>
      {all.map((g) => (
        <li key={g.slug}>
          <Link href={`/guides/${g.slug}`} className="group flex h-full min-h-11 flex-col gap-3 rounded-lg border border-hairline bg-surface-raised p-6 transition-shadow hover:shadow-2">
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
