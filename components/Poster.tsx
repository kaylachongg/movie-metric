"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { src: string | null; title: string; sizes: string };

/** Fills its parent, which must be positioned and have a set shape. */
export function Poster({ src, title, sizes }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-raised p-1 text-center text-xs text-muted">
        No poster
      </span>
    );
  }

  // OMDb posters are already small, so they are served as they are.
  return (
    <Image
      src={src}
      alt={`${title} poster`}
      fill
      sizes={sizes}
      unoptimized
      onError={() => setFailed(true)}
      className="object-cover"
    />
  );
}
