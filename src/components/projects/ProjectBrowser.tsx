"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ProjectSummary } from "@/lib/data/cms";
import { usePageFocus } from "@/lib/hooks";

const PAGE_SIZE = 6;
const STATUSES = ["Ongoing", "Completed", "All"] as const;

const unique = (values: string[]) => [...new Set(values)].filter(Boolean).sort();

/** Filterable project list: status, search, theme, region and district. */
export function ProjectBrowser({ projects }: { projects: ProjectSummary[] }) {
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("Ongoing");
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("");
  const [region, setRegion] = useState("");
  const [district, setDistrict] = useState("");
  const [page, setPage] = useState(0);
  const { target, goTo } = usePageFocus<HTMLUListElement>(setPage);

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
        <article className="tile tile--wide" id={`project-${featured.id}`}>
          <div className="tile__photo">
            {featured.image && (
              <Image
                src={featured.image}
                alt={featured.imageAlt ?? ""}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            )}
          </div>
          <div className="tile__body">
            <p className="meta-label">
              Featured project · {featured.theme} · {featured.status}
            </p>
            <h3 className="tile__title--lg">{featured.title}</h3>
            <p>{featured.summary}</p>
            <Progress project={featured} />
            <dl className="facts">
              <div>
                <dt>Districts</dt>
                <dd>{featured.districts.length}</dd>
              </div>
              <div>
                <dt>Regions</dt>
                <dd>{featured.regions.length}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>
                  {featured.startYear}–{featured.endYear}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      )}

      {shown.length > 0 ? (
        <ul
          className="tiles tiles--3"
          ref={target}
          tabIndex={-1}
          aria-label={pages > 1 ? `Projects, page ${page + 1} of ${pages}` : "Projects"}
        >
          {shown.map((p) => (
            <li className="tile" id={`project-${p.id}`} key={p.id}>
              <div className="tile__photo">
                {p.image && (
                  <Image src={p.image} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                )}
              </div>
              <div className="tile__body">
                <p className="meta-label">
                  {p.theme} · {p.status}
                </p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                {p.status === "Ongoing" && <Progress project={p} />}
                <p className="meta-label">
                  {p.coverage} · {p.startYear}–{p.endYear}
                </p>
              </div>
            </li>
          ))}
        </ul>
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
                onClick={() => goTo(i)}
              >
                {i + 1}
              </button>
            ))}
            <button
              type="button"
              className="page-num"
              disabled={page === pages - 1}
              onClick={() => goTo(Math.min(pages - 1, page + 1))}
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
    <div className="progress">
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
