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
              "relative flex flex-col bg-[#ecd9a9] p-6 text-ink shadow-[0_30px_50px_-24px_rgb(0_0_0/0.85)] [clip-path:polygon(0_14px,38%_14px,42%_0,72%_0,76%_14px,100%_14px,100%_100%,0_100%)] pt-10 [grid-area:card] [backface-visibility:hidden] sm:p-8",
              featured && "md:flex-row md:gap-10",
            )}
            aria-hidden={flipped}
            inert={flipped}
          >
            <div className={cn(featured && "md:flex-1")}>
              <div className="flex items-start justify-between gap-4">
                <p className="typed font-bold text-ink">CASE FILE · {item.exhibit.replace("Exhibit ", "")}</p>
                <span className="typed -mt-1 rotate-[8deg] rounded-sm border-2 border-pen/70 px-2 py-0.5 text-[0.65rem] font-bold text-pen/90 uppercase">
                  {stamps[index % stamps.length]}
                </span>
              </div>
              <h3 className="mt-3 font-hand text-[2.3rem] leading-[0.95] font-bold">{item.title}</h3>
              <p className="typed mt-3 text-[0.85rem] leading-relaxed text-ink">{item.description}</p>
            </div>
            <div className={cn("mt-5", featured && "md:mt-0 md:flex-1")}>
              <p className="typed text-ink-soft underline">evidence:</p>
              <ul className="mt-2 space-y-2">
                {item.evidence.map((e) => (
                  <li key={e} className="flex gap-2 font-hand text-[1.45rem] leading-tight">
                    <span aria-hidden className="text-pen">✗</span>
                    {e}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setFlipped(true)}
                className="typed mt-6 inline-flex items-center gap-2 self-start bg-ink px-4 py-2.5 text-card transition-transform hover:-rotate-1 hover:bg-pen"
              >
                <Stamp aria-hidden className="h-3.5 w-3.5" />
                see the verdict
              </button>
            </div>
          </article>

          {/* Back: the verdict */}
          <article
            className="relative flex flex-col items-center justify-center bg-note p-8 text-center shadow-[0_30px_50px_-24px_rgb(0_0_0/0.85)] [grid-area:card] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            aria-hidden={!flipped}
            inert={!flipped}
          >
            <p className="typed text-pen">the verdict:</p>
            <p className="mt-3 max-w-md font-hand text-[2.1rem] leading-[1.05] text-ink">{item.verdict}</p>
            <button
              onClick={() => setFlipped(false)}
              className="typed mt-6 inline-flex items-center gap-2 px-3 py-2 text-ink underline-offset-4 hover:underline"
            >
              <RotateCcw aria-hidden className="h-3.5 w-3.5" />
              back to the evidence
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
      className="on-dark relative scroll-mt-16 overflow-hidden bg-[#3a2f2a] px-5 py-20 outline-none sm:px-8 lg:py-28"
    >
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          id="contradictions-title"
          index="page 04"
          eyebrow="case files"
          tone="dark"
          title="The Beautiful Contradictions"
          intro="A thorough investigation into the parts of her that keep life interesting. All evidence gathered lovingly, and entirely without her permission."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {contradictions.map((c, i) => (
            <Placard key={c.id} item={c} index={i} />
          ))}
        </div>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center lg:mt-28">
          <p className="font-hand text-4xl leading-tight text-card text-balance sm:text-6xl">
            “{contradictionsClosing}”
          </p>
        </Reveal>
      </div>
    </section>
  );
}
