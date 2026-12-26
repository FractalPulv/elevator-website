"use client";

import { useRef, useState } from "react";

// The app in a minute, with a narrator. It has sound, so it only plays when asked, and
// nothing but the poster is downloaded until then. When it ends, the poster comes back.
export function AppFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.focus();
    video.play().catch(() => setStarted(false));
  };
  const reset = () => {
    setStarted(false);
    videoRef.current?.load();
  };

  return (
    <div className="film">
      <video
        ref={videoRef}
        className="film__video"
        src="/video/app.mp4"
        poster="/video/app.webp"
        controls={started}
        playsInline
        preload="none"
        tabIndex={started ? 0 : -1}
        aria-label="Elevator Scoreboard keeping score of a card game"
        onEnded={reset}
      >
        <track
          kind="captions"
          src="/video/app.vtt"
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
            <span className="film__time">1:13</span>
          </span>
        </button>
      )}
    </div>
  );
}
