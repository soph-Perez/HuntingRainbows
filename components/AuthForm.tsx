// Name: Christian | Date: 2026-12-07
// Description: Login and sign-up form with a toggle between the two modes.
// Input: email, password, and (on sign-up) a hunter username typed by the user.
// Processing: calls Supabase Auth signInWithPassword or signUp, shows any error,
// and on success sends the user to their profile.
// Output: a form UI; redirects to /profile when authentication succeeds.
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error } =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password, options: { data: { name } } });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.push("/profile");
    router.refresh();
  }

  const input = "w-full rounded-xl border border-petal px-3 py-2 text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-left">
      {mode === "signup" && (
        <input className={input} placeholder="Hunter name" value={name}
          onChange={(e) => setName(e.target.value)} required />
      )}
      <input className={input} type="email" placeholder="Email" value={email}
        onChange={(e) => setEmail(e.target.value)} required />
      <input className={input} type="password" placeholder="Password (min 6 characters)" value={password}
        onChange={(e) => setPassword(e.target.value)} minLength={6} required />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button type="submit" disabled={loading}
        className="w-full rounded-full bg-berry px-4 py-2 text-sm font-bold text-white disabled:opacity-60">
        {loading ? "Please wait..." : mode === "login" ? "Log In" : "Create Account"}
      </button>
      <button type="button" className="w-full text-xs text-berry underline"
        onClick={() => setMode(mode === "login" ? "signup" : "login")}>
        {mode === "login" ? "New hunter? Sign up" : "Already a hunter? Log in"}
      </button>
    </form>
  );
}