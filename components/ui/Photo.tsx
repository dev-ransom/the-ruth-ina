"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";
import type { Photo as PhotoType, PhotoShape } from "@/types";
import { cn } from "@/lib/utils";

const aspect: Record<PhotoShape, string> = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[2/3]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

interface Props {
  photo: PhotoType;
  sizes: string;
  className?: string;
  /** "shape" reserves space from photo.shape; "fill" fills a sized parent. */
  fit?: "shape" | "fill";
  objectFit?: "cover" | "contain";
  eager?: boolean;
  /** Hide the placeholder's text label (for tiny thumbnails). */
  quietPlaceholder?: boolean;
}

/**
 * Image with a reserved aspect ratio, lazy loading via next/image,
 * a soft loading shimmer and an elegant, clearly labelled placeholder
 * when no photo has been supplied (or the file fails to load).
 */
export function Photo({
  photo,
  sizes,
  className,
  fit = "shape",
  objectFit = "cover",
  eager,
  quietPlaceholder,
}: Props) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showPlaceholder = !photo.src || failed;

  return (
    <div
      className={cn(
        "overflow-hidden bg-blush",
        fit === "shape" ? cn("relative", aspect[photo.shape]) : "absolute inset-0",
        className,
      )}
    >
      {showPlaceholder ? (
        <Placeholder label={photo.placeholderLabel} failed={failed} quiet={quietPlaceholder} alt={photo.alt} />
      ) : (
        <>
          {!loaded && <div aria-hidden className="absolute inset-0 animate-pulse bg-gradient-to-br from-blush to-ivory" />}
          <Image
            src={photo.src!}
            alt={photo.alt}
            fill
            sizes={sizes}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={cn(
              "transition-opacity duration-700",
              objectFit === "cover" ? "object-cover" : "object-contain",
              loaded ? "opacity-100" : "opacity-0",
            )}
          />
        </>
      )}
    </div>
  );
}

function Placeholder({
  label,
  failed,
  quiet,
  alt,
}: {
  label?: string;
  failed: boolean;
  quiet?: boolean;
  alt: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${alt} (photo placeholder)`}
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_30%_20%,#fffaf6_0%,#f4e5e5_55%,#ead2d4_100%)] p-4 text-center"
    >
      <svg
        aria-hidden
        viewBox="0 0 120 120"
        className="absolute -right-6 -bottom-6 h-2/3 max-h-56 text-rose/50"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      >
        <path d="M60 118C58 92 52 70 34 52" />
        <path d="M44 62c-14-2-22-12-24-24 12 0 22 8 24 24Z" />
        <path d="M52 78c-2-14 4-26 16-32 2 12-4 24-16 32Z" />
        <path d="M34 52c-4-10-2-20 6-26 4 10 2 20-6 26Z" />
        <circle cx="34" cy="24" r="6" />
        <circle cx="34" cy="24" r="2" />
      </svg>
      <ImageIcon aria-hidden className="relative h-5 w-5 text-wine/50" strokeWidth={1.25} />
      {!quiet && (
        <p className="relative font-serif text-sm italic leading-snug text-wine/80">
          {failed ? "Photo couldn't load" : "Photo to come"}
          {label && (
            <span className="mt-1 block font-sans text-[0.62rem] not-italic tracking-[0.14em] text-ink-soft uppercase">
              {label}
            </span>
          )}
        </p>
      )}
    </div>
  );
}
