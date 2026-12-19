# ADR-004: Multi-tenant organization model

- Status: Accepted
- Date: 2026-12-17

## Decision

A user may belong to multiple organizations. Organization membership and application entitlements form the shared tenancy boundary. Every product-owned business record must carry organization_id.

## Consequences

- Organization membership and application entitlement must be checked for each protected operation.
- Every tenant-owned business record must carry `organization_id` and have tenant-aware constraints and RLS.
- An active-organization cookie is only a selection hint; it never grants access by itself.
- Changes to membership, role, or entitlement behavior require SQL/RLS and cross-organization tests.
