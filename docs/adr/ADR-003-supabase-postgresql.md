# ADR-003: Supabase and PostgreSQL

- Status: Accepted
- Date: 2026-12-17

## Decision

Use Supabase Auth, PostgREST, Storage when introduced, and managed PostgreSQL. Supabase Auth claims power user-scoped RLS; PostgreSQL remains the source of relational integrity.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
