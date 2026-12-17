import { createServerClient } from "@supabase/ssr";
import { getPublicEnvironment } from "@immo/config";
import { cookies } from "next/headers";
import type { User } from "@supabase/supabase-js";
import { z } from "zod";
import { organizationSchema } from "@immo/validation";

export async function createSupabaseServerClient() {
  const env = getPublicEnvironment();
  const cookieStore = await cookies();
  return createServerClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          try {
            for (const { name, value, options } of cookiesToSet)
              cookieStore.set(name, value, options);
          } catch {
            // Server Components cannot write cookies; the application proxy refreshes sessions.
          }
        },
      },
    },
  );
}

export class AuthenticationRequiredError extends Error {
  constructor() {
    super("Authentication required.");
    this.name = "AuthenticationRequiredError";
  }
}

export class AuthorizationError extends Error {
  constructor() {
    super("The current user is not authorized for this resource.");
    this.name = "AuthorizationError";
  }
}

export async function requireUser(): Promise<User> {
  const client = await createSupabaseServerClient();
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) throw new AuthenticationRequiredError();
  return data.user;
}

export type Membership = {
  organizationId: string;
  organizationName: string;
  organizationSlug: string;
  role: string;
};

export async function listMyOrganizations(): Promise<Membership[]> {
  const user = await requireUser();
  const client = await createSupabaseServerClient();
  const { data, error } = await client
    .schema("core")
    .from("memberships")
    .select("organization_id, role, organizations!inner(name, slug)")
    .eq("user_id", user.id);
  if (error) throw new Error("Unable to load authorized workspaces.");
  const membershipSchema = z.array(
    z.object({
      organization_id: z.uuid(),
      role: z.enum(["owner", "admin", "member", "viewer"]),
      organizations: z.object({ name: z.string(), slug: z.string() }),
    }),
  );
  const memberships = membershipSchema.parse(data);
  return memberships.map((membership) => ({
    organizationId: membership.organization_id,
    organizationName: membership.organizations.name,
    organizationSlug: membership.organizations.slug,
    role: membership.role,
  }));
}

export async function requireMembership(organizationId: string): Promise<Membership> {
  const user = await requireUser();
  const client = await createSupabaseServerClient();
  const id = z.uuid().parse(organizationId);
  const { data, error } = await client
    .schema("core")
    .from("memberships")
    .select("organization_id, role, organizations!inner(name, slug)")
    .eq("user_id", user.id)
    .eq("organization_id", id)
    .maybeSingle();
  if (error || !data) throw new AuthorizationError();
  const parsed = z
    .object({
      organization_id: z.uuid(),
      role: z.enum(["owner", "admin", "member", "viewer"]),
      organizations: z.object({ name: z.string(), slug: z.string() }),
    })
    .parse(data);
  return {
    organizationId: parsed.organization_id,
    organizationName: parsed.organizations.name,
    organizationSlug: parsed.organizations.slug,
    role: parsed.role,
  };
}

export async function requireOrganization(organizationId?: string): Promise<Membership> {
  const requestedId = organizationId ?? (await cookies()).get("immo_active_organization")?.value;
  if (!requestedId) throw new AuthorizationError();
  return requireMembership(requestedId);
}

export async function getActiveOrganizationId(): Promise<string | null> {
  const cookieStore = await cookies();
  const organizationId = cookieStore.get("immo_active_organization")?.value;
  if (!organizationId) return null;
  try {
    await requireMembership(organizationId);
    return organizationId;
  } catch {
    cookieStore.delete("immo_active_organization");
    return null;
  }
}

export async function setActiveOrganization(organizationId: string): Promise<void> {
  await requireMembership(organizationId);
  const cookieStore = await cookies();
  cookieStore.set("immo_active_organization", organizationId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function createOrganization(
  input: unknown,
  application: "bailory" | "syndory" | "renovory",
) {
  const parsed = organizationSchema.parse(input);
  const client = await createSupabaseServerClient();
  const { data, error } = await client.schema("core").rpc("create_organization", {
    p_name: parsed.name,
    p_slug: parsed.slug,
    p_type: parsed.type,
    p_application: application,
  });
  if (error || typeof data !== "string") throw new Error("Unable to create organization.");
  await setActiveOrganization(data);
  return data;
}

export async function requireRole(
  organizationId: string,
  allowedRoles: readonly string[],
): Promise<Membership> {
  const membership = await requireMembership(organizationId);
  if (!allowedRoles.includes(membership.role)) throw new AuthorizationError();
  return membership;
}

export async function requirePermission(
  organizationId: string,
  permission: "manage_organization" | "manage_members" | "read_data",
): Promise<Membership> {
  const roles =
    permission === "manage_organization"
      ? ["owner"]
      : permission === "manage_members"
        ? ["owner", "admin"]
        : ["owner", "admin", "member", "viewer"];
  return requireRole(organizationId, roles);
}

export async function requireApplicationAccess(
  organizationId: string,
  application: "bailory" | "syndory" | "renovory",
) {
  const membership = await requireMembership(organizationId);
  const client = await createSupabaseServerClient();
  const { data, error } = await client
    .schema("core")
    .from("organization_applications")
    .select("enabled")
    .eq("organization_id", membership.organizationId)
    .eq("application", application)
    .eq("enabled", true)
    .maybeSingle();
  if (error || !data) throw new AuthorizationError();
  return membership;
}
