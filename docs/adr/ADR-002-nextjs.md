# ADR-002: Next.js full-stack architecture

- Status: Accepted
- Date: 2026-12-17

## Decision

Use independent Next.js App Router applications. Server Components are the default; Server Actions/Route Handlers live in each app. This retains Vercel-native deployment and avoids a separate backend service.

## Consequences

- Route UI, server rendering, Server Actions, and Route Handlers stay with the product app that owns them.
- Server actions and route handlers are externally callable boundaries; validate inputs and repeat authorization on the server.
- Shared business rules belong in packages only when more than one app has a real caller.
- Framework behavior can change between Next.js releases; consult the installed version's guides before editing App Router code.
