"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

function clock(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const remain = whole % 60;
  return `${minutes}:${String(remain).padStart(2, "0")}`;
}

export function MediaBar({
  kind,
  src,
  onComplete,
  tone = "dark",
}: {
  kind: "video" | "audio";
  src: string;
  onComplete: () => void;
  tone?: "dark" | "paper";
}) {
  const mediaRef = useRef<HTMLVideoElement | HTMLAudioElement>(null);
  const watchedRef = useRef(0);
  const finished = useRef(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [watched, setWatched] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    watchedRef.current = 0;
    finished.current = false;
    setTime(0);
    setDuration(0);
    setWatched(0);
    setPlaying(false);
    const media = mediaRef.current;
    if (!media) return;
    media.load();
    void media.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [src]);

  function hold(media: HTMLMediaElement) {
    if (media.currentTime > watchedRef.current + 0.35) media.currentTime = watchedRef.current;
  }

  function tick(media: HTMLMediaElement) {
    hold(media);
    const seen = Math.max(watchedRef.current, media.currentTime);
    watchedRef.current = seen;
    setWatched(seen);
    setTime(media.currentTime);
    if (Number.isFinite(media.duration)) setDuration(media.duration);
    if (!finished.current && media.duration > 0 && media.currentTime >= media.duration - 0.3) {
      finished.current = true;
      onComplete();
    }
  }

  function seek(ratio: number) {
    const media = mediaRef.current;
    if (!media || !duration) return;
    const target = Math.min(duration, Math.max(0, ratio * duration));
    if (target > watchedRef.current + 0.05) return;
    media.currentTime = target;
    setTime(target);
  }

  function toggle() {
    const media = mediaRef.current;
    if (!media) return;
    if (media.paused) {
      void media.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      return;
    }
    media.pause();
    setPlaying(false);
  }

  const played = duration ? Math.min(100, (time / duration) * 100) : 0;
  const seen = duration ? Math.min(100, (watched / duration) * 100) : 0;
  const paper = tone === "paper";
  const element =
    kind === "video" ? (
      <video
        ref={mediaRef as RefObject<HTMLVideoElement>}
        src={src}
        playsInline
        preload="auto"
        className={paper ? "max-h-72 w-full bg-[#1c1915] object-contain" : "aspect-video w-full bg-black object-contain"}
        onTimeUpdate={(event) => tick(event.currentTarget)}
        onSeeking={(event) => hold(event.currentTarget)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => tick(mediaRef.current!)}
      />
    ) : (
      <audio
        ref={mediaRef as RefObject<HTMLAudioElement>}
        src={src}
        preload="auto"
        onTimeUpdate={(event) => tick(event.currentTarget)}
        onSeeking={(event) => hold(event.currentTarget)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => mediaRef.current && tick(mediaRef.current)}
      />
    );

  return (
    <div className={paper ? "text-[#1c1915]" : "overflow-hidden rounded-2xl bg-[#14110e] text-[#fffdf8] shadow-lg"}>
      {element}
      <Transport
        paper={paper}
        playing={playing}
        muted={muted}
        played={played}
        seen={seen}
        time={time}
        duration={duration}
        label={kind === "video" ? "Video progress. You can move back, not forward." : "Audio progress. You can move back, not forward."}
        onToggle={toggle}
        onSeek={(ratio) => seek(ratio)}
        onMute={() => {
          const media = mediaRef.current;
          if (!media) return;
          media.muted = !media.muted;
          setMuted(media.muted);
        }}
      />
    </div>
  );
}

function Transport({
  paper,
  playing,
  muted,
  played,
  seen,
  time,
  duration,
  label,
  onToggle,
  onSeek,
  onMute,
}: {
  paper: boolean;
  playing: boolean;
  muted: boolean;
  played: number;
  seen: number;
  time: number;
  duration: number;
  label: string;
  onToggle: () => void;
  onSeek: (ratio: number) => void;
  onMute: () => void;
}) {
  return (
    <div className={paper ? "flex items-center gap-3 border-t border-[#eadfce] px-1 py-3" : "flex items-center gap-3 px-3 py-3"}>
      <button type="button" onClick={onToggle} className={paper ? "grid size-9 shrink-0 place-items-center rounded-full bg-[#14332f] text-[#fffdf8]" : "grid size-9 shrink-0 place-items-center rounded-full bg-white/10"} aria-label={playing ? "Pause" : "Play"}>
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
      <button
        type="button"
        className={paper ? "relative h-2 flex-1 overflow-hidden rounded-full bg-[#e7dccb]" : "relative h-2 flex-1 overflow-hidden rounded-full bg-white/20"}
        aria-label={label}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          onSeek((event.clientX - rect.left) / rect.width);
        }}
      >
        <span className={paper ? "absolute inset-y-0 left-0 bg-[#d9c7a4]" : "absolute inset-y-0 left-0 bg-white/35"} style={{ width: `${seen}%` }} />
        <span className="absolute inset-y-0 left-0 bg-[#a97832]" style={{ width: `${played}%` }} />
      </button>
      <span className={paper ? "w-24 shrink-0 text-right text-xs font-semibold text-[#5c5346] tabular-nums" : "w-24 shrink-0 text-right text-xs font-semibold tabular-nums"}>
        {clock(time)} / {clock(duration)}
      </span>
      <button type="button" className={paper ? "grid size-9 shrink-0 place-items-center rounded-full bg-[#14332f] text-[#fffdf8]" : "grid size-9 shrink-0 place-items-center rounded-full bg-white/10"} aria-label={muted ? "Unmute" : "Mute"} onClick={onMute}>
        {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
      </button>
    </div>
  );
}

export function NarrationBar({
  sources,
  spoken,
  onComplete,
}: {
  sources: string[];
  spoken: string;
  onComplete: () => void;
}) {
  const clipsRef = useRef<HTMLAudioElement[]>([]);
  const indexRef = useRef(0);
  const watchedRef = useRef(0);
  const finished = useRef(false);
  const modeRef = useRef<"audio" | "speech">("audio");
  const speechOffset = useRef(0);
  const speechStamp = useRef(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const mutedRef = useRef(false);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [watched, setWatched] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const durationRef = useRef(0);

  function finish() {
    if (finished.current) return;
    finished.current = true;
    setPlaying(false);
    completeRef.current();
  }

  function totalDuration() {
    return clipsRef.current.reduce((sum, clip) => sum + (clip.duration || 0), 0);
  }

  function place() {
    let cursor = 0;
    clipsRef.current.forEach((clip, index) => {
      if (index < indexRef.current) cursor += clip.duration || 0;
      if (index === indexRef.current) cursor += clip.currentTime || 0;
    });
    return cursor;
  }

  function remember(value: number) {
    const seen = Math.max(watchedRef.current, value);
    watchedRef.current = seen;
    setWatched(seen);
    setTime(value);
    const length = modeRef.current === "audio" ? totalDuration() : durationRef.current;
    if (length > 0) setDuration(length);
    if (!finished.current && length > 0 && value >= length - 0.3) finish();
  }

  function playClip(index: number) {
    const clips = clipsRef.current;
    clips.forEach((clip, clipIndex) => {
      if (clipIndex !== index) clip.pause();
    });
    const clip = clips[index];
    if (!clip) {
      finish();
      return;
    }
    indexRef.current = index;
    clip.muted = mutedRef.current;
    void clip.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }

  function speakFrom(ratio: number) {
    const words = spoken.split(/\s+/).filter(Boolean);
    const estimate = durationRef.current || Math.max(6, words.length / 2.4);
    window.speechSynthesis?.cancel();
    if (words.length === 0) return;
    const start = Math.min(words.length - 1, Math.max(0, Math.floor(ratio * words.length)));
    speechOffset.current = (start / Math.max(1, words.length)) * estimate;
    speechStamp.current = performance.now();
    const utterance = new SpeechSynthesisUtterance(words.slice(start).join(" "));
    utterance.lang = "en-GB";
    utterance.rate = 1;
    utterance.volume = mutedRef.current ? 0 : 1;
    utteranceRef.current = utterance;
    utterance.onend = () => {
      // Cancelling a replaced utterance also fires end; only the current one finishes the screen.
      if (finished.current || utteranceRef.current !== utterance) return;
      remember(estimate);
      finish();
    };
    window.speechSynthesis?.speak(utterance);
    setPlaying(true);
  }

  useEffect(() => {
    let gone = false;
    finished.current = false;
    watchedRef.current = 0;
    indexRef.current = 0;
    setTime(0);
    setDuration(0);
    setWatched(0);
    setPlaying(false);
    const created: HTMLAudioElement[] = [];
    const ready: Array<HTMLAudioElement | null> = [];
    const pending = sources.filter(Boolean);
    let left = pending.length;

    const clockTimer = window.setInterval(() => {
      if (gone || finished.current || modeRef.current !== "speech") return;
      if (!window.speechSynthesis?.speaking && !window.speechSynthesis?.pending) return;
      const elapsed = speechOffset.current + (performance.now() - speechStamp.current) / 1000;
      remember(Math.min(durationRef.current, elapsed));
    }, 200);

    function startSpeech() {
      if (gone) return;
      modeRef.current = "speech";
      const words = spoken.split(/\s+/).filter(Boolean);
      const estimate = Math.max(6, words.length / 2.4);
      durationRef.current = estimate;
      setDuration(estimate);
      if (words.length === 0) {
        finish();
        return;
      }
      speakFrom(0);
    }

    function startAudio(list: HTMLAudioElement[]) {
      if (gone) return;
      modeRef.current = "audio";
      clipsRef.current = list;
      const length = list.reduce((sum, clip) => sum + (clip.duration || 0), 0);
      durationRef.current = length;
      setDuration(length);
      list.forEach((clip, index) => {
        clip.addEventListener("timeupdate", () => {
          if (indexRef.current !== index) return;
          remember(place());
        });
        clip.addEventListener("seeking", () => {
          let before = 0;
          list.forEach((item, itemIndex) => {
            if (itemIndex < index) before += item.duration || 0;
          });
          if (before + clip.currentTime > watchedRef.current + 0.35) clip.currentTime = Math.max(0, watchedRef.current - before);
        });
        clip.addEventListener("ended", () => {
          if (indexRef.current !== index) return;
          if (index + 1 < list.length) playClip(index + 1);
          else remember(totalDuration());
        });
      });
      playClip(0);
    }

    if (left === 0) startSpeech();
    for (const src of pending) {
      const audio = new Audio(src);
      audio.preload = "auto";
      created.push(audio);
      const slot = created.length - 1;
      const settle = (ok: boolean) => {
        ready[slot] = ok && Number.isFinite(audio.duration) && audio.duration > 0 ? audio : null;
        left -= 1;
        if (left === 0) {
          const list = ready.filter((item): item is HTMLAudioElement => Boolean(item));
          if (list.length) startAudio(list);
          else startSpeech();
        }
      };
      audio.addEventListener("loadedmetadata", () => settle(true), { once: true });
      audio.addEventListener("error", () => settle(false), { once: true });
    }

    return () => {
      gone = true;
      window.clearInterval(clockTimer);
      created.forEach((audio) => {
        audio.pause();
        audio.src = "";
      });
      clipsRef.current = [];
      utteranceRef.current = null;
      window.speechSynthesis?.cancel();
    };
    // The narration files identify the screen. Spoken text is the fallback for that same screen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sources.join("|")]);

  function seek(ratio: number) {
    const length = modeRef.current === "audio" ? totalDuration() : durationRef.current;
    if (!length) return;
    const target = Math.min(length, Math.max(0, ratio * length));
    if (target > watchedRef.current + 0.05) return;
    if (modeRef.current === "speech") {
      speakFrom(target / length);
      remember(target);
      return;
    }
    let cursor = 0;
    for (let index = 0; index < clipsRef.current.length; index += 1) {
      const clip = clipsRef.current[index];
      if (cursor + clip.duration >= target || index === clipsRef.current.length - 1) {
        playClip(index);
        clip.currentTime = Math.max(0, target - cursor);
        remember(target);
        return;
      }
      cursor += clip.duration;
    }
  }

  function toggle() {
    if (modeRef.current === "speech") {
      if (playing) {
        // speechSynthesis.pause() is ignored on Android, so stop the voice and resume from this point later.
        const at = speechOffset.current + (performance.now() - speechStamp.current) / 1000;
        utteranceRef.current = null;
        window.speechSynthesis?.cancel();
        remember(Math.min(durationRef.current, at));
        setPlaying(false);
        return;
      }
      speakFrom(durationRef.current ? Math.min(1, time / durationRef.current) : 0);
      return;
    }
    const clip = clipsRef.current[indexRef.current];
    if (!clip) return;
    if (clip.paused) {
      void clip.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      return;
    }
    clip.pause();
    setPlaying(false);
  }

  const played = duration ? Math.min(100, (time / duration) * 100) : 0;
  const seen = duration ? Math.min(100, (watched / duration) * 100) : 0;

  return (
    <Transport
      paper
      playing={playing}
      muted={muted}
      played={played}
      seen={seen}
      time={time}
      duration={duration}
      label="Audio progress. You can move back, not forward."
      onToggle={toggle}
      onSeek={seek}
      onMute={() => {
        mutedRef.current = !mutedRef.current;
        setMuted(mutedRef.current);
        const clip = clipsRef.current[indexRef.current];
        if (clip) clip.muted = mutedRef.current;
        // Restart speech at the new volume only while it is playing, so muting never starts a paused voice.
        if (modeRef.current === "speech" && playing) speakFrom(durationRef.current ? Math.min(1, time / durationRef.current) : 0);
      }}
    />
  );
}

export function ReadingBar({ seconds, onComplete }: { seconds: number; onComplete: () => void }) {
  const [elapsed, setElapsed] = useState(0);
  const finished = useRef(false);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  useEffect(() => {
    finished.current = false;
    setElapsed(0);
    const started = performance.now();
    const timer = window.setInterval(() => {
      const next = Math.min(seconds, (performance.now() - started) / 1000);
      setElapsed(next);
      if (!finished.current && next >= seconds - 0.05) {
        finished.current = true;
        completeRef.current();
      }
    }, 200);
    return () => window.clearInterval(timer);
  }, [seconds]);

  const ratio = seconds ? Math.min(100, (elapsed / seconds) * 100) : 0;

  return (
    <div className="rounded-2xl bg-[#14110e] px-4 py-3 text-[#fffdf8]">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold">
        <span>Reading this screen</span>
        <span className="tabular-nums">
          {clock(elapsed)} / {clock(seconds)}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/20">
        <div className="h-full bg-[#e4c39a]" style={{ width: `${ratio}%` }} />
      </div>
    </div>
  );
}
