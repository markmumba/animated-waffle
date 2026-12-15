"use client";

import { useState, type ReactNode } from "react";

/**
 * A row of chips that filters the items shown below it. Each chip says
 * whether it is on with aria-pressed, and a live message announces how many
 * items are shown after a change, for screen reader users.
 */
export function FilterChips<T>({
  label,
  options,
  items,
  match,
  render,
  className,
  listClassName,
  noun = "items",
}: {
  label: string;
  options: { value: string; label: string }[];
  items: T[];
  /** Whether `item` belongs under the chip `value`. The value "all" shows everything. */
  match: (item: T, value: string) => boolean;
  render: (items: T[]) => ReactNode;
  className?: string;
  listClassName?: string;
  noun?: string;
}) {
  const [value, setValue] = useState(options[0]?.value ?? "all");
  const shown = value === "all" ? items : items.filter((item) => match(item, value));

  return (
    <>
      <div className={className ?? "chips"} role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            className="chip"
            type="button"
            aria-pressed={option.value === value}
            onClick={() => setValue(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {`Showing ${shown.length} ${noun}`}
      </p>
      <div className={listClassName}>{render(shown)}</div>
    </>
  );
}
