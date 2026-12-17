# Architecture overview

ImmoSuite uses three independently deployed Next.js App Router apps in one pnpm/Turborepo workspace. Each app owns its UI routes and future product features. Shared packages own only responsibilities used across products.

```mermaid
flowchart LR
  B[Bailory :3000] --> S[Shared packages]
  Y[Syndory :3001] --> S
  R[Renovory :3002] --> S
  B --> A[Supabase Auth / PostgREST]
  Y --> A
  R --> A
  A --> P[(PostgreSQL + RLS)]
  D[Drizzle server boundary] --> P
```

User-facing data requests use an authenticated Supabase client so JWT claims reach RLS. Drizzle provides typed server-only access under a transaction-local verified identity context and requires a restricted database login. Auth is provider-backed; no app assumes cookies are shared between production domains.

Only the shared identity and tenant foundation exists. Product schemas and external integrations are reserved, not implemented.
