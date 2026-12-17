import { createSupabaseServerClient } from "@immo/auth/server";
import { safeInternalPath } from "@immo/validation";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = safeInternalPath(requestUrl.searchParams.get("next"), "/fr/dashboard");
  if (code) {
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(new URL(next, requestUrl.origin));
    } catch {
      // Return the same generic sign-in destination for provider and setup errors.
    }
  }
  return NextResponse.redirect(new URL("/fr/login?error=callback", requestUrl.origin));
}
