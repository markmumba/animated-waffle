"use client";

import { useState } from "react";
import type { MemberOrganisation } from "@/lib/data/cms";

const INITIAL = 9;

/** Member organisations with a search box that filters as you type. */
export function OrganisationList({ organisations, total }: { organisations: MemberOrganisation[]; total: number }) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const q = query.trim().toLowerCase();
  const results = organisations.filter(
    (o) => !q || [o.abbr, o.name, o.serves].some((field) => field.toLowerCase().includes(q)),
  );
  const shown = showAll || q ? results : results.slice(0, INITIAL);

  return (
    <>
      <form className="search orgs-search" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="sr-only" htmlFor="oq">
          Search member organisations
        </label>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 12 L16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input id="oq" type="search" placeholder="Search organisations" value={query} onChange={(e) => setQuery(e.target.value)} />
      </form>

      <div className="orgs">
        {shown.map((org) => (
          <a className="org" href={org.href ?? "#organisations"} key={org.abbr}>
            <span className="org__mark" aria-hidden="true">
              {org.abbr}
            </span>
            <div>
              <h3>{org.name}</h3>
              <p>{org.serves}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="orgs-foot">
        <span role="status">
          {q
            ? `${results.length} ${results.length === 1 ? "organisation matches" : "organisations match"} “${query.trim()}”`
            : `Showing ${shown.length} of ${total} member organisations`}
        </span>
        {!q && !showAll && results.length > INITIAL && (
          <button className="btn btn--outline btn--sm" type="button" onClick={() => setShowAll(true)}>
            Show all {results.length}
          </button>
        )}
      </div>
    </>
  );
}
