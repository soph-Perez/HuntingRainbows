// Name: Christian | Date: 2026-12-07
// Description: REST API to review or remove one hunt submission (admin only).
// Input: the id in the URL; PUT needs a JSON body with status "Approved" or "Rejected".
// Processing: PUT calls the approve_hunt or reject_hunt database function, which checks the user
// is an admin, then pays the reward and updates counts; DELETE removes the submission (admin only).
// Output: JSON (the new status, a confirmation, or an error with 400/403 status).
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Context) {
  const id = Number((await params).id);
  const { status } = await request.json();
  if (Number.isNaN(id) || (status !== "Approved" && status !== "Rejected")) {
    return NextResponse.json({ error: 'Valid id and status "Approved" or "Rejected" required' }, { status: 400 });
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc(status === "Approved" ? "approve_hunt" : "reject_hunt", { p_log_id: id });
  if (error) {
    const code = error.message.includes("Admins only") ? 403 : 400;
    return NextResponse.json({ error: error.message }, { status: code });
  }
  return NextResponse.json({ id, status });
}

export async function DELETE(_request: Request, { params }: Context) {
  const id = Number((await params).id);
  if (Number.isNaN(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const supabase = await createClient();
  const { data, error } = await supabase.from("hunt_logs").delete().eq("id", id).select();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  if (data.length === 0) return NextResponse.json({ error: "Not found, or admin access required" }, { status: 403 });
  return NextResponse.json({ deleted: id });
}