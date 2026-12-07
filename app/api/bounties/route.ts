// Name: Christian | Date: 2026-12-07
// Description: REST API for the bounties collection.
// Input: GET accepts an optional ?status=Active filter; POST needs a JSON body with
// creature_slug, task, reward and optionally status.
// Processing: reads or inserts rows in the Supabase bounties table as the logged-in user;
// database security rules allow only admins to insert.
// Output: JSON (the list, or the new bounty with status 201, or an error).
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const status = new URL(request.url).searchParams.get("status");
  const supabase = await createClient();

  let query = supabase.from("bounties").select("*").order("id");
  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { creature_slug, task, reward, status } = await request.json();

  const { data, error } = await supabase
    .from("bounties")
    .insert({ creature_slug, task, reward, status })
    .select()
    .single();

  if (error) {
    const code = error.code === "42501" ? 403 : 400;
    return NextResponse.json({ error: error.message }, { status: code });
  }
  return NextResponse.json(data, { status: 201 });
}