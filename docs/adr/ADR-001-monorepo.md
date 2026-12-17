# ADR-001: Monorepo with pnpm and Turborepo

- Status: Accepted
- Date: 2026-12-17

## Decision

Use pnpm workspaces for dependency linking and catalogs, with Turborepo for task scheduling/caching. This keeps three deployable apps and shared source in one repository without introducing services.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
