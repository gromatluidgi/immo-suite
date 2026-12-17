import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "packages/db/src/schema.ts",
  out: "./packages/db/drizzle-drafts",
  dbCredentials: { url: process.env.DATABASE_MIGRATION_URL ?? "postgres://placeholder" },
  strict: true,
  verbose: true,
});
