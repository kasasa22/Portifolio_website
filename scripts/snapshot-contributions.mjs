// Refreshes src/data/contributions.json, the fallback data for the activity graphs.
// Stores daily counts only: no repository names, messages or code.
//
//   node scripts/snapshot-contributions.mjs <folder containing GitLab clones>
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const USER = "kasasa22";
const EMAIL = "kasasatrevor25@gmail.com";
const root = process.argv[2];
if (!root) throw new Error("Pass the folder that contains your GitLab clones");

const git = (dir, ...args) =>
  execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", maxBuffer: 1 << 28 });

const since = new Date(Date.now() - 370 * 864e5).toISOString().slice(0, 10);
const seen = new Set();
const gitlab = {};
for (const name of readdirSync(root)) {
  const dir = join(root, name);
  if (!existsSync(join(dir, ".git"))) continue;
  let remote = "";
  try {
    remote = git(dir, "remote", "get-url", "origin");
  } catch {
    continue;
  }
  if (!remote.includes("gitlab.com")) continue;
  // Default branch only: branch copies of the same change would be counted twice.
  let head = "origin/main";
  try {
    head = git(dir, "symbolic-ref", "--short", "refs/remotes/origin/HEAD").trim();
  } catch {}
  const log = git(dir, "log", head, "--no-merges", `--author=${EMAIL}`, "--date=short", "--format=%H %ad");
  for (const line of log.split("\n").filter(Boolean)) {
    const [sha, day] = line.split(" ");
    if (seen.has(sha) || day < since) continue;
    seen.add(sha);
    gitlab[day] = (gitlab[day] || 0) + 1;
  }
}

const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
if (!res.ok) throw new Error(`GitHub contributions request failed: ${res.status}`);
const github = Object.fromEntries(
  (await res.json()).contributions.filter((d) => d.count > 0).map((d) => [d.date, d.count])
);

const sorted = (o) => Object.fromEntries(Object.entries(o).sort());
const out = { generatedAt: new Date().toISOString().slice(0, 10), github: sorted(github), gitlab: sorted(gitlab) };
writeFileSync(new URL("../src/data/contributions.json", import.meta.url), JSON.stringify(out) + "\n");
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
console.log(`GitHub ${sum(github)}, GitLab ${sum(gitlab)}`);
