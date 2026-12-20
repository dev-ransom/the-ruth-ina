import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Scribble } from "./Scrap";

interface Props {
  /** Small typed label, e.g. "page 02". */
  index: string;
  /** Typed chapter name. */
  eyebrow: string;
  /** Handwritten title. */
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
}

/** Scrapbook page heading: typed label, big handwritten title with a pen scribble, short note. */
export function SectionHeading({ index, eyebrow, title, intro, align = "left", tone = "light", id }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center")} y={14}>
      <p className={cn("typed inline-block px-2 py-0.5", dark ? "bg-card/90 text-ink" : "bg-card text-ink-soft shadow-[0_1px_2px_rgb(0_0_0/0.08)]")}>
        {index} — {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-3 font-hand text-[3.4rem] leading-[0.95] font-bold text-balance sm:text-7xl lg:text-[5.5rem]",
          dark ? "text-card" : "text-ink",
        )}
      >
        {title}
      </h2>
      <Scribble className={cn("mt-1 w-56 sm:w-72", align === "center" && "mx-auto", dark && "text-tape-mustard")} />
      {intro && (
        <p className={cn("mt-5 max-w-xl font-serif text-lg leading-relaxed italic text-pretty", align === "center" && "mx-auto", dark ? "text-card/85" : "text-ink-soft")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
