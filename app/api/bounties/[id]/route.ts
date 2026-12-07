// Name: Christian | Date: 2026-12-07
// Description: REST API for a single bounty, identified by its numeric id.
// Input: the id in the URL; PUT also needs a JSON body with the fields to change.
// Processing: reads, updates or deletes one row in the bounties table as the logged-in user;
// security rules allow only admins to update or delete.
// Output: JSON (the bounty, or a confirmation, or an error with 400/403/404 status).
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const id = Number((await params).id);
  if (Number.isNaN(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const supabase = await createClient();
  const { data, error } = await supabase.from("bounties").select("*").eq("id", id).maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Bounty not found" }, { status: 404 });
  return NextResponse.json(data);
}

export async function PUT(request: Request, { params }: Context) {
  const id = Number((await params).id);
  if (Number.isNaN(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const supabase = await createClient();
  const { creature_slug, task, reward, status } = await request.json();

  const { data, error } = await supabase
    .from("bounties")
    .update({ creature_slug, task, reward, status })
    .eq("id", id)
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  if (data.length === 0) {
    return NextResponse.json({ error: "Not found, or admin access required" }, { status: 403 });
  }
  return NextResponse.json(data[0]);
}

export async function DELETE(_request: Request, { params }: Context) {
  const id = Number((await params).id);
  if (Number.isNaN(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const supabase = await createClient();
  const { data, error } = await supabase.from("bounties").delete().eq("id", id).select();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  if (data.length === 0) {
    return NextResponse.json({ error: "Not found, or admin access required" }, { status: 403 });
  }
  return NextResponse.json({ deleted: id });
}