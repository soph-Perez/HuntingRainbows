// Name: Christian | Date: 2026-12-07
// Description: REST API for the bounties the logged-in hunter has accepted.
// Input: GET needs nothing; POST needs a JSON body with bounty_id; DELETE needs ?bounty_id=.
// Processing: reads, inserts or deletes rows in accepted_bounties for the logged-in user only.
// Output: JSON (the list, the new row with status 201, a confirmation, or an error).
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in first" }, { status: 401 });

  const { data, error } = await supabase
    .from("accepted_bounties").select("bounty_id, accepted_at").eq("hunter_id", user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in first" }, { status: 401 });

  const { bounty_id } = await request.json();
  const { data, error } = await supabase
    .from("accepted_bounties").insert({ hunter_id: user.id, bounty_id }).select().single();

  if (error) {
    const status = error.code === "23505" ? 409 : 400; // 23505 = already accepted
    return NextResponse.json({ error: error.message }, { status });
  }
  return NextResponse.json(data, { status: 201 });
}

export async function DELETE(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Log in first" }, { status: 401 });

  const bountyId = Number(new URL(request.url).searchParams.get("bounty_id"));
  if (Number.isNaN(bountyId)) return NextResponse.json({ error: "bounty_id required" }, { status: 400 });

  const { error } = await supabase
    .from("accepted_bounties").delete().eq("hunter_id", user.id).eq("bounty_id", bountyId);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ deleted: bountyId });
}