# Database migrations

Supabase SQL migrations under `supabase/migrations/` are the only applied migration history. `pnpm db:generate` writes Drizzle-generated SQL drafts to `packages/db/drizzle-drafts/`; review and merge the needed SQL into a new canonical Supabase migration. Drizzle output does not include RLS policies, grants, triggers, functions, or every custom constraint. Never apply the draft directory directly. Do not run `drizzle-kit push` or destructive schema synchronization in production.

## Local workflow

1. Start Supabase with `pnpm db:start`.
2. Apply/rebuild only the local database with `pnpm db:reset`.
3. If schema declarations changed, review `pnpm db:generate` output, then create or update a migration in `supabase/migrations/` with the required RLS and custom SQL.
4. Run `pnpm test:integration` locally.
5. Review the migration diff, then apply to staging using an isolated Supabase project.
6. Back up and review before production migration; run `supabase migration up` only in the explicitly selected production project after authorization.

Never run migrations from Vercel builds. `DATABASE_MIGRATION_URL` is for controlled tooling only and must not be exposed to a browser.
