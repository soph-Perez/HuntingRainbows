// Name: Christian | Date: 2026-12-07
// Description: Server actions shared across the site.
// Input: none.
// Processing: logout signs the user out of Supabase and clears the session cookie.
// Output: redirects to the home page.
"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}