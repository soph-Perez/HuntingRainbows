// Displays an image or a fallback placeholder if the image is missing or fails to load

"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src?: string;
  alt: string;
  fallback?: string; // emoji/text shown when the image can't load
  sizes?: string;
};

export default function FallbackImage({ src, alt, fallback = "✿", sizes }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 grid place-items-center bg-blush-deep text-2xl text-berry/60"
      >
        {fallback}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "300px"}
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}
