"use client";

import { useEffect, useRef, useState } from "react";
import { Music2, Pause, VolumeX } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "playing" | "paused" | "unavailable";

/** Event the voice note dispatches so music politely steps aside. */
export const VOICE_PLAY_EVENT = "ruthina:voice-play";

/**
 * Floating background-music control. Never autoplays; sound starts only
 * when she presses it. A missing file shows "Music unavailable".
 */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const pause = () => audioRef.current?.pause();
    window.addEventListener(VOICE_PLAY_EVENT, pause);
    return () => window.removeEventListener(VOICE_PLAY_EVENT, pause);
  }, []);

  if (!profile.musicSrc) return null;

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || status === "unavailable") return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      setStatus("loading");
      audio.volume = 0.55;
      await audio.play();
    } catch {
      setStatus(audio.error ? "unavailable" : "paused");
    }
  };

  const playing = status === "playing";
  const label =
    status === "unavailable"
      ? "Music unavailable"
      : playing
        ? "Pause music"
        : status === "loading"
          ? "Loading music"
          : "Play music";

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      <audio
        ref={audioRef}
        src={profile.musicSrc}
        preload="none"
        loop
        onPlaying={() => setStatus("playing")}
        onPause={() => setStatus((s) => (s === "unavailable" ? s : "paused"))}
        onWaiting={() => setStatus("loading")}
        onError={() => setStatus("unavailable")}
      />
      <button
        onClick={toggle}
        disabled={status === "unavailable"}
        aria-pressed={playing}
        aria-label={label}
        title={status === "unavailable" ? "The music file hasn't been added yet" : profile.musicTitle}
        className={cn(
          "group flex h-12 items-center gap-3 rounded-full border border-champagne/50 bg-ivory/90 px-2 sm:pr-4 sm:pl-3 text-wine shadow-lift backdrop-blur-md transition-all",
          "hover:border-wine/40 disabled:cursor-not-allowed disabled:opacity-70",
        )}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-blush">
          {status === "unavailable" ? (
            <VolumeX aria-hidden className="h-4 w-4" />
          ) : playing ? (
            <Pause aria-hidden className="h-4 w-4" />
          ) : (
            <Music2 aria-hidden className={cn("h-4 w-4", status === "loading" && "animate-pulse")} />
          )}
        </span>
        <span className={cn(!playing && "hidden sm:flex")}>
          <Equalizer active={playing} />
        </span>
        <span aria-hidden className="hidden text-[0.68rem] font-semibold tracking-[0.18em] uppercase sm:inline">
          {label}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "playing" ? "Music playing" : status === "unavailable" ? "Music unavailable" : ""}
      </span>
    </div>
  );
}

function Equalizer({ active }: { active: boolean }) {
  return (
    <span aria-hidden className="flex h-4 items-end gap-[3px]">
      {[0.9, 0.5, 1, 0.65].map((h, i) => (
        <span
          key={i}
          className="w-[2px] rounded-full bg-wine/70 transition-[height] duration-300"
          style={{
            height: active ? `${h * 100}%` : "25%",
            animation: active ? `eq 1.${i + 1}s ease-in-out ${i * 0.15}s infinite alternate` : "none",
          }}
        />
      ))}
      <style>{`@keyframes eq{0%{transform:scaleY(.35)}100%{transform:scaleY(1)}}span[style*="eq "]{transform-origin:bottom}`}</style>
    </span>
  );
}
