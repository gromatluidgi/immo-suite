# Testing

- `pnpm test`: Vitest unit tests for product config, validation/safe redirects, and Decimal.js financial utilities.
- `pnpm test:integration`: Supabase CLI/pgTAP tests in `supabase/tests`; requires a running local Supabase database and must never target production.
- `pnpm test:e2e`: Playwright tests against all three apps. It starts `pnpm dev` with Supabase variables cleared and covers public login copy, localization, and unauthenticated dashboard redirect. Authenticated workspace switching, theme behavior in the shell, and protected data flows require a dedicated isolated test backend and are not covered by the current unauthenticated suite.
- `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm build`: workspace static checks and builds.

CI installs from the committed lockfile and runs format, lint, typecheck, unit and database integration tests, Playwright end-to-end checks, and all three production builds. Integration tests start an isolated local Supabase stack on the runner and always stop it afterward. The E2E workflow pins its Ubuntu image to one supported by the locked Playwright release; check `.github/workflows/ci.yml` and Playwright's supported OS list before changing it. Browser binaries can be installed with `pnpm exec playwright install chromium` before local e2e runs. Database test fixtures are wrapped in a transaction and rolled back.

Run `pnpm security` for the local dependency advisory audit and repository secret scan. Pull request CI also analyzes GitHub Actions workflows.
