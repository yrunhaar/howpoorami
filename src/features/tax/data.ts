import generated from "@/generated/tax-rates.json";
import type { TaxEntry, TaxGenerated } from "./model";

export const TAX: TaxGenerated = generated as unknown as TaxGenerated;
export const taxFor = (iso: string): TaxEntry | undefined => TAX.countries[iso];
