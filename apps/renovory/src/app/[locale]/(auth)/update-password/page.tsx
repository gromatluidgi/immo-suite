import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { products } from "@immo/core";
import { PasswordUpdateForm } from "@immo/ui";
import { updatePasswordAction } from "../../../../server/actions";

export default async function UpdatePasswordPage({
  params,
}: PageProps<"/[locale]/update-password">) {
  const { locale } = await params;
  const t = await getTranslations("auth");
  const app = products.renovory;
  return (
    <div className="auth-page" data-product="renovory">
      <section className="auth-card">
        <Link className="brand-lockup" href={`/${locale}/login`}>
          <span className="brand-mark">{app.shortName}</span>
          <span>
            <strong>{app.name}</strong>
            <small>{app.descriptor}</small>
          </span>
        </Link>
        <h1>{t("updateTitle")}</h1>
        <PasswordUpdateForm action={updatePasswordAction} locale={locale} />
      </section>
    </div>
  );
}
