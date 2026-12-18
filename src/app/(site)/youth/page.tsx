import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { PageBanner } from "@/components/PageBanner";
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
      <PageBanner
        title="We Can Work"
        intro="Jobs, grants and calls from NUDIPU, and the stories of persons with disabilities building skills and businesses across Uganda."
        photo={{
          src: "/images/celebration-cake.jpg",
          alt: "Young people and community leaders cutting a cake together",
          position: "center 20%",
        }}
      />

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

      <section className="sec" id="opportunities" aria-labelledby="opp-title">
        <DataSource kind="cms" detail='"opportunities" · imported from nudipu.org' />
        <h2 className="sec-title" id="opp-title">
          Opportunities
        </h2>
        <p className="sec-sub">
          {open ? `${open} open now. ` : ""}Job applications go through the{" "}
          <a href={JOBSITE} rel="noopener noreferrer">
            NUDIPU jobsite
          </a>
          ; grants and consultancies say in the advert how to apply.
        </p>
        <OpportunityBoard opportunities={opportunities} />
      </section>

      <section className="sec sec--mist" id="stories" aria-labelledby="st-title">
        <DataSource kind="cms" detail='"news" · picked by keyword until stories are tagged' />
        <h2 className="sec-title" id="st-title">
          Stories
        </h2>
        <p className="sec-sub">Young people with disabilities building skills and finding work.</p>
        <ul className="tiles tiles--3">
          {stories.map((s) => (
            <li className="tile" key={s.slug}>
              <div className="tile__photo">
                {s.image && (
                  <Image src={s.image.src} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                )}
              </div>
              <div className="tile__body">
                <p className="meta-label">
                  {s.dateLabel} · {s.readMinutes} min read
                </p>
                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>
              </div>
            </li>
          ))}
        </ul>
        <p className="sec-all">
          <Link className="btn btn--outline" href="/testimonies">
            Read their testimonies
          </Link>
        </p>
      </section>

      <section className="cta-wrap" id="join" aria-labelledby="j-title">
        <DataSource kind="static" detail="fixed text · contact details: CMS site settings" />
        <div className="cta">
          <h2 id="j-title">You belong here. Come build it with us.</h2>
          <p>
            Ask about upcoming trainings, the youth network in your district, or support to apply for an opportunity. We
            reply to every message.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`mailto:${contact.email}?subject=${encodeURIComponent("We Can Work")}`}>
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
