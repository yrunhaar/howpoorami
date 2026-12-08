#!/usr/bin/env node
/**
 * Family sync: keeps `src/family/**` identical across the how* repos.
 * Canonical repo = howpoorami. Plain Node, no dependencies.
 *
 *   node scripts/family-sync.mjs check [--remote] [--root <dir>]
 *   node scripts/family-sync.mjs lock  [--bump] [--root <dir>]
 *   node scripts/family-sync.mjs push <targetDir>... [--root <dir>]
 *
 * check   recompute sha256 of every family file and compare with the lock;
 *         fails on mismatch, extra or missing files, or dep version drift.
 *         --remote (warn only) compares the lock version with the canonical repo.
 * lock    rewrite src/family/FAMILY.lock.json from the files on disk.
 * push    copy family files and this script into each target, write the lock
 *         there (version bumped), print the git commands. Never commits.
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

const FAMILY_DIR = "src/family";
const LOCK_PATH = `${FAMILY_DIR}/FAMILY.lock.json`;
const SELF_PATH = "scripts/family-sync.mjs";
const REMOTE_LOCK_URL =
  "https://raw.githubusercontent.com/yrunhaar/howpoorami/main/src/family/FAMILY.lock.json";
/** Dependencies family code relies on; their versions must match across repos. */
const FAMILY_DEPS = [
  "next",
  "react",
  "react-dom",
  "framer-motion",
  "lucide-react",
  "d3-geo",
  "topojson-client",
  "@visx/group",
  "@visx/responsive",
  "@visx/shape",
  "@visx/tooltip",
  "zod",
  "satori",
];

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const posix = (p) => p.split(sep).join("/");

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

/** Sorted repo-relative paths of every file the lock covers. */
export function listFamilyFiles(root) {
  const files = walk(join(root, FAMILY_DIR))
    .map((f) => posix(relative(root, f)))
    .filter((f) => f !== LOCK_PATH);
  if (existsSync(join(root, SELF_PATH))) files.push(SELF_PATH);
  return files.sort();
}

export function hashFiles(root) {
  return Object.fromEntries(
    listFamilyFiles(root).map((f) => [f, sha256(readFileSync(join(root, f)))]),
  );
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function readLock(root) {
  const p = join(root, LOCK_PATH);
  return existsSync(p) ? readJson(p) : null;
}

function currentDeps(root) {
  const pkg = readJson(join(root, "package.json"));
  const all = { ...pkg.dependencies, ...pkg.devDependencies };
  return Object.fromEntries(
    FAMILY_DEPS.filter((d) => all[d]).map((d) => [d, all[d]]),
  );
}

function gitCommit(root) {
  try {
    return execFileSync("git", ["-C", root, "rev-parse", "HEAD"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "unknown";
  }
}

function bumpPatch(version) {
  const [a = 0, b = 0, c = 0] = String(version).split(".").map(Number);
  return `${a}.${b}.${c + 1}`;
}

function writeLock(root, { version, deps }) {
  const lock = {
    version,
    source_commit: gitCommit(root),
    files: hashFiles(root),
    deps,
  };
  writeFileSync(join(root, LOCK_PATH), `${JSON.stringify(lock, null, 2)}\n`);
  return lock;
}

/** Returns a list of problems; empty means the family is in sync. */
export function checkFamily(root) {
  const lock = readLock(root);
  if (!lock) return [`${LOCK_PATH} is missing (run: node scripts/family-sync.mjs lock)`];
  const problems = [];
  const actual = hashFiles(root);
  for (const [f, h] of Object.entries(lock.files)) {
    if (!(f in actual)) problems.push(`missing: ${f}`);
    else if (actual[f] !== h) problems.push(`modified: ${f}`);
  }
  for (const f of Object.keys(actual)) {
    if (!(f in lock.files)) problems.push(`extra: ${f}`);
  }
  const deps = currentDeps(root);
  for (const [d, v] of Object.entries(lock.deps ?? {})) {
    if (deps[d] !== v) {
      problems.push(`dep ${d}: lock says ${v}, package.json has ${deps[d] ?? "none"}`);
    }
  }
  return problems;
}

async function checkRemote(root) {
  const lock = readLock(root);
  try {
    const res = await fetch(REMOTE_LOCK_URL, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const remote = await res.json();
    if (lock && remote.version !== lock.version) {
      console.warn(
        `warn: family version ${lock.version} here, ${remote.version} on howpoorami main`,
      );
    }
  } catch (err) {
    console.warn(`warn: remote check skipped (${err.message})`);
  }
}

function push(root, targets) {
  const base = readLock(root);
  const version = bumpPatch(base?.version ?? "0.0.0");
  const deps = currentDeps(root);
  writeLock(root, { version, deps });
  const files = listFamilyFiles(root);
  for (const target of targets) {
    const t = resolve(target);
    if (!existsSync(join(t, "package.json"))) {
      throw new Error(`${t} is not a repo root (no package.json)`);
    }
    // Drop stale family files in the target, then copy the canonical set.
    for (const stale of listFamilyFiles(t)) {
      if (stale !== SELF_PATH && !files.includes(stale)) rmSync(join(t, stale));
    }
    for (const f of [...files, LOCK_PATH]) {
      mkdirSync(dirname(join(t, f)), { recursive: true });
      writeFileSync(join(t, f), readFileSync(join(root, f)));
    }
    console.log(`synced ${files.length} files to ${t} (family ${version})`);
    console.log(`  git -C ${t} add src/family scripts/family-sync.mjs && git -C ${t} commit -m "chore: sync family ${version}"`);
  }
  console.log(`source: git -C ${root} add src/family scripts/family-sync.mjs`);
}

async function main(argv) {
  const args = argv.slice();
  const rootIdx = args.indexOf("--root");
  const root = resolve(rootIdx >= 0 ? args.splice(rootIdx, 2)[1] : process.cwd());
  const flags = new Set(args.filter((a) => a.startsWith("--")));
  const [cmd, ...rest] = args.filter((a) => !a.startsWith("--"));

  if (cmd === "check") {
    const problems = checkFamily(root);
    if (flags.has("--remote")) await checkRemote(root);
    if (problems.length > 0) {
      console.error(`family check FAILED (${problems.length}):`);
      for (const p of problems.slice(0, 30)) console.error(`  ${p}`);
      console.error("Edit src/family only in howpoorami, then: lock, then push.");
      return 1;
    }
    console.log(`family check ok (${listFamilyFiles(root).length} files)`);
    return 0;
  }
  if (cmd === "lock") {
    const base = readLock(root);
    const version = flags.has("--bump")
      ? bumpPatch(base?.version ?? "0.0.0")
      : (base?.version ?? "0.1.0");
    const lock = writeLock(root, { version, deps: currentDeps(root) });
    console.log(`wrote ${LOCK_PATH} (v${lock.version}, ${Object.keys(lock.files).length} files)`);
    return 0;
  }
  if (cmd === "push") {
    if (rest.length === 0) throw new Error("push needs at least one target dir");
    push(root, rest);
    return 0;
  }
  console.error("usage: family-sync.mjs check [--remote] | lock [--bump] | push <dir>...");
  return 2;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (err) => {
      console.error(err.message);
      process.exit(2);
    },
  );
}
