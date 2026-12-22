# Code map

This is a navigation map of the current foundation, not a promise that every visible route is a working product feature. Follow the links into code for exact behavior.

## Product applications

| Path             | Owns                                      |
| ---------------- | ----------------------------------------- |
| `apps/bailory/`  | Rental-management app, port 3000          |
| `apps/syndory/`  | Condominium-management app, port 3001     |
| `apps/renovory/` | Acquisition and renovation app, port 3002 |

Each app has its own Next.js root, `src/app/` route tree, `src/proxy.ts`, `src/server/actions.ts`, `src/i18n/`, `src/config/product.ts`, `.env.example`, and `AGENTS.md`. The three shells currently share similar account/workspace flows; inspect the target app before editing because app-specific identifiers and URLs still matter.

### Route and request entry points

- `src/proxy.ts` applies `next-intl` routing and refreshes Supabase cookies when configured. Public pages remain available when local Supabase environment values are absent.
- `src/app/[locale]/(auth)/` contains login, password reset, and password update pages.
- `src/app/auth/callback/route.ts` exchanges the Supabase callback code and validates its local redirect.
- `src/app/[locale]/(dashboard)/layout.tsx` verifies the user, loads memberships, selects a still-authorized active organization, and renders the shared shell.
- `src/server/actions.ts` contains the app's server actions. Treat each action as an external boundary: parse input and perform the relevant server authorization before mutation.
- `src/app/[locale]/(dashboard)/[module]/page.tsx` is a generic empty-state route for configured navigation entries. It is not an implemented rental, condominium, or renovation module.

Shared identity, locale defaults, product metadata and navigation are in `packages/core/src/`. Product-specific workflows belong in their owning app. Do not implement the navigation labels as capabilities until a feature specification and real caller exist.

## Shared packages

| Package                   | Responsibility                                                               | Start reading                                                  |
| ------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `@immo/core`              | Product metadata, locale/default values, shared messages                     | `packages/core/src/products.ts`, `packages/core/src/messages/` |
| `@immo/config`            | Zod-validated public and server environment                                  | `packages/config/src/index.ts`                                 |
| `@immo/validation`        | Input schemas and safe local redirect handling                               | `packages/validation/src/index.ts`                             |
| `@immo/auth`              | Supabase browser/server clients, identity, membership and permission helpers | `packages/auth/src/browser.ts`, `packages/auth/src/server.ts`  |
| `@immo/db`                | Drizzle query schema and restricted transaction-scoped identity context      | `packages/db/src/schema.ts`, `packages/db/src/index.ts`        |
| `@immo/ui`                | Shared shell, tokens, state and form primitives                              | `packages/ui/src/`                                             |
| `@immo/finance`           | Decimal.js helpers for money and percentages                                 | `packages/finance/src/index.ts`                                |
| `@immo/typescript-config` | Shared strict TypeScript configurations                                      | `packages/typescript-config/`                                  |

Use the public exports in each package's `package.json`; do not import a private source path from another package.

## Authentication and data flow

Required flow for a protected product operation. The current shell checks identity and membership. See the [authorization matrix](multi-tenancy.md) for the controls each path actually calls.

```mermaid
flowchart LR
  Browser --> Proxy[App proxy: locale routing and session refresh]
  Proxy --> Boundary[Protected route or Server Action]
  Boundary --> Validate[Validate untrusted input]
  Validate --> Auth[Verify current user]
  Auth --> Check[Check membership, role, entitlement]
  Check --> API[Supabase API with user JWT]
  API --> RLS[PostgreSQL constraints and RLS]
  Check -. optional .-> DB[withUserDatabase]
  DB --> Restricted[Restricted DATABASE_URL role]
  Restricted --> RLS
```

- `packages/auth/src/server.ts` exposes separate identity, membership, permission and product checks. An active-organization cookie selects a candidate. The caller must enforce every applicable check.
- User-scoped Supabase data operations carry the authenticated JWT so PostgreSQL RLS evaluates the user context.
- Optional Drizzle work goes through `packages/db/src/index.ts`: it validates the trusted user ID, starts a transaction, rejects superuser/BYPASSRLS roles, and sets a transaction-local identity. `DATABASE_URL` must be a restricted role.
- `supabase/migrations/` is the canonical applied SQL, including RLS, grants, triggers, and functions. Drizzle schema declarations are query metadata; generated SQL in `packages/db/drizzle-drafts/` is review material only.

## Agent and planning entry points

- [Root instructions](../../AGENTS.md) route work to `.agents/skills/<name>/SKILL.md`. [Inventory and maintenance](../development/quality-and-security.md#repository-skills) distinguish local sources, Playwright and locked GitHub guides.
- [Roadmap data](../roadmap/tasks.json) and `docs/roadmap/index.template.html` feed [the generator](../../tooling/scripts/build-roadmap.mjs). Follow the [update guide](../roadmap/README.md).

## Tests and operational checks

- Unit tests: `packages/core/src/products.test.ts`, `packages/validation/src/index.test.ts`, `packages/finance/src/index.test.ts`.
- Database/RLS tests: `supabase/tests/`; `pnpm db:verify` replays the schema and runs them against local Supabase.
- Browser smoke tests: `e2e/` with Playwright.
- Workspace automation: root `package.json`, `turbo.json`, `.github/workflows/ci.yml`, `.github/workflows/security.yml`, and `.vscode/tasks.json`.

When adding or moving a route, shared package, test suite, or database boundary, update this map and the relevant task-specific guide in the same change.
