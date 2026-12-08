/** Render an OG card to PNG bytes with satori + resvg (node only; used by postbuild). */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { OG_SIZE, ogCard, type OgCardInput } from "./card";

const here = dirname(fileURLToPath(import.meta.url));
let font: Buffer | null = null;

export async function renderOgPng(input: OgCardInput): Promise<Buffer> {
  font ??= readFileSync(join(here, "fonts", "Geist-Regular.ttf"));
  const svg = await satori(ogCard(input) as unknown as Parameters<typeof satori>[0], {
    ...OG_SIZE,
    fonts: [{ name: "Geist", data: font, weight: 400, style: "normal" }],
  });
  return Buffer.from(new Resvg(svg, { fitTo: { mode: "width", value: OG_SIZE.width } }).render().asPng());
}
