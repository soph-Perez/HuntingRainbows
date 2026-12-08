"use client";

// Name: Hajira | Date: 2026-12-08
// Description: Hunt submission form where a hunter submits proof for a bounty.
// Input: the hunter picks one of their accepted bounties and types a link or description as proof.
// Processing: loads all bounties and the user's accepted ones, keeps only the accepted ones for the dropdown, then sends a POST request to /api/hunt-logs.
// Output: a success or error message. The new hunt starts as Pending until an admin approves it.


import { useEffect, useState } from "react";

type Bounty = { id: number; task: string; reward: number };

export default function SubmitHuntPage() {
  const [bounties, setBounties] = useState<Bounty[]>([]);
  const [bountyId, setBountyId] = useState("");
  const [proof, setProof] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  // Load all bounties and the accepted ones, then keep only the accepted bounties
  useEffect(() => {
    async function load() {
      try {
        const [allRes, accRes] = await Promise.all([
          fetch("/api/bounties"),
          fetch("/api/accepted-bounties"),
        ]);
        if (accRes.status === 401) {
          setMessage("Please log in to submit a hunt.");
          return;
        }
        if (!allRes.ok || !accRes.ok) {
          setMessage("Could not load your bounties.");
          return;
        }
        const all = await allRes.json();
        const acc = await accRes.json();
        console.log("bounties:", all, "accepted:", acc); // check the shapes here
        const ids = acc.map((x: number | { bounty_id: number }) =>
          typeof x === "number" ? x : x.bounty_id
        );
        setBounties(all.filter((b: Bounty) => ids.includes(b.id)));
      } catch {
        setMessage("Network error. Try again.");
      }
    }
    load();
  }, []);

  // Send the submission to the API
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    if (!bountyId || !proof.trim()) {
      setMessage("Pick a bounty and add your proof.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/hunt-logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bounty_id: Number(bountyId), proof: proof.trim() }),
      });
      if (res.ok) {
        setMessage("Submitted! An admin will review your hunt.");
        setProof("");
        setBountyId("");
      } else if (res.status === 401) {
        setMessage("Please log in first.");
      } else if (res.status === 403) {
        setMessage("You must accept this bounty first.");
      } else {
        setMessage("Something went wrong. Try again.");
      }
    } catch {
      setMessage("Network error. Try again.");
    }
    setSending(false);
  }

  return (
    <div className="space-y-4">
      <section className="panel p-4">
        <h2 className="heading text-2xl">Submit a Hunt</h2>
        <p className="text-[11px] text-ink">
          Submit proof for a bounty you accepted. An admin will review it before your reward is paid.
        </p>

        <form onSubmit={handleSubmit} className="mt-3 space-y-3">
          <label className="block">
            <span className="field-label">Accepted Bounty</span>
            <select className="field" value={bountyId} onChange={(e) => setBountyId(e.target.value)}>
              <option value="">Select an accepted bounty...</option>
              {bounties.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.task} (Reward: {b.reward})
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="field-label">Proof</span>
            <textarea
              className="field"
              rows={4}
              placeholder="    Paste a link or describe your proof..."
              value={proof}
              onChange={(e) => setProof(e.target.value)}
            />
          </label>

          <button type="submit" className="btn-primary py-2" disabled={sending}>
            {sending ? "Submitting..." : "Submit Hunt"}
          </button>
          {message && <p className="text-[11px] font-bold text-berry">{message}</p>}
        </form>
      </section>
    </div>
  );
}
