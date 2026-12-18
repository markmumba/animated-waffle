"use client";

import { useState, type FormEvent } from "react";

/**
 * Newsletter sign-up with a format choice. Not connected to a mailing service
 * yet: it shows a message without sending the address anywhere.
 */
export function SubscribeForm() {
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Thank you. Newsletter sign-up opens soon; we haven't saved your address yet.");
  }

  return (
    // method="post" keeps the address out of the page URL if JavaScript has not loaded.
    <form className="subscribe" method="post" aria-labelledby="sub-title" onSubmit={onSubmit}>
      <h2 id="sub-title">Get it in your inbox.</h2>
      <p>Once a quarter. Unsubscribe any time.</p>
      <label className="field">
        Email address
        <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
      </label>
      <fieldset>
        <legend>I&apos;d like</legend>
        <label className="check">
          <input type="radio" name="format" value="standard" defaultChecked /> Standard email
        </label>
        <label className="check">
          <input type="radio" name="format" value="plain" /> Plain-text email for screen readers
        </label>
      </fieldset>
      <button className="btn btn--primary" type="submit">
        Subscribe
      </button>
      <p role="status" className="subscribe__status">
        {message}
      </p>
    </form>
  );
}
