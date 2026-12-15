import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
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
      <section className="phero bg-mist" aria-labelledby="p-title">
        <DataSource kind="crm" detail="/public/projects + /public/reach" />
        <div className="phero__top">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <span aria-current="page">Projects</span>
            </nav>
            <span className="eyebrow">Our projects</span>
            <h1 className="h1" id="p-title">
              Work under way across Uganda.
            </h1>
          </div>
          <p>
            Every project NUDIPU runs with its district unions and partners: where it works, who it reaches and how far
            along it is.
          </p>
        </div>
        <div className="pstats">
          <p>
            <strong>{ongoing.length}</strong>Ongoing projects
          </p>
          <p>
            <strong>{completed.length}</strong>Completed projects
          </p>
          <p>
            <strong>{reach.districts_covered}</strong>Districts reached
          </p>
          <p>
            <strong>{count(reach.total_reach)}</strong>People reached
          </p>
        </div>
      </section>

      <section className="listing" aria-label="Project list">
        <DataSource kind="crm" detail='/public/projects + CMS "project-pages"' />
        <ProjectBrowser projects={projects} />
      </section>

      <section className="section bg-navy" aria-labelledby="w-title">
        <DataSource kind="crm" detail="/public/projects (entity locations)" />
        <div className="where">
          <div>
            <span className="eyebrow">Where we work</span>
            <h2 className="h2--sm" id="w-title">
              Projects in every region.
            </h2>
            <p className="lead" style={{ fontSize: "var(--text-lg)" }}>
              Ongoing projects in each region and the districts they reach.
            </p>
            <Link className="text-link" href="/members#find">
              Find your district union <span aria-hidden="true">→</span>
            </Link>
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
          <span className="eyebrow">Partner with us</span>
          <h2 id="cta-title">Fund or co-design the next project.</h2>
          <p>
            We work with donors, government and researchers to design projects with persons with disabilities, not just
            for them.
          </p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/partner">
              Talk to our partnerships team
            </Link>
            <Link className="btn btn--navy" href="/resources">
              Download our project reports
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
