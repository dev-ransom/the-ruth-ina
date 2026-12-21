"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Loader2, Mic, Pause, Play, RotateCcw } from "lucide-react";
import { VOICE_PLAY_EVENT } from "@/components/layout/MusicPlayer";
import { cn, formatTime } from "@/lib/utils";

type Status = "idle" | "loading" | "playing" | "paused" | "ended" | "error";

const BARS = 44;

/**
 * Voice-note player with a waveform-style progress bar.
 * Never autoplays. Pauses background music while playing.
 */
export function VoiceNote({ src, label }: { src: string; label: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // The file may fail (or load metadata) before React attaches its handlers; sync once on mount.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.error || a.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setStatus("error");
    else if (a.readyState >= 1 && Number.isFinite(a.duration)) setDuration(a.duration);
  }, []);

  // A gentle, deterministic "waveform" so it looks the same every visit.
  const bars = useMemo(
    () => Array.from({ length: BARS }, (_, i) => 0.28 + 0.72 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.43 + 1))),
    [],
  );
  const progress = duration ? time / duration : 0;

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || status === "error") return;
    if (!audio.paused) return audio.pause();
    try {
      if (status === "ended") audio.currentTime = 0;
      setStatus("loading");
      window.dispatchEvent(new Event(VOICE_PLAY_EVENT));
      await audio.play();
    } catch {
      setStatus(audio.error ? "error" : "paused");
    }
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = value;
    setTime(value);
  };

  const Icon =
    status === "loading" ? Loader2 : status === "playing" ? Pause : status === "ended" ? RotateCcw : status === "error" ? AlertCircle : Play;
  const buttonLabel =
    status === "playing" ? "Pause voice note" : status === "ended" ? "Play voice note again" : status === "paused" ? "Resume voice note" : "Play voice note";

  return (
    <div className="paper relative p-4 shadow-photo sm:p-5">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlaying={() => setStatus("playing")}
        onPause={() => setStatus((s) => (s === "ended" || s === "error" ? s : "paused"))}
        onWaiting={() => setStatus("loading")}
        onEnded={() => setStatus("ended")}
        onError={() => setStatus("error")}
      />
      <div className="flex items-center gap-4">
        <button
          onClick={toggle}
          disabled={status === "error"}
          aria-label={buttonLabel}
          className={cn(
            "relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-pen text-card transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:bg-ink-soft/40",
          )}
        >
          {status === "idle" && <span aria-hidden className="absolute inset-0 rounded-full border border-pen/40 motion-safe:animate-ping" />}
          <Icon aria-hidden className={cn("h-5 w-5", status === "loading" && "animate-spin", status === "idle" && "translate-x-[1px]")} />
        </button>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 typed text-ink lowercase">
            <Mic aria-hidden className="h-3.5 w-3.5" />
            {label}
          </p>

          <div className="relative mt-2 h-9">
            <div aria-hidden className="flex h-full items-center gap-[2px]">
              {bars.map((h, i) => {
                const played = i / BARS < progress;
                return (
                  <span
                    key={i}
                    className={cn(
                      "flex-1 rounded-full transition-colors duration-200",
                      played ? "bg-pen" : "bg-ink/20",
                      status === "playing" && "motion-safe:animate-pulse",
                    )}
                    style={{ height: `${h * 100}%`, animationDelay: `${(i % 7) * 120}ms` }}
                  />
                );
              })}
            </div>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={time}
              onChange={(e) => seek(Number(e.target.value))}
              disabled={!duration || status === "error"}
              aria-label="Voice note position"
              aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
            />
          </div>

          <div className="mt-1 flex justify-between text-[0.7rem] tabular-nums text-ink-soft" aria-live="off">
            <span>{formatTime(time)}</span>
            <span>{duration ? formatTime(duration) : "--:--"}</span>
          </div>
        </div>
      </div>
      <p className="mt-2 text-center font-hand text-xl text-ink-soft" aria-live="polite">
        {status === "error"
          ? "The voice note isn’t available just yet."
          : status === "ended"
            ? "Thank you for listening."
            : ""}
      </p>
    </div>
  );
}
