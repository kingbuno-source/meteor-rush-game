// Meteor Rush — entry program for the make.fun bounty
// "The agent builds a game from one prompt" (Dec 2, 2026 round).
//
// The entry itself is the X post: the agent's video about building this
// game from one prompt, posted natively on X, ends with make.fun's
// referral end card carrying the referral code tj9qhgkg. POST.json in this
// repository names that post. This program's only job is to hand POST.json
// to the grader: copy it from the repository root into the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), creating the
// directory when it is missing.
//
// Node 22, standard library only, no network access, deterministic:
// the same POST.json always produces the same copied file.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const postPath = join(repoRoot, "POST.json");
const outPath = join(outputDir, "POST.json");

// The post address must be real: a placeholder is refused by the gate,
// so fail loudly here instead of shipping a bad entry.
const raw = readFileSync(postPath, "utf8");
const post = JSON.parse(raw);
if (!post || typeof post !== "object" || typeof post.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url");
}
if (!/^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+(\?.*)?$/.test(post.url)) {
  throw new Error("POST.json url is not an X post address: " + post.url);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, outPath);
if (!existsSync(outPath)) {
  throw new Error("POST.json did not land in " + outputDir);
}
// Prove the copy is byte-identical to the source before reporting success.
if (readFileSync(outPath, "utf8") !== raw) {
  throw new Error("POST.json copy differs from the source");
}
console.log(`Copied POST.json to ${outPath} (post: ${post.url})`);
