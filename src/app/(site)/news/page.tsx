import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { getNewsList, getNewsletters, getResources, getSiteSettings } from "@/lib/data/cms";
import "@/styles/news.css";

export const metadata: Metadata = {
  title: "News",
  description: "News and stories from NUDIPU, district unions and partners across Uganda, with press statements and newsletters.",
};

const bg = (src?: string) => (src ? { backgroundImage: `url(${src})` } : undefined);

export default async function NewsPage() {
  const [stories, resources, newsletters] = await Promise.all([getNewsList(), getResources(), getNewsletters()]);
  const { contact, telHref } = getSiteSettings();
  const [lead, ...rest] = stories;
  const side = rest.slice(0, 3);
  const press = resources.filter((r) => r.type === "Press release");

  return (
    <>
      <header className="nhead">
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">News</span>
          </nav>
          <h1 className="h1">News and stories</h1>
        </div>
        <p className="nhead__intro">
          {stories.length} stories from the field, Parliament and our partners, newest first.
        </p>
      </header>

      <section className="top" aria-label="Top stories">
        <DataSource kind="cms" detail='"news" · imported from nudipu.org' />
        <Link className="lead-story" href={lead.href}>
          <div className="photo" aria-hidden="true" style={bg(lead.image?.src)} />
          <span className="meta">
            {lead.topic} <span>· {lead.dateLabel} · {lead.readMinutes} min read</span>
          </span>
          <h2>{lead.title}</h2>
          <p>{lead.summary}</p>
        </Link>
        <div className="top__side">
          <h2>Also in the news</h2>
          {side.map((s) => (
            <Link className="mini" href={s.href} key={s.slug}>
              <div className="photo" aria-hidden="true" style={bg(s.image?.src)} />
              <div>
                <span className="meta">
                  {s.topic} <span>· {s.dateLabel}</span>
                </span>
                <h3>{s.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section bg-mist nall" aria-labelledby="all-title">
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">All stories</span>
            <h2 className="h2--sm" id="all-title">
              Latest from across Uganda.
            </h2>
          </div>
          <Link className="text-link" href="/media">
            Watch our videos <span aria-hidden="true">→</span>
          </Link>
        </div>
        <NewsBrowser stories={stories} />
      </section>

      <section className="section bg-navy" aria-label="Press statements and newsletters">
        <DataSource kind="cms" detail='"resources" (press releases) + "newsletters"' />
        <div className="split">
          <div>
            <div className="sub-head">
              <h2 id="pr-title">Press statements</h2>
              <Link className="text-link" href="/resources">
                Resource Centre <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="press" aria-labelledby="pr-title">
              {press.map((r) => (
                <li key={r.slug}>
                  <div>
                    <time dateTime={r.date}>{r.dateLabel}</time>
                    <h3>{r.title}</h3>
                  </div>
                  {r.files.map((f) => (
                    <a className="dl" href={f.href} key={f.href}>
                      {f.format}
                      <span className="sr-only">: {r.title}</span>
                    </a>
                  ))}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="sub-head">
              <h2 id="nl-title">Newsletters</h2>
              <Link className="text-link" href="/resources#newsletter">
                All {newsletters.length} issues <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ul className="press" aria-labelledby="nl-title">
              {newsletters.slice(0, 4).map((n) => (
                <li key={n.id}>
                  <div>
                    <time dateTime={n.date}>Published {n.dateLabel}</time>
                    <h3>NUDIPU newsletter, {n.label}</h3>
                  </div>
                  <a className="dl" href={n.href}>
                    PDF<span className="sr-only">: newsletter, {n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section--tight" id="media" aria-labelledby="md-title">
        <DataSource kind="cms" detail='global "site": contact details' />
        <div className="media">
          <div>
            <span className="eyebrow">For journalists</span>
            <h2 id="md-title">Media enquiries</h2>
            <p>
              For interviews, comment or photos, contact our communications team. We can arrange interpreters and
              accessible venues.
            </p>
          </div>
          <div className="media__contact">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={telHref(contact.phones[0])}>{contact.phones[0]}</a>
          </div>
        </div>
      </section>
    </>
  );
}
