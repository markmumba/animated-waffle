import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { PageBanner } from "@/components/PageBanner";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import { getProjectList } from "@/lib/data/cms";
import { getTotalReach } from "@/lib/data/crm";
import "@/styles/projects.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Every project NUDIPU runs with its district unions and partners: where it works and how far along it is.",
};

const count = (n: number) => n.toLocaleString("en-GB");

export default async function ProjectsPage() {
  const [projects, reach] = await Promise.all([getProjectList(), getTotalReach()]);
  const ongoing = projects.filter((p) => p.status === "Ongoing");
  const completed = projects.filter((p) => p.status === "Completed");

  // Projects and districts per region, counted from the CRM's project entities.
  const regionNames = [...new Set(projects.flatMap((p) => p.regions))].sort();
  const regions = regionNames.map((name) => {
    const inRegion = ongoing.filter((p) => p.regions.includes(name));
    const districts = new Set(inRegion.flatMap((p) => p.places.filter((pl) => pl.region === name).map((pl) => pl.district)));
    return { name, projects: inRegion.length, districts: districts.size };
  });
  const most = Math.max(1, ...regions.map((r) => r.projects));

  return (
    <>
      <PageBanner
        title="Our Projects"
        intro="Every project NUDIPU runs with its district unions and partners: where it works, who it reaches and how far along it is."
        crumb="Projects"
        photo={{
          src: "/images/community-meeting-group.jpg",
          alt: "Members of a district union meeting in a community hall",
          position: "center 35%",
        }}
      />

      <section className="sec numbers-band" aria-labelledby="glance-title">
        <DataSource kind="crm" detail="/public/projects + /public/reach" />
        <h2 className="sec-title" id="glance-title">
          At a Glance
        </h2>
        <ul className="numbers">
          <li>
            <strong>{ongoing.length}</strong>Ongoing projects
          </li>
          <li>
            <strong>{completed.length}</strong>Completed projects
          </li>
          <li>
            <strong>{reach.districts_covered}</strong>Districts reached
          </li>
          <li>
            <strong>{count(reach.total_reach)}</strong>People reached
          </li>
        </ul>
      </section>

      <section className="sec listing" aria-labelledby="all-title">
        <DataSource kind="crm" detail='/public/projects + CMS "project-pages"' />
        <h2 className="sec-title" id="all-title">
          All Projects
        </h2>
        <ProjectBrowser projects={projects} />
      </section>

      <section className="sec sec--mist" aria-labelledby="where-title">
        <DataSource kind="crm" detail="/public/projects (entity locations)" />
        <div className="text-list">
          <div className="text-list__intro">
            <h2 className="sec-title sec-title--left" id="where-title">
              Where We Work
            </h2>
            <p>Ongoing projects in each region of Uganda, and the districts they reach.</p>
            <div className="btn-row">
              <Link className="btn btn--primary" href="/members#find">
                Find your district union
              </Link>
            </div>
          </div>
          <div className="regions">
            {regions.map((r) => (
              <div className="region" key={r.name}>
                <h3>{r.name}</h3>
                <div className="bar" aria-hidden="true">
                  <span style={{ width: `${Math.round((r.projects / most) * 100)}%` }} />
                </div>
                <p>
                  <strong>
                    {r.projects} {r.projects === 1 ? "project" : "projects"}
                  </strong>{" "}
                  · {r.districts} districts
                </p>
              </div>
            ))}
            <small>Some projects run in more than one region. Figures come from NUDIPU&apos;s programme records.</small>
          </div>
        </div>
      </section>

      <section className="cta-wrap" aria-labelledby="cta-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="cta">
          <h2 id="cta-title">Fund or co-design the next project</h2>
          <p>
            We work with donors, government and researchers to design projects with persons with disabilities, not just
            for them.
          </p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/partner">
              Partner with us
            </Link>
            <Link className="btn btn--outline" href="/resources">
              Download our project reports
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
