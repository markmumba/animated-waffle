"use client";

import { useState, type FormEvent } from "react";

/**
 * Newsletter sign-up. Not connected to a mailing service yet: it checks the
 * address and shows a message, without sending the address anywhere.
 */
export function NewsletterForm() {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Thank you. Newsletter sign-up opens soon; we haven't saved your address yet.");
  }

  return (
    // method="post" keeps the address out of the page URL if JavaScript has not loaded.
    <form className="newsletter bg-cyan" id="newsletter" method="post" onSubmit={onSubmit}>
      <div className="stack" style={{ gap: 14 }}>
        <span className="tag" style={{ color: "var(--black)" }}>
          NUDIPU Newsletter
        </span>
        <h2>News from the movement, every quarter.</h2>
        <p>Read past editions in the Resource Centre, or get the next one in your inbox.</p>
      </div>
      <div>
        <label htmlFor="nl-email">Email address</label>
        <div className="search">
          <input id="nl-email" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
          <button className="btn btn--black btn--sm" type="submit">
            Subscribe
          </button>
        </div>
        <p role="status" style={{ marginTop: message ? 12 : 0, fontWeight: 700 }}>
          {message}
        </p>
      </div>
    </form>
  );
}
