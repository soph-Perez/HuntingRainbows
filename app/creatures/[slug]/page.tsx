import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FallbackImage from "@/components/FallbackImage";
import RankBadge from "@/components/RankBadge";
import { bounties, creatures, getCreature } from "@/lib/data";
import { formatG } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return creatures.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getCreature(slug)?.name ?? "Creature not found" };
}

export default async function CreatureDetailPage({ params }: Props) {
  const { slug } = await params;
  const creature = getCreature(slug);
  if (!creature) notFound();

  const related = bounties.filter((b) => b.creatureSlug === slug);

  return (
    <div className="space-y-4">
      <Link href="/creatures" className="text-xs font-semibold text-sky-ink hover:underline">
        ← Back to Creature Database
      </Link>

      <article className="panel grid gap-4 p-4 sm:grid-cols-[220px_1fr]">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-petal">
          <FallbackImage src={creature.image} alt={creature.name} sizes="220px" />
        </div>
        <div className="space-y-2">
          <RankBadge rank={creature.rank} />
          <h2 className="heading text-3xl">{creature.name}</h2>
          <p className="text-xs font-semibold">Origin: {creature.origin}</p>
          <p className="text-sm leading-relaxed">{creature.description}</p>
        </div>
      </article>

      <section className="card-dashed space-y-2 p-4">
        <h3 className="heading text-lg">Open Bounties</h3>
        {related.length === 0 ? (
          <p className="text-xs text-muted">No open bounties for this creature right now.</p>
        ) : (
          <ul className="space-y-2">
            {related.map((b) => (
              <li key={b.id} className="flex items-center justify-between gap-3 rounded-xl bg-blush px-3 py-2 text-xs">
                <span>{b.task}</span>
                <span className="shrink-0 font-mono text-berry">{formatG(b.reward)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
