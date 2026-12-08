// Name: Hajira | Date: 2026-12-08
// Description: The /leaderboard page, ranking hunters by approved hunts and rewards earned.
// Input: the top 50 rows of the Supabase profiles table, plus the current login session (if any).
// Processing: sorts hunters by hunts and then balance, works out each guild class from the hunt count,
// finds the logged-in hunter's rank, and picks the top three for the podium.
// Output: a podium of the top three, a "Your Rank" label, and the full leaderboard table.
import type { Metadata } from "next";
import { Suspense } from "react";
import LeaderboardTable from "@/components/LeaderboardTable";
import { createClient } from "@/lib/supabase/server";
import { formatG } from "@/lib/format";
import type { Hunter } from "@/lib/types";

export const metadata: Metadata = { title: "Leaderboard" };

const podiumLabels = ["#1 Gold Star", "#2 Silver Bell", "#3 Clover Ribbon"];

// guild class is worked out from approved hunts (not stored in the database)
function getGuildClass(hunts: number): Hunter["guildClass"] {
  if (hunts >= 30) return "S-Class";
  if (hunts >= 20) return "A-Class";
  if (hunts >= 10) return "B-Class";
  return "C-Class";
}

// The page itself is static; the data part streams in behind a Suspense boundary
export default function LeaderboardPage() {
  return (
    <Suspense fallback={<p className="text-xs text-muted">Loading leaderboard...</p>}>
      <LeaderboardContent />
    </Suspense>
  );
}

async function LeaderboardContent() {
  const supabase = await createClient();

  // who is logged in? (can be nobody)
  const { data: { user } } = await supabase.auth.getUser();

  // load the top 50 hunters, most hunts first, then highest balance
  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .order("hunts", { ascending: false })
    .order("balance", { ascending: false })
    .limit(50);

  // turn each database row into the shape the table expects
  const hunters = (profiles ?? []).map((p, i) => ({
    id: String(p.id),
    rank: i + 1,
    name: p.name || "Hunter",
    guildClass: getGuildClass(p.hunts ?? 0),
    hunts: p.hunts ?? 0,
    rewards: p.balance ?? 0,
  }));

  const me = hunters.find((h) => h.id === user?.id);
  const myRank = me?.rank;
  const podium = hunters.slice(0, 3);

  return (
    <div className="space-y-4">
      <section className="panel flex flex-wrap items-start justify-between gap-2 p-4">
        <div>
          <h2 className="heading text-2xl">Guild Leaderboard</h2>
          <p className="text-[11px] text-ink">
            Winter 2026 rankings by verified hunts completed and Raindrop rewards earned.
          </p>
        </div>
        {myRank && <p className="font-mono text-[10px] text-berry">Your Rank: #{myRank}</p>}
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {podium.map((h, i) => (
          <div
            key={h.id}
            className={`rounded-2xl bg-white p-4 text-center ${
              i === 0 ? "border-2 border-berry/70" : "border border-dashed border-petal"
            }`}
          >
            <span className="rounded-full bg-sky px-2 py-0.5 text-[10px] font-bold text-sky-ink">
              {podiumLabels[i]}
            </span>
            <p className={`mt-2 font-display text-lg ${i === 0 ? "text-berry" : "text-ink"}`}>{h.name}</p>
            <p className="text-[10px] text-muted">
              {h.hunts} Hunts • {formatG(h.rewards)}
            </p>
          </div>
        ))}
      </section>

      <LeaderboardTable hunters={hunters} showClass highlight={me?.name} />
    </div>
  );
}