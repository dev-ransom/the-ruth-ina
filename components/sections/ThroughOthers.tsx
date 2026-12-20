import { Feather } from "lucide-react";
import { wishes } from "@/data/wishes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Tape, type TapeColor } from "@/components/ui/Scrap";
import { cn } from "@/lib/utils";

const looks = ["paper", "bg-note", "notebook", "bg-[#f3dede]"];
const tilts = [-1.5, 1.2, -0.6, 1.8];
const tapeColors: TapeColor[] = ["mustard", "rose", "sky", "sage"];


export function ThroughOthers() {
  // Only notes with explicit permission are ever shown.
  const published = wishes.filter((w) => w.permissionToPublish);

  return (
    <section id="others" aria-labelledby="others-title" className="relative scroll-mt-16 px-4 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="others-title"
          index="page 05"
          eyebrow="love notes"
          title="Through the Eyes of Others"
          intro="I'm not the only one who sees it. A few words from the people lucky enough to know you."
        />

        {published.length === 0 ? (
          <Reveal className="mx-auto mt-12 max-w-xl">
            <div className="relative">
              <Tape color="sage" className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
              <div className="notebook px-6 pt-8 pb-10 pl-16 shadow-photo" style={{ ["--line-offset" as string]: "0.5rem" }}>
              <Feather aria-hidden className="h-6 w-6 text-pen" strokeWidth={1.25} />
              <p className="mt-2 font-hand text-4xl leading-8 text-ink">the notes are still arriving…</p>
              <p className="mt-4 font-hand text-2xl leading-8 text-ink-soft">
                Friends and family are writing their words for you. They’ll appear here, one by one.
              </p>
              </div>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-14 columns-1 gap-8 sm:columns-2 lg:columns-3">
            {published.map((w, i) => (
              <li key={w.id} className="break-inside-avoid pt-4 pb-8">
                <Reveal delay={(i % 3) * 0.08}>
                  <figure className={cn("relative px-6 pt-8 pb-6 shadow-note", looks[i % looks.length])} style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }}>
                    <Tape color={tapeColors[i % tapeColors.length]} className="-top-3 left-1/2 w-20 -translate-x-1/2 rotate-3" />
                    {w.photo && (
                      <div className="mb-4 w-full bg-card p-1.5 shadow-photo">
                        <Photo photo={w.photo} sizes="(min-width: 1024px) 33vw, 90vw" />
                      </div>
                    )}
                    <blockquote className="font-hand text-[1.6rem] leading-[1.15] text-ink">{w.message}</blockquote>
                    <figcaption className="mt-5">
                      <span className="block font-hand text-2xl font-bold text-pen">— {w.name}</span>
                      {w.relationship && <span className="typed text-ink-soft">{w.relationship}</span>}
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
