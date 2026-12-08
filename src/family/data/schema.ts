import { z } from "zod";

/** One normalised observation. `geo` is an ISO2 country code (or a currency code for FX). */
export const RowSchema = z.object({
  geo: z.string().min(2).max(8),
  year: z.number().int().min(1800).max(2100),
  metric: z.string().min(1),
  value: z.number().finite(),
  unit: z.string().optional(),
  tag: z.string().optional(),
});
export type Row = z.infer<typeof RowSchema>;

export const SnapshotSchema = z.object({
  dataset: z.string(),
  vintage: z.string(),
  rows: z.array(RowSchema),
});
export type Snapshot = z.infer<typeof SnapshotSchema>;

export const ProvenanceSchema = z.object({
  dataset: z.string(),
  source_id: z.string(),
  source_url: z.string(),
  licence: z.string(),
  retrieved_at: z.string(),
  checked_at: z.string(),
  latest_year: z.number().int(),
  vintage: z.string(),
  sha256: z.string(),
  snapshot_sha256: z.string(),
  rows: z.number().int(),
  countries: z.number().int(),
  schema_v: z.number().int(),
  fetcher_v: z.number().int(),
  updated_at: z.string(),
});
export type Provenance = z.infer<typeof ProvenanceSchema>;

export const RegistrySourceSchema = z
  .object({
    id: z.string(),
    publisher: z.string(),
    title: z.string(),
    url_human: z.string(),
    licence: z.string(),
    cadence: z.string(),
    citation: z.string(),
  })
  .passthrough();
export const RegistrySchema = z.object({
  generated: z.string(),
  sources: z.array(RegistrySourceSchema),
  dropped: z.unknown().optional(),
});
export type Registry = z.infer<typeof RegistrySchema>;
