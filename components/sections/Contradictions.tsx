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
const stamps = ["Confirmed", "Documented", "Classified", "By royal decree", "The whole truth"];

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
              "paper relative flex flex-col border border-ink/40 p-6 text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] [grid-area:card] [backface-visibility:hidden] sm:p-8",
              featured && "md:flex-row md:gap-10",
            )}
            aria-hidden={flipped}
            inert={flipped}
          >
            <div className={cn(featured && "md:flex-1")}>
              <div className="flex items-start justify-between gap-4">
                <p className="kicker text-wine">{item.exhibit}</p>
                <span className="-mt-1 rotate-[8deg] border-2 border-wine/60 px-2 py-0.5 text-[0.58rem] font-bold tracking-[0.2em] text-wine/80 uppercase">
                  {stamps[index % stamps.length]}
                </span>
              </div>
              <h3 className="mt-3 border-b border-ink pb-3 font-display text-[1.85rem] leading-[1.02] font-black">{item.title}</h3>
              <p className="mt-3 font-serif text-[1.05rem] leading-relaxed text-ink">{item.description}</p>
            </div>
            <div className={cn("mt-5", featured && "md:mt-0 md:flex-1")}>
              <p className="kicker text-ink-soft">Evidence on file</p>
              <ul className="mt-2 space-y-2">
                {item.evidence.map((e) => (
                  <li key={e} className="flex gap-2 font-serif text-[1.05rem] leading-snug italic">
                    <span aria-hidden className="text-wine">■</span>
                    {e}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setFlipped(true)}
                className="mt-6 inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-[0.68rem] font-bold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-wine"
              >
                <Stamp aria-hidden className="h-3.5 w-3.5" />
                Read the verdict
              </button>
            </div>
          </article>

          {/* Back: the verdict */}
          <article
            className="relative flex flex-col items-center justify-center border-4 border-wine bg-ivory p-8 text-center shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] [grid-area:card] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            aria-hidden={!flipped}
            inert={!flipped}
          >
            <p className="kicker text-wine">The verdict</p>
            <p className="mt-4 max-w-md font-display text-2xl leading-snug text-ink italic sm:text-[1.7rem]">{item.verdict}</p>
            <button
              onClick={() => setFlipped(false)}
              className="mt-6 inline-flex items-center gap-2 px-3 py-2 text-[0.68rem] font-bold tracking-[0.16em] text-ink uppercase underline-offset-4 hover:underline"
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
      className="on-dark relative scroll-mt-16 overflow-hidden bg-wine-deep px-4 py-20 outline-none sm:px-8 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          id="contradictions-title"
          index="Page 4"
          eyebrow="Investigations"
          tone="dark"
          title="The Beautiful Contradictions"
          intro="A months-long investigation into the parts of her that keep life interesting. All evidence gathered lovingly, and entirely without her permission."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {contradictions.map((c, i) => (
            <Placard key={c.id} item={c} index={i} />
          ))}
        </div>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center lg:mt-28">
          <p className="font-display text-3xl leading-tight text-ivory italic text-balance sm:text-5xl">
            “{contradictionsClosing}”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
