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
        animate={{ y: visible || open ? 0 : -80, opacity: visible || open ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        aria-hidden={!visible && !open}
        inert={!visible && !open}
      >
        <nav aria-label="Sections" className="flex items-center justify-between border-b border-ink bg-ivory/95 px-3 py-1.5 backdrop-blur-sm sm:px-6">
          <button
            onClick={() => go("invitation")}
            className="px-1 py-1 font-masthead text-2xl leading-none text-ink"
          >
            <span aria-hidden>{profile.frontPage.masthead}</span>
            <span className="sr-only">Back to the front page</span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <button
                  onClick={() => go(s.id)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "px-2.5 py-2 text-[0.68rem] font-bold tracking-[0.14em] uppercase transition-colors xl:px-3",
                    active === s.id ? "text-wine underline decoration-2 underline-offset-[6px]" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {s.short}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-11 w-11 place-items-center text-ink lg:hidden"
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
            <p className="kicker mb-4 border-t-4 border-ink pt-2 text-ink">In this edition</p>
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
                    className="flex w-full items-baseline gap-4 border-b border-ink/15 py-2.5 text-left"
                  >
                    <span className={cn("flex-1 font-display text-[1.7rem] font-bold", active === s.id ? "text-wine" : "text-ink")}>{s.label}</span>
                    <span className="kicker text-ink-soft">p. {i + 1}</span>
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
