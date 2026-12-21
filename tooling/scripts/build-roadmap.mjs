import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(scriptDirectory, "../..");
const roadmapDirectory = path.join(repositoryRoot, "docs", "roadmap");
const sourcePath = path.join(roadmapDirectory, "tasks.json");
const templatePath = path.join(roadmapDirectory, "index.template.html");
const outputPath = path.join(roadmapDirectory, "index.html");

const products = new Set(["platform", "shared", "bailory", "syndory", "renovory"]);
const areas = new Set(["foundation", "product", "quality", "security", "operations"]);
const statuses = new Set(["inbox", "backlog", "ready", "in_progress", "blocked", "done"]);
const priorities = new Set(["unset", "p0", "p1", "p2", "p3"]);
const taskKeys = new Set([
  "id",
  "title",
  "summary",
  "product",
  "area",
  "status",
  "priority",
  "updatedAt",
  "tags",
  "acceptance",
  "references",
  "dependsOn",
]);

function fail(message) {
  throw new Error(message);
}

function assert(condition, message) {
  if (!condition) fail(message);
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

function assertNonEmptyString(value, label) {
  assert(
    typeof value === "string" && value.trim().length > 0,
    `${label} must be a non-empty string.`,
  );
}

function validateStringArray(value, label) {
  assert(Array.isArray(value), `${label} must be an array.`);
  for (const [index, entry] of value.entries()) {
    assertNonEmptyString(entry, `${label}[${index}]`);
  }
}

async function validateReference(reference, taskId, index) {
  const label = `Task ${taskId} reference ${index}`;
  assert(isRecord(reference), `${label} must be an object.`);
  assertNonEmptyString(reference.label, `${label} label`);
  assertNonEmptyString(reference.href, `${label} href`);
  assert(
    !reference.href.startsWith("/") && !reference.href.startsWith("\\"),
    `${label} must use a relative or HTTP(S) href.`,
  );

  let url;
  try {
    url = new URL(reference.href, "https://roadmap.invalid/docs/roadmap/");
  } catch {
    fail(`${label} has an invalid href.`);
  }

  if (url.origin !== "https://roadmap.invalid") {
    assert(
      url.protocol === "https:" || url.protocol === "http:",
      `${label} must use HTTP or HTTPS.`,
    );
    return;
  }

  const decodedPath = decodeURIComponent(url.pathname);
  const targetPath = path.resolve(repositoryRoot, `.${decodedPath}`);
  const relativeTarget = path.relative(repositoryRoot, targetPath);
  assert(
    relativeTarget !== ".." &&
      !relativeTarget.startsWith(`..${path.sep}`) &&
      !path.isAbsolute(relativeTarget),
    `${label} escapes the repository.`,
  );
  try {
    await readFile(targetPath);
  } catch {
    fail(`${label} points to a missing file: ${reference.href}`);
  }
}

async function validateRoadmap(roadmap) {
  assert(isRecord(roadmap), "Roadmap source must be a JSON object.");
  assert(roadmap.schemaVersion === 1, "schemaVersion must be 1.");
  assert(isDate(roadmap.updatedAt), "Roadmap updatedAt must be a valid YYYY-MM-DD date.");
  assert(
    Array.isArray(roadmap.tasks) && roadmap.tasks.length > 0,
    "Roadmap tasks must be a non-empty array.",
  );

  const taskIds = new Set();
  for (const [index, task] of roadmap.tasks.entries()) {
    assert(isRecord(task), `Task at index ${index} must be an object.`);
    for (const key of Object.keys(task)) {
      assert(taskKeys.has(key), `Task at index ${index} has an unsupported field: ${key}.`);
    }
    for (const key of taskKeys)
      assert(Object.hasOwn(task, key), `Task at index ${index} is missing ${key}.`);

    assert(
      typeof task.id === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(task.id),
      `Task at index ${index} has an invalid kebab-case id.`,
    );
    assert(!taskIds.has(task.id), `Duplicate task id: ${task.id}.`);
    taskIds.add(task.id);
    assertNonEmptyString(task.title, `Task ${task.id} title`);
    assertNonEmptyString(task.summary, `Task ${task.id} summary`);
    assert(products.has(task.product), `Task ${task.id} has an unsupported product.`);
    assert(areas.has(task.area), `Task ${task.id} has an unsupported area.`);
    assert(statuses.has(task.status), `Task ${task.id} has an unsupported status.`);
    assert(priorities.has(task.priority), `Task ${task.id} has an unsupported priority.`);
    assert(isDate(task.updatedAt), `Task ${task.id} updatedAt must be a valid YYYY-MM-DD date.`);
    assert(
      task.updatedAt <= roadmap.updatedAt,
      `Task ${task.id} is newer than the roadmap updatedAt date.`,
    );
    validateStringArray(task.tags, `Task ${task.id} tags`);
    validateStringArray(task.acceptance, `Task ${task.id} acceptance`);
    validateStringArray(task.dependsOn, `Task ${task.id} dependsOn`);
    assert(Array.isArray(task.references), `Task ${task.id} references must be an array.`);
    assert(
      task.acceptance.length > 0,
      `Task ${task.id} must have at least one acceptance criterion.`,
    );
    assert(
      new Set(task.dependsOn).size === task.dependsOn.length,
      `Task ${task.id} has duplicate dependencies.`,
    );

    for (const [referenceIndex, reference] of task.references.entries()) {
      await validateReference(reference, task.id, referenceIndex);
    }
  }

  for (const task of roadmap.tasks) {
    for (const dependencyId of task.dependsOn) {
      assert(taskIds.has(dependencyId), `Task ${task.id} depends on missing task ${dependencyId}.`);
      assert(dependencyId !== task.id, `Task ${task.id} cannot depend on itself.`);
    }
  }

  const visiting = new Set();
  const visited = new Set();
  const dependenciesById = new Map(roadmap.tasks.map((task) => [task.id, task.dependsOn]));
  function visit(taskId) {
    if (visiting.has(taskId)) fail(`Dependency cycle detected at task ${taskId}.`);
    if (visited.has(taskId)) return;
    visiting.add(taskId);
    for (const dependencyId of dependenciesById.get(taskId)) visit(dependencyId);
    visiting.delete(taskId);
    visited.add(taskId);
  }
  for (const taskId of taskIds) visit(taskId);
}

function serializeForHtml(value) {
  return JSON.stringify(value, null, 2).replace(/[<>&]/g, (character) => {
    const escapes = { "<": "\\u003c", ">": "\\u003e", "&": "\\u0026" };
    return escapes[character];
  });
}

async function main() {
  const checkOnly = process.argv.includes("--check");
  assert(
    process.argv.slice(2).every((argument) => argument === "--check"),
    "Usage: node build-roadmap.mjs [--check]",
  );

  const [sourceText, template] = await Promise.all([
    readFile(sourcePath, "utf8"),
    readFile(templatePath, "utf8"),
  ]);
  let roadmap;
  try {
    roadmap = JSON.parse(sourceText);
  } catch (error) {
    fail(`Could not parse ${path.relative(repositoryRoot, sourcePath)}: ${error.message}`);
  }
  await validateRoadmap(roadmap);

  const placeholder = '"__ROADMAP_DATA__"';
  assert(
    template.split(placeholder).length === 2,
    `The template must contain exactly one ${placeholder} marker.`,
  );
  const generated = template.replace(placeholder, serializeForHtml(roadmap));

  if (checkOnly) {
    let current;
    try {
      current = await readFile(outputPath, "utf8");
    } catch {
      fail("docs/roadmap/index.html is missing. Run pnpm roadmap:build.");
    }
    assert(
      current === generated,
      "The roadmap HTML is out of date. Run pnpm roadmap:build and commit the generated file.",
    );
    console.log(`Roadmap HTML is current (${roadmap.tasks.length} tasks).`);
    return;
  }

  await writeFile(outputPath, generated, "utf8");
  console.log(`Generated docs/roadmap/index.html (${roadmap.tasks.length} tasks).`);
}

main().catch((error) => {
  console.error(`Roadmap validation failed: ${error.message}`);
  process.exitCode = 1;
});
