import { Feather } from "lucide-react";
import { wishes } from "@/data/wishes";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";

const tilts = ["sm:-rotate-1", "sm:rotate-[0.6deg]", "sm:rotate-[-0.4deg]", "sm:rotate-1"];

export function ThroughOthers() {
  // Only notes with explicit permission are ever shown.
  const published = wishes.filter((w) => w.permissionToPublish);

  return (
    <section id="others" aria-labelledby="others-title" className="relative scroll-mt-20 px-5 py-24 outline-none sm:px-8 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="others-title"
          index="IV."
          eyebrow="Notes from the people who love her"
          align="center"
          title={<>Through the Eyes <em className="text-wine">of Others</em></>}
          intro="I'm not the only one who sees it. Here are a few words from the people lucky enough to know you."
        />

        {published.length === 0 ? (
          <Reveal className="mx-auto mt-14 max-w-md">
            <div className="paper relative rotate-[-0.6deg] rounded-sm border border-champagne/30 px-8 py-12 text-center shadow-soft">
              <div aria-hidden className="absolute inset-x-6 -top-2 h-3 rotate-[0.8deg] rounded-sm bg-blush shadow-sm" />
              <Feather aria-hidden className="mx-auto h-6 w-6 text-champagne" strokeWidth={1.25} />
              <p className="mt-4 font-serif text-2xl text-ink italic">The notes are still arriving.</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Friends and family are writing their words for you. They’ll appear here, one by one.
              </p>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-14 columns-1 gap-6 sm:columns-2 lg:mt-20 lg:columns-3 lg:gap-8">
            {published.map((w, i) => (
              <li key={w.id} className="mb-6 break-inside-avoid lg:mb-8">
                <Reveal delay={(i % 3) * 0.08}>
                  <figure className={cn("paper relative rounded-sm border border-champagne/30 p-7 shadow-soft", tilts[i % tilts.length])}>
                    <div aria-hidden className="absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rotate-[-2deg] bg-rose/40" />
                    {w.photo && (
                      <div className="mb-5 w-20 overflow-hidden rounded-full border-4 border-ivory shadow-soft">
                        <Photo photo={{ ...w.photo, shape: "square" }} sizes="80px" quietPlaceholder />
                      </div>
                    )}
                    <blockquote className="lined font-serif text-xl leading-8 text-ink italic">“{w.message}”</blockquote>
                    <figcaption className="mt-5">
                      <span className="block font-serif text-lg text-wine">— {w.name}</span>
                      {w.relationship && <span className="text-[0.7rem] tracking-[0.18em] text-ink-soft uppercase">{w.relationship}</span>}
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
