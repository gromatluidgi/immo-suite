import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { product } from "../config/product";

export default async function NotFoundPage() {
  const t = await getTranslations({ locale: "fr", namespace: "pages" });
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        color: "var(--foreground, #1a1d21)",
        background: "var(--background, #fff)",
      }}
    >
      <section aria-labelledby="not-found-title" style={{ maxWidth: "32rem" }}>
        <p>{product.name}</p>
        <h1 id="not-found-title">{t("notFoundTitle")}</h1>
        <p>{t("notFoundDescription")}</p>
        <Link href="/fr/dashboard">{t("backDashboard")}</Link>
      </section>
    </main>
  );
}
