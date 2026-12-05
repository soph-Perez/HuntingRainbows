// Sidebar with the hunter card, nav menu, and page-specific sections depending on the current route

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import HunterCard from "./HunterCard";
import { notices } from "@/lib/data";

const guildMenu = [
  { href: "/creatures", label: "Creature Atlas" },
  { href: "/bounties", label: "Bounty Board" },
  { href: "/profile", label: "Submit Hunt Proof" }, // TODO: no page yet
  { href: "#", label: "Hunter F.A.Q." }, // TODO: no page yet
];

const quickLinks = ["Habitat Pins", "Rank Guide", "Past Bounties"];

export default function Sidebar() {
  const pathname = usePathname();

  const isBounties = pathname.startsWith("/bounties");
  const isCompact =
    pathname.startsWith("/leaderboard") || pathname.startsWith("/profile");
  const showExtras = !isBounties && !isCompact; 

  return (
    <aside className="space-y-3">
      <HunterCard />

      {/* Guild Menu */}
      <section className="gingham rounded-2xl border border-petal p-3">
        <h2 className="mx-auto mb-2 w-fit rounded-full border border-petal bg-white px-6 py-0.5 font-display text-sm text-berry">
          Guild Menu
        </h2>
        <ul className="space-y-1.5">
          {guildMenu.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-ink hover:bg-blush"
              >
                {item.label}
                <span className="text-berry">›</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {showExtras && (
        <section className="card-dashed p-3">
          <h2 className="mb-2 font-display text-sm text-sky-ink">Quick Links</h2>
          <div className="flex flex-wrap gap-1.5">
            {quickLinks.map((q) => (
              <span
                key={q}
                className="rounded-full border border-petal bg-blush px-2 py-0.5 text-[10px] font-semibold text-berry"
              >
                {q}
              </span>
            ))}
          </div>
        </section>
      )}

      {!isCompact && (
        <section className="panel p-3">
          <h2 className="mb-1 flex items-center justify-between font-display text-sm text-berry">
            Notices &amp; Updates
            <span className="h-2 w-2 rounded-full bg-berry" aria-hidden />
          </h2>
          <p className="text-[11px] leading-snug text-ink">
            {isBounties ? notices.bounties : notices.default}
          </p>
        </section>
      )}

      {showExtras && (
        <section className="flex items-center gap-2 rounded-2xl border border-petal bg-white p-3 text-[11px]">
          <span className="grid h-4 w-4 place-items-center rounded-full border border-ink text-[9px]">
            ?
          </span>
          <div>
            <p className="font-bold">Help &amp; Support</p>
            <p className="text-berry">Ask Guild Desk</p>
          </div>
        </section>
      )}
    </aside>
  );
}
