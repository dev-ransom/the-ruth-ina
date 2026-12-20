"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onOpen: () => void;
  /** Content of the card that slides out once opened. */
  children: React.ReactNode;
  sealLabel: string;
  className?: string;
  /** Wax seal initial. */
  monogram?: string;
  /** Small handwritten line on the front of the envelope. */
  address?: string;
}

/**
 * Paper envelope with a wax seal. Pressing the seal lifts the flap and
 * the card rises out. Reused by the Invitation (and themed for the Letter).
 */
export function Envelope({ open, onOpen, children, sealLabel, className, monogram = "R", address }: Props) {
  return (
    <div className={cn("relative w-[min(88vw,340px)]", className)} style={{ perspective: 1200 }}>
      <div className="relative aspect-[17/11]">
        {/* back of envelope */}
        <div className="absolute inset-0 rounded-md bg-[#efdcd7] shadow-lift" />

        {/* the card */}
        <motion.div
          initial={false}
          animate={open ? { y: "-64%", zIndex: 30 } : { y: "0%", zIndex: 10 }}
          transition={{
            y: { duration: 1.1, delay: open ? 0.55 : 0, ease: [0.22, 1, 0.36, 1] },
            zIndex: { delay: open ? 1.25 : 0 },
          }}
          className="paper absolute inset-x-3 top-3 bottom-3 rounded-sm border border-champagne/40 shadow-soft"
          inert={!open}
        >
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={{ duration: 0.6, delay: open ? 0.6 : 0 }}
            className="flex h-full flex-col items-center justify-center px-5 py-4 text-center"
          >
            {children}
          </motion.div>
        </motion.div>

        {/* front pocket */}
        <div
          aria-hidden
          className="absolute inset-0 z-20 rounded-md bg-[#f6e8e4]"
          style={{ clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 z-20 rounded-md"
          style={{
            clipPath: "polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)",
            background: "linear-gradient(160deg, rgb(255 255 255 / 0.35), transparent 45%), linear-gradient(to top, rgb(128 75 89 / 0.06), transparent)",
          }}
        />

        {address && (
          <p aria-hidden className="absolute inset-x-0 bottom-[9%] z-20 text-center font-serif text-lg text-wine/80 italic">
            {address}
          </p>
        )}

        {/* flap */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ rotateX: open ? 180 : 0, zIndex: open ? 5 : 25 }}
          transition={{ rotateX: { duration: 0.8, ease: [0.65, 0, 0.35, 1] }, zIndex: { delay: open ? 0.35 : 0.5 } }}
          className="absolute inset-x-0 top-0 h-[62%] origin-top"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 bg-[#f1ded9]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", backfaceVisibility: "hidden" }} />
          <div className="absolute inset-0 bg-[#e8d0cb]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }} />
        </motion.div>

        {/* wax seal */}
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={open}
          aria-label={sealLabel}
          initial={false}
          animate={open ? { scale: 0.6, opacity: 0 } : { scale: 1, opacity: 1 }}
          whileHover={open ? undefined : { scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.4 }}
          className={cn(
            "absolute top-[62%] left-1/2 z-40 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full",
            "bg-[radial-gradient(circle_at_35%_30%,#a3606f,#804b59_55%,#5e3441)] font-serif text-2xl text-ivory italic shadow-[0_6px_16px_-4px_rgb(94_52_65/0.6),inset_0_-3px_6px_rgb(0_0_0/0.2),inset_0_2px_3px_rgb(255_255_255/0.25)]",
            open && "pointer-events-none",
          )}
        >
          <span aria-hidden className="absolute inset-1.5 rounded-full border border-ivory/25" />
          {monogram}
        </motion.button>
      </div>
    </div>
  );
}
