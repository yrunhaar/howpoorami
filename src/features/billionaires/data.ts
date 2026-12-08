import generated from "@/generated/billionaires.json";
import type { Billionaire } from "./check";

interface Generated {
  readonly retrievedAt: string;
  readonly citation: string;
  readonly items: readonly Billionaire[];
}
const data = generated as Generated;

/** Richest person per country, richest first. */
export const BILLIONAIRES: readonly Billionaire[] = data.items;
/** "Forbes Real-Time Billionaires, via komed3/rtb-api, accessed <date>". */
export const BILLIONAIRE_CITATION: string = data.citation;

const BY_COUNTRY: ReadonlyMap<string, Billionaire> = new Map(BILLIONAIRES.map((b) => [b.country, b]));

/** `GLOBAL` resolves to the richest person overall. */
export function richestFor(code: string): Billionaire | null {
  return code === "GLOBAL" ? (BILLIONAIRES[0] ?? null) : (BY_COUNTRY.get(code) ?? null);
}
