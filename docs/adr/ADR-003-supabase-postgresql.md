# ADR-003: Supabase and PostgreSQL

- Status: Accepted
- Date: 2026-12-17

## Decision

Use Supabase Auth, PostgREST, Storage when introduced, and managed PostgreSQL. Supabase Auth claims power user-scoped RLS; PostgreSQL remains the source of relational integrity.

## Consequences

- Verified Supabase user claims reach PostgreSQL RLS for user-scoped API access.
- PostgreSQL constraints and migrations remain the relational integrity and schema authority; Supabase services do not replace database review.
- Local development and database checks require the Supabase CLI and Docker; hosted projects must be isolated by environment.
- The apps depend on Supabase Auth and PostgREST behavior and should keep provider-specific calls behind shared helpers where practical.
