// Name: Christian | Date: 2026-12-07
// Description: REST API for the creatures collection.
// Input: GET needs nothing; POST needs a JSON body with slug, name, rank, origin, description, image.
// Processing: reads or inserts rows in the Supabase creatures table as the logged-in user;
// database security rules allow only admins to insert.
// Output: JSON (the list, or the new creature with status 201, or an error).
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("creatures").select("*").order("name");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { slug, name, rank, origin, description, image } = await request.json();

  const { data, error } = await supabase
    .from("creatures")
    .insert({ slug, name, rank, origin, description, image })
    .select()
    .single();

  if (error) {
    const status = error.code === "42501" ? 403 : 400; // 42501 = blocked by security rules
    return NextResponse.json({ error: error.message }, { status });
  }
  return NextResponse.json(data, { status: 201 });
}