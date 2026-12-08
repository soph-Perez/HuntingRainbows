// Circular avatar with a double pink ring

import FallbackImage from "./FallbackImage";
import { currentHunter } from "@/lib/data";

export default function Avatar({ size = 52 }: { size?: number }) {
  return (
    <div
      className="relative mx-auto overflow-hidden rounded-full border-2 border-berry/60 bg-blush-deep ring-4 ring-white"
      style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}
    >
      <FallbackImage
        src={currentHunter.avatar}
        alt={`${currentHunter.name} avatar`}
        fallback="🍓"
        sizes={`${size}px`}
      />
    </div>
  );
}
