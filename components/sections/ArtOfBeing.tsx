"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { qualities } from "@/data/qualities";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Abstract "artworks" for each wall plate: soft arches and orbs in the palette. */
const plates = [
  ["#d9a6ad", "#f4e5e5", "#804b59"],
  ["#c9ad85", "#fff9f5", "#d9a6ad"],
  ["#804b59", "#f4e5e5", "#c9ad85"],
  ["#f4e5e5", "#d9a6ad", "#5e3441"],
  ["#c9ad85", "#804b59", "#f4e5e5"],
  ["#fff9f5", "#c9ad85", "#804b59"],
  ["#d9a6ad", "#c9ad85", "#fff9f5"],
  ["#5e3441", "#d9a6ad", "#f4e5e5"],
  ["#f4e5e5", "#804b59", "#c9ad85"],
];

function Plate({ index }: { index: number }) {
  const [a, b, c] = plates[index % plates.length];
  const variant = index % 3;
  return (
    <svg viewBox="0 0 300 380" className="h-full w-full" aria-hidden>
      <rect width="300" height="380" fill={b} />
      {variant === 0 && (
        <>
          <path d="M60 380V170a90 90 0 0 1 180 0v210Z" fill={a} />
          <circle cx="150" cy="120" r="34" fill={c} opacity="0.85" />
        </>
      )}
      {variant === 1 && (
        <>
          <circle cx="110" cy="160" r="90" fill={a} opacity="0.9" />
          <circle cx="190" cy="230" r="80" fill={c} opacity="0.55" />
          <path d="M0 330h300v50H0Z" fill={a} opacity="0.4" />
        </>
      )}
      {variant === 2 && (
        <>
          <path d="M0 380C60 260 120 300 150 200S260 90 300 60v320Z" fill={a} />
          <path d="M150 40a30 30 0 1 1 0 60 30 30 0 0 1 0-60Z" fill={c} />
          <path d="M0 380c80-60 180-40 300-110v110Z" fill={c} opacity="0.35" />
        </>
      )}
    </svg>
  );
}

export function ArtOfBeing() {
  const [active, setActive] = useState(0);
  const current = qualities[active];

  return (
    <section id="art-of-being" aria-labelledby="art-title" className="relative scroll-mt-20 px-5 py-24 outline-none sm:px-8 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="art-title"
          index="I."
          eyebrow="An exhibition in nine parts"
          title={<>The Art of Being <em className="text-wine">RuthIna</em></>}
          intro="Every exhibition needs a subject worth studying. Select a piece to read its wall label."
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Index of works */}
          <ol className="border-t border-champagne/40">
            {qualities.map((q, i) => {
              const isActive = i === active;
              return (
                <li key={q.id} className="border-b border-champagne/40">
                  <button
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`quality-${q.id}`}
                    className="group flex w-full items-center gap-4 py-4 text-left sm:gap-6 sm:py-5"
                  >
                    <span className={cn("w-8 font-serif text-sm italic transition-colors", isActive ? "text-wine" : "text-champagne")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "flex-1 font-serif text-2xl font-light transition-all duration-500 sm:text-3xl",
                        isActive ? "translate-x-1 text-wine italic" : "text-ink group-hover:text-wine",
                      )}
                    >
                      {q.title}
                    </span>
                    <Plus
                      aria-hidden
                      className={cn("h-4 w-4 shrink-0 transition-transform duration-500", isActive ? "rotate-45 text-wine" : "text-champagne")}
                    />
                  </button>

                  {/* Mobile: label reveals inline */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`quality-${q.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="flex gap-4 pb-6 pl-12">
                          <div className="w-20 shrink-0 overflow-hidden rounded-t-full shadow-soft">
                            <div className="aspect-[3/4]">
                              <Plate index={i} />
                            </div>
                          </div>
                          <div>
                            <p className="font-serif text-lg leading-snug text-wine italic">“{q.epigraph}”</p>
                            <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">{q.note}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* Desktop: the featured work on the wall */}
          <div className="hidden lg:block">
            <div className="sticky top-28" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-[13rem_1fr] items-end gap-10"
                >
                  <div className="relative">
                    <div aria-hidden className="absolute -inset-3 border border-champagne/50" />
                    <div className="aspect-[3/4] overflow-hidden bg-blush shadow-lift">
                      <Plate index={active} />
                    </div>
                  </div>
                  <figcaption className="paper border border-champagne/30 p-6 shadow-soft">
                    <p className="eyebrow text-champagne">Plate {String(active + 1).padStart(2, "0")} / 09</p>
                    <p className="mt-3 font-serif text-3xl leading-tight text-ink">{current.title}</p>
                    <p className="mt-1 text-xs tracking-wide text-ink-soft">RuthIna · lifelong work in progress</p>
                    <div className="hairline my-4" />
                    <p className="font-serif text-xl leading-snug text-wine italic">“{current.epigraph}”</p>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{current.note}</p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <Reveal className="mt-16 text-center lg:mt-24">
          <p className="mx-auto max-w-2xl font-serif text-2xl leading-snug font-light text-ink italic sm:text-3xl">
            A generous heart, a cool head, and a personality that could never be mass-produced.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
