import type { Row } from "./schema";

export interface FetchContext {
  readonly now: Date;
  readonly env: Readonly<Record<string, string | undefined>>;
  /** Download helper with a hard timeout. */
  readonly get: (url: string, init?: RequestInit) => Promise<Uint8Array>;
}

export interface FetchResult {
  /** Raw bytes hashed for provenance (never committed). */
  readonly raw: Uint8Array;
  readonly rows: readonly Row[];
  readonly vintage: string;
}

export interface Fetcher {
  readonly id: string;
  /** Registry source id to cite. */
  readonly sourceId: string;
  readonly sourceUrl: string;
  readonly licence: string;
  readonly fetcherVersion: number;
  readonly fetch: (ctx: FetchContext) => Promise<FetchResult>;
}

export const defineFetcher = (f: Fetcher): Fetcher => f;

export async function httpGet(url: string, init: RequestInit = {}, timeoutMs = 90_000): Promise<Uint8Array> {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return new Uint8Array(await res.arrayBuffer());
}

export const decodeJson = <T>(raw: Uint8Array): T => JSON.parse(new TextDecoder().decode(raw)) as T;
