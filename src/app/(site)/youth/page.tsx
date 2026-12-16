import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { OpportunityBoard } from "@/components/youth/OpportunityBoard";
import { getOpportunityList, getSiteSettings, getWorkStories } from "@/lib/data/cms";
import "@/styles/youth.css";

export const metadata: Metadata = {
  title: "We Can Work",
  description:
    "Jobs, grants and calls from NUDIPU, and stories of persons with disabilities building skills and finding work in Uganda.",
};

/** The NUDIPU jobsite, where job applications are made. */
const JOBSITE = "https://hr.nudipu.org";

export default async function YouthPage() {
  const [opportunities, stories] = await Promise.all([getOpportunityList(), getWorkStories()]);
  const { contact } = getSiteSettings();
  const open = opportunities.filter((o) => o.status === "Open").length;

  return (
    <>
      <section className="yhero bg-navy" aria-labelledby="y-title">
        <div className="yhero__copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">We Can Work</span>
          </nav>
          <span className="pill pill--sun">We Can Work</span>
          <h1 className="h1" id="y-title">
            Your future, <span>your rules.</span>
          </h1>
          <p className="lead">
            Jobs, grants and calls from NUDIPU, and the stories of persons with disabilities building skills and
            businesses across Uganda.
          </p>
          <div className="btn-row">
            <a className="btn btn--sun" href="#opportunities">
              {open ? `See ${open} open ${open === 1 ? "opportunity" : "opportunities"}` : "See opportunities"}
            </a>
            <a className="btn btn--outline-light" href="#stories">
              Read their stories
            </a>
          </div>
        </div>
        <div className="yhero__visual">
          <div className="yhero__block" aria-hidden="true" />
          <div
            className="yhero__photo photo"
            role="img"
            aria-label="Young people and community leaders cutting a cake together"
          >
            <span className="photo__caption">Young people at a community celebration</span>
          </div>
          <p className="yhero__stat">
            <strong>{open}</strong>
            {open === 1 ? "opportunity open now" : "opportunities open now"}
          </p>
        </div>
      </section>

      <nav className="subnav" aria-label="On this page">
        <ul>
          <li>
            <a href="#opportunities">Opportunities</a>
          </li>
          <li>
            <a href="#stories">Stories</a>
          </li>
          <li>
            <a href="#join">Get in touch</a>
          </li>
        </ul>
        <p>Adverts posted by NUDIPU, imported from nudipu.org</p>
      </nav>

      <section className="section yopps" id="opportunities" aria-labelledby="opp-title">
        <DataSource kind="cms" detail='"opportunities" · imported from nudipu.org' />
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">Opportunities</span>
            <h2 className="h2--sm" id="opp-title">
              Jobs, grants and calls from NUDIPU.
            </h2>
          </div>
          <p className="yopps__note">
            Job applications go through the{" "}
            <a href={JOBSITE} rel="noopener noreferrer">
              NUDIPU jobsite
            </a>
            . Grants and consultancies say in the advert how to apply.
          </p>
        </div>
        <OpportunityBoard opportunities={opportunities} />
      </section>

      <section className="section bg-mist" id="stories" aria-labelledby="st-title">
        <DataSource kind="cms" detail='"news" · picked by keyword until stories are tagged' />
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">Stories</span>
            <h2 className="h2--sm" id="st-title">
              Skills that change lives.
            </h2>
          </div>
          <Link className="text-link" href="/testimonies">
            Read their testimonies <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="posts">
          {stories.map((s) => (
            <li key={s.slug}>
              <Link className="post" href={s.href}>
                <div
                  className="photo"
                  aria-hidden="true"
                  style={s.image ? { backgroundImage: `url(${s.image.src})` } : undefined}
                />
                <div className="post__body">
                  <span className="tag">
                    {s.dateLabel} · {s.readMinutes} min read
                  </span>
                  <h3>{s.title}</h3>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="join-wrap" id="join" aria-labelledby="j-title">
        <DataSource kind="static" detail="fixed text · contact details: CMS site settings" />
        <div className="join">
          <div>
            <span className="tag">Get in touch</span>
            <h2 id="j-title">You belong here. Come build it with us.</h2>
            <p>
              Ask about upcoming trainings, the youth network in your district, or support to apply for an opportunity.
              We reply to every message.
            </p>
          </div>
          <div className="join__actions">
            <a className="btn btn--navy" href={`mailto:${contact.email}?subject=${encodeURIComponent("We Can Work")}`}>
              Email the team
            </a>
            <Link className="btn btn--outline" href="/members#find">
              Find your district union
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
