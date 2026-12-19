# ADR-005: Shared design system

- Status: Accepted
- Date: 2026-12-17

## Decision

Centralize design tokens, product branding, shell, and genuinely shared primitives in @immo/ui/@immo/core. Keep product-specific workflows in their app.

## Consequences

- Product identity and shared presentation primitives have one reusable owner instead of three divergent implementations.
- Product-specific workflows remain in each app; a component belongs in `@immo/ui` only when at least two apps use it.
- Product names, URLs, navigation, and design tokens must be updated through their canonical shared metadata and documented when behavior changes.
