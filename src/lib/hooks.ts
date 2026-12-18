"use client";

import { useRef, useSyncExternalStore, type RefObject } from "react";

/**
 * Live result of a CSS media query, e.g. "(prefers-reduced-motion: reduce)".
 * Returns `false` during server rendering and hydration, then the real value.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Paging for a results list. `goTo` changes the page, then moves focus to the
 * element on `target` (give it tabIndex={-1}), so keyboard and screen reader
 * users land at the top of the new results instead of staying on the page buttons.
 */
export function usePageFocus<T extends HTMLElement>(setPage: (page: number) => void): {
  target: RefObject<T | null>;
  goTo: (page: number) => void;
} {
  const target = useRef<T>(null);
  const goTo = (page: number) => {
    setPage(page);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        target.current?.scrollIntoView({ block: "start" });
        target.current?.focus({ preventScroll: true });
      }),
    );
  };
  return { target, goTo };
}

/** True while the browser tab is hidden (another tab or the window minimised). */
export function usePageHidden(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      document.addEventListener("visibilitychange", onChange);
      return () => document.removeEventListener("visibilitychange", onChange);
    },
    () => document.hidden,
    () => false,
  );
}
