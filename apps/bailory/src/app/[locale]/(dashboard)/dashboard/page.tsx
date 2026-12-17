import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { EmptyState, PageHeader } from "@immo/ui";
import { listMyOrganizations } from "@immo/auth/server";

export default async function DashboardPage({ params }: PageProps<"/[locale]/dashboard">) {
  const { locale } = await params;
  const t = await getTranslations("pages");
  const workspaces = await listMyOrganizations();
  return (
    <>
      <PageHeader title={t("dashboardTitle")} description={t("dashboardDescription")} />
      <EmptyState
        title={workspaces.length === 0 ? t("emptyWorkspaceTitle") : t("moduleEmptyTitle")}
        description={
          workspaces.length === 0 ? t("emptyWorkspaceDescription") : t("moduleEmptyDescription")
        }
        icon={<span aria-hidden="true">⌂</span>}
      />
      {workspaces.length === 0 ? (
        <p className="page-header-action">
          <Link className="button-primary" href={`/${locale}/organization`}>
            {t("createOrganization")}
          </Link>
        </p>
      ) : null}
    </>
  );
}
