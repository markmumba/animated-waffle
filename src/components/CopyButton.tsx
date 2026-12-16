"use client";

import { useState } from "react";

/** Copies `value` to the clipboard and says so to screen readers. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <button type="button" className="btn btn--outline copy-code" onClick={copy}>
        {copied ? "Copied" : label}
      </button>
      <span className="sr-only" role="status">
        {copied ? `${value} copied` : ""}
      </span>
    </>
  );
}
