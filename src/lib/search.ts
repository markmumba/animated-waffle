/**
 * Site search: matching, ranking and spelling suggestions. Pure functions, so
 * they work the same whether the content comes from the mocks or Payload.
 */

export type SearchEntry = {
  type: string;
  title: string;
  href: string;
  /** Shown under the title, e.g. "Advocacy · 11 Nov 2026". */
  meta?: string;
  summary: string;
  /** Other words people may use for this. Never shown. */
  keywords?: string;
  /** Full text, searched and used for excerpts. */
  text?: string;
  /** ISO date; newer comes first when two results match equally well. */
  date?: string;
  /** Adds to the score, e.g. for main pages and open opportunities. */
  boost?: number;
};

export type SearchResult = Pick<SearchEntry, "type" | "title" | "href" | "meta"> & { excerpt: string };

export type SearchOutcome = {
  results: SearchResult[];
  /** False when no item has every word, so `results` match only some of them. */
  exact: boolean;
  /** A likely correct spelling, when a word matches nothing. */
  suggestion: string | null;
  /** The word beginnings that matched, for highlighting. */
  stems: string[];
};

const MAX_QUERY = 100;
const MAX_WORDS = 8;
const STOP_WORDS = new Set(
  "a an and are as at be by can do does for from how i in is it my of on or our the their to was we what when where which who with you your".split(" "),
);
/** Short forms people type, and the words the site uses. */
const ALIASES: Record<string, string> = { pwd: "disability", pwds: "disability", vacancy: "job", vacancies: "job", careers: "job", career: "job" };

/** Lower case, accents removed, anything but letters and digits turned into single spaces. */
const normalise = (text: string) =>
  ` ${text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;

/** Cuts common endings so "unions" finds "union" and "disabilities" finds "disability". */
function stem(word: string) {
  if (word.length > 5 && word.endsWith("ies")) return word.slice(0, -3);
  if (word.length > 5 && word.endsWith("y")) return word.slice(0, -1);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

/** Whole words for very short stems ("ict", "job"), word beginnings for the rest. */
const has = (text: string, s: string) =>
  s.length <= 3 ? text.includes(` ${s} `) || text.includes(` ${s}s `) : text.includes(` ${s}`);

export const cleanQuery = (value: unknown) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, MAX_QUERY) : "";

function words(query: string) {
  const all = normalise(query).trim().split(" ").filter(Boolean).slice(0, MAX_WORDS);
  const useful = all.filter((word) => !STOP_WORDS.has(word));
  return [...new Set(useful.length ? useful : all)];
}

type Prepared = { entry: SearchEntry; title: string; keywords: string; summary: string; text: string };

const prepare = (entry: SearchEntry): Prepared => ({
  entry,
  title: normalise(entry.title),
  keywords: normalise(`${entry.keywords ?? ""} ${entry.type} ${entry.meta ?? ""}`),
  summary: normalise(entry.summary),
  text: normalise(entry.text ?? ""),
});

function wordScore(item: Prepared, s: string) {
  return (
    (has(item.title, s) ? 10 : 0) + (has(item.keywords, s) ? 6 : 0) + (has(item.summary, s) ? 3 : 0) + (has(item.text, s) ? 1 : 0)
  );
}

function rank(items: Prepared[], stems: string[], phrase: string) {
  const scored = items
    .map((item) => {
      const scores = stems.map((s) => wordScore(item, s));
      const matched = scores.filter(Boolean).length;
      let score = scores.reduce((sum, n) => sum + n, 0);
      if (matched) {
        if (item.title === phrase) score += 30;
        else if (item.title.includes(phrase)) score += 12;
        else if (stems.length > 1 && (item.summary.includes(phrase) || item.text.includes(phrase))) score += 5;
        score += item.entry.boost ?? 0;
      }
      return { item, matched, score };
    })
    .filter((r) => r.matched > 0)
    .sort((a, b) => b.matched - a.matched || b.score - a.score || (b.item.entry.date ?? "").localeCompare(a.item.entry.date ?? ""));
  const full = scored.filter((r) => r.matched === stems.length);
  return { list: full.length ? full : scored, exact: full.length > 0 };
}

export function searchEntries(entries: SearchEntry[], query: string): SearchOutcome {
  const typed = words(query);
  if (!typed.length) return { results: [], exact: true, suggestion: null, stems: [] };
  const items = entries.map(prepare);
  const stems = [...new Set(typed.map((word) => stem(ALIASES[word] ?? word)))];
  const { list, exact } = rank(items, stems, normalise(query));
  return {
    results: list.map(({ item: { entry } }) => ({
      type: entry.type,
      title: entry.title,
      href: entry.href,
      meta: entry.meta,
      excerpt: excerpt(entry, stems),
    })),
    exact,
    suggestion: exact ? null : suggest(items, typed),
    stems,
  };
}

/** The summary when it has a match; otherwise the part of the full text that does. */
function excerpt({ summary, text = "" }: SearchEntry, stems: string[]) {
  if (!text || !stems.length || splitMatches(summary, stems).some((part) => part.match)) return clip(summary);
  const at = text.search(matcher(stems));
  if (at < 0) return clip(summary || text);
  const start = at < 70 ? 0 : text.indexOf(" ", at - 70) + 1;
  return (start ? "… " : "") + clip(text.slice(start));
}

function clip(text: string, length = 200) {
  if (text.length <= length) return text;
  return `${text.slice(0, text.lastIndexOf(" ", length)).replace(/[\s,;:.–-]+$/, "")} …`;
}

/** Finds whole words that start with one of the stems. Stems hold only letters and digits. */
const matcher = (stems: string[]) => {
  const parts = stems.map((s) => (s.length <= 3 ? `${s}s?(?![\\p{L}\\p{N}])` : `${s}[\\p{L}\\p{N}]*`));
  return new RegExp(`(?<![\\p{L}\\p{N}])(?:${parts.join("|")})`, "giu");
};

/** Splits text so the matching words can be marked. */
export function splitMatches(text: string, stems: string[]): { text: string; match: boolean }[] {
  if (!stems.length) return [{ text, match: false }];
  const parts: { text: string; match: boolean }[] = [];
  let last = 0;
  for (const found of text.matchAll(matcher(stems))) {
    if (found.index > last) parts.push({ text: text.slice(last, found.index), match: false });
    parts.push({ text: found[0], match: true });
    last = found.index + found[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), match: false });
  return parts;
}

/** Swaps each word the site never uses for the closest one found in titles and keywords. */
function suggest(items: Prepared[], typed: string[]) {
  const vocabulary = new Map<string, number>();
  for (const { title, keywords } of items) {
    for (const word of `${title}${keywords}`.split(" ")) {
      if (word.length > 3) vocabulary.set(word, (vocabulary.get(word) ?? 0) + 1);
    }
  }
  let changed = false;
  const fixed = typed.map((word) => {
    const s = stem(ALIASES[word] ?? word);
    if (word.length < 4 || items.some((item) => wordScore(item, s) > 0)) return word;
    let best: { word: string; distance: number; uses: number } | null = null;
    for (const [candidate, uses] of vocabulary) {
      const distance = editDistance(word, candidate);
      if (distance > (word.length > 6 ? 2 : 1)) continue;
      if (!best || distance < best.distance || (distance === best.distance && uses > best.uses)) best = { word: candidate, distance, uses };
    }
    if (!best) return word;
    changed = true;
    return best.word;
  });
  return changed ? fixed.join(" ") : null;
}

/** Letters to add, remove, change or swap to turn one word into the other. */
function editDistance(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
