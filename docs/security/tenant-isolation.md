# Tenant isolation

All current core rows with organization ownership have RLS enabled and forced. Membership helpers are SECURITY DEFINER, use a fixed safe search path, and are not granted to anonymous callers. API queries run as the authenticated role. The app RPC creates organization, owner membership, app entitlement, and audit event in one transaction.

The final owner cannot be removed or demoted. Non-owners cannot grant the owner role. Membership and entitlement changes create safe audit events. Direct audit-log mutation is not granted.

`supabase/tests/tenant_isolation.test.sql` exercises cross-organization reads/writes, entitlement isolation, owner escalation, and anonymous access. It must pass against a fresh local Supabase database before claiming DB isolation is verified. RLS coverage for future business tables and authenticated e2e scenarios is required before those modules ship.
