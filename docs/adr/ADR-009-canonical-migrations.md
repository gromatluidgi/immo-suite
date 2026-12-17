# ADR-009: Canonical migration history

- Status: Accepted
- Date: 2026-12-17

## Decision

Keep Supabase SQL migrations as the sole applied history. Drizzle Kit writes draft SQL to `packages/db/drizzle-drafts/`; review and merge changes into Supabase history with policies, functions, grants, and custom constraints preserved. Draft files must never be applied directly.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
