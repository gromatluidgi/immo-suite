import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { products } from "@immo/core";
import { PasswordResetForm } from "@immo/ui";
import { resetPasswordAction } from "../../../../server/actions";

export default async function ResetPasswordPage({ params }: PageProps<"/[locale]/reset-password">) {
  const { locale } = await params;
  const t = await getTranslations("auth");
  const product = products.renovory;
  return (
    <div className="auth-page" data-product="renovory">
      <section className="auth-card">
        <Link className="brand-lockup" href={`/${locale}/login`}>
          <span className="brand-mark">{product.shortName}</span>
          <span>
            <strong>{product.name}</strong>
            <small>{product.descriptor}</small>
          </span>
        </Link>
        <h1>{t("resetTitle")}</h1>
        <p>{t("resetDescription")}</p>
        <PasswordResetForm action={resetPasswordAction} locale={locale} />
      </section>
    </div>
  );
}
