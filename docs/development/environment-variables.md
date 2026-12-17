# Environment variables

Copy the root template for shared values and each app template for its URL. Only configure variables used by enabled features.

| Variable                                                 | Scope                | Required when                                                      |
| -------------------------------------------------------- | -------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_APP_URL`                                    | Public, app-specific | Password reset links / deployment metadata                         |
| `NEXT_PUBLIC_*_URL`                                      | Public               | Cross-app switcher                                                 |
| `NEXT_PUBLIC_SUPABASE_URL`                               | Public               | Auth and PostgREST                                                 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`                   | Public               | Auth and PostgREST                                                 |
| `DATABASE_URL`                                           | Server-only          | Restricted Drizzle server access                                   |
| `DATABASE_MIGRATION_URL`                                 | Server-only          | Drizzle Kit configuration, if needed                               |
| `REGISTRATION_MODE`                                      | Server-only          | Defaults to `invitation_only`; no signup flow is currently exposed |
| `DEFAULT_LOCALE`, `DEFAULT_CURRENCY`, `DEFAULT_TIMEZONE` | Server-only          | Defaults to fr-FR, EUR, Europe/Paris                               |

Resend, Stripe, OpenAI, Upstash, Sentry, and cron variables are optional examples only; those integrations are not installed or active. Never prefix a secret with `NEXT_PUBLIC_`. Keep local values in ignored `.env.local` files and use separate Vercel Preview/Production Supabase projects.
