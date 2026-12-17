# Environment separation

- **Local:** Docker Supabase project, local URLs, development-only users and fixtures.
- **Preview:** isolated Supabase project or branch with non-production data; per-app Vercel Preview variables.
- **Staging:** optional preproduction Supabase project with controlled test data.
- **Production:** separate Vercel project environments and Supabase project; least-privilege application role and restricted access to secrets.

Never share production database credentials with Preview or local development. Use database backups and reviewed migrations before release. Rotate exposed credentials immediately. Do not use personal tenant data in screenshots, tests, or development fixtures.
