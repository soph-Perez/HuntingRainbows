// Leaderboard showing rankings, completed hunts, and rewards, with optional guild classes and highlighted hunters

import type { Hunter } from "@/lib/types";
import { formatG } from "@/lib/format";

type Props = {
  hunters: Pick<Hunter, "rank" | "name" | "guildClass" | "hunts" | "rewards">[];  showClass?: boolean;
  highlight?: string; 
};

export default function LeaderboardTable({ hunters, showClass = false, highlight }: Props) {
  return (
    <table className="table-hr">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Hunter Name</th>
          {showClass && <th>Guild Class</th>}
          <th>Hunts Completed</th>
          <th className="text-right!">Rewards Earned</th>
        </tr>
      </thead>
      <tbody>
        {hunters.map((h) => (
          <tr key={h.name} className={h.name === highlight ? "bg-blush" : undefined}>
            <td className="font-mono text-berry">#{h.rank}</td>
            <td className="font-bold">{h.name}</td>
            {showClass && <td>{h.guildClass}</td>}
            <td>{h.hunts}</td>
            <td className="text-right font-mono text-muted">{formatG(h.rewards)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
