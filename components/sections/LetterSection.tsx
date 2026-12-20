"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, MailOpen } from "lucide-react";
import { letter } from "@/data/letter";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Flourish } from "@/components/ui/Flourish";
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
      className="relative scroll-mt-20 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,#f4e5e5_0%,#fff9f5_70%)] px-5 py-24 outline-none sm:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          id="letter-title"
          index="VI."
          eyebrow="The centrepiece"
          align="center"
          title={<>A Letter <em className="text-wine">from Me</em></>}
          intro="Some things are better said slowly. Take your time with this one."
        />

        <div className="mt-14 flex justify-center lg:mt-20">
          <AnimatePresence mode="wait">
            {!reading ? (
              <motion.div
                key="envelope"
                exit={{ opacity: 0, y: 30, scale: 0.96 }}
                transition={{ duration: 0.6, ease }}
                className="flex flex-col items-center pt-28"
              >
                <Envelope open={envelopeOpen} onOpen={open} sealLabel="Open the letter" className="sm:w-[400px]" address={`For ${profile.name}`}>
                  <p className="font-serif text-2xl text-wine italic">My dearest friend,</p>
                  <p className="mt-1 text-xs tracking-[0.2em] text-ink-soft uppercase">unfolding…</p>
                </Envelope>
                <button
                  onClick={open}
                  disabled={envelopeOpen}
                  className="mt-10 inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-[0.7rem] font-semibold tracking-[0.2em] text-ivory uppercase shadow-soft transition-colors hover:bg-wine-deep disabled:opacity-60"
                >
                  <MailOpen aria-hidden className="h-4 w-4" />
                  {envelopeOpen ? "Opening…" : "Open the letter"}
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                initial={{ opacity: 0, y: 40, scaleY: 0.92 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                transition={{ duration: 1, ease }}
                style={{ transformOrigin: "top" }}
                className="paper relative w-full rounded-sm border border-champagne/40 px-6 py-12 shadow-lift sm:px-14 sm:py-16"
                aria-label="Letter"
                ref={focusLetter}
                tabIndex={-1}
              >
                {/* fold lines */}
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 h-px bg-gradient-to-r from-transparent via-ink/5 to-transparent" />
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-2/3 h-px bg-gradient-to-r from-transparent via-ink/5 to-transparent" />
                <div aria-hidden className="absolute top-6 right-6 font-serif text-sm text-champagne italic">{profile.birthday}</div>

                <motion.div
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.35, delayChildren: 0.5 } } }}
                  onAnimationComplete={() => setFinished(true)}
                >
                  <motion.p variants={line} className="font-serif text-3xl text-wine italic">
                    {letter.greeting}
                  </motion.p>

                  {letter.voiceNote.src && (
                    <motion.div variants={line} className="mt-8">
                      <VoiceNote src={letter.voiceNote.src} label={letter.voiceNote.label} />
                    </motion.div>
                  )}

                  {letter.paragraphs.map((p, i) => (
                    <motion.p key={i} variants={line} className="mt-6 font-serif text-[1.3rem] leading-[1.65] text-ink sm:text-[1.4rem]">
                      {p}
                    </motion.p>
                  ))}

                  <motion.p variants={line} className="mt-8 font-serif text-[1.35rem] leading-[1.6] text-wine italic sm:text-2xl">
                    {letter.closing}
                  </motion.p>

                  <motion.div variants={line} className="mt-10 text-right">
                    <p className="font-serif text-2xl text-ink italic">{letter.signature}</p>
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
                      <p className="mt-3 text-xs tracking-[0.22em] text-ink-soft uppercase">Sealed with love</p>
                      <button
                        onClick={() => scrollToSection("finale")}
                        className="mt-6 inline-flex items-center gap-2 rounded-full border border-wine/30 px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.2em] text-wine uppercase transition-colors hover:bg-wine hover:text-ivory"
                      >
                        One last surprise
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
