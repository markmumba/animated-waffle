"use client";

import { useEffect, useState } from "react";
import type { ProjectSummary } from "@/lib/data/cms";

const PAGE_SIZE = 6;
const STATUSES = ["Ongoing", "Completed", "All"] as const;

const unique = (values: string[]) => [...new Set(values)].filter(Boolean).sort();
const photo = (image?: string) => (image ? { backgroundImage: `url(${image})` } : undefined);

/** Filterable project list: status, search, theme, region and district. */
export function ProjectBrowser({ projects }: { projects: ProjectSummary[] }) {
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("Ongoing");
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("");
  const [region, setRegion] = useState("");
  const [district, setDistrict] = useState("");
  const [page, setPage] = useState(0);

  // A link to /projects#project-12 opens the tab and page that project is on.
  useEffect(() => {
    const id = Number(/^#project-(\d+)$/.exec(window.location.hash)?.[1]);
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const tab = target.status === "Ongoing" || target.status === "Completed" ? target.status : "All";
    const inTab = projects.filter((p) => tab === "All" || p.status === tab).sort((a, b) => b.startYear - a.startYear);
    const big = tab !== "Completed" ? inTab.find((p) => p.featured) : undefined;
    const index = inTab.filter((p) => p !== big).indexOf(target);
    let frame = requestAnimationFrame(() => {
      setStatus(tab);
      setPage(Math.max(0, Math.floor(index / PAGE_SIZE)));
      frame = requestAnimationFrame(() => document.getElementById(`project-${id}`)?.scrollIntoView());
    });
    return () => cancelAnimationFrame(frame);
  }, [projects]);

  const themes = unique(projects.map((p) => p.theme));
  const regions = unique(projects.flatMap((p) => p.regions));
  const districts = unique(projects.filter((p) => !region || p.regions.includes(region)).flatMap((p) => p.districts));
  const countFor = (s: string) => projects.filter((p) => s === "All" || p.status === s).length;

  const q = query.trim().toLowerCase();
  const narrowed = Boolean(q || theme || region || district);
  const matches = projects
    .filter((p) => status === "All" || p.status === status)
    .filter((p) => !q || `${p.title} ${p.summary} ${p.theme}`.toLowerCase().includes(q))
    .filter((p) => !theme || p.theme === theme)
    .filter((p) => !region || p.regions.includes(region))
    .filter((p) => !district || p.districts.includes(district))
    .sort((a, b) => b.startYear - a.startYear);

  // The featured project gets the big card, but only on the default view.
  const featured = !narrowed && status !== "Completed" ? matches.find((p) => p.featured) : undefined;
  const list = matches.filter((p) => p !== featured);
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const shown = list.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  // Any filter change goes back to the first page.
  const change =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setPage(0);
    };

  return (
    <>
      <form className="fbar" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="row">
          <div className="seg" role="group" aria-label="Project status">
            {STATUSES.map((s) => (
              <button key={s} type="button" aria-pressed={status === s} onClick={() => change(setStatus)(s)}>
                {s === "All" ? "All" : `${s} · ${countFor(s)}`}
              </button>
            ))}
          </div>
          <div className="search" style={{ width: 400, maxWidth: "100%" }}>
            <label className="sr-only" htmlFor="pq">
              Search projects
            </label>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M12 12 L16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              id="pq"
              type="search"
              placeholder="Search projects"
              value={query}
              onChange={(e) => change(setQuery)(e.target.value)}
            />
          </div>
        </div>
        <div className="row">
          <div className="selects">
            <label className="select">
              Theme{" "}
              <select value={theme} onChange={(e) => change(setTheme)(e.target.value)}>
                <option value="">All themes</option>
                {themes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="select">
              Region{" "}
              <select
                value={region}
                onChange={(e) => {
                  change(setRegion)(e.target.value);
                  setDistrict("");
                }}
              >
                <option value="">All regions</option>
                {regions.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="select">
              District{" "}
              <select value={district} onChange={(e) => change(setDistrict)(e.target.value)}>
                <option value="">Any</option>
                {districts.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
          </div>
          <span className="fbar__count" role="status">
            {matches.length} {matches.length === 1 ? "project" : "projects"} · newest first
          </span>
        </div>
      </form>

      {featured && (
        <article className="featured" id={`project-${featured.id}`}>
          <div
            className="photo"
            role={featured.image ? "img" : undefined}
            aria-label={featured.image ? featured.imageAlt : undefined}
            style={photo(featured.image)}
          >
            <span className="pill pill--sun">Featured project</span>
          </div>
          <div className="featured__body">
            <div className="row" style={{ gap: "var(--space-2-5)", alignItems: "center" }}>
              <span className="tag">{featured.theme}</span>
              <span className="status">{featured.status}</span>
            </div>
            <h2>{featured.title}</h2>
            <p>{featured.summary}</p>
            <Progress project={featured} />
            <div className="facts">
              <p>
                <strong>{featured.districts.length}</strong>districts
              </p>
              <p>
                <strong>{featured.regions.length}</strong>regions
              </p>
              <p>
                <strong>
                  {featured.startYear}–{featured.endYear}
                </strong>
                timeline
              </p>
            </div>
            <a className="btn btn--cyan" href={`/projects#project-${featured.id}`} style={{ alignSelf: "flex-start" }}>
              Read about this project <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      )}

      {shown.length > 0 ? (
        <div className="pgrid">
          {shown.map((p) => (
            // Photo card: on hover or keyboard focus it grows and shows the summary,
            // timeline and a button. Touch screens always show them (see projects.css).
            <a className="pcard" href={`/projects#project-${p.id}`} id={`project-${p.id}`} key={p.id}>
              <div className="pcard__photo" aria-hidden="true" style={photo(p.image)} />
              <div className="pcard__content">
                <div className="pcard__tags">
                  <span className="pcard__tag">{p.theme}</span>
                  <span className="pcard__status">{p.status}</span>
                </div>
                <h3>{p.title}</h3>
                <div className="pcard__more">
                  <div>
                    <p>{p.summary}</p>
                    {p.status === "Ongoing" && (
                      <div className="pcard__bar" aria-hidden="true">
                        <span style={{ width: `${p.timeElapsed}%` }} />
                      </div>
                    )}
                    <small>
                      {p.status === "Ongoing" && (
                        <>
                          <strong>{p.timeElapsed}% of timeline</strong> ·{" "}
                        </>
                      )}
                      {p.coverage} · {p.startYear}–{p.endYear}
                    </small>
                    <span className="pcard__cta" aria-hidden="true">
                      See the project →
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        !featured && <p className="pempty">No projects match. Try fewer filters, or choose All.</p>
      )}

      {pages > 1 && (
        <nav className="pagination" aria-label="Pages">
          <span>
            Showing {page * PAGE_SIZE + 1}–{page * PAGE_SIZE + shown.length} of {list.length}
          </span>
          <div className="row">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className="page-num"
                aria-current={i === page ? "page" : undefined}
                aria-label={`Page ${i + 1}`}
                onClick={() => setPage(i)}
              >
                {i + 1}
              </button>
            ))}
            <button
              type="button"
              className="page-num"
              disabled={page === pages - 1}
              onClick={() => setPage((n) => Math.min(pages - 1, n + 1))}
            >
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
        </nav>
      )}
    </>
  );
}

function Progress({ project }: { project: ProjectSummary }) {
  const total = project.endYear - project.startYear + 1;
  const current = Math.min(total, Math.max(1, Math.ceil((project.timeElapsed / 100) * total)));
  return (
    <div>
      <div className="progress-label">
        <span>
          Year {current} of {total}
        </span>
        <strong>{project.timeElapsed}% of timeline</strong>
      </div>
      <div className="bar" role="img" aria-label={`${project.timeElapsed}% of the project timeline has passed`}>
        <span style={{ width: `${project.timeElapsed}%` }} />
      </div>
    </div>
  );
}
