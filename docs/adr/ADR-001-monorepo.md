# ADR-001: Monorepo with pnpm and Turborepo

- Status: Accepted
- Date: 2026-12-17

## Decision

Use pnpm workspaces for dependency linking and catalogs, with Turborepo for task scheduling/caching. This keeps three deployable apps and shared source in one repository without introducing services.

## Consequences

- Each product can release independently while sharing workspace dependencies and source packages.
- Packages need explicit public exports; cross-package private imports and dependency cycles are prohibited.
- Turborepo may cache deterministic checks and builds, but side-effecting or long-running tasks such as dev servers, migrations, and e2e tests stay uncached.
- Revisit a service boundary only when a real feature requires independent scaling, ownership, or deployment.
