"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { YouthStory } from "@/lib/data/cms";

/**
 * Story tabs following the ARIA tabs pattern: Tab moves into the selected tab,
 * the arrow keys (and Home and End) move between stories.
 */
export function YouthStories({ stories }: { stories: YouthStory[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const story = stories[selected];

  function select(i: number) {
    const next = (i + stories.length) % stories.length;
    setSelected(next);
    tabs.current[next]?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    const moves: Record<string, number> = {
      ArrowRight: selected + 1,
      ArrowLeft: selected - 1,
      Home: 0,
      End: stories.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key]);
    }
  }

  return (
    <div className="stories" id="stories">
      <div className="tabs" role="tablist" aria-label="Youth stories">
        {stories.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            className="tab"
            type="button"
            role="tab"
            id={`story-tab-${i}`}
            aria-selected={i === selected}
            aria-controls="story-panel"
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={onKeyDown}
          >
            {s.name}
            <span className="place">, {s.place}</span>
          </button>
        ))}
      </div>
      <div id="story-panel" role="tabpanel" aria-labelledby={`story-tab-${selected}`}>
        <figure className="story" style={{ margin: 0 }}>
          <div className="photo" role="img" aria-label={`Placeholder: ${story.photoCaption}`}>
            <span className="photo__caption">Photo: {story.photoCaption}</span>
          </div>
          <div className="story__text">
            <blockquote>“{story.quote}”</blockquote>
            <figcaption>
              <cite>
                <strong>{story.person}</strong>
                {story.role}
              </cite>
            </figcaption>
          </div>
        </figure>
      </div>
    </div>
  );
}
