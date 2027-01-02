"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PhoneMockup } from "@/app/components/PhoneMockup";

/** Someone at the table, and what they say while the clip plays, timed to the recording. */
export type Cue = {
  name: string;
  color: string;
  text: string;
  /** When they say it, in seconds. What they said stays up until the clip starts over. */
  at: number;
  /** When it's locked in the app: the next player has the floor and this one settles back. */
  until: number;
  /** The speaker changes their mind: from `at`, the bubble says `text` instead. */
  then?: { at: number; text: string };
  /** Which side of the phone they sit on. */
  side: "left" | "right";
  /** Height of their row on the phone, 0 (top) to 1 (bottom). */
  y: number;
};

/**
 * A camera move, timed to the recording: from `at` seconds, the phone is shown `scale`
 * times bigger, centred on the point (`x`, `y`) of its screen (0 to 1 on both axes).
 */
export type Shot = { at: number; scale: number; x: number; y: number };

type Props = {
  /** A real screen recording, sped up only where nothing happens. */
  src: string;
  poster: string;
  label: string;
  cues?: Cue[];
  /** Push in on what's happening. Each shot eases into the next. */
  camera?: Shot[];
  tilt?: "left" | "right" | "none";
  width?: string;
  className?: string;
  /**
   * Leave out to let the clip run itself: loop while on screen. Pass it to drive the clip
   * from outside (the steps play one after another): it plays once while true, and goes
   * back to its first frame when false.
   */
  playing?: boolean;
  /** Called when a driven clip reaches its last frame. */
  onEnded?: () => void;
  /** Change it to start a driven clip over from the top. */
  take?: number;
};

const REDUCE = "(prefers-reduced-motion: reduce)";
const reducedMotion = () => window.matchMedia(REDUCE).matches;
const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

// How long the speaker stalls (a small "no" shake) before the bubble changes its words.
const STALL = 0.5;

// The app's own player picture, so the person beside the phone and the row on it match.
function PersonGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="8.2" r="3.9" />
      <path d="M4.6 19.2c0-3.7 3.3-5.9 7.4-5.9s7.4 2.2 7.4 5.9c0 .9-.6 1.4-1.4 1.4H6c-.8 0-1.4-.5-1.4-1.4Z" />
    </svg>
  );
}

// A phone playing a real screen recording, with the people it's keeping score for sitting
// around it. Each sits level with their own row in the app. They speak on the clip's clock,
// so "Two." lands just before it's tapped in, and what they said stays beside the number.
export function PhoneVideo({
  src,
  poster,
  label,
  cues = [],
  camera = [],
  tilt = "none",
  width,
  className,
  playing,
  onEnded,
  take,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const driven = playing !== undefined;
  // the clip's clock in tenths, so the page re-renders ten times a second at most
  const [t, setT] = useState(0);

  // Self-run: play while on screen, loop.
  useEffect(() => {
    if (driven) return;
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !still) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(wrap);
    return () => io.disconnect();
  }, [driven]);

  // Driven: play from the start when switched on, rewind when switched off.
  useEffect(() => {
    if (!driven) return;
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [driven, playing, take]);

  // Bubbles follow the clip's clock while it runs.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || (cues.length === 0 && camera.length === 0)) return;
    let raf = 0;
    const read = () => setT(Math.round(video.currentTime * 10) / 10);
    const tick = () => {
      read();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      read();
    };
    // a rewind lands while the clip may already be running again: only settle if it's paused
    const seeked = () => (video.paused ? stop() : read());
    video.addEventListener("play", start);
    video.addEventListener("pause", stop);
    video.addEventListener("seeked", seeked);
    return () => {
      cancelAnimationFrame(raf);
      video.removeEventListener("play", start);
      video.removeEventListener("pause", stop);
      video.removeEventListener("seeked", seeked);
    };
  }, [cues.length, camera.length]);

  // the latest shot that has started; reduced motion keeps the wide view
  const still = useSyncExternalStore(
    subscribeReducedMotion,
    reducedMotion,
    () => false,
  );
  const shot = still ? undefined : [...camera].reverse().find((c) => t >= c.at);

  return (
    <div
      ref={wrapRef}
      className={`relative${className ? ` ${className}` : ""}`}
    >
      <div
        className="phone-camera"
        style={
          shot
            ? {
                transform: `scale(${shot.scale})`,
                transformOrigin: `${shot.x * 100}% ${shot.y * 100}%`,
              }
            : undefined
        }
      >
        <PhoneMockup tilt={tilt} width={width}>
          <video
            ref={videoRef}
            className="phone__video"
            src={src}
            poster={poster}
            muted
            loop={!driven}
            playsInline
            preload="metadata"
            aria-label={label}
            onEnded={driven ? onEnded : undefined}
          />
        </PhoneMockup>
      </div>
      {cues.map((c) => {
        const spoken = still || t >= c.at;
        const speaking = !still && spoken && t < c.until;
        const changed = c.then !== undefined && (still || t >= c.then.at);
        const stalling =
          c.then !== undefined && !changed && t >= c.then.at - STALL;
        const text = changed && c.then ? c.then.text : c.text;
        return (
          <span
            key={c.name}
            className={`caller caller--${c.side}`}
            data-state={speaking ? "speaking" : spoken ? "said" : "waiting"}
            style={{ top: `${c.y * 100}%`, ["--who" as string]: c.color }}
            aria-hidden="true"
          >
            <span className="caller__face">
              <PersonGlyph />
            </span>
            <span
              className="caller__bubble"
              data-stall={stalling ? "true" : undefined}
            >
              <span
                key={text}
                className="caller__text"
                data-swap={changed ? "true" : undefined}
              >
                {text}
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}
