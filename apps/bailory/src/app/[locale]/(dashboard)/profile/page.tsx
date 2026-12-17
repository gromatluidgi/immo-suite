import { getTranslations } from "next-intl/server";
import { PageHeader } from "@immo/ui";
import { requireUser } from "@immo/auth/server";

export default async function ProfilePage() {
  const user = await requireUser();
  const t = await getTranslations("pages");
  const auth = await getTranslations("auth");
  return (
    <>
      <PageHeader title={t("profileTitle")} description={t("profileDescription")} />
      <section className="form-card">
        <p>
          <strong>{auth("email")}</strong>
        </p>
        <p>{user.email ?? "—"}</p>
      </section>
    </>
  );
}
