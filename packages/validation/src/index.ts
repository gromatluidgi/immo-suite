import { z } from "zod";

export const loginSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(128),
});

export const organizationSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(63)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  type: z.enum(["personal", "company", "condominium", "project_management"]),
});

export const inviteMemberSchema = z.object({
  organizationId: z.uuid(),
  email: z.email().max(254),
  role: z.enum(["admin", "member", "viewer"]),
});

export const safeInternalPath = (value: string | null | undefined, fallback = "/dashboard") => {
  if (!value?.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }
  return value;
};
