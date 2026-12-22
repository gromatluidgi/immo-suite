# Architecture overview

ImmoSuite has three independently deployable Next.js App Router apps in one pnpm/Turborepo workspace. Each app owns its routes and future product features. The shared foundation handles identity, organizations, product access records, localization and the UI shell. A configured navigation route can still be an empty state.

## Runtime boundaries

```mermaid
flowchart LR
  B[Bailory :3000] --> S[Per-app server]
  Y[Syndory :3001] --> S
  R[Renovory :3002] --> S
  S --> A[Supabase Auth]
  S --> U[Authenticated Data API]
  U --> P[(PostgreSQL core + RLS)]
  S -. optional .-> D[Restricted Drizzle transaction]
  D --> P
```

User-facing data requests use an authenticated Supabase client so JWT claims reach RLS. Drizzle provides typed server-only access under a transaction-local verified identity context and requires a restricted database login. Auth is provider-backed; no app assumes cookies are shared between production domains.

The server node represents code running inside each app. The apps share source packages and the identity model. They have separate request state and deployment configuration. See the [code map](code-map.md) for entry points and the [environment guide](../deployment/environments.md) for intended isolation. Hosted settings require independent verification.

## Domain vocabulary and ownership

| Term                      | Meaning in this foundation                                                                                        |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Product                   | Bailory, Syndory or Renovory. The app supplies its product ID. Branding and navigation come from `@immo/core`.    |
| Profile                   | A user-scoped record created from the Supabase Auth identity. A user can have no organization yet.                |
| Organization or workspace | The tenant boundary. Workspace is its label in the shell. A user may belong to several.                           |
| Membership                | The link between one user and one organization. Its role applies only there.                                      |
| Product entitlement       | The enabled state of an organization/application pair. It does not establish a user's role or a billing contract. |
| Active organization       | A selection rechecked against current membership on the server. Resource and product permissions still apply.     |

Keep future business terms with their owning product specification. Product schemas, billing, document storage and observability providers remain future work.

## Adding a behavior

Follow [ADR-010](../adr/ADR-010-modular-design.md) and the [dependency rules](monorepo.md). For a real example, trace creation in the [authorization matrix](multi-tenancy.md). Check [database ownership](database.md) before introducing a second writer. For each new entry point, identify the control, its test and any outstanding work in the [security model](../security/security-model.md).
