# Supabase setup

## Local

Install Docker and Supabase CLI, run `pnpm db:start`, then `pnpm db:reset`. The local config exposes only `public` and `core` through the Data API. The migration creates the core schema, policies, functions, and profile bootstrap trigger. No user is seeded; add a local test user in the local dashboard.

## Hosted environments

Create separate Supabase projects for Preview/Staging and Production, preferably in an EU region. Apply reviewed migrations using the Supabase CLI against the intended project. Keep the migration role separate from the restricted application `DATABASE_URL`.

The application uses a publishable key in browser/server Supabase clients. Never place a service-role key in the browser or use it for normal tenant operations. Email signup is disabled in local config. Password reset and auth callback URLs must be allowlisted for each app domain. Initial user creation is a manual administrator step until a controlled invitation flow exists.
