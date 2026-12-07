// Name: Christian | Date: 2026-12-07
// Description: The /bounties page, listing hunting bounties with filters.
// Input: all bounties and creatures loaded from Supabase.
// Processing: loads both lists at the same time (asynchronously) and counts the active bounties.
// Output: the BountyBoard UI.
import type { Metadata } from "next";
import { Suspense } from "react";
import BountyBoard from "@/components/BountyBoard";
import { getBounties, getCreatures } from "@/lib/queries";

export const metadata: Metadata = { title: "Bounties" };

export default function BountiesPage() {
  return (
    <Suspense fallback={<p className="text-xs text-muted">Loading bounties...</p>}>
      <BountyData />
    </Suspense>
  );
}

async function BountyData() {
  const [bounties, creatures] = await Promise.all([getBounties(), getCreatures()]);
  const activeCount = bounties.filter((b) => b.status === "Active").length;
  return <BountyBoard bounties={bounties} creatures={creatures} activeCount={activeCount} />;
}