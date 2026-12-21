"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/lib/utils";
import { Arrow, Heart, Note, Polaroid, Tape } from "@/components/ui/Scrap";

const ease = [0.22, 1, 0.36, 1] as const;

/** Section 1: the scrapbook's cover page. */
export function Invitation() {
  const [extraA, extraB] = profile.cover.extraPhotos;

  return (
    <section id="invitation" aria-labelledby="invitation-title" className="relative overflow-hidden px-5 pt-10 pb-20 sm:px-8 lg:min-h-[100svh] lg:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-x-10 gap-y-10 [grid-template-areas:'title'_'photos'_'note'] lg:grid-cols-[1fr_1.05fr] lg:[grid-template-areas:'title_photos'_'note_photos']">
        {/* Words */}
        <div className="relative text-center [grid-area:title] lg:self-end lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="typed inline-block -rotate-2 border border-ink/60 px-2 py-1 text-ink"
          >
            {profile.birthday.toLowerCase()} · a birthday scrapbook
          </motion.p>

          <h1 id="invitation-title" className="mt-6">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="block font-hand text-4xl text-ink-soft sm:text-5xl"
            >
              the art of being
            </motion.span>
            <motion.span
              initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 1.6, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
              className="relative -mt-2 inline-block font-hand text-[clamp(5.5rem,24vw,10.5rem)] leading-[0.85] font-bold text-pen"
            >
              RuthIna
            </motion.span>
            <Heart className="ml-1 inline-block h-9 w-9 rotate-12 align-top" />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mx-auto mt-4 max-w-md font-serif text-xl leading-snug text-ink-soft italic text-balance lg:mx-0"
          >
            {profile.tagline}
          </motion.p>
        </div>

        <div className="text-center [grid-area:note] lg:self-start lg:text-left">
          {/* Opening line on a torn strip */}
          <motion.div
            initial={{ opacity: 0, y: 12, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: -1 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
            className="relative mx-auto mt-8 max-w-md lg:mx-0"
          >
            <Tape color="sage" className="-top-3 left-6 -rotate-6" />
            <p className="paper torn px-6 py-6 text-left font-hand text-[1.65rem] leading-[1.15] text-ink shadow-photo">
              {profile.openingLine}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="mt-8 flex items-center justify-center gap-2 lg:justify-start"
          >
            <button
              onClick={() => scrollToSection("art-of-being")}
              className="typed relative bg-ink px-6 py-3.5 text-[0.85rem] text-card shadow-photo transition-transform hover:-rotate-1 hover:bg-pen"
            >
              enter her world →
            </button>
            <Arrow className="hidden -scale-x-100 rotate-[160deg] text-ink/70 sm:block" />
          </motion.div>
        </div>

        {/* Photo collage */}
        <div className="relative mx-auto w-full max-w-[30rem] pt-6 pb-14 [grid-area:photos] sm:pt-10 sm:pb-10">
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
            className="relative z-10 mx-auto w-[74%]"
          >
            <Polaroid
              photo={profile.heroPortrait}
              caption={profile.cover.photoCaption}
              sizes="(min-width: 1024px) 360px, 70vw"
              eager
              tape="rose"
            />
          </motion.div>

          {extraA && (
            <motion.div
              initial={{ opacity: 0, x: 20, rotate: 14 }}
              animate={{ opacity: 1, x: 0, rotate: 7 }}
              transition={{ duration: 1.1, delay: 0.6, ease }}
              className="absolute top-0 right-0 z-0 w-[38%]"
            >
              <Polaroid photo={extraA} sizes="180px" tape="mustard" />
            </motion.div>
          )}
          {extraB && (
            <motion.div
              initial={{ opacity: 0, x: -20, rotate: -16 }}
              animate={{ opacity: 1, x: 0, rotate: -9 }}
              transition={{ duration: 1.1, delay: 0.75, ease }}
              className="absolute bottom-4 left-0 z-20 w-[34%]"
            >
              <Polaroid photo={extraB} sizes="160px" tape="sky" />
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
            className="absolute -right-1 -bottom-8 z-20 w-36 sm:right-0 sm:bottom-0 sm:w-44"
          >
            <Note rotate={4} className="px-4 py-5">
              <p className="font-hand text-[1.4rem] leading-tight text-ink">{profile.cover.note}</p>
            </Note>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
