import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import {
  appendFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const SCRIPT = resolve(import.meta.dirname, "../family-sync.mjs");
const run = (root, ...args) =>
  spawnSync("node", [SCRIPT, ...args, "--root", root], { encoding: "utf8" });

function makeRepo(name) {
  const root = mkdtempSync(join(tmpdir(), `family-${name}-`));
  mkdirSync(join(root, "src/family/ui"), { recursive: true });
  mkdirSync(join(root, "scripts"), { recursive: true });
  writeFileSync(join(root, "package.json"), JSON.stringify({ dependencies: { next: "16.2.1" } }));
  writeFileSync(join(root, "src/family/ui/A.tsx"), "export const A = 1;\n");
  writeFileSync(join(root, "src/family/sites.ts"), "export const S = 1;\n");
  cpSync(SCRIPT, join(root, "scripts/family-sync.mjs"));
  return root;
}

describe("family-sync", () => {
  let root;
  beforeEach(() => {
    root = makeRepo("src");
    expect(run(root, "lock").status).toBe(0);
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it("check passes on a freshly locked tree", () => {
    expect(run(root, "check").status).toBe(0);
  });

  it("check fails when one family byte changes", () => {
    appendFileSync(join(root, "src/family/ui/A.tsx"), " ");
    const res = run(root, "check");
    expect(res.status).toBe(1);
    expect(res.stderr).toContain("modified: src/family/ui/A.tsx");
  });

  it("check fails on an extra or missing family file", () => {
    writeFileSync(join(root, "src/family/extra.ts"), "x");
    expect(run(root, "check").status).toBe(1);
    rmSync(join(root, "src/family/extra.ts"));
    rmSync(join(root, "src/family/sites.ts"));
    expect(run(root, "check").status).toBe(1);
  });

  it("check fails when a locked dependency version drifts", () => {
    writeFileSync(join(root, "package.json"), JSON.stringify({ dependencies: { next: "16.3.0" } }));
    const res = run(root, "check");
    expect(res.status).toBe(1);
    expect(res.stderr).toContain("dep next");
  });

  it("push copies files, removes stale ones and yields a passing check", () => {
    const target = makeRepo("dst");
    writeFileSync(join(target, "src/family/stale.ts"), "old");
    const res = run(root, "push", target);
    expect(res.status).toBe(0);
    expect(existsSync(join(target, "src/family/stale.ts"))).toBe(false);
    expect(run(target, "check").status).toBe(0);
    expect(run(root, "check").status).toBe(0);
    rmSync(target, { recursive: true, force: true });
  });
});
