import { cn } from "@/lib/utils";

/** Small hand-drawn botanical divider. Purely decorative. */
export function Flourish({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 24" fill="none" stroke="currentColor" strokeWidth="0.9" className={cn("h-6 w-40 text-champagne", className)}>
      <path d="M2 12h70M128 12h70" strokeLinecap="round" />
      <path d="M100 4c-6 4-6 12 0 16 6-4 6-12 0-16Z" />
      <path d="M86 12c4-5 10-6 14 0-4 6-10 5-14 0ZM114 12c-4-5-10-6-14 0 4 6 10 5 14 0Z" />
      <circle cx="100" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}
