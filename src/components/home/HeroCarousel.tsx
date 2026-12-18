"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FocusEvent } from "react";
import type { HeroSlide } from "@/lib/data/cms";

const SLIDE_MS = 7000;

const REDUCE = "(prefers-reduced-motion: reduce)";

/** True unless the visitor asked for less movement, in their system or in our display settings. */
function motionWelcome() {
  return document.documentElement.dataset.motion !== "reduced" && !window.matchMedia(REDUCE).matches;
}

/** Re-checks when either setting changes while the page is open. */
function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", onChange);
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
  return () => {
    query.removeEventListener("change", onChange);
    observer.disconnect();
  };
}

/**
 * Homepage slideshow. Each slide is a full-width photo with its text in a solid
 * band underneath, so nothing is laid over the photo.
 *
 * Accessibility (WAI-ARIA carousel pattern, WCAG 2.2.2):
 * - It moves on its own unless the visitor has asked for less motion.
 * - It pauses while the pointer or keyboard focus is inside it.
 * - Pause stops it until Play is pressed. The arrows and markers change the
 *   slide and the timer starts again from there.
 * - Screen readers hear the new slide only while it isn't moving by itself.
 */
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  // The server always says no, so it never starts moving before the browser has checked.
  const motionOk = useSyncExternalStore(subscribeToMotion, motionWelcome, () => false);
  // The visitor's own Play or Pause; null until they press a control.
  const [choice, setChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const count = slides.length;
  const playing = count > 1 && (choice ?? motionOk);

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [playing, hovered, focused, index, count]);

  function show(next: number) {
    setIndex((next + count) % count);
  }

  function onBlur(event: FocusEvent) {
    if (!root.current?.contains(event.relatedTarget as Node | null)) setFocused(false);
  }

  if (count === 0) return null;

  return (
    // Pointer and focus listeners only pause the rotation; the controls inside are real buttons.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      ref={root}
      className="slideshow"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={onBlur}
    >
      {/* Hidden slides are inert, so the page's main heading sits outside them. */}
      <h1 className="sr-only">NUDIPU, the National Union of Disabled Persons of Uganda</h1>
      <div className="slideshow__slides" aria-live={playing && !hovered && !focused ? "off" : "polite"}>
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.id}
              className="slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              data-active={active}
              inert={!active}
            >
              <div className="slide__photo">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  preload={i === 0}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  style={{ objectFit: "cover", objectPosition: slide.position }}
                />
              </div>
              <div className="slide__text">
                <p className="slide__kicker">{slide.kicker}</p>
                <h2 className="slide__title">{slide.title}</h2>
                <p className="slide__body">{slide.body}</p>
                <div className="btn-row">
                  <Link className="btn btn--cyan" href={slide.primary.href}>
                    {slide.primary.label}
                  </Link>
                  {slide.secondary && (
                    <Link className="btn btn--outline-light" href={slide.secondary.href}>
                      {slide.secondary.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="slideshow__controls">
          <button
            type="button"
            className="slideshow__btn slideshow__btn--play"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              {playing ? (
                <path d="M2 1h3v12H2zM9 1h3v12H9z" fill="currentColor" />
              ) : (
                <path d="M3 1l10 6-10 6z" fill="currentColor" />
              )}
            </svg>
            <span aria-hidden="true">{playing ? "Pause" : "Play"}</span>
          </button>
          <ul className="slideshow__dots">
            {slides.map((slide, i) => (
              <li key={slide.id}>
                <button
                  type="button"
                  className="slideshow__dot"
                  onClick={() => show(i)}
                  aria-label={`Slide ${i + 1}: ${slide.kicker}`}
                  aria-current={i === index ? "true" : undefined}
                >
                  <span aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <div className="slideshow__arrows">
            <button type="button" className="slideshow__btn" onClick={() => show(index - 1)} aria-label="Previous slide">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M10 2L4 8l6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </button>
            <button type="button" className="slideshow__btn" onClick={() => show(index + 1)} aria-label="Next slide">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6 2l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
