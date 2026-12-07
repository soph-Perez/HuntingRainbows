// Name: Christian | Date: 2026-12-07
// Description: Header widget that shows the logged-in hunter's name.
// Input: the current session cookie (read on the server).
// Processing: asks Supabase who is logged in and looks up their username in profiles.
// Output: the hunter's name, or nothing when logged out.
import { createClient } from "@/lib/supabase/server";

export default async function AuthStatus() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles").select("name").eq("id", user.id).single();

  return <span className="text-xs font-bold text-berry">{profile?.name}</span>;
}