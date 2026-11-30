#!/usr/bin/env node
// Fails when dist/ differs from what is committed: changed files and new, uncommitted ones.
// Apps install this repo from a git tag and use dist/ as committed. Runs after `tsc`.
import { execFileSync } from "node:child_process";

const changes = execFileSync("git", ["status", "--porcelain", "--", "dist"], { encoding: "utf8" }).trim();
if (changes) {
  console.error(`dist/ is not up to date with the source. Run npm run build and commit dist/:\n${changes}`);
  process.exit(1);
}
