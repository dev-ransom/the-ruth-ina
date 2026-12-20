"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { scrollToSection, sections } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";

const ease = [0.22, 1, 0.36, 1] as const;
const fp = profile.frontPage;

/** Section 1: the front page of "The RuthIna Times". */
export function Invitation() {
  return (
    <section id="invitation" aria-labelledby="invitation-title" className="relative px-4 pt-6 pb-16 sm:px-8 sm:pt-10 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        {/* Masthead */}
        <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <div className="flex items-center justify-between gap-4 text-ink-soft">
            <p className="kicker">{fp.edition}</p>
            <p className="kicker hidden sm:block">“All the news that’s fit to celebrate”</p>
            <p className="kicker">{profile.birthday}</p>
          </div>
          <p
            className="mt-3 border-t-4 border-ink pt-2 text-center font-masthead text-[clamp(2.9rem,12.5vw,8.5rem)] leading-[0.95] text-ink"
            aria-hidden
          >
            {fp.masthead}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-y-[3px] border-double border-ink py-2 font-serif text-sm text-ink">
            <span>Vol. I · No. 1</span>
            <span className="hidden sm:inline">Printed with love, for one reader only</span>
            <span>Price: {fp.price}</span>
          </div>
        </motion.header>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          {/* Lead story */}
          <article>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
              className="kicker text-wine"
            >
              Breaking · Birthday news
            </motion.p>
            <motion.h1
              id="invitation-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="mt-3 font-display text-[2.5rem] leading-[0.98] font-black tracking-[-0.02em] text-ink text-balance sm:text-6xl lg:text-[4.6rem]"
            >
              {fp.headline}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-5 font-serif text-xl leading-snug text-ink-soft italic sm:text-2xl"
            >
              {fp.standfirst}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mt-6 border-t border-ink/30 pt-5 sm:columns-2 columns-news"
            >
              <p className="kicker mb-2 text-ink-soft">By her best friend · Staff writer</p>
              {fp.lead.map((p, i) => (
                <p key={i} className={i === 0 ? "dropcap font-serif text-[1.08rem] leading-relaxed text-ink" : "mt-3 font-serif text-[1.08rem] leading-relaxed text-ink"}>
                  {p}
                </p>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              onClick={() => scrollToSection("art-of-being")}
              className="mt-8 inline-flex items-center gap-3 bg-ink px-6 py-3.5 text-[0.72rem] font-bold tracking-[0.18em] text-ivory uppercase transition-colors hover:bg-wine"
            >
              Enter her world
              <ArrowDown aria-hidden className="h-4 w-4" />
            </motion.button>
          </article>

          {/* Lead photo + index */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease }}
            className="lg:border-l lg:border-ink/25 lg:pl-10"
          >
            <figure>
              <div className="border border-ink p-1.5">
                <Photo photo={profile.heroPortrait} sizes="(min-width: 1024px) 420px, 92vw" eager className="grayscale-[15%]" />
              </div>
              <figcaption className="mt-2 font-serif text-sm text-ink-soft italic">{fp.photoCaption}</figcaption>
            </figure>

            <nav aria-label="In this edition" className="mt-8 border-t-4 border-ink pt-2">
              <p className="kicker text-ink">In this edition</p>
              <ol className="mt-3 divide-y divide-ink/20 border-y border-ink/20">
                {sections.slice(1).map((s, i) => (
                  <li key={s.id}>
                    <button
                      onClick={() => scrollToSection(s.id)}
                      className="flex w-full items-baseline justify-between gap-4 py-2.5 text-left font-serif text-lg text-ink transition-colors hover:text-wine"
                    >
                      <span>{s.label}</span>
                      <span className="kicker text-ink-soft">p. {i + 2}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
