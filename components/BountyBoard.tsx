// Name: Christian and Hajira | Date: 2026-12-08
// Description: Bounty board with filters, search, sorting and pagination. Input: the list of bounties and creatures from the server, plus the user's filter choices.
// Processing: matches each bounty to its creature, filters and sorts the results, loads the user's accepted bounties from /api/accepted-bounties, and saves new acceptances with a POST request.
// output: a paginated list of bounty cards whose 'Accept' button stays saved after refresh.
// Filters + list + pagination for the Bounties page

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import FallbackImage from "./FallbackImage";
import Pagination from "./Pagination";
import RankBadge from "./RankBadge";
import { formatG } from "@/lib/format";
import type { Bounty, Creature, Rank } from "@/lib/types";

const PAGE_SIZE = 3;
const ranks: Rank[] = ["S", "A", "B", "C"];

type Props = { bounties: Bounty[]; creatures: Creature[]; activeCount: number };

export default function BountyBoard({ bounties, creatures, activeCount }: Props) {
  const [rank, setRank] = useState("");
  const [sort, setSort] = useState<"high" | "low">("high");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [accepted, setAccepted] = useState<number[]>([]);

  const [message, setMessage] = useState("");

  // on load, ask the database which bounties the user has already accepted
  useEffect(() => {
    async function loadAccepted() {
      try {
        const res = await fetch("/api/accepted-bounties");
        if (!res.ok) return; // not logged in, so nothing is accepted
        const data = await res.json();
        console.log("accepted-bounties response:", data); // check the shape here
        const list = Array.isArray(data) ? data : [];
        const ids = list.map((item: number | { bounty_id: number }) =>
          typeof item === "number" ? item : item.bounty_id
        );
        setAccepted(ids);
      } catch {
        // ignore.. buttons just show "Accept Bounty"
      }
    }
    loadAccepted();
  }, []);

  // save an accepted bounty to the database
  async function acceptBounty(id: number) {
    setMessage("");
    try {
      const res = await fetch("/api/accepted-bounties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bounty_id: id }),
      });
      if (res.ok) {
        setAccepted((a) => [...a, id]); // update the button instantly
      } else if (res.status === 401) {
        setMessage("Please log in to accept bounties.");
      } else {
        setMessage("Could not accept that bounty. Try again.");
      }
    } catch {
      setMessage("Network error. Try again.");
    }
  }

  // Matches each bounty with its creature, then filters and sorts the results
  const rows = useMemo(() => {
    const searchText = query.trim().toLowerCase();

    // Find the creature associated with each bounty
    const bountiesWithCreatures = bounties.map((bounty) => {
      const creature = creatures.find(
        (creature) => creature.slug === bounty.creatureSlug
      )!;

      return {
        ...bounty,
        creature: creature,
      };
    });

    // Keep only bounties with a matching creature.
    const validBounties = bountiesWithCreatures.filter(
      (bounty) => bounty.creature
    );

    // Filter by the selected creature rank.
    const rankFiltered = validBounties.filter(
      (bounty) => !rank || bounty.creature.rank === rank
    );

    // Search by creature name or region.
    const searchFiltered = rankFiltered.filter(
      (bounty) =>
        !searchText ||
        bounty.creature.name.toLowerCase().includes(searchText) ||
        bounty.creature.origin.toLowerCase().includes(searchText)
    );

    // Sort by highest or lowest reward.
    const sortedBounties = searchFiltered.sort((a, b) => {
      if (sort === "high") {
        return b.reward - a.reward;
      }

      return a.reward - b.reward;
    });

    return sortedBounties;
  }, [bounties, creatures, rank, sort, query]);

  // Calculating pagination (how many pages are needed to display all the bounties)
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Any filter change sends you back to page 1
  const resetPage = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setPage(1);
  };

  return (
    <div className="space-y-4">
      <section className="panel p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="heading text-2xl">Active Bounties</h2>
            <p className="text-[11px] text-ink">
              Browse open guild contracts and accept bounties to earn Raindrops.
            </p>
          </div>
          <p className="font-mono text-[10px] text-muted">{activeCount} active contracts</p>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_1.6fr]">
          <label>
            <span className="field-label">Filter Rank</span>
            <select className="field" value={rank} onChange={(e) => resetPage(setRank)(e.target.value)}>
              <option value="">Any Rank</option>
              {ranks.map((r) => (
                <option key={r} value={r}>{r}-Rank</option>
              ))}
            </select>
          </label>
          <label>
            <span className="field-label">Sort Reward</span>
            <select
              className="field"
              value={sort}
              onChange={(e) => resetPage(setSort)(e.target.value as "high" | "low")}
            >
              <option value="high">Highest Reward</option>
              <option value="low">Lowest Reward</option>
            </select>
          </label>
          <label>
            <span className="field-label">Search Bounties</span>
            <input
              className="field"
              placeholder="Target creature or region..."
              value={query}
              onChange={(e) => resetPage(setQuery)(e.target.value)}
            />
          </label>
        </div>
      </section>

      {message && <p className="text-[11px] font-bold text-berry">{message}</p>}
    
      <ul className="space-y-3">
        {visible.map((b) => {
          const isAccepted = accepted.includes(b.id);
          return (
            <li key={b.id} className="card-dashed flex flex-wrap items-center gap-3 p-3 sm:flex-nowrap">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-petal">
                <FallbackImage src={b.creature.image} alt={b.creature.name} sizes="56px" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3 className="font-display text-sm text-berry">Target: {b.creature.name}</h3>
                  <RankBadge rank={b.creature.rank} />
                  <span className="rounded-full bg-leaf px-2 py-0.5 text-[10px] font-bold text-white">
                    {b.status}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-ink">
                  {b.creature.origin} • {b.task}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-muted">Reward: {formatG(b.reward)}</p>
              </div>

              <div className="flex shrink-0 gap-2">
                <Link href={`/creatures/${b.creature.slug}`} className="btn-outline">View</Link>
                <button
                  className="btn-primary py-2"
                  disabled={isAccepted}
                  onClick={() => acceptBounty(b.id)}
                >
                  {isAccepted ? "✓ Accepted" : "Accept Bounty"}
                </button>
              </div>
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="card-dashed p-6 text-center text-sm text-muted">No bounties match.</li>
        )}
      </ul>

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}
