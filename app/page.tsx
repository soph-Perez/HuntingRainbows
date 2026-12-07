import Link from "next/link";
import { Suspense } from "react";
import CreatureCard from "@/components/CreatureCard";
import LeaderboardTable from "@/components/LeaderboardTable";
import { hunters } from "@/lib/data";
import { getCreatures } from "@/lib/queries";

// Which creatures to feature on the home page (wireframe order)
const featuredSlugs = [
  "dewdrop-sprite",
  "cloudberry-griffin",
  "strawberry-kitsune",
];

async function FeaturedCreatures() {
  const creatures = await getCreatures();
  const featured = featuredSlugs
    .map((slug) => creatures.find((c) => c.slug === slug))
    .filter((c) => c !== undefined);

  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="heading text-lg">Creatures to Discover</h2>
        <Link
          href="/creatures"
          className="text-xs font-semibold text-sky-ink hover:underline"
        >
          Browse all {creatures.length} creatures →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {featured.map((c) => (
          <CreatureCard key={c.slug} creature={c} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-5">
      {/* Welcome banner */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-berry/40 bg-blush p-5">
        <div>
          <h2 className="heading text-2xl">Welcome to Hunting Rainbows</h2>
          <p className="text-xs font-semibold text-ink">
            Research mythical creatures, explore habitats, and take on active
            bounties.
          </p>
        </div>
        <Link href="/creatures" className="btn-primary py-2">
          Explore World Map
        </Link>
      </section>

      {/* Featured creatures */}
      <Suspense
        fallback={<p className="text-xs text-muted">Loading creatures...</p>}
      >
        <FeaturedCreatures />
      </Suspense>

      {/* Top 4 hunters */}
      <section className="space-y-3">
        <h2 className="heading text-lg">Top Hunters</h2>
        <LeaderboardTable hunters={hunters.slice(0, 4)} />
      </section>
    </div>
  );
}
