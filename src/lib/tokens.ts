import { readFileSync } from "node:fs";
import path from "node:path";

export type Token = { name: string; value: string; description: string };
export type TokenGroup = { name: string; tokens: Token[] };

/**
 * Reads src/styles/tokens.css and returns its tokens in their groups, so the
 * design-system page always shows what the site really uses. Runs on the
 * server when the page is built.
 */
export function readTokens(): TokenGroup[] {
  const css = readFileSync(path.join(process.cwd(), "src/styles/tokens.css"), "utf8");
  const groups: TokenGroup[] = [];
  for (const line of css.split("\n")) {
    const group = line.match(/\/\*\s*@group\s+(.+?)\s*\*\//);
    if (group) {
      groups.push({ name: group[1], tokens: [] });
      continue;
    }
    const token = line.match(/^\s*(--[\w-]+):\s*(.+?);\s*(?:\/\*\s*(.*?)\s*\*\/)?\s*$/);
    if (token && groups.length) {
      groups.at(-1)!.tokens.push({ name: token[1], value: token[2], description: token[3] ?? "" });
    }
  }
  return groups;
}

/** All tokens by name, e.g. map.get("--black")?.value === "#111111". */
export function tokenMap(groups: TokenGroup[]) {
  return new Map(groups.flatMap((g) => g.tokens.map((t) => [t.name, t] as const)));
}

// ---- Colour contrast (WCAG 2.2) ----

function luminance(hex: string) {
  const n = hex.replace("#", "");
  const channels = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const isHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value);

/** Contrast ratio between two #RRGGBB colours, from 1 to 21. */
export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** WCAG level for text: AA needs 4.5:1, or 3:1 for large text (24px, or 19px bold). */
export function rating(ratio: number) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "Large text only";
  return "Fails";
}
