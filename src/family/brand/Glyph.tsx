import type { SiteInfo } from "../sites";

type GlyphKind = SiteInfo["glyph"];

interface GlyphProps {
  readonly kind: GlyphKind;
  readonly size?: number;
  readonly className?: string;
  /** Accessible name; omit for decorative use (aria-hidden). */
  readonly title?: string;
}

/**
 * The family "?" whose dot is the lens: a coin (poor), a leaf (green) or a
 * house (afford). 24 grid, 1.5 stroke, currentColor.
 */
export function Glyph({ kind, size = 24, className, title }: GlyphProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d="M7.5 8.2a4.5 4.5 0 1 1 6.9 3.8c-1.4.9-2.4 1.8-2.4 3.3" />
      <LensDot kind={kind} />
    </svg>
  );
}

function LensDot({ kind }: Readonly<{ kind: GlyphKind }>) {
  switch (kind) {
    case "poor":
      // coin: ring plus inner ring
      return (
        <>
          <circle cx="12" cy="19.4" r="2.4" />
          <circle cx="12" cy="19.4" r="0.7" fill="currentColor" stroke="none" />
        </>
      );
    case "green":
      // leaf with one vein
      return (
        <>
          <path d="M9.6 21.2c-.4-3.3 1.4-5.4 5-5.5.4 3.4-1.4 5.5-5 5.5Z" />
          <path d="M10.2 20.6c1.2-1.4 2.4-2.5 3.6-3.2" />
        </>
      );
    case "afford":
      // house: pentagon plus door
      return (
        <>
          <path d="M9.2 21.4v-3.7l2.8-2.2 2.8 2.2v3.7Z" />
          <path d="M11.2 21.4v-1.8h1.6v1.8" />
        </>
      );
  }
}
