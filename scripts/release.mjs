/**
 * Publishes the current Kiln version: a v<version> tag and a GitHub Release
 * whose notes combine the version's entries from both package changelogs,
 * plus npm when publishing is on.
 *
 * Both packages are one fixed group, so one tag covers a release. Safe to run
 * on every push to main. For each version without a GitHub Release:
 *   - the current version is tagged at the commit being built (GITHUB_SHA);
 *   - an older version is released only if its v<version> tag already exists.
 *
 * Environment:
 *   GH_TOKEN      token for the GitHub CLI (the workflow's GITHUB_TOKEN)
 *   GITHUB_SHA    commit to tag (set by GitHub Actions; defaults to HEAD)
 *   NPM_PUBLISH   "true" to also build and run `changeset publish` (needs NODE_AUTH_TOKEN)
 *
 * Usage: node scripts/release.mjs [--dry-run]
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const REPO = process.env.GITHUB_REPOSITORY ?? "afshinhaghighat/design-system-in-production";
const PACKAGES = ["packages/react", "packages/tokens"];
const dryRun = process.argv.includes("--dry-run");
const sha = process.env.GITHUB_SHA ?? execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const current = json("packages/react/package.json").version;
const run = (cmd, args) => execFileSync(cmd, args, { stdio: "inherit" });
const succeeds = (cmd, args) => {
  try {
    execFileSync(cmd, args, { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};
const hasRelease = (tag) => succeeds("gh", ["api", `repos/${REPO}/releases/tags/${tag}`]);
const hasTag = (tag) => succeeds("gh", ["api", `repos/${REPO}/git/ref/tags/${tag}`]);

/** Map of version → section body for one changelog. */
function sections(changelog) {
  const out = new Map();
  for (const part of changelog.split(/^## /m).slice(1)) {
    const version = /^(\d+\.\d+\.\d+(?:-[\w.]+)?)/.exec(part)?.[1];
    if (version) out.set(version, part.slice(part.indexOf("\n") + 1).trim());
  }
  return out;
}

const perPackage = PACKAGES.map((dir) => ({ name: json(`${dir}/package.json`).name, sections: sections(readFileSync(`${dir}/CHANGELOG.md`, "utf8")) }));
const versions = [...perPackage[0].sections.keys()].reverse();

if (process.env.NPM_PUBLISH === "true") {
  console.log(`Publishing ${current} to npm`);
  if (!dryRun) {
    run("pnpm", ["build"]);
    run("pnpm", ["exec", "changeset", "publish", "--no-git-tag"]);
  }
}

const notesDir = mkdtempSync(join(tmpdir(), "kiln-release-"));
for (const version of versions) {
  const tag = `v${version}`;
  if (hasRelease(tag)) continue;
  const isCurrent = version === current;
  if (!isCurrent && !hasTag(tag)) {
    console.log(`Skipping ${tag}: no tag and not the current version.`);
    continue;
  }
  const notes = perPackage
    .map(({ name, sections }) => {
      const body = (sections.get(version) ?? "").replace(/^### /gm, "#### ");
      // Skip a package whose entry is only a dependency bump.
      const own = body.replace(/^#### Patch Changes\s*\n+- Updated dependencies[\s\S]*$/m, "").trim();
      return own ? `### ${name}\n\n${body}` : "";
    })
    .filter(Boolean)
    .join("\n\n");
  const notesFile = join(notesDir, `${tag}.md`);
  writeFileSync(notesFile, (notes || "Version bump only.") + "\n");
  const args = ["release", "create", tag, "--title", `Kiln ${version}`, "--notes-file", notesFile, `--latest=${isCurrent}`];
  if (isCurrent && !hasTag(tag)) args.push("--target", sha);
  if (version.includes("-")) args.push("--prerelease");
  console.log(`${dryRun ? "[dry run] " : ""}gh ${args.join(" ")}`);
  if (!dryRun) run("gh", args);
}
