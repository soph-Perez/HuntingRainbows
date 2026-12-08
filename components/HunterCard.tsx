// Name: Christian | Date: 2026-12-08
// Description: Small profile summary at the top of the sidebar.
// Input: the Supabase login session in the browser.
// Processing: finds the logged-in user, loads their name, balance and hunt count from the
// profiles table, and updates when the user logs in or out.
// Output: a card with the hunter's name, guild class, balance and hunts, or a log-in prompt.
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { createClient } from "@/lib/supabase/client";
import { formatG, getGuildClass } from "@/lib/format";

type Summary = { name: string; balance: number; hunts: number };

export default function HunterCard() {
  const [hunter, setHunter] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function load(userId: string | undefined) {
      if (!userId) {
        setHunter(null);
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("name, balance, hunts")
        .eq("id", userId)
        .single();
      setHunter(
        data ? { name: data.name || "Hunter", balance: data.balance ?? 0, hunts: data.hunts ?? 0 } : null
      );
      setLoading(false);
    }

    supabase.auth.getUser().then(({ data }) => load(data.user?.id));

    // Refresh the card when someone logs in or out (deferred, as Supabase recommends)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setTimeout(() => load(session?.user.id), 0);
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <section className="panel p-4 text-center">
      <Avatar size={64} />
      {loading ? (
        <p className="mt-2 text-xs text-muted">Loading...</p>
      ) : hunter ? (
        <>
          <p className="mt-2 font-display text-base text-berry">{hunter.name}</p>
          <span className="mt-1 inline-block rounded-full bg-sky px-2 py-0.5 text-xs font-bold text-sky-ink">
            {getGuildClass(hunter.hunts)} Hunter
          </span>
          <div className="mt-3 grid grid-cols-2 border-t border-petal pt-2 text-xs">
            <div>
              <p className="font-bold">Balance</p>
              <p className="font-mono text-muted">{formatG(hunter.balance)}</p>
            </div>
            <div>
              <p className="font-bold">Hunts</p>
              <p className="font-mono text-muted">{hunter.hunts}</p>
            </div>
          </div>
        </>
      ) : (
        <>
          <p className="mt-2 font-display text-base text-berry">Guest Hunter</p>
          <Link href="/login" className="mt-1 inline-block text-xs font-bold text-berry underline">
            Log in to see your stats
          </Link>
        </>
      )}
    </section>
  );
}