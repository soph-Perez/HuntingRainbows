import type { Metadata } from "next";
import Avatar from "@/components/Avatar";
import { achievements, currentHunter, getCreature, recentHunts } from "@/lib/data";
import { formatG } from "@/lib/format";

export const metadata: Metadata = { title: "My Hunter Profile" };

export default function ProfilePage() {
  const h = currentHunter;

  const stats = [
    { label: "Total Rewards", value: formatG(h.balance) },
    { label: "Highest-Ranked", value: h.highestRanked },
    { label: "Total Hunts", value: String(h.hunts) },
  ];

  return (
    <div className="space-y-4">
      {/* Profile header */}
      <section className="panel flex flex-wrap items-center gap-4 p-4">
        <Avatar size={64} />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="heading text-2xl">{h.name}</h2>
            <span className="rounded-full bg-sky px-2 py-0.5 text-[10px] font-bold text-sky-ink">{h.title}</span>
          </div>
          <p className="text-[11px] text-ink">
            Member since {h.memberSince} • Preferred Region: {h.preferredRegion}
          </p>
          <div className="mt-2 flex gap-6 text-[10px]">
            <div>
              <p className="font-bold">Virtual Currency</p>
              <p className="font-mono text-base text-ink">{formatG(h.balance)}</p>
            </div>
            <div>
              <p className="font-bold">Completed Hunts</p>
              <p className="font-mono text-base text-ink">{h.hunts}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <section className="card-dashed space-y-2 p-4">
          <h3 className="heading text-base">Achievements</h3>
          {achievements.map((a) => (
            <div key={a.title} className="flex items-start gap-2 rounded-xl border border-petal bg-blush px-3 py-2">
              <span className="text-berry">{a.icon === "heart" ? "♥" : "★"}</span>
              <div>
                <p className="text-xs font-bold text-berry">{a.title}</p>
                <p className="text-[10px]">{a.detail}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="card-dashed space-y-2 p-4">
          <h3 className="heading text-base">Hunt Statistics</h3>
          {stats.map((s) => (
            <div key={s.label} className="flex justify-between rounded-xl border border-petal bg-blush px-3 py-1.5 text-[11px]">
              <span className="font-semibold">{s.label}</span>
              <span className="font-mono text-berry">{s.value}</span>
            </div>
          ))}
        </section>
      </div>

      <section className="space-y-2">
        <h3 className="heading text-lg">Recent Hunts</h3>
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
                  <span className="rounded-full bg-leaf px-2 py-0.5 text-[10px] font-bold text-white">{r.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
