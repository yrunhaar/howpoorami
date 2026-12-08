import { SITES, type SiteId } from "../sites";

/**
 * "How <poor> am I?": Fraunces 600, the lens word in italic accent colour.
 * Never translated (it is the domain). CJK locales render italics upright.
 */
export function Wordmark({
  siteId,
  className = "",
}: Readonly<{ siteId: SiteId; className?: string }>) {
  const { wordmark, brand } = SITES[siteId];
  return (
    <span
      className={`font-display font-semibold tracking-display text-fg ${className}`}
      aria-label={brand}
    >
      <span aria-hidden="true">
        {wordmark.pre}{" "}
        <em className="font-semibold italic text-accent">{wordmark.lens}</em>
        {wordmark.post.startsWith("?") ? "" : " "}
        {wordmark.post}
      </span>
    </span>
  );
}
