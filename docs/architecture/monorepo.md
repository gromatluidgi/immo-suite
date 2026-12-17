# Monorepo boundaries

Apps are independent Vercel projects rooted at `apps/bailory`, `apps/syndory`, and `apps/renovory`. Packages are private workspace source packages under `@immo/*` with explicit exports; Next transpiles the packages used by the app. Avoid private cross-package paths and dependency cycles.

Turborepo caches deterministic build, typecheck, lint, and test work. Dev servers, database changes, migrations, and e2e tests are uncached. Optional future package boundaries: storage (private tenant documents), email (transactional delivery), PDF (server-side rendering), testing (shared fixtures only when duplicated), billing (Stripe adapter), and observability integrations.
