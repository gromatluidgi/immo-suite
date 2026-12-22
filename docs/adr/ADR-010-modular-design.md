# ADR-010: Progressive modular design within each product application

- Status: Accepted
- Date: 2026-12-22

## Context

The three product apps share a foundation and deploy independently. Future features will range from simple data entry to workflows with authorization rules and competing state transitions. We need a consistent way to introduce business logic without committing every feature to a full set of layers.

## Decision

Apply the [development doctrine](../development/development-doctrine.md) within each product app. Start with a modular monolith organized into vertical feature slices. Keep the existing [workspace boundaries](ADR-001-monorepo.md), [Next.js entry points](ADR-002-nextjs.md), [independent deployments](ADR-006-independent-vercel.md) and [database authorization](ADR-007-rls-authorization.md).

Use domain language and explicit module APIs from the start. Introduce aggregates for rules that must hold together, ports and adapters to isolate external dependencies, and separate read and write paths when their requirements diverge. Wire dependencies explicitly on the server.

## Alternatives considered

- A mandatory layer hierarchy for every feature would add indirection to simple operations before any business rule justifies it.
- Keeping all rules in route handlers would make it easy for a second entry point to omit authorization or apply a different transition.
- Extracting services up front would introduce distributed failure modes and deployment overhead without a demonstrated need.

## Consequences

- A feature can start small. The [engineering standards](../development/engineering-standards.md) define the local mapping. Existing foundation code stays in place until a concrete change warrants extraction.
- Each entry point must enforce server-side authorization. Reusable use cases own that decision for all callers. Database isolation and atomic transition checks remain necessary.
- Review the design when a new caller, business invariant or competing writer appears. Revisit service extraction when measured scaling or operational requirements justify independent deployment.
