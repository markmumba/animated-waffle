"use client";

import Link from "next/link";
import { useState } from "react";
import type { Opportunity } from "@/lib/data/cms";

const CLOSED_PAGE = 6;

function closing(o: Opportunity) {
  if (o.status === "Closed") return { text: o.deadlineLabel ? `Closed ${o.deadlineLabel}` : "Closed", urgent: false };
  if (o.daysLeft === null) return { text: "Closing date in the advert", urgent: false };
  if (o.daysLeft === 0) return { text: "Closes today", urgent: true };
  if (o.daysLeft <= 7) return { text: `Closes in ${o.daysLeft} ${o.daysLeft === 1 ? "day" : "days"}`, urgent: true };
  return { text: `Closes in ${o.daysLeft} days`, urgent: false };
}

function Card({ o }: { o: Opportunity }) {
  const soon = closing(o);
  return (
    <li className={`opp-card ${o.status === "Closed" ? "opp-card--closed" : ""}`}>
      <div className="row">
        <span className="badge">{o.type}</span>
        <span className={`soon ${soon.urgent ? "soon--urgent" : ""}`}>{soon.text}</span>
      </div>
      <h3>
        <Link href={o.href}>{o.title}</Link>
      </h3>
      {o.summary && <p>{o.summary}</p>}
      <footer>
        <span>
          {o.deadlineLabel ? (
            <>
              Deadline <strong>{o.deadlineLabel}</strong>
            </>
          ) : (
            <>Posted {o.postedLabel}</>
          )}
        </span>
        <Link className="text-link" href={o.href} aria-hidden="true" tabIndex={-1}>
          {o.status === "Open" ? "View and apply" : "View advert"} →
        </Link>
      </footer>
    </li>
  );
}

/** Open opportunities first, with type chips; closed ones on request. */
export function OpportunityBoard({ opportunities }: { opportunities: Opportunity[] }) {
  const [type, setType] = useState("All");
  const [showClosed, setShowClosed] = useState(false);
  const [closedShown, setClosedShown] = useState(CLOSED_PAGE);

  const types = ["All", ...[...new Set(opportunities.map((o) => o.type))].sort()];
  const ofType = opportunities.filter((o) => type === "All" || o.type === type);
  const open = ofType
    .filter((o) => o.status === "Open")
    .sort((a, b) => (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999"));
  const closed = ofType.filter((o) => o.status === "Closed");

  return (
    <div className="oboard">
      <div className="chips" role="group" aria-label="Filter by type">
        {types.map((t) => (
          <button
            key={t}
            className="chip"
            type="button"
            aria-pressed={type === t}
            onClick={() => {
              setType(t);
              setClosedShown(CLOSED_PAGE);
            }}
          >
            {t} · {opportunities.filter((o) => t === "All" || o.type === t).length}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {`${open.length} open, ${closed.length} closed`}
      </p>

      <h3 className="oboard__head">Open now · {open.length}</h3>
      {open.length ? (
        <ul className="opp-grid">
          {open.map((o) => (
            <Card o={o} key={o.slug} />
          ))}
        </ul>
      ) : (
        <p className="oboard__empty">
          Nothing open in this category right now. New adverts are posted here and on the NUDIPU jobsite.
        </p>
      )}

      {closed.length > 0 && (
        <div className="oboard__closed">
          <button
            className="btn btn--outline btn--sm"
            type="button"
            aria-expanded={showClosed}
            aria-controls="closed-opps"
            onClick={() => setShowClosed(!showClosed)}
          >
            {showClosed ? "Hide" : "Show"} recently closed · {closed.length}
          </button>
          {showClosed && (
            <div id="closed-opps">
              <ul className="opp-grid">
                {closed.slice(0, closedShown).map((o) => (
                  <Card o={o} key={o.slug} />
                ))}
              </ul>
              {closedShown < closed.length && (
                <button
                  className="btn btn--outline btn--sm oboard__more"
                  type="button"
                  onClick={() => setClosedShown(closedShown + CLOSED_PAGE)}
                >
                  Show {Math.min(CLOSED_PAGE, closed.length - closedShown)} more
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
