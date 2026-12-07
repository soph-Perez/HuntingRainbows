// Name: Christian | Date: 2026-12-07
// Description: Badge showing how many bounties are currently active.
// Input: the count of Active bounties from Supabase.
// Processing: runs a count query on the server.
// Output: a small pill with the number.
import { getActiveBountyCount } from "@/lib/queries";

const pill =
  "rounded-full border border-petal bg-blush px-3 py-0.5 text-[10px] font-semibold text-berry";

export default async function ActiveBountyCount() {
  const count = await getActiveBountyCount();
  return <span className={pill}>✧ {count} Active Bounties</span>;
}

export function ActiveBountyFallback() {
  return <span className={pill}>✧ Active Bounties</span>;
}