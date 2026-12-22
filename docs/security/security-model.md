# Security model

Supabase Auth verifies identities. Protected layouts use `auth.getUser()` and redirect anonymous requests. Every protected operation must check its own permissions. The [authorization matrix](../architecture/multi-tenancy.md) details the current coverage. `safeInternalPath` filters redirect destinations. Password reset uses a uniform response for provider account outcomes.

Supabase user-scoped access uses JWT claims and RLS. Drizzle's optional server access uses a non-superuser, non-BYPASSRLS connection and transaction-local identity; an admin/service-role connection is not tenant-isolated. Do not trust active-workspace cookies as authorization.

## Control coverage

Read this map with the [CI workflow guide](../development/quality-and-security.md) and [Kanban](../roadmap/index.html). Search the board by task ID for acceptance criteria. Repository configuration describes intended execution. Verify actual CI outcomes and provider settings separately.

| Boundary                            | In the repository                                                                                               | Outstanding evidence or control                                                                            |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Agent instructions and dependencies | Local guides, GitHub skill lock, pnpm lock, pinned workflow actions and Renovate configuration                  | `agent-sandbox`, `skill-integrity-ci`, `dependency-maintenance`                                            |
| Change and merge                    | Hooks, CI, Secretlint on current files, advisory audit and zizmor on workflows                                  | `sensitive-code-review`, `repository-security-settings`, `secret-history-scan`, `source-security-analysis` |
| Browser and authentication          | Zod, Supabase SSR, callback filtering, frame, content-type, referrer and permissions headers                    | `browser-security-policy`, `auth-abuse-controls`, `workspace-session-lifecycle`                            |
| Organization and storage            | Membership helpers, SQL grants, RLS, triggers, migration checks and selected [pgTAP cases](tenant-isolation.md) | `authorization-contract`, `owner-invariant-concurrency`, `database-access-contracts`, `authenticated-e2e`  |
| Release and recovery                | Environment guidance and database audit records                                                                 | `environment-isolation`, `release-rehearsal`, `backup-restore-drill`, `incident-response`                  |
| Sensitive data                      | [Privacy guidance](data-privacy.md) and minimal audit metadata                                                  | `privacy-lifecycle`, `private-file-controls`, `security-assessment`                                        |

When a new entry point or data class appears, trace the actor, trusted identity, unauthorized outcome, enforcing control and test. Record uncovered cases on the board. Keep detailed security reports private under the [reporting policy](../../SECURITY.md).
