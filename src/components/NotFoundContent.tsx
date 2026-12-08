import Link from "next/link";
import { StateBlock } from "@family/ui/StateBlock";

/** Global 404. The locale is unknown at this level, so the copy is English (documented in the C-R report). */
export default function NotFoundContent() {
  return (
    <main className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-8 py-16 text-center">
      <p className="text-hero-number text-accent-text" aria-hidden="true">404</p>
      <StateBlock
        kind="empty"
        title="Page not found"
        body="This page does not exist, or we have no trustworthy source for it yet."
        action={
          <Link href="/" className="inline-flex min-h-11 items-center rounded-sm bg-accent px-5 text-sm font-medium text-accent-fg hover:bg-accent-hover">
            How poor am I?
          </Link>
        }
      />
    </main>
  );
}
