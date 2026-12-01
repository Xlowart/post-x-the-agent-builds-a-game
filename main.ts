// main.ts — entry program for the make.fun bounty
// "The agent builds a game from one prompt".
//
// One job only: copy POST.json from this repository into the output
// directory the grader points at. Standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = process.env.MAKEFUN_BOT_DIR
  ? process.env.MAKEFUN_BOT_DIR
  : dirname(fileURLToPath(import.meta.url));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
const source = join(repoRoot, "POST.json");
const target = join(outputDir, "POST.json");

// Read first so a missing or broken POST.json fails loudly instead of
// silently producing an empty output.
const raw = readFileSync(source, "utf8");
const parsed = JSON.parse(raw);
if (!parsed || typeof parsed !== "object" || typeof parsed.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url");
}
// The gate only accepts an X post address; catch a wrong placeholder early.
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\//.test(parsed.url)) {
  throw new Error("POST.json url must be an X post address (x.com or twitter.com)");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log(`copied POST.json -> ${target}`);
