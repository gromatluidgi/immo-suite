# Quality and security workflow

## Repository skills

The root [instructions](../../AGENTS.md) route day-to-day engineering work to eight local guides. Edit those and [product management](../../.agents/skills/product-management/SKILL.md) directly under `.agents/skills/`. Use the repository copies across apps. Each entry point needs a matching folder and YAML name, a precise description and links that resolve from its directory.

| Additional need                                              | Specialist guides                                                                                           |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Deeper domain modeling or PostgreSQL design                  | `domain-driven-design`, `supabase-postgres-best-practices`                                                  |
| React performance, component composition or interface review | `vercel-react-best-practices`, `vercel-composition-patterns`, `web-design-guidelines`                       |
| Interactive browser investigation                            | `playwright-cli` from the pinned `@playwright/cli` package. Keep automated tests under `e2e/`.              |
| Requested GitHub Actions diagnosis or PR feedback            | `gh-fix-ci`, `gh-address-comments`                                                                          |
| Explicit security review, threat model or ownership analysis | `security-best-practices`, `security-threat-model`, `security-ownership-map` respectively                   |
| Authorized operational work                                  | `sentry` for read-only diagnostics if configured, `vercel-deploy` for explicitly requested deployments only |

Installing guidance establishes no provider connection. Confirm the target and authorization before any production access, upload or deployment. Inspect deployment scripts and the exact upload contents, especially ignored credentials and local files. Follow the [per-app deployment guide](../deployment/vercel.md). Never send the whole workspace to a fallback service.

### Maintaining the inventory

1. Run `pnpm exec skills list` after the frozen dependency install. The local guides and Playwright CLI instructions are outside [skills-lock.json](../../skills-lock.json) and can appear as untracked in this listing. Git tracks their source.
2. For a third-party update, use `pnpm exec skills check` with network access. Review the intended upstream revision, license, instructions, executable files and permissions before accepting a change. Use the project-scoped CLI, for example `pnpm exec skills add vercel-labs/agent-skills --skill vercel-composition-patterns -a codex`. Refresh Playwright guidance with `pnpm exec playwright-cli install --skills=agents` when updating its package.
3. Review the actual diff, including new files. Keep each GitHub skill with its source path, commit and content hash in the lock. Preserve upstream bytes. Biome skips formatting the listed vendor guides and metadata, and exempts just the two GitHub agent icons from its SVG title rule. Local guides, app accessibility lint and secret scanning remain in scope.
4. Validate edited local guides with the skill creator's `quick_validate.py`, check links and discovery, then run formatting, lint and secret checks. Review the instructions and locks together with the source. Automated integrity checks and required human review are tracked on the [board](../roadmap/index.html).

## Local checks

Install dependencies with `pnpm install` to install the Husky hooks.

- VS Code recommends the Biome extension, formats supported files on save, applies safe Biome fixes, sorts imports, and uses the workspace TypeScript SDK. Generated monorepo folders are excluded from search and file watching.
- Use the `ImmoSuite: Format and lint workspace` task for a whole-workspace pass, or run `pnpm format` and `pnpm lint` in the terminal.
- `pnpm check` runs formatting, lint, type checks, unit tests, and production builds.
- `pnpm test:integration` runs pgTAP/RLS checks against the local Supabase database.
- `pnpm test:e2e` runs Playwright checks against the three local applications.
- `pnpm security` audits dependency advisories and scans non-ignored repository files for secrets.

The pre-commit hook runs Biome formatting and lint checks on staged JavaScript, TypeScript, CSS, and JSON files, including `.mjs` and `.cjs`, then Secretlint on staged text files. The commit-msg hook enforces Conventional Commits through commitlint. Before a push, the pre-push hook runs `pnpm check` (format, lint, type checks, unit tests, and production builds). CI also validates every pull request title with the same commitlint rules. Scopes are optional; examples include `feat(auth): ...`, `fix(db): ...`, `chore(dev): ...`, and `docs: ...`.

Hooks provide quick feedback and can be skipped by Git clients. CI repeats the commit-message check for pushes and pull requests, so repository checks do not rely on local hooks alone.

## Continuous integration

GitHub Actions runs formatting, lint, type checks, unit tests, production builds, Playwright checks, and database integration tests. Database tests use a fresh Supabase stack on the runner and stop it even when a test fails. The security workflow runs `pnpm security` on pull requests, pushes to `main`, and weekly scans. Gitleaks scans full history on pushes, weekly scans, and pull requests from branches in this repository; fork pull requests still get the working-tree Secretlint scan and are included in the history scan after merge. The workflow also analyzes its definitions with zizmor. CodeQL analyzes JavaScript and TypeScript when the repository is public; GitHub requires Code Security for private repositories, so the job is skipped there by default.

Third-party GitHub Actions are pinned to full commit SHAs. Renovate is configured to update those pins along with the pnpm dependencies. Organization-owned repositories need a free Gitleaks license in the `GITLEAKS_LICENSE` Actions secret; personal repositories do not. See the [Gitleaks Action configuration](https://github.com/gitleaks/gitleaks-action#environment-variables) and GitHub's [CodeQL availability](https://docs.github.com/en/code-security/concepts/code-scanning/codeql/codeql-code-scanning).

## Secrets and local data

Keep credentials in ignored `.env.local` files and never commit real environment files. The Secretlint scan honors `.gitignore`, so ignored local env files remain private. Templates must contain empty values or safe placeholders. If a secret is committed, rotate it immediately; a clean current-tree scan does not make an exposed historical credential safe.
