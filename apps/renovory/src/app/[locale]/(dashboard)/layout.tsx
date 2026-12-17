import { redirect } from "next/navigation";
import { AppShell } from "@immo/ui";
import {
  listMyOrganizations,
  requireUser,
  createSupabaseServerClient,
  setActiveOrganization,
  getActiveOrganizationId,
} from "@immo/auth/server";
import type { ShellWorkspace } from "@immo/ui";

export default async function DashboardLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  let user: Awaited<ReturnType<typeof requireUser>>;
  let workspaces: ShellWorkspace[];
  let activeOrganizationId: string | null;
  try {
    user = await requireUser();
    workspaces = await listMyOrganizations();
    activeOrganizationId = await getActiveOrganizationId();
    if (!activeOrganizationId && workspaces[0]) {
      await setActiveOrganization(workspaces[0].organizationId);
      activeOrganizationId = workspaces[0].organizationId;
    }
  } catch {
    redirect(`/${locale}/login`);
  }

  async function logoutAction(_formData: FormData) {
    "use server";
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
    redirect(`/${locale}/login`);
  }

  async function workspaceAction(formData: FormData) {
    "use server";
    const organizationId = formData.get("organizationId");
    if (typeof organizationId === "string" && organizationId.length > 0) {
      await setActiveOrganization(organizationId);
    }
  }

  return (
    <AppShell
      product="renovory"
      email={user.email ?? ""}
      workspaces={workspaces}
      activeOrganizationId={activeOrganizationId}
      logoutAction={logoutAction}
      workspaceAction={workspaceAction}
    >
      {children}
    </AppShell>
  );
}
