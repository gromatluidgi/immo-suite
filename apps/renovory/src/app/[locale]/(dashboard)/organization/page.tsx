import { getTranslations } from "next-intl/server";
import { PageHeader } from "@immo/ui";
import { listMyOrganizations, requireUser } from "@immo/auth/server";
import { createOrganizationAction } from "../../../../server/actions";

export default async function OrganizationPage({
  searchParams,
  params,
}: PageProps<"/[locale]/organization">) {
  const { locale } = await params;
  const query = await searchParams;
  const t = await getTranslations("pages");
  const _tAuth = await getTranslations("auth");
  const user = await requireUser();
  const organizations = await listMyOrganizations();
  return (
    <>
      <PageHeader
        title={t("organizationSettingsTitle")}
        description={t("organizationSettingsDescription")}
      />
      {query.error ? (
        <p className="form-error" role="alert">
          {t("organizationError")}
        </p>
      ) : null}
      {organizations.length === 0 ? (
        <section className="form-card">
          <h2>{t("organizationTitle")}</h2>
          <p className="page-description">{t("organizationDescription")}</p>
          <form action={createOrganizationAction}>
            <input type="hidden" name="locale" value={locale} />
            <div className="form-field">
              <label htmlFor="org-name">{t("organizationName")}</label>
              <input id="org-name" name="name" required minLength={2} maxLength={120} />
            </div>
            <div className="form-field">
              <label htmlFor="org-slug">{t("organizationSlug")}</label>
              <input
                id="org-slug"
                name="slug"
                required
                minLength={3}
                maxLength={63}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
              />
            </div>
            <div className="form-field">
              <label htmlFor="org-type">{t("organizationType")}</label>
              <select id="org-type" name="type" defaultValue="personal">
                <option value="personal">{t("personal")}</option>
                <option value="company">{t("company")}</option>
                <option value="condominium">{t("condominium")}</option>
                <option value="project_management">{t("projectManagement")}</option>
              </select>
            </div>
            <button type="submit" className="button-primary">
              {t("create")}
            </button>
          </form>
        </section>
      ) : (
        <section className="form-card">
          <h2>{organizations[0]?.organizationName}</h2>
          <p>{organizations[0]?.organizationSlug}</p>
          <p>{organizations[0]?.role}</p>
          <p>{user.email}</p>
          <p className="page-description">{t("organizationSettingsDescription")}</p>
        </section>
      )}
    </>
  );
}
