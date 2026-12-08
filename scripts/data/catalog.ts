/** Prebuild: registry + provenance + changes -> src/generated/{catalog,changelog,status}.json. Offline. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildCatalog, buildStatus, groupChangelog, type ChangeRecord, type ProvenanceRecord, type RegistrySource } from "@family/seo/catalog";

const root = process.cwd();
const json = <T>(p: string): T => JSON.parse(readFileSync(join(root, p), "utf8")) as T;

const registry = json<{ sources: RegistrySource[] }>("data/registry.json").sources;
const provenance = readdirSync(join(root, "data/provenance"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => json<ProvenanceRecord>(`data/provenance/${f}`));
const changes = readFileSync(join(root, "data/changes.jsonl"), "utf8")
  .split("\n").filter(Boolean).map((l) => JSON.parse(l) as ChangeRecord);

const catalog = buildCatalog(registry, provenance);
const out = (name: string, v: unknown) => writeFileSync(join(root, "src/generated", name), JSON.stringify(v));
out("catalog.json", catalog);
out("changelog.json", groupChangelog(changes));
out("status.json", buildStatus(catalog));
console.log(`catalog: ${catalog.length} datasets, ${changes.length} change records`);
