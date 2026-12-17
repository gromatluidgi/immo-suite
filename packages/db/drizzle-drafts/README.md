# Drizzle migration drafts

This directory is Drizzle Kit's schema-generation workspace. Supabase SQL in `supabase/migrations/` remains the only applied migration history.

Review generated `.sql` drafts, merge the relevant DDL into a new Supabase migration, add any RLS and custom SQL, then remove the draft SQL file. Keep the `meta/` snapshots so Drizzle Kit can generate incremental drafts from the current typed schema. Never run these drafts directly against a database.
