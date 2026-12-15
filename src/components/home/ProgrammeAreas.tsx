"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { ProgrammeArea } from "@/lib/data/cms";
import { useMediaQuery } from "@/lib/hooks";

/**
 * Expanding programme cards: the card you point at, focus or tap opens and the
 * others narrow. Hover only opens cards on wide screens with a mouse; on phones
 * the cards stack and open downwards when tapped.
 */
/** `reach` is the number of people reached in that area, from the CRM. */
export function ProgrammeAreas({ areas }: { areas: (ProgrammeArea & { reach?: string })[] }) {
  const [openId, setOpenId] = useState(areas[0]?.id);
  const canHover = useMediaQuery("(hover: hover) and (min-width: 901px)");

  return (
    <ul className="areas">
      {areas.map((area) => {
        const open = area.id === openId;
        const style = {
          "--accent": area.accent,
          ...(area.image && {
            "--img": `url(${area.image})`,
            backgroundPosition: `center, ${area.imagePosition ?? "center"}`,
          }),
        } as CSSProperties;

        return (
          // Hover and focus only preview a card; the button inside is the real control.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
          <li
            key={area.id}
            className={`area area--${area.id}${open ? " is-open" : ""}`}
            style={style}
            onMouseEnter={() => canHover && setOpenId(area.id)}
            onFocus={() => setOpenId(area.id)}
          >
            <span className="area__dot" aria-hidden="true" />
            {!area.image && (
              <span className="area__soon" aria-hidden="true">
                Photo to come
              </span>
            )}
            <div className="area__body">
              <h3>
                <button
                  className="area__toggle"
                  type="button"
                  aria-expanded={open}
                  aria-controls={`area-${area.id}`}
                  onClick={() => setOpenId(area.id)}
                >
                  {area.title}
                </button>
              </h3>
              <p className="area__sub">{area.sub}</p>
              <div className="area__more" id={`area-${area.id}`}>
                <p>{area.body}</p>
                {area.reach && (
                  <p className="area__reach">
                    <strong>{area.reach}</strong> people reached so far
                  </p>
                )}
                <Link className="btn btn--sun btn--sm" href={area.cta.href}>
                  {area.cta.label}
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
