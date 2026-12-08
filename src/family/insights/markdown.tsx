import Link from "../ui/Link";
import type { ReactNode } from "react";
import { slugify } from "../guides/loader";
import { MD_LINK_SRC } from "../urlPattern";

/** Minimal, safe markdown renderer for insights: H2/H3, paragraphs, lists, tables, bold, italic, code, links. No raw HTML, no MDX. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = new RegExp(`(\\*\\*[^*]+\\*\\*|\\*[^*]+\\*|\`[^\`]+\`|${MD_LINK_SRC})`, "g");
  let last = 0; let i = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0]; const k = `${key}-${i++}`;
    if (t.startsWith("**")) out.push(<strong key={k} className="font-semibold text-fg">{t.slice(2, -2)}</strong>);
    else if (t.startsWith("`")) out.push(<code key={k} className="font-mono text-[0.9em]">{t.slice(1, -1)}</code>);
    else if (t.startsWith("[")) {
      const [, label, href] = /^\[([^\]]+)\]\((.+)\)$/.exec(t) ?? [];
      out.push(href.startsWith("http")
        ? <a key={k} href={href} rel="noopener noreferrer" target="_blank" className="text-[color:var(--accent)] underline underline-offset-2">{label}</a>
        : <Link key={k} href={href} className="text-[color:var(--accent)] underline underline-offset-2">{label}</Link>);
    } else out.push(<em key={k}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function InsightMarkdown({ source }: { readonly source: string }) {
  const blocks = source.replace(/^(#{2,3} .+)$/gm, "\n$1\n").split(/\n\s*\n/);
  const nodes: ReactNode[] = [];
  blocks.forEach((raw, bi) => {
    const block = raw.trim(); const key = `b${bi}`;
    if (!block) return;
    const lines = block.split("\n");
    const h = /^(#{2,3})\s+(.+)$/.exec(lines[0]);
    if (h && lines.length === 1) {
      nodes.push(h[1].length === 2
        ? <h2 key={key} id={slugify(h[2])} className="font-display mt-12 mb-3 scroll-mt-24 text-2xl text-fg">{h[2]}</h2>
        : <h3 key={key} id={slugify(h[2])} className="font-display mt-8 mb-2 scroll-mt-24 text-xl text-fg">{h[2]}</h3>);
    } else if (lines.length >= 2 && lines[0].includes("|") && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[1])) {
      const head = cells(lines[0]); const rows = lines.slice(2).map(cells);
      nodes.push(
        <div key={key} className="my-6 overflow-x-auto"><table className="w-full text-sm">
          <thead><tr>{head.map((c) => <th key={c} scope="col" className="border-b border-hairline px-3 py-2 text-left font-medium text-fg">{inline(c, `${key}h`)}</th>)}</tr></thead>
          <tbody>{rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => <td key={ci} className="border-b border-hairline px-3 py-2 tabular-nums text-fg/80">{inline(c, `${key}${ri}${ci}`)}</td>)}</tr>)}</tbody>
        </table></div>,
      );
    } else if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
      nodes.push(<ul key={key} className="my-4 list-disc space-y-2 pl-6 text-fg/80">{lines.map((l, i) => <li key={i}>{inline(l.replace(/^\s*[-*]\s+/, ""), `${key}${i}`)}</li>)}</ul>);
    } else if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) {
      nodes.push(<ol key={key} className="my-4 list-decimal space-y-2 pl-6 text-fg/80">{lines.map((l, i) => <li key={i}>{inline(l.replace(/^\s*\d+\.\s+/, ""), `${key}${i}`)}</li>)}</ol>);
    } else {
      nodes.push(<p key={key} className="my-4 leading-relaxed text-fg/80">{inline(lines.join(" "), key)}</p>);
    }
  });
  return <>{nodes}</>;
}
