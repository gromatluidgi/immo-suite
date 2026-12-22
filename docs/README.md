# Documentation map

This index is the shortest route into the repository for developers and Codex. The repository instructions in the root [`AGENTS.md`](../AGENTS.md) apply first; then read the instructions and source code for the app or package being changed.

## Start here

1. Read [`AGENTS.md`](../AGENTS.md) for invariants, security rules, and commands.
2. Read the [`code map`](architecture/code-map.md) to find implementation entry points and trace a request.
3. Read the relevant app's `AGENTS.md`, `package.json`, tests, and current implementation. App-level Next.js instructions may contain generated sections; keep those sections intact. Before editing App Router code, consult the installed Next.js guides under that app's `node_modules/next/dist/docs/`; pnpm may not expose `next` from the workspace root.
4. Choose the guide below that matches the change. Update it in the same change when behavior, architecture, operations, or developer workflow changes.

## Find the right guide

Start with the [architecture overview and glossary](architecture/overview.md), [module boundaries](architecture/monorepo.md) and [authorization matrix](architecture/multi-tenancy.md) to trace a change across layers. For agent setup and maintenance, see the [repository skills](development/quality-and-security.md#repository-skills). The [security model](security/security-model.md) links existing controls to outstanding work.

| Work                                                   | Read first                                                                                                                                                                                       |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Start the apps or local Supabase                       | [Getting started](development/getting-started.md), [environment variables](development/environment-variables.md), [Supabase setup](deployment/supabase.md)                                       |
| Design a module or reuse the doctrine in a new project | [Standalone development doctrine (French)](development/development-doctrine.md), [local engineering standards](development/engineering-standards.md), [ADR-010](adr/ADR-010-modular-design.md)   |
| Add a product feature                                  | [Engineering standards](development/engineering-standards.md), [feature development](development/feature-development.md), [feature specification template](specs/feature-template.md)            |
| Change authentication, authorization, or organizations | [Authentication](architecture/authentication.md), [multi-tenancy](architecture/multi-tenancy.md), [security model](security/security-model.md), [tenant isolation](security/tenant-isolation.md) |
| Change tables, policies, or SQL                        | [Database architecture](architecture/database.md), [migration workflow](development/database-migrations.md), [ADR-009](adr/ADR-009-canonical-migrations.md)                                      |
| Change shared UI or product branding                   | [Design system](architecture/design-system.md), [monorepo boundaries](architecture/monorepo.md)                                                                                                  |
| Change dependencies, checks, hooks, or CI              | [Quality and security](development/quality-and-security.md), [testing](development/testing.md), [engineering standards](development/engineering-standards.md)                                    |
| Configure or release an environment                    | [Environment separation](deployment/environments.md), [Supabase](deployment/supabase.md), [Vercel](deployment/vercel.md), [environment variables](development/environment-variables.md)          |
| Onboard to the products and validate product scope     | [Product overview](products/index.html), [feature specification template](specs/feature-template.md)                                                                                             |
| Discover and define product direction                  | [Product management skill](../.agents/skills/product-management/SKILL.md), [product overview](products/index.html), [feature specification template](specs/feature-template.md)                  |
| Follow the roadmap and update task status              | [Roadmap Kanban](roadmap/index.html), [roadmap update guide](roadmap/README.md)                                                                                                                  |
| Understand a decision and its trade-offs               | [ADR index](adr/README.md)                                                                                                                                                                       |

## Sources of truth

Documentation explains intent and workflows. Implementation and configuration are authoritative when they conflict with a description.

| Information                                              | Authoritative source                                                                            |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Product IDs, names, default URLs, colors, and navigation | `packages/core/src/products.ts`; app-specific wiring in `apps/<product>/src/config/product.ts`  |
| Workspace dependencies and scripts                       | Root and package `package.json` files, `pnpm-workspace.yaml`, `pnpm-lock.yaml`                  |
| App and package boundaries                               | Package manifests and their `exports` fields                                                    |
| Validated environment variable names                     | `packages/config/src/index.ts` and each app's `.env.example`                                    |
| Runtime behavior and authorization                       | App routes/actions and shared package source listed in the [code map](architecture/code-map.md) |
| Applied PostgreSQL schema and policies                   | `supabase/migrations/`; Drizzle files are typed query metadata or unapplied drafts              |
| Test coverage                                            | `packages/*/*.test.*`, `supabase/tests/`, `e2e/`, and CI workflows                              |
| Commands and checks                                      | Root `package.json`, `turbo.json`, `.vscode/tasks.json`, and `.github/workflows/`               |
| Roadmap tasks and rendered board                         | `docs/roadmap/tasks.json` is canonical; `docs/roadmap/index.html` is generated                  |
| Product direction and current state                      | `docs/products/index.html`; route and code behavior remain authoritative                        |

Do not copy dependency versions or claims that checks “currently pass” into long-lived guides. Link to manifests and describe the command and its requirements instead.

## Documentation maintenance

- Keep documentation changes with the code or workflow change they explain. A behavior change is incomplete if the relevant guide, security notes, environment example, or specification is stale.
- Keep `docs/README.md` and the [code map](architecture/code-map.md) aligned when top-level ownership, package boundaries, or request/data flow changes.
- Use architecture guides for the current system, development guides for procedures, security guides for trust boundaries, deployment guides for operations, and ADRs for why a lasting choice was made.
- Treat ADRs as historical decisions. When a decision changes, add a new ADR that supersedes the old one; update current-state guides to match. Do not rewrite history to make an old decision look current.
- Prefer links to canonical source over repeated facts. Keep examples minimal and runnable. State explicitly when a capability is planned or a page is only a placeholder.
- Do not add a package, abstraction, documentation page, or placeholder without a current owner or concrete use. Remove obsolete documentation when its implementation is removed or superseded.

## Avoiding unused code

- Before adding a component, helper, route, package, dependency, locale key, or SQL object, search the repository for an existing owner and caller with `rg`. Extend the narrowest existing boundary that fits.
- Before removing code, search imports and exports, route conventions, dynamic lookups, localized keys, SQL calls/triggers/policies, tests, and workspace manifests. Framework entry points and database references may not look like ordinary imports.
- Biome catches many unused imports and local symbols. The TypeScript configuration is not a whole-repository dead-code scan; neither check proves that exported APIs, files, dependencies, CSS, locale messages, or SQL functions are unused. Verify those references explicitly and report the evidence in the change.
- Do not keep commented-out implementations, unused exports, abandoned files, placeholder packages, or TODOs without an owned follow-up. Future work belongs in a feature specification or ADR until it has a concrete implementation task.
