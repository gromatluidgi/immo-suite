# ImmoSuite

ImmoSuite is a pnpm/Turborepo workspace for three French real-estate products: **Bailory** (rental management), **Syndory** (condominium management), and **Renovory** (acquisition and renovation projects). The current repository is an initialization foundation: product shells, authentication integration points, organization tenancy, database policies, and shared utilities are present; business modules and production integrations are not.

## Repository map

```text
apps/{bailory,syndory,renovory}/  Independent Next.js 16 applications
packages/{ui,core,config,validation,finance,auth,db,typescript-config}/
supabase/{migrations,tests,config.toml,seed.sql}
docs/{architecture,development,deployment,security,products,roadmap,adr,specs}/
e2e/                              Playwright browser checks
```

Future responsibilities for storage, email, PDF, and test fixtures are documented. Empty placeholder packages are deliberately not included.

The [`documentation index`](docs/README.md) is the starting point for maintainers and Codex. It links the [product overview](docs/products/index.html), [roadmap Kanban](docs/roadmap/index.html), [code map](docs/architecture/code-map.md), task-specific guides, and architecture decisions.

## Local setup

Requirements: Node.js 24 LTS, pnpm 12.15.0, Git. Docker and the Supabase CLI are needed only for local database/auth services.

```sh
pnpm install
pnpm dev
```

The apps use ports 3000 (Bailory), 3001 (Syndory), and 3002 (Renovory). To run one app, use `pnpm dev:bailory`, `pnpm dev:syndory`, or `pnpm dev:renovory`. Login pages load before Supabase is configured; authentication and protected dashboards need the environment values in [environment setup](docs/development/environment-variables.md).

For a local Supabase stack, copy the app environment template, set Supabase URL and publishable key, then run `pnpm db:start`, `pnpm db:reset`, and `pnpm dev`. No local test user is created automatically. See [getting started](docs/development/getting-started.md).

## Workspace commands

`pnpm build`, `pnpm lint`, `pnpm lint:fix`, `pnpm format`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, and `pnpm check` are configured. Supabase commands require the Supabase CLI; Drizzle commands require a database URL where noted. See [engineering standards](docs/development/engineering-standards.md), [testing](docs/development/testing.md), and [migrations](docs/development/database-migrations.md).

`pnpm security` audits dependency advisories and scans non-ignored repository files for secrets. Husky enforces Conventional Commits and scans staged files before each commit; see [quality and security](docs/development/quality-and-security.md).

## Tooling and checks

The required Node.js and pnpm versions are in the root `package.json`; dependency versions are owned by package manifests and `pnpm-workspace.yaml`, with exact resolutions in `pnpm-lock.yaml`. Avoid copying version numbers into documentation. Run `pnpm check` for formatting, lint, type checking, unit tests, and production builds. Use `pnpm db:verify` for local database replay, schema lint, migration history, and pgTAP checks; it resets the local database. See [testing](docs/development/testing.md) and [quality/security](docs/development/quality-and-security.md) for scope and requirements.

## Architecture and security

Each app is independently deployable from its app directory; shared source packages are compiled by Next.js. Authentication uses Supabase SSR. Tenant-owned SQL tables are protected by RLS. Supabase Auth verified identity is used for user-scoped API queries. Drizzle access is wrapped in a transaction-local identity context and refuses a superuser or BYPASSRLS database role. Read the [security model](docs/security/security-model.md), [tenant isolation](docs/security/tenant-isolation.md), and [Vercel guide](docs/deployment/vercel.md).

Organization invitations, billing, file storage, email, monitoring, analytics, business schemas, and production deployments are not operational yet.
