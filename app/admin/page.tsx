// Name: Christian | Date: 2026-12-07
// Description: Admin-only page listing pending hunt submissions for review.
// Input: pending rows from the hunt_logs table, joined with hunter names and bounty details.
// Processing: loads pending submissions as the logged-in admin and shows Approve and Reject
// buttons that call the server actions.
// Output: a table of pending hunts; access is restricted to admins by proxy.ts.
import type { Metadata } from "next";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { approveHunt, rejectHunt } from "./actions";

export const metadata: Metadata = { title: "Admin Review" };

type PendingHunt = {
  id: number;
  date: string;
  proof: string;
  profiles: { name: string } | null;
  bounties: { task: string; reward: number } | null;
};

export default function AdminPage() {
  return (
    <section className="space-y-3">
      <h2 className="heading text-2xl">Pending Hunt Submissions</h2>
      <Suspense fallback={<p className="text-xs text-muted">Loading submissions...</p>}>
        <PendingHunts />
      </Suspense>
    </section>
  );
}

async function PendingHunts() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("hunt_logs")
    .select("id, date, proof, profiles(name), bounties(task, reward)")
    .eq("status", "Pending")
    .order("date");

  if (error) return <p className="text-xs text-red-600">Could not load: {error.message}</p>;

  const hunts = (data ?? []) as unknown as PendingHunt[];
  if (hunts.length === 0) return <p className="text-xs text-muted">No pending submissions.</p>;

  return (
    <table className="table-hr">
      <thead>
        <tr>
          <th>Date</th>
          <th>Hunter</th>
          <th>Bounty</th>
          <th>Reward</th>
          <th>Proof</th>
          <th>Review</th>
        </tr>
      </thead>
      <tbody>
        {hunts.map((h) => (
          <tr key={h.id}>
            <td className="font-mono">{h.date}</td>
            <td className="font-bold">{h.profiles?.name}</td>
            <td>{h.bounties?.task}</td>
            <td className="font-mono">{h.bounties?.reward}</td>
            <td className="max-w-48 truncate">{h.proof}</td>
            <td>
              <div className="flex gap-2">
                <form action={approveHunt}>
                  <input type="hidden" name="id" value={h.id} />
                  <button type="submit" className="pill pill-active">Approve</button>
                </form>
                <form action={rejectHunt}>
                  <input type="hidden" name="id" value={h.id} />
                  <button type="submit" className="pill">Reject</button>
                </form>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}