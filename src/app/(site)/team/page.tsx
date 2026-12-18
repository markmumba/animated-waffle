import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "@/components/PageTitle";
import { PersonCard } from "@/components/about/PersonCard";
import { DataSource } from "@/components/DataSource";
import { getAboutContent } from "@/lib/data/cms";
import "@/styles/about.css";

export const metadata: Metadata = {
  title: "Our team",
  description: "NUDIPU's board of directors, management and staff.",
};

export default async function TeamPage() {
  const { people, leadership, staffTeams } = await getAboutContent();
  const groups = [
    { team: "Board of directors", people: leadership.filter((p) => p.team === "Board of directors") },
    { team: "Management", people: leadership.filter((p) => p.team === "Management") },
    ...staffTeams,
  ];

  return (
    <>
      <PageTitle
        title="Our Team"
        trail={[{ href: "/about", label: "About us" }]}
        intro={`The people behind NUDIPU: a board elected by members, representing every category of disability, and ${people.length - groups[0].people.length} staff at the secretariat in Kampala.`}
      >
        <DataSource kind="static" detail="intro text" />
      </PageTitle>

      <section className="sec" aria-label="Board and staff">
        <DataSource kind="cms" detail='"people"' />
        <nav className="team-jump" aria-label="Teams on this page">
          {groups.map((g) => (
            <a href={`#${slug(g.team)}`} key={g.team}>
              {g.team}
            </a>
          ))}
        </nav>
        {groups.map((g) => (
          <section className="team-group" id={slug(g.team)} key={g.team} aria-labelledby={`${slug(g.team)}-title`}>
            <h2 id={`${slug(g.team)}-title`}>
              {g.team} <small>{g.people.length} {g.people.length === 1 ? "person" : "people"}</small>
            </h2>
            <div className="people people--small">
              {g.people.map((person) => (
                <PersonCard person={person} size="small" key={person.name} />
              ))}
            </div>
          </section>
        ))}
      </section>

      <section className="cta-wrap" aria-labelledby="cta-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="cta">
          <h2 id="cta-title">Join the team</h2>
          <p>Jobs, internships and consultancies at NUDIPU are posted with every other opportunity.</p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/youth#opportunities">
              See open opportunities
            </Link>
            <Link className="btn btn--outline" href="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
