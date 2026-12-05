import type { Metadata } from "next";
import LeaderboardTable from "@/components/LeaderboardTable";
import { currentHunter, hunters } from "@/lib/data";
import { formatG } from "@/lib/format";

export const metadata: Metadata = { title: "Leaderboard" };

const podiumLabels = ["#1 Gold Star", "#2 Silver Bell", "#3 Clover Ribbon"];

export default function LeaderboardPage() {
  const myRank = hunters.find((h) => h.name === currentHunter.name)?.rank;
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
            key={h.name}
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

      <LeaderboardTable hunters={hunters} showClass highlight={currentHunter.name} />
    </div>
  );
}
