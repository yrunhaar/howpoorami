/**
 * Numbered references. The body cites a source with the token `[[n]]`
 * (1-based index into `sources`). Unlike a plain list of links, this is checked:
 *   - every cite points at an existing source;
 *   - every source is cited at least once;
 *   - every external markdown link in the body matches a declared source URL.
 */
import type { GuideSource } from "./schema";
import { HTTP_URL_SRC } from "../urlPattern";

export const CITE_RE = /\[\[(\d+)\]\]/g;
const LINK_RE = new RegExp(`\\[[^\\]]*\\]\\((${HTTP_URL_SRC})\\)`, "g");

const norm = (u: string) => u.replace(/\/+$/, "");

export function checkReferences(body: string, sources: readonly GuideSource[]): string[] {
  const errors: string[] = [];
  const cited = new Set<number>();
  for (const m of body.matchAll(CITE_RE)) {
    const n = Number(m[1]);
    if (n < 1 || n > sources.length) errors.push(`cite [[${n}]] has no source (have ${sources.length})`);
    else cited.add(n);
  }
  sources.forEach((s, i) => {
    if (!cited.has(i + 1)) errors.push(`source ${i + 1} (${s.title}) is never cited`);
  });
  const known = new Set(sources.map((s) => norm(s.url)));
  for (const m of body.matchAll(LINK_RE)) {
    if (!known.has(norm(m[1]))) errors.push(`inline link ${m[1]} is not in sources[]`);
  }
  return errors;
}

/** Split a body into text and cite segments for rendering. */
export function splitCites(text: string): ({ kind: "text"; value: string } | { kind: "cite"; n: number })[] {
  const out: ({ kind: "text"; value: string } | { kind: "cite"; n: number })[] = [];
  let last = 0;
  for (const m of text.matchAll(CITE_RE)) {
    if (m.index > last) out.push({ kind: "text", value: text.slice(last, m.index) });
    out.push({ kind: "cite", n: Number(m[1]) });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", value: text.slice(last) });
  return out;
}
