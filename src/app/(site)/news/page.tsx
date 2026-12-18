import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { NewsTile } from "@/components/news/NewsTile";
import { PageTitle } from "@/components/PageTitle";
import { NewsBrowser } from "@/components/news/NewsBrowser";
import { getNewsList, getNewsletters, getResources, getSiteSettings } from "@/lib/data/cms";
import "@/styles/news.css";

export const metadata: Metadata = {
  title: "News",
  description: "News and stories from NUDIPU, district unions and partners across Uganda, with press statements and newsletters.",
};

export default async function NewsPage() {
  const [stories, resources, newsletters] = await Promise.all([getNewsList(), getResources(), getNewsletters()]);
  const { contact, telHref } = getSiteSettings();
  // The wide lead tile needs a photo: lead with the newest story that has one.
  const lead = stories.find((s) => s.image) ?? stories[0];
  const side = stories.filter((s) => s !== lead).slice(0, 3);
  const press = resources.filter((r) => r.type === "Press release");

  return (
    <>
      <PageTitle
        title="News"
        intro={`${stories.length} stories from the field, Parliament and our partners, newest first.`}
      />

      <section className="sec" aria-labelledby="latest-title">
        <DataSource kind="cms" detail='"news" · imported from nudipu.org' />
        <h2 className="sec-title" id="latest-title">
          Latest News
        </h2>
        <NewsTile story={lead} wide as="article" />
        <ul className="tiles tiles--3 news-side">
          {side.map((s) => (
            <NewsTile story={s} key={s.slug} />
          ))}
        </ul>
      </section>

      <section className="sec sec--mist" aria-labelledby="all-title">
        <h2 className="sec-title" id="all-title">
          All Stories
        </h2>
        <NewsBrowser stories={stories} />
        <p className="sec-all">
          <Link className="btn btn--outline" href="/media">
            Watch our videos
          </Link>
        </p>
      </section>

      <section className="sec" aria-label="Press statements and newsletters">
        <DataSource kind="cms" detail='"resources" (press releases) + "newsletters"' />
        <div className="split">
          <div>
            <h2 className="sec-title sec-title--left" id="pr-title">
              Press Statements
            </h2>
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
            <Link className="more-link" href="/resources">
              Resource Centre <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div>
            <h2 className="sec-title sec-title--left" id="nl-title">
              Newsletters
            </h2>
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
            <Link className="more-link" href="/resources#newsletter">
              All {newsletters.length} issues <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-wrap" id="media" aria-labelledby="md-title">
        <DataSource kind="cms" detail='global "site": contact details' />
        <div className="cta">
          <h2 id="md-title">Media enquiries</h2>
          <p>
            For interviews, comment or photos, contact our communications team. We can arrange interpreters and
            accessible venues.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`mailto:${contact.email}`}>
              Email {contact.email}
            </a>
            <a className="btn btn--outline" href={telHref(contact.phones[0])}>
              Call {contact.phones[0]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
