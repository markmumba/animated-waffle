"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { usePageFocus } from "@/lib/hooks";

export type Union = { id: number; district: string; region: string };

const PAGE_SIZE = 7;

/**
 * District union search. Works without JavaScript too: the form submits
 * ?district= and ?region= to this page. With JavaScript it filters in place,
 * and the result count is announced to screen readers.
 */
export function UnionFinder({ unions, regions, total }: { unions: Union[]; regions: string[]; total: number }) {
  const params = useSearchParams();
  const [district, setDistrict] = useState(params.get("district") ?? "");
  const [region, setRegion] = useState(params.get("region") ?? "");
  const [query, setQuery] = useState({ district, region });
  const [page, setPage] = useState(0);
  const { target, goTo } = usePageFocus<HTMLDivElement>(setPage);

  const q = query.district.trim().toLowerCase();
  const results = unions
    .filter((u) => (!q || u.district.toLowerCase().includes(q)) && (!query.region || u.region === query.region))
    .sort((a, b) => a.district.localeCompare(b.district));
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const shown = results.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const filtered = Boolean(q || query.region);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setQuery({ district, region });
    setPage(0);
  }

  return (
    <div className="finder">
      <form className="finder__form" role="search" aria-labelledby="ff-title" action="/members#find" onSubmit={onSubmit}>
        <h3 id="ff-title">Search by district</h3>
        <p>Your district union is where you join, get help and meet other members.</p>
        <label>
          District or town
          <input
            name="district"
            placeholder="e.g. Gulu"
            autoComplete="address-level2"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          />
        </label>
        <label>
          Region
          <select name="region" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">All regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn--primary" type="submit">
          Find union
        </button>
      </form>

      <div className="unions">
        <div className="unions__head" ref={target} tabIndex={-1}>
          <strong role="status">
            {filtered
              ? `${results.length} ${results.length === 1 ? "union" : "unions"} found`
              : `${total} district unions`}
          </strong>
          <span>A–Z</span>
        </div>

        {shown.map((u) => (
          <article className="union" key={u.id}>
            <div>
              <h3>{u.district} District Union</h3>
              <small>{u.region} region</small>
            </div>
            <span className="col-region">{u.region} region</span>
            <span className="col-chair">Chair: name to confirm</span>
            <a className="tel col-call btn btn--outline btn--sm" href="/contact">
              Contact<span className="sr-only"> {u.district} District Union</span>
            </a>
          </article>
        ))}

        {results.length === 0 && (
          <p className="unions__empty">
            No union matches that search. Try another spelling, or call the national office and we&apos;ll put you in
            touch.
          </p>
        )}

        {pages > 1 && (
          <nav className="pagination" aria-label="Pages" style={{ marginTop: "var(--space-5)" }}>
            <span>
              Showing {page * PAGE_SIZE + 1}–{page * PAGE_SIZE + shown.length} of {results.length}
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
      </div>
    </div>
  );
}
