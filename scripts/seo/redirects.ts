/**
 * Generate public/_redirects from data/legacy-urls.txt.
 *
 *   pnpm seo:redirects          write the file
 *   pnpm seo:redirects --check  fail if the committed file is out of date
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { COUNTRIES } from "@family/i18n/countries";
import { buildRedirects, renderRedirectsFile } from "@family/seo/redirects";
import { REMOVED_SECTIONS, router } from "@/site.config";

const root = resolve(import.meta.dirname, "../..");
const legacy = readFileSync(resolve(root, "data/legacy-urls.txt"), "utf8").split("\n").filter(Boolean);

const iso2ToSlug = Object.fromEntries(COUNTRIES.map((c) => [c.iso2.toLowerCase(), c.slug]));
const build = buildRedirects(legacy, { router, iso2ToSlug, removedSections: REMOVED_SECTIONS });
const content = renderRedirectsFile(build);
const target = resolve(root, "public/_redirects");

if (process.argv.includes("--check")) {
  const current = readFileSync(target, "utf8");
  if (current !== content) {
    console.error("public/_redirects is out of date: run pnpm seo:redirects");
    process.exit(1);
  }
} else {
  writeFileSync(target, content);
}
console.log(`redirects: ${build.lines.length} lines, ${build.gone.length} gone (404), ${build.unchanged} unchanged`);
