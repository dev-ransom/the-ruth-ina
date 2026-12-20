import { futureChapters, futureVerse } from "@/data/future";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Note, Star, Tape, type TapeColor } from "@/components/ui/Scrap";

const tapes: TapeColor[] = ["sage", "rose", "sky", "mustard", "rose"];
const tilts = [-1.2, 1, -0.6, 1.4, -1];
const noteColors = ["paper", "bg-note", "dotgrid", "bg-[#dfe8ee]", "bg-[#f3dede]"];

/** Section 6: hopes and prayers, pinned into the journal as cards and notes. */
export function Possibilities() {
  return (
    <section id="possibilities" aria-labelledby="possibilities-title" className="relative scroll-mt-16 px-5 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="possibilities-title"
          index="page 06"
          eyebrow="wishes & prayers"
          title="A Thousand Beautiful Possibilities"
          intro="Hopes, prayers and quiet wishes for everything still ahead of you."
        />

        {futureVerse && (
          <Reveal className="relative mx-auto mt-12 max-w-2xl">
            <Tape color="mustard" className="-top-3 left-8 -rotate-6" />
            <Tape color="mustard" className="-top-3 right-8 rotate-6" />
            <div className="paper torn -rotate-1 px-8 py-8 text-center shadow-photo">
              <p className="font-serif text-2xl leading-snug text-ink italic sm:text-[1.7rem]">“{futureVerse.text}”</p>
              <p className="typed mt-3 text-ink-soft">— {futureVerse.source}</p>
            </div>
          </Reveal>
        )}

        <ul className="mt-16 columns-1 gap-10 sm:columns-2 lg:columns-3">
          {futureChapters.map((ch, i) => (
            <li key={ch.id} className="break-inside-avoid pt-4 pb-10">
              <Reveal delay={(i % 3) * 0.08}>
                <article
                  className={cn("relative px-6 pt-9 pb-7 shadow-photo", noteColors[i % noteColors.length])}
                  style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}
                >
                  <Tape color={tapes[i % tapes.length]} className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
                  <p className="typed text-ink-soft">part {ch.numeral.toLowerCase()}</p>
                  <h3 className="mt-1 font-hand text-[2.4rem] leading-none font-bold text-pen">{ch.title}</h3>
                  <p className="mt-2 font-serif text-[1rem] text-ink-soft italic">{ch.intro}</p>
                  <ul className="mt-4 space-y-3">
                    {ch.items.map((it) => (
                      <li key={it} className="flex gap-2.5 font-hand text-[1.5rem] leading-[1.15] text-ink">
                        <Star className="mt-1 h-4 w-4 shrink-0" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
          <li className="break-inside-avoid pt-4 pb-10">
            <Reveal>
              <Note rotate={2} className="mx-auto max-w-xs">
                <p className="font-hand text-[1.7rem] leading-tight text-ink">and whatever you pray for in secret, I’m praying for it too.</p>
              </Note>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
