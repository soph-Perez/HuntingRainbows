// Rainbow title bar + banner art + site title

import FallbackImage from "./FallbackImage";
import { activeBountyCount } from "@/lib/data";
import { Suspense } from "react";
import AuthStatus from "./AuthStatus";

export default function SiteHeader() {
  return (
    <header className="space-y-3">
      <div className="rainbow-bar rounded-full px-4 py-1 text-[11px] font-extrabold tracking-wide text-ink">
        HUNTING RAINBOWS
      </div>

      <div className="overflow-hidden rounded-2xl border border-dashed border-petal bg-white">
        <div className="relative aspect-5/1 w-full bg-blush-deep">
          <FallbackImage
            src="/images/banner.png"
            alt="Pastel rainbow valley with cottages and clouds"
            fallback="🌈"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-2 px-5 py-4">
          <div>
            <h1 className="heading text-3xl tracking-wide">HUNTING RAINBOWS</h1>
            <p className="mt-1 text-xs font-semibold text-ink">
              Mythical Creature Field Guide, Habitat Atlas &amp; Cozy Bounty
              Board
            </p>
          </div>
          <span className="rounded-full border border-petal bg-blush px-3 py-0.5 text-[10px] font-semibold text-berry">
            ✧ {activeBountyCount} Active Bounties
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Suspense fallback={null}>
            <AuthStatus />
          </Suspense>
          <span className="rounded-full ...">
            ✧ {activeBountyCount} Active Bounties
          </span>
        </div>
      </div>
    </header>
  );
}
