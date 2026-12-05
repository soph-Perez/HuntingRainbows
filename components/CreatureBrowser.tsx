// Lets users search and filter creatures by name, rank, or region, then displays the matching results in a paginated grid

"use client";

import { useMemo, useState } from "react";
import CreatureCard from "./CreatureCard";
import Pagination from "./Pagination";
import type { Creature, Rank } from "@/lib/types";

const PAGE_SIZE = 6;
const ranks: Rank[] = ["S", "A", "B", "C"];

type Props = { creatures: Creature[]; regions: string[] };

export default function CreatureBrowser({ creatures, regions }: Props) {
  // "draft" values are what's typed, while "applied" values change on Search
  const [query, setQuery] = useState("");
  const [rank, setRank] = useState("");
  const [region, setRegion] = useState("");
  const [applied, setApplied] = useState({ query: "", rank: "", region: "" });
  const [page, setPage] = useState(1);

  // Filter search for rank, region, and origin (draft)
  const results = useMemo(() => {
    const q = applied.query.trim().toLowerCase();
    return creatures.filter(
      (c) =>
        (!applied.rank || c.rank === applied.rank) &&
        (!applied.region || c.origin === applied.region) &&
        (!q ||
          c.name.toLowerCase().includes(q) ||
          c.origin.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q))
    );
  }, [creatures, applied]);

  // Calculates the total number of pages and selects the creatures to display on the current page.
  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Filter search for when a user submits a form (applied)
  function handleSearch(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setApplied({ query, rank, region });
    setPage(1);
  }

  return (
    <div className="space-y-4">
      <section className="panel p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="heading text-2xl">Creature Database</h2>
            <p className="text-[11px] text-ink">
              Browse, search, and filter documented mythical creatures across all regions.
            </p>
          </div>
          <p className="font-mono text-[10px] text-muted">
            Showing {visible.length} of {results.length} entries
          </p>
        </div>

        <form onSubmit={handleSearch} className="mt-3 grid gap-3 sm:grid-cols-[2fr_1fr_1.3fr_auto] sm:items-end">
          <label>
            <span className="field-label">Search Creature</span>
            <input
              className="field"
              placeholder="Name, trait, or habitat..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label>
            <span className="field-label">Rank</span>
            <select className="field" value={rank} onChange={(e) => setRank(e.target.value)}>
              <option value="">Any Rank</option>
              {ranks.map((r) => (
                <option key={r} value={r}>{r}-Rank</option>
              ))}
            </select>
          </label>
          <label>
            <span className="field-label">Region</span>
            <select className="field" value={region} onChange={(e) => setRegion(e.target.value)}>
              <option value="">Any Region</option>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary py-2">⌕ Search</button>
        </form>
      </section>

      {visible.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {visible.map((c) => (
            <CreatureCard key={c.slug} creature={c} />
          ))}
        </div>
      ) : (
        <p className="card-dashed p-6 text-center text-sm text-muted">
          No creatures match those filters. Try a different rank or region.
        </p>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}
