import { Feather } from "lucide-react";
import { wishes } from "@/data/wishes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";


export function ThroughOthers() {
  // Only notes with explicit permission are ever shown.
  const published = wishes.filter((w) => w.permissionToPublish);

  return (
    <section id="others" aria-labelledby="others-title" className="relative scroll-mt-16 px-4 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="others-title"
          index="Page 5"
          eyebrow="Letters to the editor"
          title="Through the Eyes of Others"
          intro="The mailbag is full. A few words from the people lucky enough to know her."
        />

        {published.length === 0 ? (
          <Reveal className="mx-auto mt-12 max-w-xl">
            <div className="border-y-[3px] border-double border-ink px-6 py-10 text-center">
              <Feather aria-hidden className="mx-auto h-6 w-6 text-ink" strokeWidth={1.25} />
              <p className="mt-4 font-display text-2xl font-bold text-ink">The letters are still arriving.</p>
              <p className="mt-3 font-serif text-lg leading-relaxed text-ink-soft">
                Friends and family are writing their words for you. They’ll appear here, one by one.
              </p>
            </div>
          </Reveal>
        ) : (
          <ul className="columns-news mt-12 columns-1 gap-8 sm:columns-2 lg:columns-3">
            {published.map((w, i) => (
              <li key={w.id} className="mb-6 break-inside-avoid lg:mb-8">
                <Reveal delay={(i % 3) * 0.08}>
                  <figure className="border-t-2 border-ink pt-4">
                    {w.photo && (
                      <div className="mb-3 w-full border border-ink p-1">
                        <Photo photo={w.photo} sizes="(min-width: 1024px) 33vw, 90vw" />
                      </div>
                    )}
                    <p className="kicker text-ink-soft">Sir, —</p>
                    <blockquote className="mt-2 font-serif text-[1.1rem] leading-relaxed text-ink">{w.message}</blockquote>
                    <figcaption className="mt-5">
                      <span className="block font-display text-lg font-bold text-ink">{w.name}</span>
                      {w.relationship && <span className="font-serif text-sm text-ink-soft italic">{w.relationship}</span>}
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
