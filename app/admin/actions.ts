// Name: Christian | Date: 2026-12-07
// Description: Server actions for the admin review page.
// Input: a form containing the id of a pending hunt submission.
// Processing: calls the approve_hunt or reject_hunt database function as the logged-in user;
// the function checks the user is an admin, then updates the submission, the hunter's
// balance and the hunt count.
// Output: refreshes the /admin page, or throws an error if the call is refused.
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function approveHunt(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.rpc("approve_hunt", { p_log_id: Number(formData.get("id")) });
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}

export async function rejectHunt(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.rpc("reject_hunt", { p_log_id: Number(formData.get("id")) });
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}