import { defineConfig, devices } from "@playwright/test";

const ports = [3000, 3001, 3002];

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: ports.map((port, index) => ({
    name: ["bailory", "syndory", "renovory"][index],
    use: { ...devices["Desktop Chrome"], baseURL: `http://localhost:${port}` },
  })),
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:3000/fr/login",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: { NEXT_PUBLIC_SUPABASE_URL: "", NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "" },
  },
  outputDir: "./test-results",
});
