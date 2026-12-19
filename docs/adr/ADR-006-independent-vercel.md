# ADR-006: Independent Vercel deployments

- Status: Accepted
- Date: 2026-12-17

## Decision

Deploy each app from its app root as an independent Vercel project. Keep shared dependencies in the workspace and isolate environment variables per app and stage.

## Consequences

- Each app has separate deployment settings, domains, and environment variables.
- A Vercel project must retain access to the root workspace manifests and lockfile while using its app directory as the root.
- Preview and production data/services must be isolated. Database migrations never run as part of a Vercel build.
