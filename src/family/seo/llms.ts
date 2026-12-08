/** llms.txt and llms-full.txt (https://llmstxt.org): sections of links with one-line descriptions. */
import type { ManifestEntry } from "./manifest";
import { localePath } from "../i18n/urls";

export interface LlmsInput {
  readonly name: string;
  readonly siteUrl: string;
  readonly summary: string;
  readonly entries: readonly ManifestEntry[];
}

const SECTIONS: readonly { readonly title: string; readonly pick: (e: ManifestEntry) => boolean }[] = [
  { title: "Calculators", pick: (e) => e.kind === "core" && e.key !== "methodology" },
  { title: "Countries", pick: (e) => e.kind === "country" },
  { title: "Data", pick: (e) => e.kind === "data" || e.kind === "changelog" },
  { title: "Methodology", pick: (e) => e.key === "methodology" },
  { title: "Guides", pick: (e) => e.kind === "guide" || e.kind === "guides-hub" },
  { title: "Insights", pick: (e) => e.kind === "insight" || e.kind === "insights-hub" },
  { title: "Calculators", pick: (e) => e.kind === "landing" },
];

export function buildLlmsTxt(input: LlmsInput): string {
  const body = SECTIONS.map((s) => {
    const items = input.entries.filter((e) => e.indexable && s.pick(e));
    if (items.length === 0) return "";
    const lines = items.map((e) => `- [${e.title}](${input.siteUrl}${localePath("en", e.path)}): ${e.description}`);
    return `## ${s.title}\n\n${lines.join("\n")}\n`;
  }).filter(Boolean);
  return `# ${input.name}\n\n> ${input.summary}\n\n${body.join("\n")}`;
}

/** Full text: the llms.txt body plus methodology and sources prose supplied by the caller. */
export function buildLlmsFull(input: LlmsInput, prose: readonly { heading: string; text: string }[]): string {
  const extra = prose.map((p) => `## ${p.heading}\n\n${p.text}\n`).join("\n");
  return `${buildLlmsTxt(input)}\n${extra}`;
}
