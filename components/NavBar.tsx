// Navbar

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/creatures", label: "Creatures", icon: "✿" },
  { href: "/bounties", label: "Bounties", icon: "▤" },
  { href: "/leaderboard", label: "Leaderboard", icon: "♛" },
  { href: "/profile", label: "My Hunter Profile", icon: "♟" },
];

export default function NavBar() {
  const pathname = usePathname();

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
        <li>
          <Link
            href="/login"
            className={`pill border-berry/40 text-berry ${isActive("/login") ? "pill-active" : ""}`}
          >
            Log In
          </Link>
        </li>
      </ul>
    </nav>
  );
}
