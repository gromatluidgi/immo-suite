import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { products } from "@immo/core";
import { LoginForm } from "@immo/ui";
import { signInAction } from "../../../../server/actions";

export default async function LoginPage({ params, searchParams }: PageProps<"/[locale]/login">) {
  const { locale } = await params;
  const query = await searchParams;
  const next = Array.isArray(query.next) ? query.next[0] : query.next;
  const t = await getTranslations("auth");
  const product = products.renovory;
  return (
    <div className="auth-page" data-product="renovory">
      <section className="auth-card" aria-labelledby="login-title">
        <Link className="brand-lockup" href={`/${locale}/login`}>
          <span className="brand-mark">{product.shortName}</span>
          <span>
            <strong>{product.name}</strong>
            <small>{product.descriptor}</small>
          </span>
        </Link>
        <h1 id="login-title">{t("signInTitle")}</h1>
        <p>{t("signInDescription")}</p>
        <LoginForm
          action={signInAction}
          locale={locale}
          {...(next === undefined ? {} : { next })}
        />
      </section>
    </div>
  );
}
