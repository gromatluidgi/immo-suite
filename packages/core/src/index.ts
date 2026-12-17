export * from "./products";

export const defaultLocale = "fr" as const;
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultCurrency = "EUR" as const;
export const defaultTimeZone = "Europe/Paris" as const;
export const applicationRoles = ["owner", "admin", "member", "viewer"] as const;
export type ApplicationRole = (typeof applicationRoles)[number];
