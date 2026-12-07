// Name: Christian | Date: 2026-12-07
// Description: Main navigation bar with page links and a Log In / Log Out button.
// Input: the current page path and the Supabase login state.
// Processing: highlights the active link, listens to Supabase auth changes, and
// shows Log In when logged out or a Log Out button when logged in.
// Output: the navigation bar.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { logout } from "@/app/actions";

const links = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/creatures", label: "Creatures", icon: "✿" },
  { href: "/bounties", label: "Bounties", icon: "▤" },
  { href: "/leaderboard", label: "Leaderboard", icon: "♛" },
  { href: "/profile", label: "My Hunter Profile", icon: "♟" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null); // null = still checking

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setLoggedIn(!!data.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) =>
      setLoggedIn(!!session)
    );
    return () => subscription.unsubscribe();
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="gingham rounded-2xl border border-petal px-3 py-2">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {links.map((link) => {
          const active = isActive(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`pill ${active ? "pill-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {active && <span className="mr-1">{link.icon}</span>}
                {link.label}
              </Link>
            </li>
          );
        })}
        {loggedIn === false && (
          <li>
            <Link
              href="/login"
              className={`pill border-berry/40 text-berry ${isActive("/login") ? "pill-active" : ""}`}
            >
              Log In
            </Link>
          </li>
        )}
        {loggedIn === true && (
          <li>
            <form action={logout}>
              <button type="submit" className="pill border-berry/40 text-berry">
                Log Out
              </button>
            </form>
          </li>
        )}
      </ul>
    </nav>
  );
}