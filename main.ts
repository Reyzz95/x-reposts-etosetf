// Entry point for the make.fun X Reposts entry: copy POSTS.json to the output dir.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "."; // where POSTS.json is read from
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out"; // where POSTS.json is written to

try {
  mkdirSync(outDir, { recursive: true });
  copyFileSync(join(botDir, "POSTS.json"), join(outDir, "POSTS.json"));
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
