# Security model

Supabase Auth verifies identities. The server calls `auth.getUser()`; protected layouts redirect anonymous requests, and each mutation must repeat checks. Safe redirects only accept local absolute paths. Password reset returns a uniform response to avoid account enumeration.

Supabase user-scoped access uses JWT claims and RLS. Drizzle's optional server access uses a non-superuser, non-BYPASSRLS connection and transaction-local identity; an admin/service-role connection is not tenant-isolated. Do not trust active-workspace cookies as authorization.

The current Next config sets content type, referrer, frame, and permissions headers. A strict CSP needs a nonce-aware Next.js setup and remains future hardening. Rate limiting, brute-force monitoring, malware scanning, dependency alerts, and external security review remain to be configured.
