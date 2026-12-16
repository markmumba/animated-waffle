import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DataSource } from "@/components/DataSource";
import { SearchForm } from "@/components/search/SearchForm";
import { getSiteSettings } from "@/lib/data/cms";
import { getSearchEntries, SEARCH_TYPES } from "@/lib/data/search";
import { cleanQuery, searchEntries, splitMatches } from "@/lib/search";
import "@/styles/search.css";

type Params = PageProps<"/search">["searchParams"];

const PAGE_SIZE = 10;
const TYPE_LABELS: Record<(typeof SEARCH_TYPES)[number], string> = {
  Page: "Pages",
  News: "News",
  Opportunity: "Jobs and opportunities",
  Document: "Documents",
  Project: "Projects",
  Organisation: "Organisations",
  Video: "Videos",
  Person: "People",
};
const SHORTCUTS = [
  { label: "Find your district union", href: "/members#find" },
  { label: "Jobs, grants and tenders", href: "/youth#opportunities" },
  { label: "Annual reports and research", href: "/resources" },
  { label: "Assistive devices and services", href: "/social-enterprise" },
  { label: "Contact us", href: "/contact" },
];

export async function generateMetadata({ searchParams }: PageProps<"/search">): Promise<Metadata> {
  const q = cleanQuery((await searchParams).q);
  // Result pages are for visitors, not for Google.
  return { title: q ? `Search: ${q}` : "Search", robots: { index: false, follow: true } };
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="srch">
      <section className="srch-head bg-mist" aria-labelledby="s-title">
        <DataSource kind="static" detail="fixed text" />
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span aria-current="page">Search</span>
        </nav>
        <h1 className="h1" id="s-title">
          Search
        </h1>
        <Suspense fallback={<SearchForm />}>
          <CurrentForm searchParams={searchParams} />
        </Suspense>
      </section>
      <section className="section srch-body" aria-label="Search results">
        <DataSource kind="cms" detail="every collection, plus CRM projects and unions" />
        <Suspense fallback={<p className="srch-note">Searching…</p>}>
          <Results searchParams={searchParams} />
        </Suspense>
      </section>
    </div>
  );
}

async function CurrentForm({ searchParams }: { searchParams: Params }) {
  return <SearchForm query={cleanQuery((await searchParams).q)} />;
}

async function Results({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const q = cleanQuery(params.q);
  if (!q) return <Shortcuts title="Looking for one of these?" />;

  const { results, exact, suggestion, stems } = searchEntries(await getSearchEntries(), q);
  const counts = SEARCH_TYPES.map((type) => ({ type, count: results.filter((r) => r.type === type).length }));
  const type = counts.find((c) => c.type === params.type && c.count)?.type;
  const matches = type ? results.filter((r) => r.type === type) : results;
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, Math.trunc(Number(params.page)) || 1));
  const first = (page - 1) * PAGE_SIZE;
  const shown = matches.slice(first, first + PAGE_SIZE);

  const url = (next: { q?: string; type?: string; page?: number }) => {
    const query = new URLSearchParams({ q: next.q ?? q });
    if (next.type) query.set("type", next.type);
    if (next.page && next.page > 1) query.set("page", String(next.page));
    return `/search?${query}`;
  };
  const total = `${matches.length} ${matches.length === 1 ? "result" : "results"}`;

  return (
    <>
      <p className="srch-count" role="status">
        {!results.length
          ? `No results for “${q}”`
          : exact
            ? `${total} for “${q}”${type ? ` in ${TYPE_LABELS[type]}` : ""}`
            : `Nothing has all of “${q}”. ${total} with some of those words`}
      </p>
      {suggestion && (
        <p className="srch-suggest">
          Did you mean <Link href={url({ q: suggestion })}>{suggestion}</Link>?
        </p>
      )}

      {results.length > 0 ? (
        <>
          {counts.filter((c) => c.count).length > 1 && (
            <nav className="chips srch-types" aria-label="Filter results by type">
              <Link className="chip" href={url({})} aria-current={type ? undefined : "true"}>
                All <span className="chip__count">{results.length}</span>
              </Link>
              {counts.map(
                (c) =>
                  c.count > 0 && (
                    <Link key={c.type} className="chip" href={url({ type: c.type })} aria-current={c.type === type ? "true" : undefined}>
                      {TYPE_LABELS[c.type]} <span className="chip__count">{c.count}</span>
                    </Link>
                  ),
              )}
            </nav>
          )}
          <ol className="srch-list" start={first + 1}>
            {shown.map((r) => (
              <li key={`${r.href} ${r.title}`}>
                <h2>
                  <Link href={r.href}>
                    <Marked text={r.title} stems={stems} />
                  </Link>
                </h2>
                <p className="srch-meta">{r.meta ? `${r.type} · ${r.meta}` : r.type}</p>
                {r.excerpt && (
                  <p>
                    <Marked text={r.excerpt} stems={stems} />
                  </p>
                )}
              </li>
            ))}
          </ol>
          {pages > 1 && (
            <nav className="pagination srch-pages" aria-label="Result pages">
              <span>
                Showing {first + 1}–{first + shown.length} of {matches.length}
              </span>
              <div className="row">
                {page > 1 && (
                  <Link className="page-num" href={url({ type, page: page - 1 })} rel="prev">
                    <span aria-hidden="true">←</span>&nbsp;Previous
                  </Link>
                )}
                {page < pages && (
                  <Link className="page-num" href={url({ type, page: page + 1 })} rel="next">
                    Next&nbsp;<span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </nav>
          )}
        </>
      ) : (
        <>
          <p className="srch-note">
            Check the spelling or try fewer words. You can also <Link href="/contact">ask the office</Link>: call{" "}
            {getSiteSettings().contact.phones[0]}.
          </p>
          <Shortcuts title="Or go straight to" />
        </>
      )}
    </>
  );
}

function Marked({ text, stems }: { text: string; stems: string[] }) {
  return splitMatches(text, stems).map((part, i) => (part.match ? <mark key={i}>{part.text}</mark> : part.text));
}

function Shortcuts({ title }: { title: string }) {
  return (
    <div className="srch-shortcuts">
      <h2>{title}</h2>
      <ul>
        {SHORTCUTS.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
