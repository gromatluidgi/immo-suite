import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  jsonb,
  pgSchema,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

const auth = pgSchema("auth");
const authUsers = auth.table("users", { id: uuid("id").primaryKey() });
export const core = pgSchema("core");
export const organizationType = core.enum("organization_type", [
  "personal",
  "company",
  "condominium",
  "project_management",
]);
export const membershipRole = core.enum("membership_role", ["owner", "admin", "member", "viewer"]);
export const applicationId = core.enum("application_id", ["bailory", "syndory", "renovory"]);

export const profiles = core.table("profiles", {
  id: uuid("id")
    .primaryKey()
    .references(() => authUsers.id, { onDelete: "cascade" }),
  displayName: text("display_name"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const organizations = core.table(
  "organizations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    type: organizationType("type").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("organizations_slug_uq").on(table.slug),
    check("organizations_name_check", sql`char_length(btrim(${table.name})) between 2 and 120`),
    check(
      "organizations_slug_check",
      sql`${table.slug} ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(${table.slug}) between 3 and 63`,
    ),
  ],
);

export const memberships = core.table(
  "memberships",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    role: membershipRole("role").notNull().default("member"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("memberships_organization_user_uq").on(table.organizationId, table.userId),
    uniqueIndex("memberships_organization_id_id_uq").on(table.organizationId, table.id),
    index("memberships_user_idx").on(table.userId),
  ],
);

export const organizationApplications = core.table(
  "organization_applications",
  {
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    application: applicationId("application").notNull(),
    enabled: boolean("enabled").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    primaryKey({
      name: "organization_applications_pk",
      columns: [table.organizationId, table.application],
    }),
  ],
);

export const organizationInvitations = core.table(
  "organization_invitations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    email: text("email").notNull(),
    role: membershipRole("role").notNull().default("member"),
    tokenHash: text("token_hash").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    acceptedAt: timestamp("accepted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("organization_invitations_token_hash_uq").on(table.tokenHash),
    index("organization_invitations_organization_idx").on(table.organizationId),
    check("organization_invitations_email_check", sql`char_length(${table.email}) <= 254`),
    check("organization_invitations_role_check", sql`${table.role} <> 'owner'`),
  ],
);

export const userPreferences = core.table(
  "user_preferences",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => profiles.id, { onDelete: "cascade" }),
    locale: text("locale").notNull().default("fr-FR"),
    timeZone: text("time_zone").notNull().default("Europe/Paris"),
    theme: text("theme").notNull().default("system"),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    check("user_preferences_locale_check", sql`${table.locale} in ('fr-FR', 'en')`),
    check("user_preferences_theme_check", sql`${table.theme} in ('light', 'dark', 'system')`),
  ],
);

export const auditLogs = core.table(
  "audit_logs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    actorId: uuid("actor_id"),
    organizationId: uuid("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    application: applicationId("application"),
    action: text("action").notNull(),
    resourceType: text("resource_type").notNull(),
    resourceId: text("resource_id"),
    metadata: jsonb("metadata").notNull().default({}),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("audit_logs_organization_created_idx").on(table.organizationId, table.createdAt.desc()),
    check("audit_logs_action_check", sql`char_length(${table.action}) <= 100`),
    check("audit_logs_resource_type_check", sql`char_length(${table.resourceType}) <= 100`),
    check("audit_logs_metadata_check", sql`jsonb_typeof(${table.metadata}) = 'object'`),
  ],
);

export const schema = {
  profiles,
  organizations,
  memberships,
  organizationApplications,
  organizationInvitations,
  userPreferences,
  auditLogs,
};
