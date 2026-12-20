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
  { id: "invitation", label: "Invitation" },
  { id: "art-of-being", label: "The Art of Her" },
  { id: "gallery", label: "Gallery" },
  { id: "contradictions", label: "Contradictions" },
  { id: "others", label: "Others" },
  { id: "possibilities", label: "Possibilities" },
  { id: "letter", label: "Letter" },
  { id: "finale", label: "Finale" },
] as const;

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
