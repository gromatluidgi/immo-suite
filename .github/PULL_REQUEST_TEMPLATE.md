## Summary

<!-- What changed and why? -->

## Review checklist

- [ ] I followed the repository engineering standards and checked the relevant app/package instructions.
- [ ] I reused existing code where possible and checked that added files, exports, dependencies, translations, and SQL objects have real callers.
- [ ] Removed code has no static or dynamic references; obsolete docs and translations were updated.
- [ ] Authorization, tenant boundaries, and sensitive data handling were reviewed where applicable.
- [ ] User-facing copy and states are complete in French and English where applicable.
- [ ] Documentation, environment examples, and ADRs are updated where needed.

## Database changes

- [ ] No database changes.
- [ ] New canonical migration added; previously shared/applied migration files are unchanged.
- [ ] Migration is backward compatible or uses a documented expand/backfill/contract plan.
- [ ] `pnpm db:verify` passed against the local Supabase stack.

## Validation

<!-- List checks actually run and note any not run. -->

- [ ] `pnpm format:check`
- [ ] `pnpm lint`
- [ ] `pnpm typecheck`
- [ ] Relevant tests and builds
- [ ] `pnpm security`
