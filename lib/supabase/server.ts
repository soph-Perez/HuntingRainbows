// Name: Christian | Date: 2026-12-07
// Description: Creates a Supabase client for server components, actions and API routes.
// Input: reads the Supabase URL and anon key from environment variables and the request cookies.
// Processing: builds a server client that reads and writes the session cookie.
// Output: a Supabase client that acts as the currently logged-in user.
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { io } from "next/cache";

export async function createClient() {
  await io();
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a server component, where cookies can't be set; the proxy handles refresh.
          }
        },
      },
    },
  );
}
