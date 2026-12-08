/**
 * IndexNow on deploy: `prepare` snapshots the live sitemap lastmods before the deploy,
 * `submit` posts new/changed URLs afterwards. Failures only log; they never fail a deploy.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/site.config";
import { INDEXNOW_ENDPOINT, buildPayloads, changedUrls, isValidKey } from "@family/seo/indexnow";

const root = process.cwd();
const stateFile = join(root, ".indexnow", "previous.json");
const host = new URL(SITE_URL).host;

const locs = (xml: string, tag: "sitemap" | "url") =>
  [...xml.matchAll(new RegExp(`<${tag}><loc>([^<]+)</loc><lastmod>([^<]*)</lastmod>`, "g"))].map((m) => [m[1], m[2]] as const);

async function liveLastmods(): Promise<Record<string, string>> {
  const get = async (u: string) => (await fetch(u, { signal: AbortSignal.timeout(30_000) })).text();
  const result: Record<string, string> = {};
  for (const [loc] of locs(await get(`${SITE_URL}/sitemap.xml`), "sitemap")) {
    for (const [url, lastmod] of locs(await get(loc), "url")) result[url] = lastmod;
  }
  return result;
}

function localLastmods(): Record<string, string> {
  const dir = join(root, "out", "sitemaps");
  const result: Record<string, string> = {};
  for (const f of readdirSync(dir)) for (const [url, lastmod] of locs(readFileSync(join(dir, f), "utf8"), "url")) result[url] = lastmod;
  return result;
}

function findKey(): string | null {
  const dir = join(root, "public");
  const file = readdirSync(dir).find((f) => /^[a-zA-Z0-9-]{8,128}\.txt$/.test(f) && readFileSync(join(dir, f), "utf8").trim() === f.replace(/\.txt$/, ""));
  return file ? file.replace(/\.txt$/, "") : null;
}

async function main() {
  const mode = process.argv[2];
  try {
    if (mode === "prepare") {
      mkdirSync(join(root, ".indexnow"), { recursive: true });
      writeFileSync(stateFile, JSON.stringify(await liveLastmods().catch(() => ({}))));
      console.log("indexnow: previous sitemap snapshot saved");
    } else if (mode === "submit") {
      const key = findKey();
      if (!key || !isValidKey(key)) return void console.log("indexnow: no key file in public/, skipping");
      const previous = existsSync(stateFile) ? (JSON.parse(readFileSync(stateFile, "utf8")) as Record<string, string>) : {};
      const urls = changedUrls(previous, localLastmods());
      for (const payload of buildPayloads(host, key, urls)) {
        const res = await fetch(INDEXNOW_ENDPOINT, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(30_000) });
        console.log(`indexnow: submitted ${payload.urlList.length} urls -> ${res.status}`);
      }
      if (urls.length === 0) console.log("indexnow: nothing changed");
    } else {
      console.log("usage: indexnow.ts prepare|submit");
    }
  } catch (e) {
    console.log(`indexnow: ${mode} failed (ignored): ${e instanceof Error ? e.message : String(e)}`);
  }
}
void main();
