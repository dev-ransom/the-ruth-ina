"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn, scrollToSection, sections } from "@/lib/utils";
import { profile } from "@/data/profile";

/** Minimal top navigation. Appears once she has left the invitation. */
export function SiteNav() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string>("invitation");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // Let the sheet close before scrolling so focus lands correctly.
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: visible || open ? 0 : -96, opacity: visible || open ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        aria-hidden={!visible && !open}
        inert={!visible && !open}
      >
        <nav aria-label="Sections" className="mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full border border-champagne/30 bg-ivory/80 px-3 py-2 shadow-soft backdrop-blur-md sm:mx-4 lg:mx-auto mx-3">
          <button
            onClick={() => go("invitation")}
            className="flex items-center gap-2 rounded-full px-2 py-1 font-serif text-lg italic text-wine"
          >
            <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full border border-champagne/60 text-base not-italic">R</span>
            <span className="hidden sm:inline">{profile.name}</span>
            <span className="sr-only sm:hidden">Back to the invitation</span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2 text-[0.7rem] font-semibold tracking-[0.18em] uppercase transition-colors",
                    active === s.id ? "bg-blush text-wine" : "text-ink-soft hover:text-wine",
                  )}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center rounded-full text-wine lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="paper fixed inset-0 z-40 flex flex-col justify-center px-8 lg:hidden"
          >
            <p className="eyebrow mb-6 text-wine">Chapters</p>
            <ol className="space-y-1">
              {sections.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <button
                    onClick={() => go(s.id)}
                    aria-current={active === s.id ? "true" : undefined}
                    className="flex w-full items-baseline gap-4 py-2 text-left"
                  >
                    <span className="w-6 font-serif text-sm italic text-champagne">{String(i + 1).padStart(2, "0")}</span>
                    <span className={cn("font-serif text-3xl font-light", active === s.id ? "text-wine italic" : "text-ink")}>{s.label}</span>
                  </button>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
