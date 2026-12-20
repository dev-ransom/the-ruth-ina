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
  { id: "invitation", label: "Front page", short: "Front" },
  { id: "art-of-being", label: "The profile", short: "Profile" },
  { id: "gallery", label: "Photo desk", short: "Photos" },
  { id: "contradictions", label: "Investigations", short: "Investigations" },
  { id: "others", label: "Letters to the editor", short: "Letters" },
  { id: "possibilities", label: "The forecast", short: "Forecast" },
  { id: "letter", label: "A letter from me", short: "My letter" },
  { id: "finale", label: "Late edition", short: "Late edition" },
] as const;

export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}
