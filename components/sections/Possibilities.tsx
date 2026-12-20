import { futureChapters, futureVerse } from "@/data/future";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Flourish } from "@/components/ui/Flourish";

function Star({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn("h-3 w-3", className)} fill="currentColor">
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  );
}

export function Possibilities() {
  return (
    <section
      id="possibilities"
      aria-labelledby="possibilities-title"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#fff9f5_0%,#f4e5e5_35%,#f7ece4_70%,#fff9f5_100%)] px-5 py-24 outline-none sm:px-8 lg:py-36"
    >
      {/* scattered starlight */}
      <div aria-hidden className="pointer-events-none absolute inset-0 text-champagne/50">
        {[
          "left-[8%] top-[12%]", "right-[12%] top-[8%] h-4 w-4", "left-[20%] top-[46%]", "right-[6%] top-[38%]",
          "left-[5%] bottom-[20%] h-4 w-4", "right-[22%] bottom-[12%]", "left-[48%] top-[4%]",
        ].map((pos) => (
          <Star key={pos} className={cn("absolute", pos)} />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          id="possibilities-title"
          index="V."
          eyebrow="For the chapters still unwritten"
          align="center"
          title={<>A Thousand Beautiful <em className="text-wine">Possibilities</em></>}
          intro="Hopes, prayers and quiet wishes for everything still ahead of you."
        />

        {futureVerse && (
          <Reveal className="mx-auto mt-12 max-w-xl text-center">
            <Flourish className="mx-auto" />
            <p className="mt-4 font-serif text-xl leading-snug text-wine italic sm:text-2xl">“{futureVerse.text}”</p>
            <p className="mt-2 text-[0.7rem] tracking-[0.22em] text-ink-soft uppercase">{futureVerse.source}</p>
          </Reveal>
        )}

        <ol className="mt-16 space-y-14 lg:mt-24 lg:space-y-20">
          {futureChapters.map((ch, i) => (
            <li key={ch.id}>
              <Reveal
                className={cn(
                  "grid gap-6 md:grid-cols-[9rem_1fr] md:gap-10 lg:w-[78%]",
                  i % 2 === 1 && "lg:ml-auto",
                )}
              >
                <div className="flex items-baseline gap-4 md:block">
                  <span aria-hidden className="font-serif text-6xl leading-none font-light text-champagne md:text-8xl">{ch.numeral}</span>
                  <span className="sr-only">Chapter {ch.numeral}</span>
                </div>
                <div className="border-t border-champagne/50 pt-5">
                  <h3 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">{ch.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft italic">{ch.intro}</p>
                  <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                    {ch.items.map((it) => (
                      <li key={it} className="flex gap-3 font-serif text-lg leading-snug text-ink/90">
                        <Star className="mt-1.5 shrink-0 text-rose" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
