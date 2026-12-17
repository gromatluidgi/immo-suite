import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { products } from "@immo/core";
import { EmptyState, PageHeader } from "@immo/ui";

export default async function ModulePlaceholderPage({ params }: PageProps<"/[locale]/[module]">) {
  const { module } = await params;
  const item = products.renovory.navigation.find((entry) => entry.href === `/${module}`);
  if (!item || module === "dashboard" || module === "settings") notFound();
  const t = await getTranslations("navigation");
  const pages = await getTranslations("pages");
  const title = t(module.replaceAll("-", "_"));
  return (
    <>
      <PageHeader title={title} description={pages("moduleEmptyDescription")} />
      <EmptyState title={pages("moduleEmptyTitle")} description={pages("moduleEmptyDescription")} />
    </>
  );
}
