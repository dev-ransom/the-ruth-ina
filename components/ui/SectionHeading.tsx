import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface Props {
  /** Page label, e.g. "Page 2". */
  index: string;
  /** Newspaper section name, e.g. "Profile". */
  eyebrow: string;
  title: React.ReactNode;
  /** The "deck": a one-line standfirst under the headline. */
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
}

/** Newspaper section header: thick rule, section slug, page number, headline, deck. */
export function SectionHeading({ index, eyebrow, title, intro, align = "left", tone = "light", id }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn(align === "center" && "text-center")} y={12}>
      <div className={cn("flex items-baseline justify-between border-t-4 pt-2", dark ? "border-ivory" : "border-ink")}>
        <p className={cn("kicker", dark ? "text-ivory" : "text-ink")}>{eyebrow}</p>
        <p className={cn("kicker", dark ? "text-ivory/60" : "text-ink-soft")}>{index}</p>
      </div>
      <div className={cn("mt-1 border-t", dark ? "border-ivory/40" : "border-ink/30")} />
      <h2
        id={id}
        className={cn(
          "mt-6 font-display text-[2.6rem] leading-[0.98] font-black tracking-[-0.02em] text-balance sm:text-6xl lg:text-[5.2rem]",
          align === "center" && "mx-auto max-w-4xl",
          dark ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-5 max-w-2xl font-serif text-xl leading-snug italic text-pretty sm:text-[1.4rem]",
            align === "center" && "mx-auto",
            dark ? "text-ivory/80" : "text-ink-soft",
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
