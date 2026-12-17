import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import messagesFr from "@immo/core/messages/fr";
import messagesEn from "@immo/core/messages/en";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!hasLocale(routing.locales, locale)) locale = routing.defaultLocale;
  return {
    locale,
    messages: locale === "fr" ? messagesFr : messagesEn,
    timeZone: "Europe/Paris",
  };
});
