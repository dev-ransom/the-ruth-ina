import { futureChapters, futureVerse } from "@/data/future";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Section 6: "The forecast", hopes and prayers laid out like a newspaper page. */
export function Possibilities() {
  const [first, ...rest] = futureChapters;

  return (
    <section id="possibilities" aria-labelledby="possibilities-title" className="relative scroll-mt-16 px-4 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="possibilities-title"
          index="Page 6"
          eyebrow="The forecast"
          title="A Thousand Beautiful Possibilities"
          intro="Outlook for the year ahead: bright, with a strong chance of answered prayers."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-0">
          {/* Lead box: prayers + verse */}
          <Reveal className="lg:border-r lg:border-ink/25 lg:pr-10">
            {futureVerse && (
              <div className="border-4 border-ink p-5 text-center">
                <p className="kicker text-wine">Thought for the day</p>
                <p className="mt-3 font-display text-2xl leading-snug text-ink italic">“{futureVerse.text}”</p>
                <p className="kicker mt-3 text-ink-soft">{futureVerse.source}</p>
              </div>
            )}
            {first && <Chapter chapter={first} className="mt-8" />}
          </Reveal>

          <div className="grid gap-10 sm:grid-cols-2 lg:gap-0">
            {rest.map((ch, i) => (
              <Reveal
                key={ch.id}
                delay={(i % 2) * 0.08}
                className={cn("lg:px-10", i % 2 === 0 && "sm:border-r sm:border-ink/25 sm:pr-8", i >= 2 && "lg:mt-10")}
              >
                <Chapter chapter={ch} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Chapter({ chapter, className }: { chapter: (typeof futureChapters)[number]; className?: string }) {
  return (
    <article className={cn("border-t-2 border-ink pt-3", className)}>
      <p className="kicker text-ink-soft">Part {chapter.numeral}</p>
      <h3 className="mt-1 font-display text-[1.9rem] leading-tight font-black text-ink">{chapter.title}</h3>
      <p className="mt-1 font-serif text-[1.02rem] text-ink-soft italic">{chapter.intro}</p>
      <ul className="mt-4 space-y-2.5">
        {chapter.items.map((it) => (
          <li key={it} className="flex gap-3 font-serif text-[1.08rem] leading-snug text-ink">
            <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-wine" />
            {it}
          </li>
        ))}
      </ul>
    </article>
  );
}
