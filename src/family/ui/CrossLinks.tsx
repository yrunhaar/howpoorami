import type { CrossLink } from "../seo/cross-links";

export interface CrossLinksCopy {
  readonly heading: string;
}

/** "Same country, other lenses": one card per sister that publishes this country. Renders nothing when empty. */
export function CrossLinks({ links, copy }: { readonly links: readonly CrossLink[]; readonly copy: CrossLinksCopy }) {
  if (links.length === 0) return null;
  return (
    <section aria-labelledby="cross-links" className="mx-auto max-w-4xl px-4 pb-12">
      <h2 id="cross-links" className="font-[family-name:var(--font-heading)] text-xl mb-3">{copy.heading}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.site} className="rounded-xl border border-border-subtle bg-bg-card p-4">
            <a href={l.url} className="font-medium hover:underline">{l.brand}</a>
            <p className="mt-1 text-sm text-text-secondary">
              {l.headline.label}: <span className="font-mono">{l.headline.value} {l.headline.unit}</span> ({l.headline.year})
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
