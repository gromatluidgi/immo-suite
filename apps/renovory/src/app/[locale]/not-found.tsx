import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@immo/ui";

export default async function NotFoundPage({ params }: PageProps<"/[locale]">) {
  const locale = (await params)?.locale === "en" ? "en" : "fr";
  const t = await getTranslations({ locale, namespace: "pages" });
  return (
    <div className="main-content">
      <EmptyState title={t("notFoundTitle")} description={t("notFoundDescription")} />
      <p>
        <Link className="auth-link" href={`/${locale}/dashboard`}>
          {t("backDashboard")}
        </Link>
      </p>
    </div>
  );
}
