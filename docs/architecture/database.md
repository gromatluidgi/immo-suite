# Database architecture

PostgreSQL through Supabase is the persistence layer. The canonical history is `supabase/migrations/`; do not maintain a second Drizzle migration history. Drizzle schema declarations are typed query metadata. Review generated SQL and merge it into the canonical Supabase history with hand-written RLS, grants, triggers, and constraints preserved.

The initial `core` schema contains **profiles, organizations, memberships, invitations, app entitlements, user preferences, and audit events**. Future business tables belong to product schemas. Every tenant row must carry `organization_id`; add tenant-aware composite foreign keys where one tenant row refers to another.

Supabase client requests use JWT claims and RLS. Drizzle's `withUserDatabase` validates the user ID format, starts a transaction, checks that the current role is neither superuser nor BYPASSRLS, sets `app.user_id` locally, then constructs Drizzle. Configure `DATABASE_URL` to a restricted role and preferably a serverless transaction pooler. Never use a service-role or table-owner connection for normal requests.
