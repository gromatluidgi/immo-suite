"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Files,
  Hammer,
  House,
  LayoutDashboard,
  Menu,
  Moon,
  Settings2,
  Sun,
  UsersRound,
  WalletCards,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { products, productUrl, type ProductId } from "@immo/core";

const icons = {
  dashboard: LayoutDashboard,
  home: House,
  users: UsersRound,
  file: Files,
  wallet: WalletCards,
  settings: Settings2,
  tool: Hammer,
  calendar: CalendarDays,
} as const;

export type ShellWorkspace = {
  organizationId: string;
  organizationName: string;
  organizationSlug: string;
  role: string;
};
export type ServerAction = (formData: FormData) => void | Promise<void>;

export function AppShell({
  product,
  email,
  workspaces,
  activeOrganizationId,
  workspaceAction,
  logoutAction,
  children,
}: {
  product: ProductId;
  email: string;
  workspaces: ShellWorkspace[];
  activeOrganizationId: string | null;
  workspaceAction: ServerAction;
  logoutAction: ServerAction;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("shell");
  const navigation = useTranslations("navigation");
  const currentProduct = products[product];
  const pageSlug = pathname.split("/").at(-1) ?? "dashboard";

  return (
    <div className={`app-shell brand-${currentProduct.color}`} data-product={product}>
      <aside
        className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}
        aria-label={t("navigationLabel")}
      >
        <Link
          className="brand-lockup"
          href={`/${locale}/dashboard`}
          onClick={() => setMobileOpen(false)}
        >
          <span className="brand-mark">{currentProduct.shortName}</span>
          <span>
            <strong>{currentProduct.name}</strong>
            <small>{currentProduct.descriptor}</small>
          </span>
        </Link>
        <form action={workspaceAction} className="workspace-form">
          <label htmlFor="active-organization">{t("workspace")}</label>
          <select
            id="active-organization"
            name="organizationId"
            defaultValue={activeOrganizationId ?? workspaces[0]?.organizationId ?? ""}
            disabled={workspaces.length === 0}
            onChange={(event) => event.currentTarget.form?.requestSubmit()}
          >
            {workspaces.length === 0 ? <option value="">{t("noWorkspace")}</option> : null}
            {workspaces.map((workspace) => (
              <option key={workspace.organizationId} value={workspace.organizationId}>
                {workspace.organizationName}
              </option>
            ))}
          </select>
        </form>
        <nav className="side-nav">
          {currentProduct.navigation.map((item) => {
            const Icon = icons[item.icon];
            const key = item.href.slice(1).replaceAll("-", "_");
            const active = pathname.endsWith(item.href);
            return (
              <Link
                key={item.href}
                href={`/${locale}${item.href}`}
                className={`nav-link ${active ? "nav-link-active" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                <span>{navigation(key)}</span>
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <p className="switcher-label">{t("applications")}</p>
          {Object.values(products)
            .filter((entry) => entry.id !== product)
            .map((entry) => (
              <a
                className="app-switch-link"
                href={`${productUrl(entry.id)}/${locale}/login`}
                key={entry.id}
              >
                <span className={`mini-brand mini-${entry.color}`}>{entry.shortName}</span>
                <span>{entry.name}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          <p className="cross-domain-note">{t("separateSession")}</p>
        </div>
      </aside>

      {mobileOpen ? (
        <button
          className="mobile-scrim"
          type="button"
          aria-label={t("closeMenu")}
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <div className="main-column">
        <header className="topbar">
          <button
            className="icon-button mobile-menu-button"
            type="button"
            aria-label={mobileOpen ? t("closeMenu") : t("openMenu")}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="breadcrumbs">
            <Building2 size={16} aria-hidden="true" />
            <span>{currentProduct.name}</span>
            <span className="crumb-separator">/</span>
            <span>{navigation(pageSlug.replaceAll("-", "_"))}</span>
          </div>
          <div className="topbar-actions">
            <ThemeControl />
            <details className="account-menu">
              <summary aria-label={t("accountMenu")}>
                <span className="avatar">{email.slice(0, 1).toUpperCase()}</span>
                <span className="account-email">{email}</span>
              </summary>
              <div className="account-dropdown">
                <span className="dropdown-email">{email}</span>
                <Link href={`/${locale}/profile`}>{t("profile")}</Link>
                <Link href={`/${locale}/organization`}>{t("organizationSettings")}</Link>
                <form action={logoutAction}>
                  <button type="submit" className="dropdown-signout">
                    {t("signOut")}
                  </button>
                </form>
              </div>
            </details>
          </div>
        </header>
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

function ThemeControl() {
  const { theme, setTheme } = useTheme();
  const t = useTranslations("shell");
  return (
    <button
      className="icon-button theme-button"
      type="button"
      aria-label={t("theme")}
      onClick={() => setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light")}
    >
      <Sun className="sun-icon" size={18} aria-hidden="true" />
      <Moon className="moon-icon" size={18} aria-hidden="true" />
    </button>
  );
}
