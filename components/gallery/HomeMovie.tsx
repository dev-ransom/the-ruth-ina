"use client";

import { useEffect, useRef, useState } from "react";
import { Film, Play } from "lucide-react";
import { homeMovie } from "@/data/video";
import { VOICE_PLAY_EVENT } from "@/components/layout/MusicPlayer";
import { cn } from "@/lib/utils";
import { Tape } from "@/components/ui/Scrap";
import { Reveal } from "@/components/ui/Reveal";

type Status = "idle" | "playing" | "paused" | "error";

/** A taped "home movie" print in the album. Plays only when pressed. */
export function HomeMovie() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  // The file may fail to load before React attaches onError; check once on mount.
  useEffect(() => {
    const v = videoRef.current;
    if (v && (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) setStatus("error");
  }, []);

  if (!homeMovie.src) return null;
  const portrait = homeMovie.orientation === "portrait";

  const play = async () => {
    const v = videoRef.current;
    if (!v) return;
    window.dispatchEvent(new Event(VOICE_PLAY_EVENT));
    try {
      await v.play();
    } catch {
      if (v.error) setStatus("error");
    }
  };

  return (
    <Reveal className={cn("relative mx-auto mt-16 lg:mt-24", portrait ? "max-w-sm" : "max-w-3xl")}>
      <p className="mb-4 text-center font-hand text-4xl font-bold text-card sm:text-5xl">{homeMovie.title}</p>
      <figure className="paper relative -rotate-1 p-3 pb-2 shadow-lift sm:p-4 sm:pb-3">
        <Tape color="mustard" className="-top-3 left-8 -rotate-6" />
        <Tape color="rose" className="-top-3 right-8 rotate-6" />

        <div className={cn("relative overflow-hidden bg-ink", portrait ? "aspect-[9/16]" : "aspect-video")}>
          {status === "error" ? (
            <div role="img" aria-label="Video placeholder" className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[linear-gradient(160deg,#e9e2d6_0%,#d9cfbf_100%)] text-center">
              <Film aria-hidden className="h-6 w-6 text-ink/45" strokeWidth={1.25} />
              <p className="font-type text-[0.75rem] text-ink/70">
                video to come
                <span className="block text-ink/50">{homeMovie.src.split("/").pop()}</span>
              </p>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                src={homeMovie.src}
                poster={homeMovie.poster ?? undefined}
                preload="metadata"
                playsInline
                controls={status !== "idle"}
                onPlay={() => {
                  setStatus("playing");
                  window.dispatchEvent(new Event(VOICE_PLAY_EVENT));
                }}
                onPause={() => setStatus((s) => (s === "error" ? s : "paused"))}
                onError={() => setStatus("error")}
                className="h-full w-full object-contain"
                aria-label={homeMovie.title}
              />
              {status === "idle" && (
                <button
                  onClick={play}
                  className="group absolute inset-0 grid place-items-center bg-ink/25 transition-colors hover:bg-ink/15"
                  aria-label="Play the video"
                >
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-card/95 text-pen shadow-lift transition-transform group-hover:scale-105">
                    <Play aria-hidden className="h-8 w-8 translate-x-0.5" fill="currentColor" />
                  </span>
                </button>
              )}
            </>
          )}
        </div>
        <figcaption className="mt-2 text-center font-hand text-2xl text-ink">{homeMovie.caption}</figcaption>
      </figure>
    </Reveal>
  );
}
