# Authentication

The apps use `@supabase/ssr` with separate browser and server clients. The server helper calls `auth.getUser()` to verify identity; the app proxy refreshes session cookies. Login, password reset, password update, callback exchange, sign-out, and protected dashboard layout are implemented.

Public registration UI and actions are absent. Local Supabase config disables email signup. Users must be provisioned by an administrator until an invitation workflow exists. Password reset uses an app-specific callback URL. Do not assume auth cookies are shared between different production domains; app switching opens the target app's login page.
