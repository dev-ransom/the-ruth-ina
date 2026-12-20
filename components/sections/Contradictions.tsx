"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Stamp } from "lucide-react";
import { contradictions, contradictionsClosing } from "@/data/contradictions";
import type { Contradiction } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const tilts = ["lg:-rotate-[1.2deg]", "lg:rotate-[0.8deg] lg:mt-10", "lg:-rotate-[0.6deg] lg:mt-4", "lg:rotate-[1deg]", "lg:-rotate-[0.4deg] lg:mt-6"];
const stamps = ["Certified", "Award-winning", "Classified", "By royal decree", "The truth"];

function Placard({ item, index }: { item: Contradiction; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const featured = index === contradictions.length - 1;

  return (
    <Reveal delay={(index % 3) * 0.08} className={cn(tilts[index % tilts.length], featured && "md:col-span-2")}>
      <div className="grid [perspective:1400px]">
        <motion.div
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          className="grid [grid-template-areas:'card'] [transform-style:preserve-3d]"
        >
          {/* Front: the exhibit */}
          <article
            className={cn(
              "paper relative flex flex-col rounded-sm p-6 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] [grid-area:card] [backface-visibility:hidden] sm:p-8",
              featured && "md:flex-row md:gap-10",
            )}
            aria-hidden={flipped}
            inert={flipped}
          >
            <div className={cn(featured && "md:flex-1")}>
              <div className="flex items-start justify-between gap-4">
                <p className="eyebrow text-wine">{item.exhibit}</p>
                <span className="-mt-1 rotate-[8deg] rounded-sm border-2 border-wine/35 px-2 py-0.5 text-[0.58rem] font-bold tracking-[0.2em] text-wine/50 uppercase">
                  {stamps[index % stamps.length]}
                </span>
              </div>
              <h3 className="mt-4 font-serif text-[1.9rem] leading-[1.05] font-normal">{item.title}</h3>
              <p className="mt-3 text-[0.93rem] leading-relaxed text-ink-soft">{item.description}</p>
            </div>
            <div className={cn("mt-5", featured && "md:mt-0 md:flex-1")}>
              <p className="text-[0.62rem] font-semibold tracking-[0.25em] text-champagne uppercase">Evidence on file</p>
              <ul className="mt-2 space-y-2">
                {item.evidence.map((e) => (
                  <li key={e} className="flex gap-2 font-serif text-lg leading-snug italic">
                    <span aria-hidden className="text-rose">—</span>
                    {e}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setFlipped(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-wine/30 px-4 py-2.5 text-[0.68rem] font-semibold tracking-[0.18em] text-wine uppercase transition-colors hover:bg-wine hover:text-ivory"
              >
                <Stamp aria-hidden className="h-3.5 w-3.5" />
                Reveal the verdict
              </button>
            </div>
          </article>

          {/* Back: the verdict */}
          <article
            className="relative flex flex-col items-center justify-center rounded-sm bg-gradient-to-br from-blush to-[#ead2d4] p-8 text-center shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] [grid-area:card] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            aria-hidden={!flipped}
            inert={!flipped}
          >
            <p className="eyebrow text-wine">The verdict</p>
            <p className="mt-4 max-w-md font-serif text-2xl leading-snug text-ink italic sm:text-[1.7rem]">{item.verdict}</p>
            <button
              onClick={() => setFlipped(false)}
              className="mt-6 inline-flex items-center gap-2 rounded-full px-3 py-2 text-[0.68rem] font-semibold tracking-[0.18em] text-wine/80 uppercase hover:text-wine"
            >
              <RotateCcw aria-hidden className="h-3.5 w-3.5" />
              Back to the evidence
            </button>
          </article>
        </motion.div>
      </div>
    </Reveal>
  );
}

export function Contradictions() {
  return (
    <section
      id="contradictions"
      aria-labelledby="contradictions-title"
      className="on-dark relative scroll-mt-20 overflow-hidden bg-wine-deep px-5 py-24 outline-none sm:px-8 lg:py-36"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgb(217_166_173/0.25),transparent_70%),radial-gradient(ellipse_50%_40%_at_0%_100%,rgb(201_173_133/0.18),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          id="contradictions-title"
          index="III."
          eyebrow="The signature exhibit"
          tone="dark"
          title={<>The Beautiful <em className="text-rose">Contradictions</em></>}
          intro="A small, affectionate investigation into the parts of her that keep life interesting. All evidence collected lovingly, and entirely without her permission."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {contradictions.map((c, i) => (
            <Placard key={c.id} item={c} index={i} />
          ))}
        </div>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center lg:mt-28">
          <p className="font-serif text-3xl leading-tight font-light text-ivory italic text-balance sm:text-5xl">
            “{contradictionsClosing}”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
