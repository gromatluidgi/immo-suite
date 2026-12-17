"use server";

import { redirect } from "next/navigation";
import { createOrganization, createSupabaseServerClient } from "@immo/auth/server";
import { loginSchema, organizationSchema, safeInternalPath } from "@immo/validation";
import { productUrl } from "@immo/core";
import type { AuthActionState } from "@immo/ui";
import { z } from "zod";

const localeSchema = z.enum(["fr", "en"]);
const emailSchema = z.email().max(254);

export async function signInAction(
  _previous: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const localeResult = localeSchema.safeParse(formData.get("locale"));
  const locale = localeResult.success ? localeResult.data : "fr";
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { error: "invalid" };

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword(parsed.data);
    if (error) return { error: "sign_in" };
  } catch {
    return { error: "unavailable" };
  }

  const next = safeInternalPath(String(formData.get("next") ?? ""), `/${locale}/dashboard`);
  redirect(next);
}

export async function resetPasswordAction(
  _previous: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const localeResult = localeSchema.safeParse(formData.get("locale"));
  const locale = localeResult.success ? localeResult.data : "fr";
  const parsedEmail = emailSchema.safeParse(formData.get("email"));
  if (!parsedEmail.success) return { error: "invalid" };

  try {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? productUrl("renovory");
    const redirectTo = new URL(
      `/auth/callback?next=${encodeURIComponent(`/${locale}/update-password`)}`,
      appUrl,
    ).toString();
    const supabase = await createSupabaseServerClient();
    await supabase.auth.resetPasswordForEmail(parsedEmail.data, { redirectTo });
  } catch {
    return { error: "unavailable" };
  }
  // Always return the same response to avoid account enumeration.
  return { error: "sent" };
}

export async function updatePasswordAction(
  _previous: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const password = z.string().min(12).max(128).safeParse(formData.get("password"));
  if (!password.success) return { error: "invalid" };
  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.updateUser({ password: password.data });
    if (error) return { error: "sign_in" };
    return { error: "updated" };
  } catch {
    return { error: "unavailable" };
  }
}

export async function createOrganizationAction(formData: FormData): Promise<void> {
  const parsed = organizationSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    type: formData.get("type"),
  });
  const localeResult = localeSchema.safeParse(formData.get("locale"));
  const locale = localeResult.success ? localeResult.data : "fr";
  if (!parsed.success) redirect(`/${locale}/organization?error=1`);
  try {
    await createOrganization(parsed.data, "renovory");
  } catch {
    redirect(`/${locale}/organization?error=1`);
  }
  redirect(`/${locale}/dashboard`);
}
