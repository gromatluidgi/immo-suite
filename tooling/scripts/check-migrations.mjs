import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const migrationsDirectory = path.join(repositoryRoot, "supabase", "migrations");
const migrationPathPrefix = "supabase/migrations/";
const filenamePattern =
  /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})_([a-z][a-z0-9]*(?:_[a-z0-9]+)*)\.sql$/;
const errors = [];

function reportError(message) {
  errors.push(message);
}

function git(args) {
  return execFileSync("git", args, {
    cwd: repositoryRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
}

let migrationEntries;
try {
  migrationEntries = readdirSync(migrationsDirectory, { withFileTypes: true });
} catch {
  console.error("Could not read supabase/migrations/.");
  process.exit(1);
}

const versions = new Map();
let migrationCount = 0;

for (const entry of migrationEntries) {
  if (!entry.isFile()) {
    reportError(
      `${entry.name}: migrations must be flat SQL files; nested directories and links are not allowed.`,
    );
    continue;
  }

  const match = filenamePattern.exec(entry.name);
  if (!match) {
    reportError(`${entry.name}: expected YYYYMMDDHHMMSS_lower_snake_case.sql.`);
    continue;
  }

  migrationCount += 1;
  const [, yearText, monthText, dayText, hourText, minuteText, secondText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = Number(secondText);
  const daysInMonth = [
    31,
    year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ][month - 1];

  if (!daysInMonth || day < 1 || day > daysInMonth || hour > 23 || minute > 59 || second > 59) {
    reportError(`${entry.name}: timestamp is not a valid calendar date and time.`);
  }

  const version = entry.name.slice(0, 14);
  const existingName = versions.get(version);
  if (existingName) {
    reportError(`${entry.name}: timestamp ${version} is already used by ${existingName}.`);
  } else {
    versions.set(version, entry.name);
  }

  if (readFileSync(path.join(migrationsDirectory, entry.name), "utf8").trim().length === 0) {
    reportError(`${entry.name}: migration SQL must not be empty.`);
  }
}

const migrationCheckArguments = process.argv.slice(2);
if (migrationCheckArguments[0] === "--") migrationCheckArguments.shift();
const [baseRef, headRef] = migrationCheckArguments;
if ((baseRef && !headRef) || (!baseRef && headRef)) {
  reportError(
    "Provide both a base and head Git reference when checking migration history immutability.",
  );
} else if (baseRef && headRef && !/^0+$/.test(baseRef)) {
  try {
    const mergeBase = git(["merge-base", baseRef, headRef]).trim();
    const changedFiles = git([
      "diff",
      "--name-status",
      "-z",
      "--find-renames",
      mergeBase,
      headRef,
      "--",
      "supabase/migrations",
    ]).split("\0");

    for (let index = 0; index < changedFiles.length; ) {
      const status = changedFiles[index++];
      if (!status) continue;

      const oldPath = changedFiles[index++];
      if (!oldPath) continue;

      const isRename = status.startsWith("R");
      const newPath = isRename ? changedFiles[index++] : undefined;
      const touchesCanonicalMigration =
        oldPath.startsWith(migrationPathPrefix) || newPath?.startsWith(migrationPathPrefix);

      if (status !== "A" && touchesCanonicalMigration) {
        reportError(
          `${oldPath}: existing migration history is immutable (change status ${status}). Add a new forward migration instead.`,
        );
      }
    }
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    reportError(`Could not compare migration history between ${baseRef} and ${headRef}: ${detail}`);
  }
}

if (errors.length > 0) {
  console.error("Migration checks failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

const immutableCheck = baseRef && !/^0+$/.test(baseRef) ? " and history is immutable" : "";
console.log(`Validated ${migrationCount} canonical migration(s)${immutableCheck}.`);
