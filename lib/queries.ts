// Name: Christian | Date: 2026-12-07
// Description: Shared server-side data helpers used by pages to read creatures and bounties.
// Input: optional filters such as a creature slug.
// Processing: queries Supabase as the current visitor (public read rules apply) and converts
// database column names, such as creature_slug, to the camelCase shapes defined in types.ts.
// Output: typed Creature and Bounty objects, or the number of active bounties.
import { createClient } from "@/lib/supabase/server";
import type { Bounty, Creature } from "@/lib/types";

type CreatureRow = Omit<Creature, "image"> & { image: string | null };
type BountyRow = { id: number; creature_slug: string; task: string; reward: number; status: Bounty["status"] };

function toCreature(row: CreatureRow): Creature {
  return { ...row, image: row.image ?? undefined };
}

function toBounty(row: BountyRow): Bounty {
  return { id: row.id, creatureSlug: row.creature_slug, task: row.task, reward: row.reward, status: row.status };
}

export async function getCreatures(): Promise<Creature[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("creatures").select("*").order("name");
  return ((data ?? []) as CreatureRow[]).map(toCreature);
}

export async function getCreatureBySlug(slug: string): Promise<Creature | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("creatures").select("*").eq("slug", slug).maybeSingle();
  return data ? toCreature(data as CreatureRow) : null;
}

export async function getBounties(creatureSlug?: string): Promise<Bounty[]> {
  const supabase = await createClient();
  let query = supabase.from("bounties").select("*").order("id");
  if (creatureSlug) query = query.eq("creature_slug", creatureSlug);
  const { data } = await query;
  return ((data ?? []) as BountyRow[]).map(toBounty);
}

export async function getActiveBountyCount(): Promise<number> {
  const supabase = await createClient();
  const { count } = await supabase
    .from("bounties").select("*", { count: "exact", head: true }).eq("status", "Active");
  return count ?? 0;
}