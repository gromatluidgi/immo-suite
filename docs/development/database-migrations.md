# Database migrations

Supabase SQL migrations under `supabase/migrations/` are the only applied migration history. `pnpm db:generate` writes Drizzle-generated SQL drafts to `packages/db/drizzle-drafts/`; review and merge the needed SQL into a new canonical Supabase migration. Drizzle output does not include RLS policies, grants, triggers, functions, or every custom constraint. Never apply the draft directory directly. Do not run `drizzle-kit push` or destructive schema synchronization in production.

## Migration rules

- Create a migration with `pnpm db:new -- <lower_snake_case_description>`. Supabase supplies the unique timestamp; do not invent or reuse one.
- Keep the generated `14-digit_timestamp_description.sql` filename. `pnpm db:migrations:check` validates the format, timestamp, uniqueness, and non-empty SQL. CI also rejects edits, renames, and deletions of migrations already present at the branch point.
- Treat a migration as immutable after it is merged to the canonical branch or applied to any persistent environment. Fix mistakes with a new forward migration; never rewrite history to make a deployment appear clean.
- Prefer additive, backward-compatible changes. For changes that overlap with deployed application versions, use expand/backfill/contract across releases. Plan large backfills separately, in bounded batches, and review table locks, index creation, nullability, defaults, and constraints.
- Keep tenant ownership, composite foreign keys, RLS policies, grants, function privileges, and safe `search_path` settings in the same reviewed migration as the objects they protect.
- Keep migrations deterministic and free of production data, secrets, environment-specific branching, and hidden network calls. Put repeatable local fixtures in `supabase/seed.sql` and make them safe to reapply.

## Automated checks

`pnpm db:verify` is the local, destructive verification path: it resets the local database, reapplies every canonical migration and seed, runs `supabase db lint --schema core,public --fail-on error`, displays applied migration history, and runs pgTAP tests. The lint list covers application schemas and intentionally excludes Supabase's internal `extensions` schema. Add every new application schema to the `db:lint` list. It requires the isolated local Supabase stack and Docker. Supabase CLI commands target local by default; do not pass a remote target to these local workflows.

Pull request CI checks migration naming and immutability, then starts an isolated Supabase stack and runs `pnpm db:verify` from a clean database. This catches migration replay failures, SQL/schema errors, and RLS regressions before merge. A passing local reset does not replace staging review or a backup and release plan for production.

## Local workflow

1. Start Supabase with `pnpm db:start`.
2. If schema declarations changed, review `pnpm db:generate` output; create a new canonical migration with `pnpm db:new -- <lower_snake_case_description>` and merge only reviewed SQL into it.
3. Run `pnpm db:verify` locally. This resets the local database, so keep any local data you need elsewhere first.
4. Review the migration diff for data safety, backwards compatibility, tenant isolation, RLS, grants, and lock duration.
5. Apply to staging using an isolated Supabase project and verify application compatibility there.
6. Back up and review before production migration; use the approved release workflow against the explicitly selected project after authorization. Never run migrations from Vercel builds.

Never run migrations from Vercel builds. `DATABASE_MIGRATION_URL` is for controlled tooling only and must not be exposed to a browser. Keep local database commands on Supabase CLI's local default; remote application must use a separate, reviewed release workflow with an explicitly selected target.
