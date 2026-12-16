"use client";

import Form from "next/form";
import { useEffect, useRef } from "react";

/**
 * The search box. It sends an ordinary GET to /search, so it also works
 * before the page's scripts load.
 */
export function SearchForm({ query = "" }: { query?: string }) {
  const input = useRef<HTMLInputElement>(null);

  // Keep the box in step when the search changes another way: a suggested
  // spelling, or Back. People arriving without a search can type straight away.
  useEffect(() => {
    if (!input.current) return;
    input.current.value = query;
    if (!query) input.current.focus({ preventScroll: true });
  }, [query]);

  return (
    <Form className="search srch-form" role="search" action="/search">
      <label className="sr-only" htmlFor="site-q">
        Search the site
      </label>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 12 L16 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input ref={input} id="site-q" name="q" type="search" defaultValue={query} maxLength={100} autoComplete="off" enterKeyHint="search" />
      <button className="btn btn--primary btn--sm" type="submit">
        Search
      </button>
    </Form>
  );
}
