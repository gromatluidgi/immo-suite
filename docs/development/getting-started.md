# Getting started

## Requirements

- Node.js 24 LTS
- pnpm 12.15.0
- Git
- Docker and Supabase CLI for local database/auth

## Start

```sh
pnpm install
pnpm dev
```

Bailory is on localhost:3000, Syndory on 3001, Renovory on 3002. Open `/fr/login` for French or `/en/login` for English. Without Supabase variables the public login pages render, but authentication and protected routes are unavailable.

In VS Code, choose **Terminal → Run Task** and select **ImmoSuite: Open product overview** or **ImmoSuite: Open roadmap Kanban** to open the [product overview](../products/index.html) or [roadmap](../roadmap/index.html) in the system default browser.

For a backend, copy `.env.example` or the selected app's `.env.example`, set the local Supabase URL and publishable key, then run:

```sh
pnpm db:start
pnpm db:reset
pnpm dev
```

Create a development user from the local Supabase dashboard. No sample account or personal data is seeded. See the [Supabase setup](../deployment/supabase.md).
