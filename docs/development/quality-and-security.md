# Quality and security workflow

## Local checks

Install dependencies with `pnpm install` to install the Husky hooks.

- `pnpm check` runs formatting, lint, type checks, unit tests, and production builds.
- `pnpm test:integration` runs pgTAP/RLS checks against the local Supabase database.
- `pnpm test:e2e` runs Playwright checks against the three local applications.
- `pnpm security` audits dependency advisories and scans non-ignored repository files for secrets.

The pre-commit hook runs Biome on staged TypeScript, JavaScript, CSS, and JSON files, then Secretlint on staged text files. The commit-msg hook enforces Conventional Commits through commitlint. Scopes are optional; examples include `feat(auth): ...`, `fix(db): ...`, `chore(dev): ...`, and `docs: ...`.

Hooks provide quick feedback and can be skipped by Git clients. CI repeats the commit-message check for pushes and pull requests, so repository checks do not rely on local hooks alone.

## Continuous integration

GitHub Actions runs formatting, lint, type checks, unit tests, production builds, Playwright checks, and database integration tests. Database tests use a fresh Supabase stack on the runner and stop it even when a test fails. The security workflow runs `pnpm security` for pull requests, pushes to `main`, and weekly scans. It also analyzes the workflow definitions with zizmor.

Third-party GitHub Actions are pinned to full commit SHAs. Renovate is configured to update those pins along with the pnpm dependencies.

## Secrets and local data

Keep credentials in ignored `.env.local` files and never commit real environment files. The Secretlint scan honors `.gitignore`, so ignored local env files remain private. Templates must contain empty values or safe placeholders. If a secret is committed, rotate it immediately; a clean current-tree scan does not make an exposed historical credential safe.
