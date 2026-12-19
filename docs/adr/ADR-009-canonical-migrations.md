# ADR-009: Canonical migration history

- Status: Accepted
- Date: 2026-12-17

## Decision

Keep Supabase SQL migrations as the sole applied history. Drizzle Kit writes draft SQL to `packages/db/drizzle-drafts/`; review and merge changes into Supabase history with policies, functions, grants, and custom constraints preserved. Draft files must never be applied directly.

## Consequences

- Applied schema changes are reviewed SQL in `supabase/migrations/`; Drizzle drafts are never applied directly.
- Migrations are forward-only after merge or application to a persistent environment. Corrections use a new migration.
- Local verification and CI replay the full history, lint application schemas, and run pgTAP tests before changes are merged.
- RLS, grants, functions, triggers, and custom constraints remain visible in the canonical migration even when Drizzle can describe the table shape.
