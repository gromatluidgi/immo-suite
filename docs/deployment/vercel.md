# Vercel deployment

Create three independent Vercel projects linked to the same Git repository:

| Project  | Framework | Root directory  |
| -------- | --------- | --------------- |
| bailory  | Next.js   | `apps/bailory`  |
| syndory  | Next.js   | `apps/syndory`  |
| renovory | Next.js   | `apps/renovory` |

Use Vercel's pnpm/Turborepo monorepo detection and native Next.js build settings. Do not add a root `vercel.json` unless a concrete platform requirement appears. Ensure the project can access root workspace packages and the root lockfile. Build command is the app's `next build` script; no migration/deployment command belongs in a build.

Set Node.js 24 for each project. Configure isolated Preview and Production environment variables. Prefer the Paris region (`cdg1`) for server execution and a nearby EU Supabase region when available; confirm current region availability in the Vercel project settings. Use a pooled serverless PostgreSQL URL for Drizzle and keep connection limits small.

Set a separate Supabase project (or isolated branch with verified data isolation) for Preview and Production. Do not connect Preview to production records. Set `NEXT_PUBLIC_APP_URL`, the product URLs, Supabase URL, and publishable key per project; server-only values such as `DATABASE_URL` must not have a public prefix. Auth callback URLs must include the exact app domain. Configure Vercel Remote Cache through its native integration or `TURBO_TOKEN`/`TURBO_TEAM`.

No projects are created or deployed by repository setup. Confirm domain, region, environment, Supabase isolation, and callback settings before publishing.
