# Contributing

## Before changing code

Start with the [documentation index](docs/README.md) and root `AGENTS.md`. Inspect the target app/package instructions, current implementation and tests, then trace whether the work affects server authorization, RLS, localization, or shared UI.

## Development

Use Node.js 24 and pnpm 12.15.0. Run `pnpm install`, then `pnpm dev`. Copy the app-specific `.env.example` for Supabase-backed work. Keep secrets out of source control.

Feature specifications should follow [the template](docs/specs/feature-template.md). Put product-specific vertical slices under `apps/<product>/src/features/<feature>`. Put genuinely reusable code in an existing `@immo/*` package and declare it in the package exports.

Search for existing callers before adding code, files, dependencies, exports, or locale strings. Before removal, verify references through package exports, Next.js routes, dynamic lookups, SQL functions/triggers/policies, tests, and localization. Biome catches many unused local symbols; the TypeScript configuration is not a whole-repository dead-code scan, and neither check certifies that whole files, public exports, dependencies, or SQL objects are unused.

`pnpm install` installs the Husky hooks. Use Conventional Commits (`feat(auth): ...`, `fix(db): ...`, `docs: ...`); commitlint checks commit messages locally and in CI, and CI applies the same rules to pull request titles. The pre-commit hook formats/lints staged code with Biome and scans staged text files for secrets with Secretlint. The pre-push hook runs `pnpm check`. See [quality and security](docs/development/quality-and-security.md).

VS Code recommends the Biome extension and formats supported source files on save, applies safe fixes, sorts imports, and uses the workspace TypeScript version. Run the `ImmoSuite: Format and lint workspace` task from the Command Palette for a repository-wide pass.

## Quality checks

Follow the [engineering standards](docs/development/engineering-standards.md). Before a change is ready, run the relevant subset of `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm build`, and `pnpm security`. For schema or SQL changes, run `pnpm db:verify` against local Supabase; it destructively resets the local database before reapplying the complete migration history, running schema lint, and executing pgTAP tests. Never use it against shared or production data. Pull request CI runs the unit, database integration, and end-to-end suites, static checks, builds, dependency/secret scans, and GitHub Actions workflow analysis.

## Migrations

Create reviewed SQL under `supabase/migrations/` with `pnpm db:new -- <lower_snake_case_description>`. Never rewrite a migration merged to the canonical branch or applied to a persistent environment; CI rejects edits to migration files already present at the PR branch point. Do not apply migrations in builds or to production without explicit authorization. See [database migration workflow](docs/development/database-migrations.md).

## Pull requests

Explain user-facing changes, security/tenant implications, migrations, tests run, and environment changes. Update the relevant documentation in the same PR and remove obsolete docs when behavior is removed. Keep changes scoped. Do not add a dependency without a concrete feature and compatibility review.
