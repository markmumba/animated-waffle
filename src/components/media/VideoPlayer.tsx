"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/data/cms";

const PLAY_EVENT = "nudipu:video-play";

/**
 * A poster with a play button. YouTube loads only after the visitor presses
 * play, so the page stays light and YouTube sets no cookies before then.
 * Starting one video closes any other that is open.
 */
export function VideoPlayer({ video, sizes, priority }: { video: Video; sizes: string; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!playing) return;
    const self = frame.current;
    // The button has gone, so move keyboard focus to the player.
    self?.focus();
    window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: self }));
    const onPlay = (event: Event) => {
      if ((event as CustomEvent).detail !== self) setPlaying(false);
    };
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [playing]);

  if (playing) {
    return (
      <div className="mda-player">
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0${video.captioned ? "" : "&cc_load_policy=1"}`}
          title={video.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button className="mda-player" type="button" onClick={() => setPlaying(true)}>
      <Image src={video.poster} alt="" fill sizes={sizes} priority={priority} />
      <span className="mda-player__play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span className="mda-player__time" aria-hidden="true">
        {video.length}
      </span>
      <span className="sr-only">
        Play video: {video.title}, {video.lengthLabel}
      </span>
    </button>
  );
}
