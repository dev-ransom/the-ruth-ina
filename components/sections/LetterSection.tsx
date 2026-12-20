"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, MailOpen } from "lucide-react";
import { letter } from "@/data/letter";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Flourish } from "@/components/ui/Flourish";
import { Heart, Tape } from "@/components/ui/Scrap";
import { Envelope } from "@/components/interactions/Envelope";
import { VoiceNote } from "@/components/interactions/VoiceNote";

const ease = [0.22, 1, 0.36, 1] as const;

export function LetterSection() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [reading, setReading] = useState(false);
  const [finished, setFinished] = useState(false);

  // Move focus to the letter once it unfolds, for keyboard and screen-reader users.
  const focusLetter = useCallback((el: HTMLElement | null) => el?.focus({ preventScroll: true }), []);

  const open = () => {
    setEnvelopeOpen(true);
    // Let the flap lift and the card rise before unfolding the full letter.
    window.setTimeout(() => setReading(true), 1500);
  };

  return (
    <section
      id="letter"
      aria-labelledby="letter-title"
      className="kraft relative scroll-mt-16 px-5 py-20 outline-none sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="letter-title"
          index="page 07"
          eyebrow="my letter"
          title="A Letter from Me"
          tone="dark"
          intro="Tucked into the back of the scrapbook. Some things are better said slowly, so take your time with this one."
        />

        <div className="mx-auto mt-12 flex max-w-3xl justify-center">
          <AnimatePresence mode="wait">
            {!reading ? (
              <motion.div
                key="envelope"
                exit={{ opacity: 0, y: 30, scale: 0.96 }}
                transition={{ duration: 0.6, ease }}
                className="flex flex-col items-center pt-28"
              >
                <Envelope open={envelopeOpen} onOpen={open} sealLabel="Open the letter" className="sm:w-[400px]" address={`For ${profile.name}`}>
                  <p className="font-hand text-3xl text-ink">my dearest friend,</p>
                  <p className="typed mt-1 text-ink-soft">unfolding…</p>
                </Envelope>
                <button
                  onClick={open}
                  disabled={envelopeOpen}
                  className="typed mt-10 inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-[0.85rem] text-card shadow-photo transition-transform hover:-rotate-1 hover:bg-pen disabled:opacity-60"
                >
                  <MailOpen aria-hidden className="h-4 w-4" />
                  {envelopeOpen ? "opening…" : "open the letter"}
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                initial={{ opacity: 0, y: 40, scaleY: 0.92 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                transition={{ duration: 1, ease }}
                style={{ transformOrigin: "top" }}
                className="notebook relative w-full py-12 pr-6 pl-14 shadow-lift sm:py-14 sm:pr-14 sm:pl-20"
                aria-label="Letter"
                ref={focusLetter}
                tabIndex={-1}
              >
                <div aria-hidden className="typed absolute top-4 right-6 text-ink-soft">{profile.birthday.toLowerCase()}</div>
                <Tape color="rose" className="-top-3 left-1/3 -rotate-3" />
                <Tape color="sky" className="-top-3 right-1/4 rotate-6" />

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.35, delayChildren: 0.5 } } }}
                  onAnimationComplete={() => setFinished(true)}
                >
                  <motion.p variants={line} className="font-hand text-[2.6rem] leading-[2rem] font-bold text-pen">
                    {letter.greeting}
                  </motion.p>

                  {letter.voiceNote.src && (
                    <motion.div variants={line} className="mt-8">
                      <VoiceNote src={letter.voiceNote.src} label={letter.voiceNote.label} />
                    </motion.div>
                  )}

                  {letter.paragraphs.map((p, i) => (
                    <motion.p key={i} variants={line} className="mt-8 font-hand text-[1.75rem] leading-[2rem] text-ink sm:text-[1.9rem]">
                      {p}
                    </motion.p>
                  ))}

                  <motion.p variants={line} className="mt-8 font-hand text-[1.85rem] leading-[2rem] font-semibold text-pen sm:text-[2rem]">
                    {letter.closing}
                  </motion.p>

                  <motion.div variants={line} className="mt-10 text-right">
                    <p className="font-hand text-[2.2rem] leading-[2rem] text-ink">{letter.signature}</p>
                    <Heart className="mt-2 ml-auto h-7 w-7" />
                  </motion.div>
                </motion.div>

                <AnimatePresence>
                  {finished && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease }}
                      className="mt-12 flex flex-col items-center text-center"
                    >
                      <Flourish />
                      <p className="typed mt-3 text-ink-soft">sealed with love</p>
                      <button
                        onClick={() => scrollToSection("finale")}
                        className="typed mt-6 inline-flex items-center gap-2 bg-ink px-5 py-3 text-card shadow-photo transition-transform hover:-rotate-1 hover:bg-pen"
                      >
                        one last surprise
                        <ArrowDown aria-hidden className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

const line = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};
