# Tenant isolation

All current core rows with organization ownership have RLS enabled and forced. Membership helpers are SECURITY DEFINER, use a fixed safe search path, and are not granted to anonymous callers. API queries run as the authenticated role. The app RPC creates organization, owner membership, app entitlement, and audit event in one transaction.

Every surviving organization must retain an owner. The membership trigger checks owner changes and counts owners on removal or demotion. Membership and entitlement changes create audit events. Direct audit-log mutation is not granted to the authenticated role.

The [pgTAP suite](../../supabase/tests/tenant_isolation.test.sql) covers cross-organization reads and writes, entitlement visibility, refused admin self-promotion, sole-owner deletion and anonymous access. It runs in a single transaction using a local identity setting. It does not exercise simultaneous owner changes, pooled Drizzle requests or the complete JWT-to-RLS path.

See the [authorization matrix](../architecture/multi-tenancy.md) for the application boundary and the [board](../roadmap/index.html) for `owner-invariant-concurrency`, `database-access-contracts` and `authenticated-e2e`. Require scoped RLS and authenticated coverage before shipping product tables.
