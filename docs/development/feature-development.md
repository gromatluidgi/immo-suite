# Feature development

1. Start with `docs/specs/feature-template.md` for substantial work.
2. Place the feature under the product app that owns it. Keep data schemas, Zod inputs, queries, actions, and tests close to the feature.
3. Use Server Components by default. Keep each Server Action as an externally callable boundary: validate form data and verify identity, membership, role, entitlement, and resource organization before mutation.
4. Use authenticated Supabase queries for user-scoped operations. Use Drizzle only through the restricted identity-context wrapper.
5. Add both locale translations and useful empty/loading/error states. Do not show invented financial data.
6. Add tests and docs, then run the checks relevant to the change.

Avoid creating abstract service layers until a feature has real business behavior and more than one caller.
