// Name: Christian | Date: 2026-12-07
// Description: REST API for a single creature, identified by its slug.
// Input: the slug in the URL; PUT also needs a JSON body with the fields to change.
// Processing: reads, updates or deletes one row in the creatures table as the logged-in user;
// security rules allow only admins to update or delete.
// Output: JSON (the creature, or a confirmation, or an error with 403/404 status).
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type Context = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data, error } = await supabase.from("creatures").select("*").eq("slug", slug).maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Creature not found" }, { status: 404 });
  return NextResponse.json(data);
}

export async function PUT(request: Request, { params }: Context) {
  const { slug } = await params;
  const supabase = await createClient();
  const { name, rank, origin, description, image } = await request.json();

  const { data, error } = await supabase
    .from("creatures")
    .update({ name, rank, origin, description, image })
    .eq("slug", slug)
    .select();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  if (data.length === 0) {
    return NextResponse.json({ error: "Not found, or admin access required" }, { status: 403 });
  }
  return NextResponse.json(data[0]);
}

export async function DELETE(_request: Request, { params }: Context) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase.from("creatures").delete().eq("slug", slug).select();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  if (data.length === 0) {
    return NextResponse.json({ error: "Not found, or admin access required" }, { status: 403 });
  }
  return NextResponse.json({ deleted: slug });
}