"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryItem } from "@/types";
import { Photo } from "@/components/ui/Photo";

const ratio = { portrait: 0.8, tall: 2 / 3, landscape: 1.5, square: 1 } as const;

interface Props {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}

/** Full-screen photo viewer. Arrow keys / swipe to move, Escape to close, focus is trapped and restored. */
export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const isOpen = index !== null && items.length > 0;
  const item = isOpen ? items[index!] : null;

  const prev = useCallback(() => index !== null && onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => index !== null && onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    if (!isOpen) return;
    returnFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      returnFocus.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose, prev, next]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) next();
    else if (info.offset.x > 60) prev();
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="on-dark fixed inset-0 z-[65] flex flex-col bg-[#2a1d21]/95 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="flex items-center justify-between px-4 py-3 text-ivory/80 sm:px-6">
            <p className="text-xs tracking-[0.2em] uppercase" aria-live="polite">
              {index! + 1} / {items.length}
            </p>
            <button ref={closeRef} onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ivory/10" aria-label="Close photo viewer">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                drag={items.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                className="relative flex h-full w-full max-w-4xl flex-col items-center justify-center"
              >
                <div className="relative h-[min(72svh,900px)] w-full">
                  {item.photo.src ? (
                    <Photo photo={item.photo} fit="fill" objectFit="contain" sizes="100vw" eager className="bg-transparent" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="relative max-h-full w-full"
                        style={{ aspectRatio: ratio[item.photo.shape], maxWidth: `calc(min(72svh, 900px) * ${ratio[item.photo.shape]})` }}
                      >
                        <Photo photo={item.photo} fit="fill" sizes="100vw" />
                      </div>
                    </div>
                  )}
                </div>
                <figcaption className="mt-4 max-w-xl px-4 text-center text-ivory">
                  <p className="eyebrow text-champagne">{item.category}</p>
                  {item.caption && <p className="mt-2 font-serif text-xl italic">{item.caption}</p>}
                  {item.date && <p className="mt-1 text-xs text-ivory/60">{item.date}</p>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button onClick={prev} aria-label="Previous photo" className="absolute bottom-[-3.5rem] left-4 grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory hover:bg-ivory/10 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button onClick={next} aria-label="Next photo" className="absolute right-4 bottom-[-3.5rem] grid h-12 w-12 place-items-center rounded-full border border-ivory/20 text-ivory hover:bg-ivory/10 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          <div className="h-20 sm:h-8" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
