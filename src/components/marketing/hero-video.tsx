"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type HeroVideoProps = {
  className?: string;
};

export function HeroVideo({ className }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activated, setActivated] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!activated) return;
    const video = videoRef.current;
    if (!video) return;
    video.load();
    void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [activated]);

  async function togglePlay() {
    if (!activated) {
      setActivated(true);
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <div
      className={cn("hero-video-frame absolute inset-[6%] overflow-hidden rounded-[1.75rem]", className)}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] border border-white/30 bg-slate-950 shadow-[0_30px_80px_rgba(2,6,23,0.5)]">
        {!activated ? (
          <Image
            src="/videos/hero-poster.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover"
          />
        ) : null}

        <video
          ref={videoRef}
          className={cn(
            "absolute inset-0 h-full w-full object-cover",
            !activated && "invisible",
          )}
          poster="/videos/hero-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          onTimeUpdate={(event) => {
            const video = event.currentTarget;
            if (!video.duration) return;
            setProgress((video.currentTime / video.duration) * 100);
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Positive Futures Training intro — instructor leading an online lesson"
        >
          {activated ? (
            <>
              <source src="/videos/hero-learning.webm" type="video/webm" />
              <source src="/videos/hero-learning.mp4" type="video/mp4" />
            </>
          ) : null}
        </video>

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,30,54,0.35)_0%,rgba(4,30,54,0.12)_40%,rgba(4,30,54,0.72)_100%)]"
          aria-hidden
        />

        <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4 sm:p-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-black/35 px-3 py-1 text-xs font-semibold text-white">
            <span className="size-2 rounded-full bg-rose-500" />
            Live lesson
          </span>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[var(--eb-amber)] px-2.5 py-1 text-[10px] font-bold tracking-wide text-[var(--eb-navy)] uppercase">
              HD
            </span>
            {activated ? (
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white transition hover:bg-black/50"
                aria-label={muted ? "Unmute intro video" : "Mute intro video"}
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            ) : null}
          </div>
        </div>

        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <button
            type="button"
            onClick={() => void togglePlay()}
            className="flex size-20 items-center justify-center rounded-full bg-white/95 text-[var(--eb-navy)] shadow-[0_0_0_12px_rgba(255,255,255,0.15)] transition hover:scale-105 sm:size-24"
            aria-label={playing ? "Pause intro video" : "Play intro video"}
          >
            {playing ? (
              <Pause className="size-8 fill-current sm:size-9" />
            ) : (
              <Play className="size-8 fill-current sm:size-10" />
            )}
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-4 pt-10 sm:p-5 sm:pt-12">
          <div className="mb-3">
            <p className="hero-ui-title text-sm text-white">Continue learning</p>
            <p className="hero-ui-meta mt-1 text-xs text-sky-100/85">
              {activated
                ? playing
                  ? "Playing intro"
                  : "Paused"
                : "Tap play to watch"}
            </p>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#eab308,#14b8a6,#0284c7)] transition-[width] duration-200 ease-linear"
              style={{ width: `${activated ? Math.max(progress, 4) : 8}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
