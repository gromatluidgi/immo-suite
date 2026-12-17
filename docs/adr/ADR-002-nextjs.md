# ADR-002: Next.js full-stack architecture

- Status: Accepted
- Date: 2026-12-17

## Decision

Use independent Next.js App Router applications. Server Components are the default; Server Actions/Route Handlers live in each app. This retains Vercel-native deployment and avoids a separate backend service.

## Consequences

This keeps deployment and operations simple while requiring explicit package boundaries, server-side authorization, and careful migration review. Revisit when a concrete product feature demonstrates a need for a new service or integration.
