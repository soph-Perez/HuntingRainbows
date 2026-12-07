// Name: Christian | Date: 2026-12-07
// Description: Header widget that shows Log In, or the hunter's name with a Log Out button.
// Input: the current session cookie (read on the server).
// Processing: asks Supabase who is logged in and looks up their username in profiles.
// Output: a link or a name plus logout button.
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/actions";

export default async function AuthStatus() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <Link href="/login" className="text-xs font-bold text-berry underline">Log In</Link>;
  }

  const { data: profile } = await supabase
    .from("profiles").select("name").eq("id", user.id).single();

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="font-bold text-berry">{profile?.name}</span>
      <form action={logout}>
        <button type="submit" className="underline">Log Out</button>
      </form>
    </div>
  );
}