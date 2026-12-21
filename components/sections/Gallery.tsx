"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { gallery, galleryCategories } from "@/data/gallery";
import type { GalleryCategory } from "@/types";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Photo";
import { Lightbox } from "@/components/gallery/Lightbox";
import { HomeMovie } from "@/components/gallery/HomeMovie";
import { Tape, type TapeColor } from "@/components/ui/Scrap";

const tapeColors: TapeColor[] = ["rose", "mustard", "sage", "sky"];
const tapeFor = (i: number) => tapeColors[i % tapeColors.length];
/** Stable little tilt per photo so the album feels hand-placed. */
function tilt(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997;
  return ((h % 7) - 3) * 0.9;
}

type Filter = "All" | GalleryCategory;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(() => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const filters: Filter[] = ["All", ...galleryCategories.filter((c) => gallery.some((g) => g.category === c))];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="kraft relative scroll-mt-16 px-5 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="gallery-title"
          index="page 03"
          eyebrow="photo album"
          title="The Gallery of Her"
          tone="dark"
          intro="Every photo worth keeping. Pick a page of the album, then tap any print to see it up close."
        />

        {/* Filters */}
        <div role="group" aria-label="Filter photographs" className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "typed shrink-0 px-4 py-2.5 whitespace-nowrap shadow-photo transition-transform",
                filter === f ? "-rotate-2 bg-ink text-card" : "paper text-ink hover:-rotate-1",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">{`${items.length} photographs shown`}</p>

        {items.length === 0 ? (
          <p className="mt-16 text-center font-hand text-3xl text-card">This room is waiting for its first photograph.</p>
        ) : (
          <motion.ul key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="mt-12 columns-2 gap-4 sm:gap-8 md:columns-3">
              {items.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="break-inside-avoid pt-4 pb-4 sm:pb-6"
                >
                  <figure className="relative" style={{ transform: `rotate(${tilt(item.id)}deg)` }}>
                    {i % 3 !== 1 && <Tape color={tapeFor(i)} className="-top-3 left-1/2 w-20 -translate-x-1/2 -rotate-2" />}
                    <button
                      onClick={() => setOpen(i)}
                      className="group paper relative block w-full p-2 pb-1 text-left shadow-photo transition-transform duration-300 hover:z-10 hover:scale-[1.03] hover:rotate-0 sm:p-2.5"
                      aria-label={`Open photograph: ${item.caption ?? item.photo.alt}`}
                    >
                      <Photo photo={item.photo} sizes="(min-width: 768px) 33vw, 50vw" />
                      <span aria-hidden className="absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-full bg-card/90 text-ink opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                      <span className="block px-1 pt-1.5 pb-1 text-center font-hand text-xl leading-tight text-ink sm:text-[1.4rem]">
                        {item.caption ?? item.category.toLowerCase()}
                        {item.date && <span className="typed ml-1.5 text-[0.65rem] text-ink-soft">{item.date}</span>}
                      </span>
                    </button>
                  </figure>
                </motion.li>
              ))}
          </motion.ul>
        )}

        <HomeMovie />
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
