import { cn } from "@/lib/utils";
import type { Photo as PhotoType } from "@/types";
import { Photo } from "./Photo";

/**
 * Scrapbook building blocks: washi tape, polaroids, sticky notes, doodles.
 * All purely presentational (server-safe).
 */

const tapeColors = {
  rose: "bg-tape-rose/80",
  sage: "bg-tape-sage/80",
  mustard: "bg-tape-mustard/80",
  sky: "bg-tape-sky/80",
} as const;
export type TapeColor = keyof typeof tapeColors;

export function Tape({ color = "rose", className }: { color?: TapeColor; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute z-10 block h-6 w-24 shadow-[0_1px_2px_rgb(0_0_0/0.12)] mix-blend-multiply",
        "[mask-image:linear-gradient(90deg,transparent_0,black_3px,black_calc(100%-3px),transparent_100%)]",
        "bg-[repeating-linear-gradient(90deg,transparent_0_6px,rgb(255_255_255/0.18)_6px_8px)]",
        tapeColors[color],
        className,
      )}
    />
  );
}

/** Polaroid-style print with a handwritten caption on the thick bottom edge. */
export function Polaroid({
  photo,
  caption,
  sizes,
  eager,
  rotate = 0,
  tape,
  className,
  captionClassName,
}: {
  photo: PhotoType;
  caption?: React.ReactNode;
  sizes: string;
  eager?: boolean;
  rotate?: number;
  tape?: TapeColor | false;
  className?: string;
  captionClassName?: string;
}) {
  return (
    <figure
      className={cn("paper relative p-2.5 pb-3 shadow-photo sm:p-3", className)}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      {tape !== false && <Tape color={tape ?? "rose"} className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />}
      <Photo photo={photo} sizes={sizes} eager={eager} />
      {caption && (
        <figcaption className={cn("mt-2 min-h-[1.6rem] px-1 text-center font-hand text-[1.35rem] leading-tight text-ink", captionClassName)}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Sticky note. */
export function Note({
  children,
  className,
  rotate = -1.5,
  color = "bg-note",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  color?: string;
}) {
  return (
    <div className={cn("relative p-5 shadow-note", color, className)} style={{ transform: `rotate(${rotate}deg)` }}>
      <span aria-hidden className="absolute inset-x-0 top-0 h-6 bg-black/[0.035]" />
      {children}
    </div>
  );
}

/** Hand-drawn scribble underline. */
export function Scribble({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className={cn("h-3 w-full text-pen", className)} fill="none">
      <path d="M3 13c40-6 90-9 140-8s110 4 154 1M12 17c60-5 130-6 200-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 36" className={cn("h-6 w-6 text-pen", className)} fill="none">
      <path d="M20 33C9 25 3 18 4 11c1-6 8-9 13-5 2 1 3 3 3 5 1-3 3-6 7-7 6-1 10 3 9 9-1 8-8 14-16 20Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 80 60" className={cn("h-12 w-16 text-ink", className)} fill="none">
      <path d="M6 8c20 2 44 10 56 34M50 38l13 6 3-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Star({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={cn("h-5 w-5 text-pen", className)} fill="none">
      <path d="M20 4l4 11 12 1-9 8 3 12-10-7-10 7 3-12-9-8 12-1Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
