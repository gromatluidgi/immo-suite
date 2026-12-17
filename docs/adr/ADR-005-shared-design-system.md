# ADR-005: Shared design system

- Status: Accepted
- Date: 2026-12-17

## Decision

Centralize design tokens, product branding, shell, and genuinely shared primitives in @immo/ui/@immo/core. Keep product-specific workflows in their app.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
