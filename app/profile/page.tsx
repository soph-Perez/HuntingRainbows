/*
 * app/profile/page.tsx
 * Author: Hajira | Date: Dec 2026
 * Hunter profile page. Input: the logged-in user's session. Processing: reads the user's row from the Supabase profiles table
 * (balance and approved hunts) and builds achievements from it. Output: profile header, achievements, statistics and recent hunts.
 * Logged-out visitors are redirected to /login.
 */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Avatar from "@/components/Avatar";
import MyHunts from "@/components/MyHunts";
import { createClient } from "@/lib/supabase/server";
import { formatG } from "@/lib/format";

export const metadata: Metadata = { title: "My Hunter Profile" };

export default async function ProfilePage() {
  // 1.get the logged-in user, or send them to the login page
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // 2. get this user's row from the profiles table
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const balance = profile?.balance ?? 0;
  const hunts = profile?.hunts ?? 0;
  const name = profile?.name || user.email || "Hunter";
  const memberSince = new Date(user.created_at).toLocaleDateString();

  // 3. achievements are earned automatically from real numbers
  const achievements = [
    { title: "First Blood", detail: "Complete your first approved hunt", icon: "star", earned: hunts >= 1 },
    { title: "Seasoned Hunter", detail: "Complete 5 approved hunts", icon: "heart", earned: hunts >= 5 },
    { title: "Big Spender", detail: "Earn 1,000 in rewards", icon: "star", earned: balance >= 1000 },
  ].filter((a) => a.earned);

  const stats = [
    { label: "Total Rewards", value: formatG(balance) },
    { label: "Total Hunts", value: String(hunts) },
  ];

  return (
    <div className="space-y-4">
      {/*profile header */}
      <section className="panel flex flex-wrap items-center gap-4 p-4">
        <Avatar size={80} />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="heading text-3xl">{h.name}</h2>
            <span className="rounded-full bg-sky px-2 py-0.5 text-xs font-bold text-sky-ink">{h.title}</span>
          </div>
          <p className="text-sm text-ink">
            Member since {h.memberSince} • Preferred Region: {h.preferredRegion}
          </p>
          <div className="mt-2 flex gap-6 text-xs">
            <div>
              <p className="font-bold">Virtual Currency</p>
              <p className="font-mono text-base text-ink">{formatG(balance)}</p>
            </div>
            <div>
              <p className="font-bold">Completed Hunts</p>
              <p className="font-mono text-base text-ink">{hunts}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        {/*achievements*/}
        <section className="card-dashed space-y-2 p-4">
          <h3 className="heading text-base">Achievements</h3>
          {achievements.length === 0 && (
            <p className="text-[11px]">No achievements yet. Complete a hunt to earn one!</p>
          )}
          {achievements.map((a) => (
            <div key={a.title} className="flex items-start gap-2 rounded-xl border border-petal bg-blush px-3 py-2">
              <span className="text-berry">{a.icon === "heart" ? "♥" : "★"}</span>
              <div>
                <p className="text-xs font-bold text-berry">{a.title}</p>
                <p className="text-xs">{a.detail}</p>
              </div>
            </div>
          ))}
        </section>

        {/*statistics */}
        <section className="card-dashed space-y-2 p-4">
          <h3 className="heading text-base">Hunt Statistics</h3>
          {stats.map((s) => (
            <div key={s.label} className="flex justify-between rounded-xl border border-petal bg-blush px-3 py-1.5 text-sm">
              <span className="font-semibold">{s.label}</span>
              <span className="font-mono text-berry">{s.value}</span>
            </div>
          ))}
        </section>
      </div>

      {/*recent hunts (client component that calls /api/hunt-logs)*/}
      <section className="space-y-2">
        <h3 className="heading text-xl">Recent Hunts</h3>
        <table className="table-hr">
          <thead>
            <tr>
              <th>Date</th>
              <th>Creature</th>
              <th>Bounty</th>
              <th className="text-right!">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentHunts.map((r) => (
              <tr key={r.date + r.creatureSlug}>
                <td className="font-mono text-muted">{r.date}</td>
                <td className="font-bold">{getCreature(r.creatureSlug)?.name}</td>
                <td className="text-berry">{r.bounty}</td>
                <td className="text-right">
                  <span className="rounded-full bg-leaf px-2 py-0.5 text-xs font-bold text-white">{r.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
