export type ProductId = "bailory" | "syndory" | "renovory";

export type NavigationItem = {
  label: string;
  href: string;
  icon: "dashboard" | "home" | "users" | "file" | "wallet" | "settings" | "tool" | "calendar";
};

export type ProductConfig = {
  id: ProductId;
  name: string;
  descriptor: string;
  shortName: string;
  color: "blue" | "emerald" | "amber";
  defaultUrl: string;
  navigation: readonly NavigationItem[];
};

export const products: Record<ProductId, ProductConfig> = {
  bailory: {
    id: "bailory",
    name: "Bailory",
    shortName: "B",
    descriptor: "Gestion locative",
    color: "blue",
    defaultUrl: "http://localhost:3000",
    navigation: [
      { label: "Tableau de bord", href: "/dashboard", icon: "dashboard" },
      { label: "Biens immobiliers", href: "/properties", icon: "home" },
      { label: "Locataires", href: "/tenants", icon: "users" },
      { label: "Locations", href: "/rentals", icon: "file" },
      { label: "Loyers", href: "/rents", icon: "wallet" },
      { label: "Comptabilité", href: "/accounting", icon: "wallet" },
      { label: "Fiscalité", href: "/taxes", icon: "file" },
      { label: "Documents", href: "/documents", icon: "file" },
      { label: "Maintenance", href: "/maintenance", icon: "tool" },
      { label: "Paramètres", href: "/settings", icon: "settings" },
    ],
  },
  syndory: {
    id: "syndory",
    name: "Syndory",
    shortName: "S",
    descriptor: "Gestion de copropriété",
    color: "emerald",
    defaultUrl: "http://localhost:3001",
    navigation: [
      { label: "Tableau de bord", href: "/dashboard", icon: "dashboard" },
      { label: "Copropriétés", href: "/condominiums", icon: "home" },
      { label: "Lots", href: "/units", icon: "home" },
      { label: "Copropriétaires", href: "/co-owners", icon: "users" },
      { label: "Comptabilité", href: "/accounting", icon: "wallet" },
      { label: "Budgets", href: "/budgets", icon: "wallet" },
      { label: "Appels de fonds", href: "/fund-calls", icon: "file" },
      { label: "Assemblées générales", href: "/meetings", icon: "calendar" },
      { label: "Travaux", href: "/works", icon: "tool" },
      { label: "Documents", href: "/documents", icon: "file" },
      { label: "Paramètres", href: "/settings", icon: "settings" },
    ],
  },
  renovory: {
    id: "renovory",
    name: "Renovory",
    shortName: "R",
    descriptor: "Projets immobiliers",
    color: "amber",
    defaultUrl: "http://localhost:3002",
    navigation: [
      { label: "Tableau de bord", href: "/dashboard", icon: "dashboard" },
      { label: "Projets", href: "/projects", icon: "home" },
      { label: "Prospection", href: "/sourcing", icon: "home" },
      { label: "Acquisitions", href: "/acquisitions", icon: "file" },
      { label: "Budgets", href: "/budgets", icon: "wallet" },
      { label: "Travaux", href: "/works", icon: "tool" },
      { label: "Planning", href: "/planning", icon: "calendar" },
      { label: "Artisans", href: "/contractors", icon: "users" },
      { label: "Devis", href: "/quotes", icon: "file" },
      { label: "Documents", href: "/documents", icon: "file" },
      { label: "Paramètres", href: "/settings", icon: "settings" },
    ],
  },
};

export const productUrl = (product: ProductId): string => {
  const envKey = `NEXT_PUBLIC_${product.toUpperCase()}_URL`;
  return process.env[envKey] || products[product].defaultUrl;
};

export const productFromSlug = (slug: string): ProductId | undefined =>
  slug in products ? (slug as ProductId) : undefined;
