"use client";

import { useState } from "react";
import { usePageFocus } from "@/lib/hooks";
import type { Resource } from "@/lib/data/cms";

const PAGE_SIZE = 8;
/** Cover colour per document type, in the order the type boxes show. */
const TYPES: { type: string; label: string; cover?: string }[] = [
  { type: "Annual report", label: "Annual reports" },
  { type: "Research", label: "Research", cover: "cover--cyan" },
  { type: "Policy and plan", label: "Policies and plans", cover: "cover--deep" },
  { type: "Guide", label: "Guides", cover: "cover--cyan" },
  { type: "Publication", label: "Publications", cover: "cover--cyan" },
  { type: "Press release", label: "Press statements" },
];

/** Type tiles, then the searchable, filterable document list. */
export function ResourceBrowser({ resources, newsletterCount }: { resources: Resource[]; newsletterCount: number }) {
  const [type, setType] = useState("");
  const [year, setYear] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const { target: results, goTo } = usePageFocus<HTMLHeadingElement>(setPage);

  const years = [...new Set(resources.map((r) => r.year))].sort((a, b) => b - a);
  const q = query.trim().toLowerCase();
  const matches = resources
    .filter((r) => !type || r.type === type)
    .filter((r) => !year || r.year === Number(year))
    .filter((r) => !q || `${r.title} ${r.type} ${r.theme ?? ""}`.toLowerCase().includes(q));
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const shown = matches.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const label = (t: string) => TYPES.find((x) => x.type === t)?.label ?? t;

  const change =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setPage(0);
    };
  const clear = () => {
    setType("");
    setYear("");
    setQuery("");
    setPage(0);
  };

  return (
    <>
      <section className="sec rtypes" aria-labelledby="t-title">
        <h2 className="sec-title" id="t-title">
          Browse by Type
        </h2>
        <div className="types">
          {TYPES.map((t) => (
            <button
              key={t.type}
              type="button"
              className="type"
              aria-pressed={type === t.type}
              onClick={() => {
                change(setType)(type === t.type ? "" : t.type);
                results.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              <strong>{resources.filter((r) => r.type === t.type).length}</strong>
              <span>{t.label}</span>
            </button>
          ))}
          <a className="type" href="#newsletter">
            <strong>{newsletterCount}</strong>
            <span>Newsletters</span>
          </a>
        </div>
      </section>

      <section className="library" id="library" aria-label="Document library">
        <form className="filters" role="search" aria-label="Filter documents" onSubmit={(e) => e.preventDefault()}>
          <div className="row">
            <h2>Filter</h2>
            <button type="button" className="text-link filters__clear" onClick={clear}>
              Clear all
            </button>
          </div>
          <label className="filters__field">
            <span>Search</span>
            <input
              type="search"
              value={query}
              placeholder="e.g. annual report"
              onChange={(e) => change(setQuery)(e.target.value)}
            />
          </label>
          <label className="filters__field">
            <span>Type</span>
            <select value={type} onChange={(e) => change(setType)(e.target.value)}>
              <option value="">All types</option>
              {TYPES.map((t) => (
                <option key={t.type} value={t.type}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className="filters__field">
            <span>Year</span>
            <select value={year} onChange={(e) => change(setYear)(e.target.value)}>
              <option value="">Any year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </form>

        <div className="results">
          <div className="results__head">
            <h2 ref={results} tabIndex={-1} aria-live="polite">
              {matches.length} {matches.length === 1 ? "document" : "documents"}
              {type && <span className="sr-only">, {label(type)}</span>}
            </h2>
            {type && (
              <button className="active-filter" type="button" onClick={() => change(setType)("")}>
                {label(type)} <span aria-hidden="true">✕</span>
                <span className="sr-only">Remove filter</span>
              </button>
            )}
          </div>

          {shown.length === 0 && <p className="rempty">No documents match. Try another type, year or word.</p>}

          {shown.map((r) => (
            <article className="doc" key={r.slug}>
              <div className={`cover ${TYPES.find((t) => t.type === r.type)?.cover ?? ""}`} aria-hidden="true">
                {r.type}
              </div>
              <div className="doc__body">
                <span className="tag">
                  {r.type} · {r.dateLabel}
                  {r.theme && ` · ${r.theme}`}
                </span>
                <h3>
                  <a href={r.files[0]?.href}>{r.title}</a>
                </h3>
              </div>
              <div className="doc__dl">
                {r.files.map((f, i) => (
                  <a key={f.href} className={`btn btn--sm ${i === 0 ? "btn--primary" : "btn--outline"}`} href={f.href}>
                    Download {f.format}
                    <span className="sr-only">: {r.title}</span>
                  </a>
                ))}
              </div>
            </article>
          ))}

          {pages > 1 && (
            <nav className="pagination" aria-label="Document pages">
              <span>
                Showing {page * PAGE_SIZE + 1}–{page * PAGE_SIZE + shown.length} of {matches.length}
              </span>
              <div className="row">
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    className="page-num"
                    type="button"
                    aria-current={i === page ? "page" : undefined}
                    aria-label={`Page ${i + 1}`}
                    onClick={() => goTo(i)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
