"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Flame, Wind } from "lucide-react";
import { finale } from "@/data/finale";
import { cn, scrollToSection } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";

const PETAL_COLORS = ["#d9a6ad", "#f4e5e5", "#c9ad85", "#e9c3c8", "#804b59"];

function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const r = (n: number) => Math.abs(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;
        return {
          left: r(1) * 100,
          size: 8 + r(2) * 12,
          delay: r(3) * 1.8,
          duration: 5 + r(4) * 4,
          drift: (r(5) - 0.5) * 160,
          spin: (r(6) - 0.5) * 720,
          color: PETAL_COLORS[i % PETAL_COLORS.length],
          round: r(7) > 0.5,
        };
      }),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <motion.span
          key={i}
          className="absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.round ? 1 : 1.4),
            background: p.color,
            borderRadius: p.round ? "50% 0 50% 50%" : "60% 40% 60% 40%",
            opacity: 0.85,
          }}
          initial={{ y: "-10vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "110vh", x: p.drift, rotate: p.spin, opacity: [0, 1, 1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
        />
      ))}
    </div>
  );
}

function Candle({ lit, onBlow, index }: { lit: boolean; onBlow: () => void; index: number }) {
  return (
    <button
      onClick={onBlow}
      disabled={!lit}
      aria-label={lit ? `Blow out candle ${index + 1}` : `Candle ${index + 1} is out`}
      className="group relative flex h-24 w-9 flex-col items-center justify-end rounded-full disabled:cursor-default"
    >
      {/* flame */}
      <span className="relative mb-1 h-9 w-5">
        <AnimatePresence>
          {lit ? (
            <motion.span
              key="flame"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.2, y: -6 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <span className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgb(255_214_150/0.55),transparent_65%)]" />
              <span
                className="flame absolute inset-x-0.5 inset-y-0 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-[radial-gradient(ellipse_at_50%_75%,#fffbe8_0%,#ffd88a_35%,#f39c5a_70%,rgb(217_120_80/0)_100%)] group-hover:scale-110"
                style={{ animationDelay: `${index * 0.23}s` }}
              />
            </motion.span>
          ) : (
            <motion.span
              key="smoke"
              initial={{ opacity: 0.6, y: 0, scale: 0.6 }}
              animate={{ opacity: 0, y: -40, scale: 1.6 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="absolute inset-x-1 bottom-0 h-6 rounded-full bg-ink-soft/30 blur-[4px]"
            />
          )}
        </AnimatePresence>
      </span>
      {/* wick */}
      <span className="h-1.5 w-px bg-ink" />
      {/* candle */}
      <span className="h-12 w-3 rounded-t-sm bg-[repeating-linear-gradient(135deg,#fff9f5_0_5px,#d9a6ad_5px_8px)] shadow-[inset_-2px_0_3px_rgb(0_0_0/0.08)]" />
    </button>
  );
}

export function Finale() {
  const [lit, setLit] = useState<boolean[]>(() => Array(finale.candles).fill(true));
  const [round, setRound] = useState(0);
  const reduce = useReducedMotion();
  const allOut = lit.every((l) => !l);

  const blow = (i: number) => setLit((prev) => prev.map((l, j) => (j === i ? false : l)));
  const blowAll = () => lit.forEach((_, i) => window.setTimeout(() => blow(i), i * 140));
  const relight = () => {
    setLit(Array(finale.candles).fill(true));
    setRound((r) => r + 1);
  };

  return (
    <section
      id="finale"
      aria-labelledby="finale-title"
      className="relative scroll-mt-20 overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_50%_60%,#f4e5e5_0%,#fff9f5_75%)] px-5 py-24 outline-none sm:px-8 lg:py-32"
    >
      {allOut && !reduce && <Petals key={round} />}

      <div className="relative mx-auto max-w-3xl text-center">
        <SectionHeading
          id="finale-title"
          index="VII."
          eyebrow="The finale"
          align="center"
          title={<>Make a <em className="text-wine">Wish</em></>}
          intro={finale.prompt}
        />

        {/* Cake */}
        <div className="relative mx-auto mt-14 flex w-full max-w-sm flex-col items-center">
          <div
            aria-hidden
            className={cn(
              "absolute top-0 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_210_150/0.35),transparent_70%)] transition-opacity duration-1000",
              allOut ? "opacity-0" : "opacity-100",
            )}
          />
          <div role="group" aria-label="Candles" className="relative z-10 flex items-end gap-2 sm:gap-3">
            {lit.map((l, i) => (
              <Candle key={i} index={i} lit={l} onBlow={() => blow(i)} />
            ))}
          </div>

          {/* top tier */}
          <div aria-hidden className="relative -mt-1 h-20 w-52 rounded-t-2xl rounded-b-md bg-gradient-to-b from-ivory to-blush shadow-soft sm:w-60">
            <div className="absolute inset-x-0 top-0 h-6 rounded-t-2xl bg-[#fffdfb]" />
            <svg viewBox="0 0 240 24" preserveAspectRatio="none" className="absolute inset-x-0 top-4 h-6 w-full text-rose">
              <path d="M0 0h240v6c-8 0-8 12-16 12s-8-10-16-10-8 14-16 14-8-12-16-12-8 8-16 8-8-12-16-12-8 16-16 16-8-14-16-14-8 10-16 10-8-12-16-12-8 14-16 14-8-10-16-10-8 12-16 12-8-8-16-8V0Z" fill="currentColor" />
            </svg>
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-3">
              {Array.from({ length: 7 }, (_, i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-champagne" />)}
            </div>
          </div>
          {/* bottom tier */}
          <div aria-hidden className="relative h-24 w-72 rounded-t-xl rounded-b-md bg-gradient-to-b from-blush to-[#ecd3d6] shadow-lift sm:w-80">
            <div className="absolute inset-x-0 top-0 h-5 rounded-t-xl bg-ivory" />
            <svg viewBox="0 0 320 24" preserveAspectRatio="none" className="absolute inset-x-0 top-3 h-6 w-full text-ivory">
              <path d="M0 0h320v4c-10 0-10 14-20 14s-10-10-20-10-10 16-20 16-10-12-20-12-10 8-20 8-10-14-20-14-10 12-20 12-10-10-20-10-10 14-20 14-10-12-20-12-10 10-20 10-10-14-20-14-10 12-20 12-10-8-20-8-10 12-20 12-10-10-20-10V0Z" fill="currentColor" />
            </svg>
            <p className="absolute inset-x-0 bottom-4 font-serif text-xl text-wine italic">RuthIna</p>
          </div>
          {/* stand */}
          <div aria-hidden className="h-3 w-80 rounded-full bg-gradient-to-b from-champagne/80 to-champagne shadow-soft sm:w-96" />
          <div aria-hidden className="h-8 w-4 bg-gradient-to-b from-champagne to-champagne/70" />
          <div aria-hidden className="h-2 w-28 rounded-full bg-champagne/80" />
        </div>

        <div className="mt-10 min-h-[11rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            {!allOut ? (
              <motion.div key="prompt" exit={{ opacity: 0 }} className="flex flex-col items-center gap-3">
                <p className="text-sm text-ink-soft">Tap each flame, or blow them all out at once.</p>
                <button
                  onClick={blowAll}
                  className="inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-[0.7rem] font-semibold tracking-[0.2em] text-ivory uppercase shadow-soft transition-colors hover:bg-wine-deep"
                >
                  <Wind aria-hidden className="h-4 w-4" />
                  Blow out the candles
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="message"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-5xl leading-none font-light text-wine sm:text-7xl">{finale.message}</p>
                <p className="mx-auto mt-5 max-w-md text-[0.98rem] leading-relaxed text-ink-soft">{finale.subMessage}</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={relight}
                    className="inline-flex items-center gap-2 rounded-full border border-wine/30 px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.2em] text-wine uppercase transition-colors hover:bg-wine hover:text-ivory"
                  >
                    <Flame aria-hidden className="h-3.5 w-3.5" />
                    Light them again
                  </button>
                  <button
                    onClick={() => scrollToSection("invitation")}
                    className="inline-flex items-center gap-2 rounded-full bg-wine px-5 py-2.5 text-[0.7rem] font-semibold tracking-[0.2em] text-ivory uppercase shadow-soft transition-colors hover:bg-wine-deep"
                  >
                    <ArrowUp aria-hidden className="h-3.5 w-3.5" />
                    Back to the beginning
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
