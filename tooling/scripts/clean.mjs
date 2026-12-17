import { readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const generatedNames = new Set([
  ".turbo",
  ".next",
  "dist",
  "coverage",
  "test-results",
  "playwright-report",
]);

async function clean(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const target = path.resolve(directory, entry.name);
    if (!target.startsWith(repositoryRoot + path.sep)) continue;
    if (entry.isDirectory() && generatedNames.has(entry.name)) {
      await rm(target, { recursive: true, force: true });
      continue;
    }
    if (entry.isDirectory()) await clean(target);
  }
}

await clean(repositoryRoot);
