"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";
import { Envelope } from "@/components/interactions/Envelope";
import { Photo } from "@/components/ui/Photo";

const ease = [0.22, 1, 0.36, 1] as const;

export function Invitation() {
  const [open, setOpen] = useState(false);

  return (
    <section
      id="invitation"
      aria-labelledby="invitation-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pt-14 pb-20 sm:px-8 lg:pt-10"
    >
      {/* soft light */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_75%_40%,#f4e5e5_0%,transparent_70%),radial-gradient(ellipse_50%_40%_at_10%_90%,rgb(201_173_133/0.18)_0%,transparent_70%)]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Words */}
        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="eyebrow text-wine"
          >
            {profile.birthday} · An invitation
          </motion.p>

          <h1 id="invitation-title" className="mt-6">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease }}
              className="block font-serif text-2xl font-light italic text-ink-soft sm:text-3xl"
            >
              The Art of Being
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24, letterSpacing: "0.08em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "-0.02em" }}
              transition={{ duration: 1.6, delay: 0.3, ease }}
              className="mt-1 block font-serif text-[clamp(4.2rem,17vw,9.5rem)] leading-[0.88] font-light text-wine"
            >
              Ruth<span className="italic">Ina</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="mx-auto mt-7 max-w-md font-serif text-xl leading-snug text-ink/80 italic text-balance lg:mx-0"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-8 hidden items-center gap-3 text-sm text-ink-soft lg:flex"
          >
            <span aria-hidden className="h-px w-10 bg-champagne" />
            {open ? "Your invitation is open." : "Press the wax seal to open your invitation."}
          </motion.div>
        </div>

        {/* Portrait + envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.4, ease }}
          className="relative mx-auto flex w-full max-w-[26rem] flex-col items-center lg:max-w-[28rem]"
        >
          <div className="relative w-[72%] sm:w-[78%] lg:w-[84%]">
            <div aria-hidden className="absolute -inset-3 rounded-t-full border border-champagne/50" />
            <Photo
              photo={profile.heroPortrait}
              sizes="(min-width: 1024px) 340px, 72vw"
              eager
              className="rounded-t-full shadow-lift"
            />
          </div>

          <Envelope
            open={open}
            onOpen={() => setOpen(true)}
            sealLabel="Open your invitation"
            className="relative z-10 -mt-[16%] lg:-mt-[30%] lg:w-[300px] lg:self-start lg:-translate-x-10"
            address="An invitation"
          >
            <Sparkles aria-hidden className="h-4 w-4 text-champagne" strokeWidth={1.5} />
            <p className="mt-2 font-serif text-[0.98rem] leading-snug text-ink italic sm:text-lg">{profile.openingLine}</p>
            <button
              onClick={() => scrollToSection("art-of-being")}
              className="mt-3 rounded-full bg-wine px-5 py-2.5 text-[0.68rem] font-semibold tracking-[0.2em] text-ivory uppercase shadow-soft transition-colors hover:bg-wine-deep"
            >
              Enter Her World
            </button>
          </Envelope>

          <p className="mt-6 text-center text-sm text-ink-soft lg:hidden" aria-live="polite">
            {open ? "Your invitation is open." : "Tap the wax seal to open your invitation."}
          </p>
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={() => scrollToSection("art-of-being")}
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full px-3 py-1 text-[0.62rem] font-semibold tracking-[0.25em] text-ink-soft uppercase"
      >
        Scroll
        <ArrowDown aria-hidden className="h-3.5 w-3.5 motion-safe:animate-bounce" />
      </motion.button>
    </section>
  );
}
