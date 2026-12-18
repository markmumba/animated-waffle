import type { Metadata } from "next";
import Link from "next/link";
import { Leadership } from "@/components/about/Leadership";
import { DataSource } from "@/components/DataSource";
import { PageBanner } from "@/components/PageBanner";
import { PartnerLogos } from "@/components/partner/PartnerLogos";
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
      <PageBanner
        title="About us"
        intro="Run by persons with disabilities, for persons with disabilities, since 1987."
        photo={{
          src: "/images/nudipu-group.jpg",
          alt: "NUDIPU staff and partners, some using wheelchairs, at an inclusion forum in Kampala",
          position: "center 40%",
        }}
      />

      <section className="info-row" aria-label="Vision, mission and values">
        <DataSource kind="cms" detail='global "about"' />
        <ul className="info-boxes info-boxes--3">
          <li className="info-box info-box--deep">
            <h2>Our vision</h2>
            <p>{vision}</p>
          </li>
          <li className="info-box info-box--black">
            <h2>Our mission</h2>
            <p>{mission}</p>
          </li>
          <li className="info-box info-box--cyan">
            <h2>Our values</h2>
            <ul className="info-box__list">
              {values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </li>
        </ul>
      </section>

      <section className="sec" aria-labelledby="who-title">
        <DataSource kind="cms" detail='global "about": intro, beliefs, priorities' />
        <div className="text-list">
          <div className="text-list__intro">
            <h2 className="sec-title sec-title--left" id="who-title">
              Who We Are
            </h2>
            {intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h3 className="about-sub">What we believe</h3>
            <ul className="beliefs">
              {beliefs.map((belief) => (
                <li key={belief}>{belief}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="about-sub">Our priorities, 2025 to 2029</h3>
            <ol className="list-rows">
              {priorities.map((item, i) => (
                <li className="list-row" key={item.title}>
                  <span className="list-row__type">Priority {i + 1}</span>
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec sec--deep" aria-labelledby="history-title">
        <DataSource kind="cms" detail='global "about": timeline' />
        <h2 className="sec-title" id="history-title">
          Our History
        </h2>
        <p className="sec-sub">Nearly four decades of change, led by persons with disabilities.</p>
        <ol className="timeline">
          {timeline.map((event) => (
            <li key={event.year}>
              <strong>{event.year}</strong>
              <h3>{event.title}</h3>
              <p>{event.body}</p>
            </li>
          ))}
        </ol>
        <p className="sec-all">
          <Link className="btn btn--outline-light" href="/resources">
            Read our history in full
          </Link>
        </p>
      </section>

      <section className="sec sec--mist" aria-labelledby="gov-title">
        <DataSource kind="cms" detail='global "about": governance' />
        <div className="text-list">
          <div className="text-list__intro">
            <h2 className="sec-title sec-title--left" id="gov-title">
              How We&apos;re Governed
            </h2>
            <p>
              Members elect their leaders at every level. Decisions flow up from members in their villages and
              districts, and each level elects its own committee, with seats for women and young people.
            </p>
            <div className="btn-row">
              <Link className="btn btn--primary" href="/members#find">
                Find your district union
              </Link>
            </div>
          </div>
          <ol className="list-rows">
            {governanceTiers.map((tier, i) => (
              <li className="list-row" key={tier.title}>
                <span className="list-row__type">Level {i + 1}</span>
                <strong>{tier.title}</strong>
                <span>{tier.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" id="leadership" aria-labelledby="lead-title">
        <DataSource kind="cms" detail='"people"' />
        <h2 className="sec-title" id="lead-title">
          Our Leadership
        </h2>
        <Leadership people={leadership} />
        <p className="sec-all">
          <Link className="btn btn--outline" href="/team">
            Meet the whole team
          </Link>
        </p>
      </section>

      <section className="sec sec--mist" aria-labelledby="partners-title">
        <DataSource kind="cms" detail='"partners"' />
        <h2 className="sec-title" id="partners-title">
          Our Partners
        </h2>
        <PartnerLogos partners={partners} />
        <p className="sec-all">
          <Link className="btn btn--outline" href="/partner#partners">
            See all our partners
          </Link>
        </p>
      </section>

      <section className="sec" id="accountability" aria-labelledby="acc-title">
        <DataSource kind="cms" detail='global "about": accountability' />
        <h2 className="sec-title" id="acc-title">
          Accountability
        </h2>
        <p className="sec-sub">Open about our work and our money.</p>
        <ul className="tiles tiles--3">
          {accountability.map((item) => (
            <li className="tile" key={item.title}>
              <div className="tile__body">
                <p className="meta-label">{item.tag}</p>
                <h3>
                  <Link href={item.href}>{item.title}</Link>
                </h3>
                <p>{item.body}</p>
                <span className="more-link">
                  {item.link} <span aria-hidden="true">→</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="cta-wrap" aria-labelledby="cta-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="cta">
          <h2 id="cta-title">Join the union in your district</h2>
          <p>Membership is open to every person with a disability in Uganda, through your district union.</p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/members#find">
              Find your district union
            </Link>
            <Link className="btn btn--outline" href="/donate">
              Support our work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
