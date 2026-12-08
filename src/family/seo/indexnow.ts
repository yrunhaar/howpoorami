/** IndexNow payload helpers. The key file is public by design (public/<key>.txt). */
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_BATCH = 10_000;

export interface IndexNowPayload {
  readonly host: string;
  readonly key: string;
  readonly keyLocation: string;
  readonly urlList: readonly string[];
}

/** URLs that are new or whose lastmod changed since the previous sitemap snapshot. */
export function changedUrls(
  previous: Readonly<Record<string, string>>,
  current: Readonly<Record<string, string>>,
): string[] {
  return Object.entries(current)
    .filter(([url, lastmod]) => previous[url] !== lastmod)
    .map(([url]) => url)
    .sort();
}

export function buildPayloads(host: string, key: string, urls: readonly string[]): IndexNowPayload[] {
  const out: IndexNowPayload[] = [];
  for (let i = 0; i < urls.length; i += INDEXNOW_BATCH) {
    out.push({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls.slice(i, i + INDEXNOW_BATCH) });
  }
  return out;
}

/** IndexNow keys are 8-128 chars of [a-zA-Z0-9-]. */
export function isValidKey(key: string): boolean {
  return /^[a-zA-Z0-9-]{8,128}$/.test(key);
}
