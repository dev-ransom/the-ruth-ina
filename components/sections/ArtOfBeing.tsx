"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { qualities } from "@/data/qualities";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Note, Tape, type TapeColor } from "@/components/ui/Scrap";

const tapes: TapeColor[] = ["rose", "sage", "mustard", "sky"];
const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 1.8, -0.8];

/** Section 2: a handwritten list of what makes her her. Tap an item to pin its index card. */
export function ArtOfBeing() {
  const [active, setActive] = useState(0);
  const current = qualities[active];

  return (
    <section id="art-of-being" aria-labelledby="art-title" className="relative scroll-mt-16 px-5 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="art-title"
          index="page 02"
          eyebrow="the art of her"
          title="The Art of Being RuthIna"
          intro="A list I've been keeping for years. Tap any line to read what I really mean."
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          {/* Notebook page */}
          <Reveal className="relative">
            <Tape color="sky" className="-top-3 left-10 -rotate-3" />
            <Tape color="mustard" className="-top-3 right-8 rotate-6" />
            <div className="notebook torn-bottom pt-3 pb-14 shadow-photo" style={{ ["--line" as string]: "3rem", ["--line-offset" as string]: "0.75rem" }}>
              <p className="flex h-12 items-end pb-1 pl-14 font-hand text-2xl text-ink-soft">things that make her, her —</p>
              <ol>
                {qualities.map((q, i) => {
                  const isActive = i === active;
                  return (
                    <li key={q.id}>
                      <button
                        onClick={() => setActive(i)}
                        aria-expanded={isActive}
                        aria-controls={`quality-${q.id}`}
                        className="group flex h-12 w-full items-end gap-3 pr-4 pb-1 pl-3.5 text-left"
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "mb-1 grid h-6 w-6 shrink-0 place-items-center border-2 font-hand text-xl leading-none transition-colors",
                            isActive ? "border-pen text-pen" : "border-ink/40 text-transparent group-hover:border-ink",
                          )}
                        >
                          ✓
                        </span>
                        <span
                          className={cn(
                            "ml-3 truncate font-hand text-[1.9rem] leading-none transition-colors",
                            isActive ? "font-bold text-pen" : "text-ink group-hover:text-pen",
                          )}
                        >
                          {q.title}
                        </span>
                      </button>

                      {/* Mobile: the note unfolds under the line */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            id={`quality-${q.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden lg:hidden"
                          >
                            <div className="py-3 pr-4 pl-14">
                              <Note rotate={-1} className="p-4">
                                <p className="font-hand text-2xl leading-tight text-ink">“{q.epigraph}”</p>
                                <p className="mt-2 font-serif text-[1rem] leading-relaxed text-ink-soft">{q.note}</p>
                              </Note>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>

          {/* Desktop: the pinned index card */}
          <div className="hidden lg:block">
            <div className="sticky top-28 pt-6" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.article
                  key={current.id}
                  initial={{ opacity: 0, y: -24, rotate: tilts[active] * 3 }}
                  animate={{ opacity: 1, y: 0, rotate: tilts[active] }}
                  exit={{ opacity: 0, y: 16, rotate: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="paper relative px-10 pt-10 pb-12 shadow-lift"
                >
                  <Tape color={tapes[active % tapes.length]} className="-top-3 left-1/2 w-28 -translate-x-1/2 rotate-2" />
                  <p className="typed text-ink-soft">no. {String(active + 1).padStart(2, "0")} of {qualities.length}</p>
                  <h3 className="mt-2 font-hand text-6xl leading-none font-bold text-pen">{current.title}</h3>
                  <p className="mt-6 border-l-2 border-pen/50 pl-4 font-serif text-2xl leading-snug text-ink italic">“{current.epigraph}”</p>
                  <p className="mt-6 font-serif text-[1.12rem] leading-relaxed text-ink">{current.note}</p>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <Reveal className="mt-16 text-center lg:mt-20">
          <p className="mx-auto max-w-2xl font-hand text-4xl leading-tight text-ink sm:text-5xl">
            a generous heart, a cool head, and a personality that could never be mass-produced.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
