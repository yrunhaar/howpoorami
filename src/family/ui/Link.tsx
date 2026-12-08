import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * Family link: same as next/link but without viewport prefetch by default. Static exports prune
 * most `__next.*` segment files (file budget), so prefetching pruned pages floods the console
 * with 404s. Pass `prefetch` explicitly only for targets whose segment files are kept (the
 * header navigation).
 */
export function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}

export default Link;
