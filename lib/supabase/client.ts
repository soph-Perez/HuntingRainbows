// Name: Christian | Date: 2026-12-07
// Description: Creates a Supabase client for use in browser (client) components.
// Input: reads the Supabase URL and anon key from environment variables.
// Processing: builds a browser client that stores the session in cookies.
// Output: a Supabase client used for sign-up and log-in calls.
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}