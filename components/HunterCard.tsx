// Small profile summary at the top of the sidebar

import Avatar from "./Avatar";
import { currentHunter } from "@/lib/data";
import { formatG } from "@/lib/format";

export default function HunterCard() {
  const h = currentHunter;
  return (
    <section className="panel p-4 text-center">
      <Avatar size={52} />
      <p className="mt-2 font-display text-base text-berry">{h.name}</p>
      <span className="mt-1 inline-block rounded-full bg-sky px-2 py-0.5 text-[10px] font-bold text-sky-ink">
        {h.title}
      </span>
      <div className="mt-3 grid grid-cols-2 border-t border-petal pt-2 text-[10px]">
        <div>
          <p className="font-bold">Balance</p>
          <p className="font-mono text-muted">{formatG(h.balance)}</p>
        </div>
        <div>
          <p className="font-bold">Hunts</p>
          <p className="font-mono text-muted">{h.hunts}</p>
        </div>
      </div>
    </section>
  );
}
