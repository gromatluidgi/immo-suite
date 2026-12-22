# Multi-tenancy

A user can belong to multiple organizations. Membership roles are owner, admin, member, and viewer. Organization creation runs through one SECURITY DEFINER RPC that inserts the organization, initial owner membership, selected product entitlement, and audit event atomically.

The active organization cookie is HTTP-only and same-site. Selecting an organization calls a Server Action that checks the current user's membership before writing the cookie. The cookie is a selector only; every data operation must still authorize membership and product entitlement from the server.

The SQL trigger checks owner assignment, removal and demotion. See the [isolation tests and their limits](../security/tenant-isolation.md) before relying on this invariant under concurrency. Invitations and role-management UI are not implemented.

## Authorization matrix

Trace the three app layouts and actions in the [code map](code-map.md), the [server helpers](../../packages/auth/src/server.ts) and the [core migration](../../supabase/migrations/20261217000100_core_foundation.sql). The following describes the current implementation.

| Operation            | Decision point                                                                                                                                         | Limit                                                                                                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Open dashboard shell | `requireUser` verifies the session. `listMyOrganizations` filters memberships by user. `getActiveOrganizationId` checks the cookie against membership. | Layouts attempt a first-membership fallback. They do not call `requireApplicationAccess`.                                                               |
| Switch workspace     | Inline `workspaceAction` calls `setActiveOrganization`, which requires membership before writing the cookie.                                           | Product access and resource ownership are separate decisions.                                                                                           |
| Create organization  | The action validates input and supplies the product ID. `create_organization` uses `auth.uid()` for the initial owner.                                 | There is no existing membership to require. The action relies on RPC identity for creation. Cookie selection follows commit and can fail independently. |
| Check product access | `requireApplicationAccess` checks membership and an enabled organization/application row.                                                              | The helper is available for product operations. It does not check an operation-specific permission.                                                     |
| Check a permission   | `requirePermission` maps `manage_organization` to owner, `manage_members` to owner/admin and `read_data` to all four roles.                            | These are helper mappings. Direct Data API access is governed by SQL grants and policies.                                                               |

For example, the SQL organization update policy admits owner and admin while the general management helper accepts only owner. Agree on the intended operation matrix before aligning the two paths. Track this under `authorization-contract` on the [board](../roadmap/index.html).

For each protected product operation, derive the product on the server, verify the user, check membership, enabled product, operation permission and resource organization. Enforce the same scope on the actual read or write. Reapply these checks for a direct call, a second entry point and after revocation. Keep shared account and initial setup paths accessible under their own rules.
