/** Render an OG card to PNG bytes with satori + resvg (node only; used by postbuild). */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { OG_SIZE, ogCard, type OgCardInput } from "./card";
import { cmapCodepoints, missingGlyphs } from "./cmap";

const here = dirname(fileURLToPath(import.meta.url));
type Face = { name: string; data: Buffer; weight: 400 | 500 | 600; style: "normal" };
let faces: Face[] | null = null;

function load(): Face[] {
  const f = (file: string) => readFileSync(join(here, "fonts", file));
  return (faces ??= [
    { name: "Newsreader", data: f("newsreader-latin-500-normal.woff"), weight: 500, style: "normal" },
    { name: "Newsreader", data: f("newsreader-latin-500-normal.woff"), weight: 600, style: "normal" },
    { name: "InstrumentSans", data: f("instrument-sans-latin-500-normal.woff"), weight: 500, style: "normal" },
    { name: "InstrumentSans", data: f("instrument-sans-latin-400-normal.woff"), weight: 400, style: "normal" },
    { name: "NotoJP", data: f("NotoSansJP-Medium.subset.ttf"), weight: 500, style: "normal" },
    { name: "NotoSC", data: f("NotoSansSC-Medium.subset.ttf"), weight: 500, style: "normal" },
  ]);
}

const covered = new Map<string, ReadonlySet<number>>();
const FACE_FILE: Record<string, string> = { ja: "NotoSansJP-Medium.subset.ttf", "zh-cn": "NotoSansSC-Medium.subset.ttf" };

/** Fails the build when a ja/zh-cn card needs a glyph its subset face lacks (instead of rendering tofu). */
export function assertCjkCoverage(input: OgCardInput): void {
  const file = FACE_FILE[input.locale];
  if (!file) return;
  const cps = covered.get(file) ?? cmapCodepoints(readFileSync(join(here, "fonts", file)));
  covered.set(file, cps);
  const text = [input.brand, input.title, input.sentence, input.source, input.number ?? ""].join("");
  const missing = missingGlyphs(text, cps);
  if (missing.length) throw new Error(`OG card (${input.locale}, "${input.title}"): ${file} lacks glyphs ${missing.join(" ")}; regenerate with fonts/build-cjk-subset.py`);
}

export async function renderOgPng(input: OgCardInput): Promise<Buffer> {
  assertCjkCoverage(input);
  const svg = await satori(ogCard(input) as unknown as Parameters<typeof satori>[0], { ...OG_SIZE, fonts: load() });
  return Buffer.from(new Resvg(svg, { fitTo: { mode: "width", value: OG_SIZE.width } }).render().asPng());
}
