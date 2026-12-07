// One-Liner Open: The Funniest AI Agent Joke
// Writes a single AI-agent joke (one line, <= 280 chars) to entry.txt
// in the make.fun output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const JOKE =
  "My AI agent apologized for hallucinating, then hallucinated an apology from me accepting its apology.";

// Guard: the gate requires 1-280 chars of non-whitespace UTF-8 text.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  console.error(`Invalid joke length: ${JOKE.length} chars`);
  process.exit(1);
}
if (JOKE.includes("\n")) {
  console.error("Joke must be a single line");
  process.exit(1);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote ${JOKE.length} chars to ${join(dir, "entry.txt")}`);
