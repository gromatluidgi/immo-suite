import { getTranslations } from "next-intl/server";
import { EmptyState, PageHeader } from "@immo/ui";

export default async function SettingsPage() {
  const t = await getTranslations("pages");
  return (
    <>
      <PageHeader title={t("settingsTitle")} description={t("settingsDescription")} />
      <EmptyState title={t("settingsTitle")} description={t("settingsDescription")} />
    </>
  );
}
