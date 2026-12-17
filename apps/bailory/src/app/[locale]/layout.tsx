import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { ThemeProvider } from "@immo/ui";
import { defaultUrl, product } from "../../config/product";
import { routing } from "../../i18n/routing";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  applicationName: product.name,
  title: { default: `${product.name} — ${product.descriptor}`, template: `%s — ${product.name}` },
  description: `${product.descriptor} pour les professionnels et propriétaires en France.`,
  referrer: "strict-origin-when-cross-origin",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>{children}</ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
