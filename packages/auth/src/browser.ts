"use client";

import { createBrowserClient } from "@supabase/ssr";
import { getPublicEnvironment } from "@immo/config";

export function createSupabaseBrowserClient() {
  const env = getPublicEnvironment();
  return createBrowserClient(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}
