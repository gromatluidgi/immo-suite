import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
});

const serverEnvSchema = z.object({
  DATABASE_URL: z.string().min(1).optional(),
  DATABASE_MIGRATION_URL: z.string().min(1).optional(),
  REGISTRATION_MODE: z.enum(["disabled", "invitation_only", "public"]).default("invitation_only"),
  DEFAULT_LOCALE: z.enum(["fr-FR", "en"]).default("fr-FR"),
  DEFAULT_CURRENCY: z.string().length(3).default("EUR"),
  DEFAULT_TIMEZONE: z.string().default("Europe/Paris"),
});

export type PublicEnvironment = z.infer<typeof publicEnvSchema>;
export type ServerEnvironment = z.infer<typeof serverEnvSchema>;

export function getPublicEnvironment(): PublicEnvironment {
  return publicEnvSchema.parse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  });
}

export function getServerEnvironment(): ServerEnvironment {
  return serverEnvSchema.parse(process.env);
}
