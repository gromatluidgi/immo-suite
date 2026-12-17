# Multi-tenancy

A user can belong to multiple organizations. Membership roles are owner, admin, member, and viewer. Organization creation runs through one SECURITY DEFINER RPC that inserts the organization, initial owner membership, selected product entitlement, and audit event atomically.

The active organization cookie is HTTP-only and same-site. Selecting an organization calls a Server Action that checks the current user's membership before writing the cookie. The cookie is a selector only; every data operation must still authorize membership and product entitlement from the server.

The SQL trigger prevents owner escalation by non-owners and blocks removal or demotion of the final owner. Invitations and role-management UI are not implemented.
