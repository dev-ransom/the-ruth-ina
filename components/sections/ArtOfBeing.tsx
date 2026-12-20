"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { qualities } from "@/data/qualities";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Section 2: a newspaper profile. Nine findings; select one to read the full report. */
export function ArtOfBeing() {
  const [active, setActive] = useState(0);
  const current = qualities[active];

  return (
    <section id="art-of-being" aria-labelledby="art-title" className="relative scroll-mt-16 px-4 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="art-title"
          index="Page 2"
          eyebrow="The profile"
          title="The Art of Being RuthIna"
          intro="After years of close observation, our correspondent files nine findings. Each one has been checked twice."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <ol className="border-t-[3px] border-double border-ink">
            {qualities.map((q, i) => {
              const isActive = i === active;
              return (
                <li key={q.id} className="border-b border-ink/20">
                  <button
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`quality-${q.id}`}
                    className="group flex w-full items-baseline gap-4 py-3.5 text-left sm:gap-5"
                  >
                    <span className={cn("w-8 font-display text-2xl font-black tabular-nums", isActive ? "text-wine" : "text-ink/35")}>
                      {i + 1}.
                    </span>
                    <span className={cn("flex-1 font-display text-2xl font-bold transition-colors sm:text-[1.7rem]", isActive ? "text-wine" : "text-ink group-hover:text-wine")}>
                      {q.title}
                    </span>
                    <Plus aria-hidden className={cn("h-4 w-4 shrink-0 self-center transition-transform", isActive ? "rotate-45 text-wine" : "text-ink/40")} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        id={`quality-${q.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="pb-5 pl-12">
                          <p className="font-serif text-xl leading-snug text-ink italic">“{q.epigraph}”</p>
                          <p className="mt-2 font-serif text-[1.05rem] leading-relaxed text-ink-soft">{q.note}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-24" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.article
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="border-t-[3px] border-double border-ink pt-6"
                >
                  <p className="kicker text-wine">Finding no. {active + 1} of {qualities.length}</p>
                  <h3 className="mt-2 font-display text-5xl leading-none font-black text-ink">{current.title}</h3>
                  <blockquote className="my-7 border-y border-ink py-6 font-display text-[2.1rem] leading-[1.15] text-ink italic">
                    “{current.epigraph}”
                  </blockquote>
                  <p className="dropcap font-serif text-[1.15rem] leading-relaxed text-ink">{current.note}</p>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <Reveal className="mt-16 border-y-4 border-ink py-6 text-center lg:mt-20">
          <p className="mx-auto max-w-3xl font-display text-2xl leading-snug text-ink italic sm:text-3xl">
            “A generous heart, a cool head, and a personality that could never be mass-produced.”
          </p>
          <p className="kicker mt-3 text-ink-soft">— The editors</p>
        </Reveal>
      </div>
    </section>
  );
}
