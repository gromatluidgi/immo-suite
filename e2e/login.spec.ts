import { expect, test } from "@playwright/test";

test("renders the French login page without configured backend credentials", async ({ page }) => {
  await page.goto("/fr/login");
  await expect(
    page.getByRole("heading", { level: 1, name: "Connectez-vous à votre espace" }),
  ).toBeVisible();
  await expect(page.getByLabel("Adresse e-mail")).toHaveAttribute("type", "email");
  await expect(page.getByLabel("Mot de passe")).toHaveAttribute("type", "password");
  await expect(page.getByRole("link", { name: "Mot de passe oublié ?" })).toBeVisible();
  await expect(page.getByText(/données financières|revenus|loyers encaissés/i)).toHaveCount(0);
});

test("redirects an unauthenticated dashboard request to login", async ({ page }) => {
  await page.goto("/fr/dashboard");
  await expect(page).toHaveURL(/\/fr\/login$/);
});

test("provides English login copy", async ({ page }) => {
  await page.goto("/en/login");
  await expect(
    page.getByRole("heading", { level: 1, name: "Sign in to your workspace" }),
  ).toBeVisible();
});

test("renders the branded not-found page for unsupported paths", async ({ page }) => {
  await page.goto("/fr/unknown/child");
  await expect(page.getByRole("heading", { level: 1, name: "Page introuvable" })).toBeVisible();
});
