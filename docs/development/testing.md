# Testing

- `pnpm test`: Vitest unit tests for product config, validation/safe redirects, and Decimal.js financial utilities.
- `pnpm test:integration`: Supabase CLI/pgTAP tests in `supabase/tests`; requires a running local Supabase database and must never target production.
- `pnpm test:e2e`: Playwright tests against all three apps. It starts `pnpm dev` with Supabase variables cleared and covers public login copy, localization, and unauthenticated dashboard redirect. Authenticated workspace switching, theme behavior in the shell, and protected data flows require a dedicated isolated test backend and are not covered by the current unauthenticated suite.
- `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm build`: workspace static checks and builds.

CI must install from the committed lockfile and run format, lint, typecheck, unit tests, and all three production builds. Browser binaries can be installed with `pnpm exec playwright install chromium` before local e2e runs. Database test fixtures are wrapped in a transaction and rolled back.
