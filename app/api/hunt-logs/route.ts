// Name: Christian | Date: 2026-12-07
// Description: REST API for hunt submissions (proof of a completed bounty).
// Input: GET needs nothing (optional ?status=); POST needs a JSON body with bounty_id and proof.
// Processing: GET lists the logged-in hunter's submissions with bounty details; POST creates a
// Pending submission, which database rules allow only for bounties the hunter has accepted.
// Output: JSON (the list, the new submission with status 201, or an error).
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const status = new URL(request.url).searchParams.get("status");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in first" }, { status: 401 });

  let query = supabase
    .from("hunt_logs")
    .select("id, date, status, proof, creature_slug, bounty_id, bounties(task, reward)")
    .eq("hunter_id", user.id)
    .order("date", { ascending: false });
  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in first" }, { status: 401 });

  const { bounty_id, proof } = await request.json();
  if (!bounty_id || !proof) {
    return NextResponse.json({ error: "bounty_id and proof are required" }, { status: 400 });
  }

  const { data: bounty } = await supabase
    .from("bounties").select("creature_slug").eq("id", bounty_id).maybeSingle();
  if (!bounty) return NextResponse.json({ error: "Bounty not found" }, { status: 404 });

  const { data, error } = await supabase
    .from("hunt_logs")
    .insert({ hunter_id: user.id, bounty_id, proof, creature_slug: bounty.creature_slug })
    .select()
    .single();

  if (error) {
    if (error.code === "42501") {
      return NextResponse.json({ error: "Accept this bounty before submitting proof" }, { status: 403 });
    }
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json(data, { status: 201 });
}