# Architecture decision records

ADRs explain why a lasting architecture choice was made. Current behavior and step-by-step procedures belong in `docs/architecture/` and `docs/development/`; update those guides when implementation changes.

| ADR                                        | Decision                                                                     |
| ------------------------------------------ | ---------------------------------------------------------------------------- |
| [ADR-001](ADR-001-monorepo.md)             | pnpm/Turborepo monorepo and package boundaries                               |
| [ADR-002](ADR-002-nextjs.md)               | Independent Next.js App Router applications                                  |
| [ADR-003](ADR-003-supabase-postgresql.md)  | Supabase Auth/PostgREST with PostgreSQL as relational source                 |
| [ADR-004](ADR-004-organization-tenancy.md) | Organizations, memberships, and application entitlements as tenancy boundary |
| [ADR-005](ADR-005-shared-design-system.md) | Centralized shared UI and product metadata                                   |
| [ADR-006](ADR-006-independent-vercel.md)   | Independent Vercel deployment per app                                        |
| [ADR-007](ADR-007-rls-authorization.md)    | Database authorization through RLS and restricted server access              |
| [ADR-008](ADR-008-financial-precision.md)  | Integer/decimal financial precision and named rounding                       |
| [ADR-009](ADR-009-canonical-migrations.md) | Supabase SQL as the sole applied migration history                           |
| [ADR-010](ADR-010-modular-design.md)       | Progressive modular design within each product application                   |

When a decision is superseded, create a new numbered ADR that links back to the old one and explains the migration path. Keep accepted records as history.
