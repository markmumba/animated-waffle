"use client";

import Image from "next/image";
import { FilterChips } from "@/components/FilterChips";
import type { Person } from "@/lib/data/cms";

const GROUPS = [
  { value: "council", label: "Executive council" },
  { value: "secretariat", label: "Secretariat" },
];

/** Leadership heading, the council/secretariat chips and the people in the chosen group. */
export function Leadership({ people }: { people: Person[] }) {
  return (
    <FilterChips
      label="Show"
      options={GROUPS}
      items={people}
      match={(person, group) => person.group === group}
      className="people-tabs"
      listClassName="people"
      noun="people"
      render={(shown) =>
        shown.map((person) => (
          <article className="person" key={person.role}>
            <div className="portrait" aria-hidden={person.photo ? undefined : true}>
              {person.photo ? (
                <Image src={person.photo} alt={`${person.name}, ${person.role}`} fill sizes="(max-width: 900px) 50vw, 25vw" />
              ) : (
                <span>Photo to come</span>
              )}
            </div>
            <div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </div>
          </article>
        ))
      }
    />
  );
}
