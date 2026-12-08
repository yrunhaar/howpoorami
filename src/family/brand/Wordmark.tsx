import { SITES, type SiteId } from "../sites";

/** Compact domain-style mark: "how" + italic serif lens word + tail ("how*poor*ami"). */
export function wordmarkParts(siteId: SiteId): { readonly pre: string; readonly lens: string; readonly post: string } {
  const { wordmark } = SITES[siteId];
  return {
    pre: wordmark.pre.toLowerCase(),
    lens: wordmark.lens,
    post: wordmark.post.replace(/[\s?]/g, "").toLowerCase(),
  };
}

/**
 * Broadsheet wordmark: Instrument Sans 600 with the lens word in Newsreader italic,
 * accent colour. Never translated (it is the domain). `--wm` sets the accent override.
 */
export function Wordmark({
  siteId,
  className = "",
  color = "var(--accent-text)",
}: Readonly<{ siteId: SiteId; className?: string; color?: string }>) {
  const { pre, lens, post } = wordmarkParts(siteId);
  return (
    <span
      className={`font-sans font-semibold tracking-[-0.02em] text-fg ${className}`}
      aria-label={SITES[siteId].brand}
    >
      <span aria-hidden="true">
        {pre}
        <em className="px-px font-display text-[1.11em] font-medium italic tracking-normal" style={{ color }}>
          {lens}
        </em>
        {post}
      </span>
    </span>
  );
}
