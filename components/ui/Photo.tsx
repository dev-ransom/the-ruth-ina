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
        "overflow-hidden bg-paper-dark",
        fit === "shape" ? cn("relative", aspect[photo.shape]) : "absolute inset-0",
        className,
      )}
    >
      {showPlaceholder ? (
        <Placeholder label={photo.placeholderLabel} failed={failed} quiet={quietPlaceholder} alt={photo.alt} />
      ) : (
        <>
          {!loaded && <div aria-hidden className="absolute inset-0 animate-pulse bg-paper-dark" />}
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
      className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[linear-gradient(160deg,#e9e2d6_0%,#d9cfbf_100%)] p-3 text-center"
    >
      <span aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_25%,rgb(255_255_255/0.5),transparent_60%)]" />
      <ImageIcon aria-hidden className="relative h-5 w-5 text-ink/45" strokeWidth={1.25} />
      {!quiet && (
        <p className="relative font-type text-[0.7rem] leading-snug text-ink/70">
          {failed ? "photo couldn't load" : "photo to come"}
          {label && <span className="mt-0.5 block text-ink/50">{label}</span>}
        </p>
      )}
    </div>
  );
}
