import type { Metadata } from "next";
import Link from "next/link";
import { Leadership } from "@/components/about/Leadership";
import { DataSource } from "@/components/DataSource";
import { getAboutContent } from "@/lib/data/cms";
import "@/styles/about.css";

export const metadata: Metadata = {
  title: "About us",
  description:
    "NUDIPU has united every category of disability in Uganda since 1987. Our vision, history, governance and leadership.",
};

export default async function AboutPage() {
  const { vision, mission, values, intro, beliefs, priorities, timeline, governanceTiers, leadership, partners, accountability } =
    await getAboutContent();

  return (
    <>
      <section className="ahero" aria-labelledby="a-title">
        <DataSource kind="static" detail="intro text" />
        <div className="ahero__copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">About us</span>
          </nav>
          <span className="eyebrow">About NUDIPU</span>
          <h1 className="h1" id="a-title">
            Run by persons with disabilities, for persons with disabilities.
          </h1>
          <p className="lead">
            The National Union of Disabled Persons of Uganda has brought every category of disability under one roof
            since 1987. Our members lead the union at every level, from the village to the national council.
          </p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/members">
              See our structure
            </Link>
            <a className="btn btn--outline" href="#leadership">
              Meet the leadership
            </a>
          </div>
        </div>
        <div
          className="ahero__photo photo"
          role="img"
          aria-label="NUDIPU staff and partners, some using wheelchairs, at an inclusion forum in Kampala"
        >
          <span className="photo__caption">NUDIPU and partners, Kampala</span>
        </div>
      </section>

      <section className="section--tight" style={{ paddingTop: 0 }} aria-label="Vision, mission and values">
        <DataSource kind="cms" detail='global "about"' />
        <div className="vmv">
          <article className="v">
            <h2>Our vision</h2>
            <p>{vision}</p>
          </article>
          <article className="m">
            <h2>Our mission</h2>
            <p>{mission}</p>
          </article>
          <article className="val">
            <h2>Our values</h2>
            <ul>
              {values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="w-title">
        <DataSource kind="cms" detail='global "about": intro, beliefs, priorities' />
        <div className="who">
          <div className="who__intro">
            <span className="eyebrow">Who we are</span>
            <h2 className="h2--sm" id="w-title">
              One union for every disability.
            </h2>
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h3>What we believe</h3>
            <ul className="beliefs">
              {beliefs.map((belief) => (
                <li key={belief}>{belief}</li>
              ))}
            </ul>
          </div>
          <div className="who__plan">
            <h3>Our priorities, 2025 to 2029</h3>
            <ol className="priorities">
              {priorities.map((item) => (
                <li key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section bg-navy" aria-labelledby="h-title">
        <DataSource kind="cms" detail='global "about": timeline' />
        <div className="section-head" style={{ marginBottom: "var(--space-14)" }}>
          <div className="stack">
            <span className="eyebrow">Our story</span>
            <h2 className="h2--sm" id="h-title">
              Nearly four decades of change.
            </h2>
          </div>
          <Link className="text-link" href="/resources">
            Read our history in full <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ol className="timeline">
          {timeline.map((event) => (
            <li key={event.year}>
              <strong>{event.year}</strong>
              <h3>{event.title}</h3>
              <p>{event.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="g-title">
        <DataSource kind="cms" detail='global "about": governance' />
        <div className="gov">
          <div className="gov__intro">
            <span className="eyebrow">How we&apos;re governed</span>
            <h2 className="h2--sm" id="g-title">
              Members elect their leaders at every level.
            </h2>
            <p>
              Decisions flow up from members in their villages and districts. Each level elects its own committee, with
              seats for women and young people.
            </p>
            <Link className="text-link" href="/members#find">
              Find your district union <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ol className="tiers">
            {governanceTiers.map((tier) => (
              <li key={tier.title}>
                <div>
                  <h3>{tier.title}</h3>
                  <p>{tier.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-mist" id="leadership" aria-labelledby="l-title">
        <DataSource kind="cms" detail='"people"' />
        <div className="section-head" style={{ marginBottom: "var(--space-6)" }}>
          <div className="stack">
            <span className="eyebrow">Leadership</span>
            <h2 className="h2--sm" id="l-title">
              The people leading the union.
            </h2>
          </div>
          <Link className="text-link" href="/team">
            Meet the whole team <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Leadership people={leadership} />
      </section>

      <section className="section" aria-labelledby="pt-title">
        <DataSource kind="cms" detail='"partners"' />
        <div className="section-head" style={{ marginBottom: "var(--space-8)" }}>
          <div className="stack">
            <span className="eyebrow">Partners</span>
            <h2 className="h2--sm" id="pt-title">
              Who we work with.
            </h2>
          </div>
          <Link className="text-link" href="/partner">
            Become a partner <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="partners">
          {partners.map((partner, i) => (
            <li key={`${partner.name}-${i}`}>{partner.name}</li>
          ))}
        </ul>
      </section>

      <section className="section bg-mist" id="accountability" aria-labelledby="ac-title">
        <DataSource kind="cms" detail='global "about": accountability' />
        <div className="section-head" style={{ marginBottom: "var(--space-8)" }}>
          <div className="stack">
            <span className="eyebrow">Accountability</span>
            <h2 className="h2--sm" id="ac-title">
              Open about our work and our money.
            </h2>
          </div>
        </div>
        <div className="account">
          {accountability.map((item) => (
            <Link href={item.href} key={item.title}>
              <span className="tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="text-link">
                {item.link} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-wrap" aria-labelledby="cta-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="cta">
          <span className="eyebrow">Get involved</span>
          <h2 id="cta-title">Join the union in your district.</h2>
          <p>Membership is open to every person with a disability in Uganda, through your district union.</p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/members#find">
              Find your district union
            </Link>
            <Link className="btn btn--navy" href="/donate">
              Support our work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
