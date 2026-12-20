import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface Props {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
}

/** Editorial section header: chapter number, eyebrow, display title, short intro. */
export function SectionHeading({ index, eyebrow, title, intro, align = "left", tone = "light", id }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", dark ? "text-champagne" : "text-wine")}>
        <span className="font-serif text-base tracking-normal italic normal-case">{index}</span>
        <span aria-hidden className={cn("h-px w-8", dark ? "bg-champagne/60" : "bg-champagne")} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-5 font-serif text-[2.6rem] leading-[1.02] font-light tracking-tight text-balance sm:text-6xl lg:text-7xl",
          dark ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-6 max-w-xl text-[0.98rem] leading-relaxed text-pretty", align === "center" && "mx-auto", dark ? "text-ivory/75" : "text-ink-soft")}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
