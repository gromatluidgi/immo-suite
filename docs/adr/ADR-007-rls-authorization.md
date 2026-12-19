# ADR-007: Database authorization and RLS

- Status: Accepted
- Date: 2026-12-17

## Decision

Enable and force RLS on exposed core tables. Use authenticated Supabase clients for user operations. Drizzle requires transaction-local identity and a restricted role; privileged connections are not tenant-isolated.

## Consequences

- RLS protects exposed tenant tables even when application code omits a filter; app authorization checks remain required as a second boundary.
- Each tenant-owned table needs policies for the operations it supports and database tests for both allowed and denied access.
- Drizzle must use a non-owner, non-superuser, non-BYPASSRLS role and a transaction-local identity set only from a verified server user.
- Privileged organization creation and ownership invariants stay in reviewed database functions/triggers with restricted grants.
