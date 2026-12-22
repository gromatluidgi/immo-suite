# Monorepo boundaries

Apps are independent Vercel projects rooted at `apps/bailory`, `apps/syndory`, and `apps/renovory`. Packages are private workspace source packages under `@immo/*` with explicit exports; Next transpiles the packages used by the app. Avoid private cross-package paths and dependency cycles.

Turborepo caches deterministic build, typecheck, lint, and test work. Dev servers, database changes, migrations, and e2e tests are uncached. Optional future package boundaries: storage (private tenant documents), email (transactional delivery), PDF (server-side rendering), testing (shared fixtures only when duplicated), billing (Stripe adapter), and observability integrations.

## Dependency rules

Use the smallest vertical slice that preserves [ADR-010](../adr/ADR-010-modular-design.md). The following are responsibilities. Introduce separate files only where the code needs them.

| Owner                          | Allowed direction                                                | Review signal                                                                                 |
| ------------------------------ | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| App Router entry               | Parse external input and invoke the owning server operation      | A second entry duplicates permission logic or bypasses it                                     |
| Presentation                   | Public result types, localized messages, UI primitives           | A browser import pulls in a server client, private field or DB connection                     |
| Extracted use case             | Domain rules and narrow ports for verified access and effects    | Framework request types or a provider query builder define the contract                       |
| Domain                         | Pure types, policies and value operations                        | A rule needs a cookie, React runtime, query or HTTP client                                    |
| Adapter and server composition | Implement ports using drivers, assemble per-request dependencies | A mutable identity is shared across requests or another feature's tables are written directly |

Keep feature code in `apps/<product>/src/features/<feature>`. Another feature consumes its public operation. Apps never import one another. A package never imports an app. Check both direct imports and transitive re-exports, including type-only paths and dynamic imports. The package manifest defines its public API.

For example, `@immo/ui` consumes `@immo/core`. `@immo/auth/server` uses config and validation, while browser code can use `@immo/auth/browser`. Keep `@immo/db` on the server. Never re-export a server capability through a client barrel. A shared UI extraction requires two actual app consumers.

Review cycles and client/server reachability manually until the `architecture-boundaries-ci` check on the [board](../roadmap/index.html) exists. Type checking and package exports cover only part of this contract.
