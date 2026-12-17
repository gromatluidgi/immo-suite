"use client";

import { useActionState, type ReactNode } from "react";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import Link from "next/link";
import { useTranslations } from "next-intl";

export function PageHeader({
  title,
  description,
  eyebrow,
  action,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: ReactNode;
}) {
  return (
    <header className="page-header">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {description ? <p className="page-description">{description}</p> : null}
      </div>
      {action ? <div className="page-header-action">{action}</div> : null}
    </header>
  );
}

export function EmptyState({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon?: ReactNode;
}) {
  return (
    <section className="empty-state" aria-label={title}>
      <div className="empty-state-icon" aria-hidden="true">
        {icon ?? <span>—</span>}
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemeProvider>
  );
}

export type AuthActionState = {
  error?: "invalid" | "sign_in" | "unavailable" | "sent" | "updated";
};
export type LoginAction = (state: AuthActionState, formData: FormData) => Promise<AuthActionState>;

export function LoginForm({
  action,
  locale,
  next,
}: {
  action: LoginAction;
  locale: string;
  next?: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const t = useTranslations("auth");
  return (
    <form action={formAction}>
      <input type="hidden" name="locale" value={locale} />
      {next ? <input type="hidden" name="next" value={next} /> : null}
      <div className="form-field">
        <label htmlFor="email">{t("email")}</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </div>
      <div className="form-field">
        <label htmlFor="password">{t("password")}</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={128}
        />
      </div>
      {state.error ? (
        <p className="form-error" role="alert">
          {state.error === "unavailable" ? t("authUnavailable") : t("signInError")}
        </p>
      ) : null}
      <button className="button-primary" type="submit" disabled={pending}>
        {pending ? t("signingIn") : t("signIn")}
      </button>
      <div>
        <Link className="auth-link" href={`/${locale}/reset-password`}>
          {t("resetPassword")}
        </Link>
      </div>
    </form>
  );
}

export type PasswordResetAction = (
  state: AuthActionState,
  formData: FormData,
) => Promise<AuthActionState>;

export function PasswordResetForm({
  action,
  locale,
}: {
  action: PasswordResetAction;
  locale: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const t = useTranslations("auth");
  return (
    <form action={formAction}>
      <input type="hidden" name="locale" value={locale} />
      <div className="form-field">
        <label htmlFor="email">{t("email")}</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </div>
      {state.error === "unavailable" ? (
        <p className="form-error" role="alert">
          {t("authUnavailable")}
        </p>
      ) : null}
      {state.error === "sent" ? (
        <p className="form-success" role="status">
          {t("resetSent")}
        </p>
      ) : null}
      <button className="button-primary" type="submit" disabled={pending}>
        {pending ? "…" : t("sendLink")}
      </button>
    </form>
  );
}

export type PasswordUpdateAction = (
  state: AuthActionState,
  formData: FormData,
) => Promise<AuthActionState>;

export function PasswordUpdateForm({
  action,
  locale,
}: {
  action: PasswordUpdateAction;
  locale: string;
}) {
  const [state, formAction, pending] = useActionState(action, {});
  const t = useTranslations("auth");
  return (
    <form action={formAction}>
      <input type="hidden" name="locale" value={locale} />
      <div className="form-field">
        <label htmlFor="password">{t("newPassword")}</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={12}
          maxLength={128}
        />
      </div>
      {state.error === "updated" ? (
        <p className="form-success" role="status">
          {t("passwordUpdated")}
        </p>
      ) : null}
      {state.error === "unavailable" || state.error === "sign_in" ? (
        <p className="form-error" role="alert">
          {t("signInError")}
        </p>
      ) : null}
      <button className="button-primary" type="submit" disabled={pending}>
        {pending ? "…" : t("updatePassword")}
      </button>
    </form>
  );
}
