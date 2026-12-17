# ADR-007: Database authorization and RLS

- Status: Accepted
- Date: 2026-12-17

## Decision

Enable and force RLS on exposed core tables. Use authenticated Supabase clients for user operations. Drizzle requires transaction-local identity and a restricted role; privileged connections are not tenant-isolated.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
