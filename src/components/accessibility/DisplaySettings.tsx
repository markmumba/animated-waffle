"use client";

import { useState, useSyncExternalStore } from "react";
import { DEFAULTS, STORAGE_KEY, type SettingName, type Settings } from "@/lib/accessibility";

const OPTIONS: { name: SettingName; label: string; hint?: string; choices: { value: string; label: string }[] }[] = [
  {
    name: "text",
    label: "Text size",
    hint: "Your browser's own zoom works too: press Ctrl and +, or Cmd and + on a Mac.",
    choices: [
      { value: "standard", label: "Standard" },
      { value: "large", label: "Large" },
      { value: "larger", label: "Larger" },
    ],
  },
  {
    name: "contrast",
    label: "Contrast",
    choices: [
      { value: "standard", label: "Standard" },
      { value: "high", label: "High contrast" },
    ],
  },
  {
    name: "spacing",
    label: "Text spacing",
    hint: "More space between letters, words and lines. Some people with dyslexia find this easier to read.",
    choices: [
      { value: "standard", label: "Standard" },
      { value: "wide", label: "More space" },
    ],
  },
  {
    name: "motion",
    label: "Movement",
    hint: "If your device is set to reduce motion, this site already follows it.",
    choices: [
      { value: "standard", label: "Standard" },
      { value: "reduced", label: "No movement" },
    ],
  },
];
const NAMES = Object.keys(DEFAULTS) as SettingName[];

// The attributes on <html> are the one record of what is on; the form reads them.
const CHANGED = "nudipu-display-change";
const read = () => NAMES.map((name) => document.documentElement.dataset[name] ?? "standard").join(" ");
const standard = () => Object.values(DEFAULTS).join(" ");
function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
}

/** Applies the settings and saves them. Returns false when the browser blocks saving. */
function apply(settings: Settings) {
  for (const name of NAMES) {
    if (settings[name] === "standard") delete document.documentElement.dataset[name];
    else document.documentElement.dataset[name] = settings[name];
  }
  window.dispatchEvent(new Event(CHANGED));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

/** Text size, contrast, spacing and movement. Each choice takes effect at once. */
export function DisplaySettings() {
  const values = useSyncExternalStore(subscribe, read, standard).split(" ");
  const settings = Object.fromEntries(NAMES.map((name, i) => [name, values[i]])) as Settings;
  const [message, setMessage] = useState("");

  function change(next: Settings, done: string) {
    const saved = apply(next);
    setMessage(saved ? `${done} Saved on this device.` : `${done} Your browser blocks saving, so it lasts until you close the page.`);
  }

  return (
    <div className="a11y-form">
      {OPTIONS.map((option) => (
        <fieldset key={option.name} aria-describedby={option.hint ? `${option.name}-hint` : undefined}>
          <legend>{option.label}</legend>
          <div className="a11y-choices">
            {option.choices.map((choice) => (
              <label key={choice.value}>
                <input
                  type="radio"
                  name={option.name}
                  value={choice.value}
                  checked={settings[option.name] === choice.value}
                  onChange={() => change({ ...settings, [option.name]: choice.value }, `${option.label}: ${choice.label}.`)}
                />
                {choice.label}
              </label>
            ))}
          </div>
          {option.hint && <p id={`${option.name}-hint`}>{option.hint}</p>}
        </fieldset>
      ))}
      <div className="a11y-form__end">
        <button className="btn btn--outline btn--sm" type="button" onClick={() => change(DEFAULTS, "Back to the standard look.")}>
          Reset all
        </button>
        <p role="status">{message}</p>
      </div>
      <noscript>
        <p>These settings need JavaScript. Without it, use your browser&apos;s zoom and your device&apos;s display settings.</p>
      </noscript>
    </div>
  );
}
