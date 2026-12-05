import type { Metadata } from "next";
import BountyBoard from "@/components/BountyBoard";
import { activeBountyCount, bounties, creatures } from "@/lib/data";

export const metadata: Metadata = { title: "Bounties" };

export default function BountiesPage() {
  return <BountyBoard bounties={bounties} creatures={creatures} activeCount={activeBountyCount} />;
}
