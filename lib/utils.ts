/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Smoothly scroll to a section by id, respecting reduced-motion preferences. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  // Move focus for keyboard and screen-reader users without a second jump.
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

export const sections = [
  { id: "invitation", label: "Cover", short: "Cover" },
  { id: "art-of-being", label: "The art of her", short: "Her" },
  { id: "gallery", label: "Photo album", short: "Photos" },
  { id: "contradictions", label: "Case files", short: "Case files" },
  { id: "others", label: "Love notes", short: "Notes" },
  { id: "possibilities", label: "Wishes & prayers", short: "Wishes" },
  { id: "letter", label: "My letter", short: "Letter" },
  { id: "finale", label: "Make a wish", short: "Cake" },
] as const;

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
