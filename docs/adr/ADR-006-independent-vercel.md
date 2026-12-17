# ADR-006: Independent Vercel deployments

- Status: Accepted
- Date: 2026-12-17

## Decision

Deploy each app from its app root as an independent Vercel project. Keep shared dependencies in the workspace and isolate environment variables per app and stage.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
