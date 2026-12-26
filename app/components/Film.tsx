"use client";

import { useLayoutEffect, useRef, useState } from "react";

type Props = {
  /** The file name in /public/video: the video, its poster and its captions share it. */
  name: string;
  label: string;
  length: string;
  /** Where the button sits on the poster, so it doesn't cover what's drawn there. */
  button?: "middle" | "low";
};

// A narrated video. It has sound, so it only plays when asked, and nothing but the poster
// is downloaded until then. When it ends, the poster comes back. Changing `name` while it
// plays swaps the video and carries on from the same moment.
export function Film({ name, label, length, button = "middle" }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const at = useRef(0);
  const playing = useRef(false);
  const shown = useRef(name);
  /** The moment to go back to once the swapped-in video has loaded. */
  const resume = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (shown.current === name) return;
    shown.current = name;
    if (started) resume.current = at.current;
  }, [name, started]);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.focus();
    video.play().catch(() => setStarted(false));
  };
  const loaded = () => {
    const video = videoRef.current;
    if (!video || resume.current === null) return;
    video.currentTime = resume.current;
    resume.current = null;
    if (playing.current) video.play().catch(() => {});
  };
  const reset = () => {
    setStarted(false);
    at.current = 0;
    playing.current = false;
    videoRef.current?.load();
  };

  return (
    <div className="film" data-button={button}>
      <video
        ref={videoRef}
        className="film__video"
        src={`/video/${name}.mp4`}
        poster={`/video/${name}.webp`}
        controls={started}
        playsInline
        preload={started ? "metadata" : "none"}
        tabIndex={started ? 0 : -1}
        aria-label={label}
        onPlay={() => (playing.current = true)}
        onPause={() => (playing.current = false)}
        onTimeUpdate={(e) => {
          // a swap rewinds to 0 before the new video has loaded: that isn't a moment to keep
          if (resume.current === null) at.current = e.currentTarget.currentTime;
        }}
        onLoadedMetadata={loaded}
        onEnded={reset}
      >
        <track
          key={name}
          kind="captions"
          src={`/video/${name}.vtt`}
          srcLang="en"
          label="English"
        />
      </video>
      {!started && (
        <button type="button" className="film__play" onClick={play}>
          <span className="film__pill">
            <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
              <path
                d="M2 2.2v11.6L12 8z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
            <span className="film__label">Watch the video</span>
            <span className="film__time">{length}</span>
          </span>
        </button>
      )}
    </div>
  );
}
