"use client";

import { PersonCard } from "@/components/about/PersonCard";
import { FilterChips } from "@/components/FilterChips";
import type { Person } from "@/lib/data/cms";

const GROUPS = [
  { value: "Board of directors", label: "Board of directors" },
  { value: "Management", label: "Management" },
];

/** The board/management chips and the people in the chosen group. */
export function Leadership({ people }: { people: Person[] }) {
  return (
    <FilterChips
      label="Show"
      options={GROUPS}
      items={people}
      match={(person, group) => person.team === group}
      className="people-tabs"
      listClassName="people"
      noun="people"
      render={(shown) =>
        shown.map((person) => <PersonCard person={person} key={person.name} />)
      }
    />
  );
}
