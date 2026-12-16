"use client";

import Link from "next/link";
import { useState } from "react";
import type { NewsStory } from "@/lib/data/cms";

const PAGE_SIZE = 9;

/** All stories: topic chips, search and pages of nine. */
export function NewsBrowser({ stories }: { stories: NewsStory[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  const topics = ["All", ...[...new Set(stories.map((s) => s.topic))].sort()];
  const q = query.trim().toLowerCase();
  const matches = stories
    .filter((s) => topic === "All" || s.topic === topic)
    .filter((s) => !q || `${s.title} ${s.summary}`.toLowerCase().includes(q));
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const shown = matches.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const count = (t: string) => stories.filter((s) => t === "All" || s.topic === t).length;

  return (
    <>
      <div className="filterbar">
        <div className="chips" role="group" aria-label="Filter by topic">
          {topics.map((t) => (
            <button
              key={t}
              className="chip"
              type="button"
              aria-pressed={topic === t}
              onClick={() => {
                setTopic(t);
                setPage(0);
              }}
            >
              {t} <span className="chip__count">{count(t)}</span>
            </button>
          ))}
        </div>
        <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="sr-only" htmlFor="news-q">
            Search news
          </label>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 12 L16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            id="news-q"
            type="search"
            placeholder="Search stories"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
          />
        </form>
      </div>

      <p className="sr-only" role="status">
        {`${matches.length} ${matches.length === 1 ? "story" : "stories"}`}
      </p>

      {shown.length ? (
        <ul className="grid">
          {shown.map((s) => (
            <li key={s.slug}>
              <Link className="card" href={s.href}>
                <div
                  className="photo"
                  aria-hidden="true"
                  style={s.image ? { backgroundImage: `url(${s.image.src})` } : undefined}
                />
                <div>
                  <span className="meta">
                    {s.topic} <span>· {s.dateLabel}</span>
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                  <span className="read">{s.readMinutes} min read</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="nempty">No stories match. Try another topic or fewer words.</p>
      )}

      {pages > 1 && (
        <nav className="pagination" aria-label="Story pages">
          <span>
            Showing {page * PAGE_SIZE + 1}–{page * PAGE_SIZE + shown.length} of {matches.length} stories
          </span>
          <div className="row">
            <button className="page-num" type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>
              <span aria-hidden="true">←</span> Previous
            </button>
            {Array.from({ length: pages }, (_, i) => i)
              .filter((i) => Math.abs(i - page) <= 2 || i === 0 || i === pages - 1)
              .map((i) => (
                <button
                  key={i}
                  className="page-num"
                  type="button"
                  aria-current={i === page ? "page" : undefined}
                  aria-label={`Page ${i + 1}`}
                  onClick={() => setPage(i)}
                >
                  {i + 1}
                </button>
              ))}
            <button className="page-num" type="button" disabled={page === pages - 1} onClick={() => setPage(page + 1)}>
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
