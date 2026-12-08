// Name: Christian | Date: 2026-12-08
// Description: Circular avatar with a double pink ring.
// Input: an optional size in pixels.
// Processing: shows the default hunter avatar image, or a strawberry emoji if the image fails.
// Output: a round avatar image.
import FallbackImage from "./FallbackImage";

export default function Avatar({ size = 52 }: { size?: number }) {
  return (
    <div
      className="relative mx-auto overflow-hidden rounded-full border-2 border-berry/60 bg-blush-deep ring-4 ring-white"
      style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}
    >
      <FallbackImage
        src="/images/avatar.png"
        alt="Hunter avatar"
        fallback="🍓"
        sizes={`${size}px`}
      />
    </div>
  );
}