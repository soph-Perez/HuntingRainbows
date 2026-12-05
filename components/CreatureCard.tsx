// Displays a creature's image, rank, name, and origin in a card with a link to its details page

import Link from "next/link";
import FallbackImage from "./FallbackImage";
import RankBadge from "./RankBadge";
import type { Creature } from "@/lib/types";

// One tile in the creature grid (Home + Creatures pages).
export default function CreatureCard({ creature }: { creature: Creature }) {
  return (
    <article className="card-dashed flex flex-col p-2.5">
      <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-petal">
        <FallbackImage src={creature.image} alt={creature.name} sizes="(max-width: 768px) 50vw, 220px" />
      </div>

      <div className="mt-2 flex-1 space-y-1">
        <RankBadge rank={creature.rank} />
        <h3 className="font-display text-sm text-berry">{creature.name}</h3>
        <p className="text-[11px] text-ink">Origin: {creature.origin}</p>
      </div>

      <Link href={`/creatures/${creature.slug}`} className="btn-primary mt-2 self-end">
        View Details
      </Link>
    </article>
  );
}
