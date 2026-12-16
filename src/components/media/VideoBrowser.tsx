"use client";

import { FilterChips } from "@/components/FilterChips";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import type { Video } from "@/lib/data/cms";

const FILTERS = [
  { value: "all", label: "All videos" },
  { value: "signed", label: "With sign language" },
  { value: "documentary", label: "Documentaries" },
  { value: "health", label: "Health series" },
  { value: "event", label: "Events and messages" },
  { value: "tv", label: "On TV" },
];

/** Every video, newest first, with chips to filter by kind or sign language. */
export function VideoBrowser({ videos }: { videos: Video[] }) {
  return (
    <FilterChips
      label="Filter videos"
      options={FILTERS}
      items={videos}
      match={(video, value) => (value === "signed" ? Boolean(video.signed) : video.kind === value)}
      className="chips mda-chips"
      listClassName="mda-grid"
      noun="videos"
      render={(shown) =>
        shown.map((video) => (
          <article className="mda-card" id={`video-${video.youtubeId}`} key={video.youtubeId}>
            <VideoPlayer video={video} sizes="(max-width: 900px) 100vw, (max-width: 1280px) 50vw, 33vw" />
            <h3>{video.title}</h3>
            {video.summary && <p>{video.summary}</p>}
            <VideoFacts video={video} />
          </article>
        ))
      }
    />
  );
}

/** Date, sign language and captions. */
export function VideoFacts({ video }: { video: Video }) {
  return (
    <ul className="mda-facts">
      <li>
        <time dateTime={video.date}>{video.dateLabel}</time>
      </li>
      {video.signed && <li className="mda-facts__access">Sign language</li>}
      {video.captioned && <li className="mda-facts__access">Captions</li>}
    </ul>
  );
}
