# ADR-004: Multi-tenant organization model

- Status: Accepted
- Date: 2026-12-17

## Decision

A user may belong to multiple organizations. Organization membership and application entitlements form the shared tenancy boundary. Every product-owned business record must carry organization_id.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
