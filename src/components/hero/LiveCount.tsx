"use client";

import { useEffect, useState } from "react";

const format = (n: number) => n.toLocaleString("en-GB");

/**
 * A number that counts up once when the page loads. The real value is in the
 * server HTML, so it is right without JavaScript and for search engines.
 * Screen readers get the final value only; nothing moves with reduced motion.
 */
export function LiveCount({ value }: { value: number }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const stayStill =
      document.documentElement.dataset.motion === "reduced" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (stayStill) return;
    const duration = 1600;
    let frame = 0;
    let start = 0;
    const tick = (time: number) => {
      start ||= time;
      const progress = Math.min(1, (time - start) / duration);
      setShown(Math.round(value * (1 - Math.pow(1 - progress, 4))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}
