"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("pages");
  useEffect(() => {
    console.error("Application route error", error.digest);
  }, [error.digest]);
  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>{t("errorTitle")}</h1>
        <button className="button-primary" type="button" onClick={reset}>
          {t("tryAgain")}
        </button>
      </section>
    </main>
  );
}
