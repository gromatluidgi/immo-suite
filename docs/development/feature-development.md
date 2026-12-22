# Feature development

1. For substantial work, find the accepted product scope and roadmap item. Use the [feature template](../specs/feature-template.md) and the design checklist in the [development doctrine](development-doctrine.md). Resolve open questions about users, permissions and business rules before coding.
2. Locate the owning app and existing callers. Follow the [local engineering standards](engineering-standards.md). Keep schemas, Zod inputs, queries, actions and tests close to the feature. A simple CRUD operation can stay in a small vertical slice.
3. Use Server Components by default. Validate external input at each Server Action or Route Handler. For protected operations, verify identity, membership, role, entitlement and resource organization on the server. When extracting a use case, put authorization inside it and invoke it from every entry point before any effect.
4. Use authenticated Supabase queries for user-scoped operations. Use Drizzle only through the restricted identity-context wrapper. Identify competing writes and enforce each transition's preconditions in the write or transaction.
5. Add both locale translations and useful empty/loading/error states. Do not show invented financial data.
6. Test the rule and its refusals, including alternate callers and cross-organization attempts. For competing writes, check the final state using separate connections to an isolated local database. Update the relevant guides and run the [applicable checks](testing.md).

Use the doctrine's review checklist before delivery. Extract a port when a real boundary needs an explicit contract. Share a service across features only when there are actual consumers.
