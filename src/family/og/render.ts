/** Render an OG card to PNG bytes with satori + resvg (node only; used by postbuild). */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { OG_SIZE, ogCard, type OgCardInput } from "./card";

const here = dirname(fileURLToPath(import.meta.url));
type Face = { name: string; data: Buffer; weight: 400 | 500 | 600; style: "normal" };
let faces: Face[] | null = null;

function load(): Face[] {
  const f = (file: string) => readFileSync(join(here, "fonts", file));
  return (faces ??= [
    { name: "Fraunces", data: f("fraunces-latin-600-normal.woff"), weight: 600, style: "normal" },
    { name: "Inter", data: f("inter-latin-500-normal.woff"), weight: 500, style: "normal" },
    { name: "Inter", data: f("inter-latin-500-normal.woff"), weight: 400, style: "normal" },
    { name: "PlexMono", data: f("ibm-plex-mono-latin-400-normal.woff"), weight: 400, style: "normal" },
    { name: "NotoJP", data: f("NotoSansJP-Medium.subset.ttf"), weight: 500, style: "normal" },
    { name: "NotoSC", data: f("NotoSansSC-Medium.subset.ttf"), weight: 500, style: "normal" },
  ]);
}

export async function renderOgPng(input: OgCardInput): Promise<Buffer> {
  const svg = await satori(ogCard(input) as unknown as Parameters<typeof satori>[0], { ...OG_SIZE, fonts: load() });
  return Buffer.from(new Resvg(svg, { fitTo: { mode: "width", value: OG_SIZE.width } }).render().asPng());
}
