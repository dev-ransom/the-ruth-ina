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

type Filter = "All" | GalleryCategory;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = useMemo(() => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const filters: Filter[] = ["All", ...galleryCategories.filter((c) => gallery.some((g) => g.category === c))];

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative scroll-mt-16 bg-blush px-4 py-20 outline-none sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="gallery-title"
          index="Page 3"
          eyebrow="Photo desk"
          title="The Gallery of Her"
          intro="The photo desk has been working overtime. Pick a section, then open any frame to see it in full."
        />

        {/* Filters */}
        <div role="group" aria-label="Filter photographs" className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "shrink-0 border px-4 py-2.5 text-[0.72rem] font-bold tracking-[0.08em] whitespace-nowrap uppercase transition-colors",
                filter === f ? "border-ink bg-ink text-ivory" : "border-ink/40 bg-ivory text-ink hover:border-ink",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">{`${items.length} photographs shown`}</p>

        {items.length === 0 ? (
          <p className="mt-16 text-center font-serif text-xl text-ink-soft italic">This room is waiting for its first photograph.</p>
        ) : (
          <motion.ul key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="mt-10 columns-2 gap-3 sm:gap-5 md:columns-3">
              {items.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                  transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-3 break-inside-avoid sm:mb-5"
                >
                  <figure>
                    <button
                      onClick={() => setOpen(i)}
                      className="group relative block w-full overflow-hidden border border-ink bg-ivory p-1.5 text-left"
                      aria-label={`Open photograph: ${item.caption ?? item.photo.alt}`}
                    >
                      <Photo
                        photo={item.photo}
                        sizes="(min-width: 768px) 33vw, 50vw"
                        className="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]"
                      />
                      <span aria-hidden className="absolute top-3 right-3 grid h-8 w-8 place-items-center bg-ivory text-ink opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <figcaption className="mt-1.5 border-b border-ink/20 pb-2 font-serif text-[0.92rem] leading-snug text-ink">
                      {item.caption ?? <span className="text-ink-soft italic">{item.category}</span>}
                      {item.date && <span className="kicker ml-2 text-ink-soft">{item.date}</span>}
                    </figcaption>
                  </figure>
                </motion.li>
              ))}
          </motion.ul>
        )}
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
