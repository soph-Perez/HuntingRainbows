// Displays a creature's rank as a styled badge

import type { Rank } from "@/lib/types";

export default function RankBadge({ rank }: { rank: Rank }) {
  return (
    <span className="inline-block rounded-full bg-sky px-2 py-0.5 text-[10px] font-bold text-sky-ink">
      {rank}-Rank
    </span>
  );
}
