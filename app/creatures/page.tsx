// Name: Christian | Date: 2026-12-07
// Description: The /creatures page, showing the searchable, filterable creature database.
// Input: all creatures loaded from Supabase.
// Processing: builds the list of regions from the creatures and passes both to CreatureBrowser.
// Output: the creature browser UI.
import type { Metadata } from "next";
import { Suspense } from "react";
import CreatureBrowser from "@/components/CreatureBrowser";
import { getCreatures } from "@/lib/queries";

export const metadata: Metadata = { title: "Creatures" };

export default function CreaturesPage() {
  return (
    <Suspense fallback={<p className="text-xs text-muted">Loading creatures...</p>}>
      <CreatureList />
    </Suspense>
  );
}

async function CreatureList() {
  const creatures = await getCreatures();
  const regions = Array.from(new Set(creatures.map((c) => c.origin))).sort();
  return <CreatureBrowser creatures={creatures} regions={regions} />;
}