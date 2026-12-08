"use client";

// Name: Hajira | Date: 2026-12-08
// Description: Table of the logged-in hunter's hunt submissions. Input: none, it uses the login session. Processing: sends a GET request to /api/hunt-logs when the page loads and
// stores the returned submissions in state. Output: a table with date, bounty task, reward and status (Pending, Approved or Rejected).


import { useEffect, useState } from "react";

type HuntLog = {
  id: number;
  date: string | null;
  status: string;
  bounty_id: number;
  creature_slug: string;
  bounties: { task: string; reward: number } | null;
};

export default function MyHunts() {
  const [logs, setLogs] = useState<HuntLog[]>([]);
  const [loading, setLoading] = useState(true);

  // Load this user's submissions once when the page opens
  useEffect(() => {
    fetch("/api/hunt-logs")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setLogs(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-[11px]">Loading...</p>;
  if (logs.length === 0) return <p className="text-[11px]">No hunts submitted yet.</p>;

  return (
    <table className="table-hr">
      <thead>
        <tr>
          <th>Date</th>
          <th>Bounty</th>
          <th>Reward</th>
          <th className="text-right!">Status</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log) => (
          <tr key={log.id}>
            <td className="font-mono text-muted">
              {log.date ? new Date(log.date).toLocaleDateString() : "-"}
            </td>
            <td className="font-bold">{log.bounties?.task ?? `Bounty #${log.bounty_id}`}</td>
            <td className="text-berry">{log.bounties?.reward ?? "-"}</td>
            <td className="text-right">
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
                  log.status === "Approved"
                    ? "bg-leaf"
                    : log.status === "Rejected"
                    ? "bg-red-500"
                    : "bg-gray-400"
                }`}
              >
                {log.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
