import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DataSource } from "@/components/DataSource";
import { OrganisationList } from "@/components/members/OrganisationList";
import { UnionFinder, type Union } from "@/components/members/UnionFinder";
import { getHomeContent, getMembersContent } from "@/lib/data/cms";
import { getEntities } from "@/lib/data/crm";
import "@/styles/members.css";

export const metadata: Metadata = {
  title: "Members and structures",
  description:
    "NUDIPU's district unions and national member organisations. Find your district union and learn how to join.",
};

export default async function MembersPage() {
  const [{ structureLevels, memberOrganisations, regions }, home, entities] = await Promise.all([
    getMembersContent(),
    getHomeContent(),
    getEntities(),
  ]);

  // CRM entities with specialization "District union" are the district unions.
  // Their location reads "District, Region".
  const unions: Union[] = entities.data
    .filter((e) => e.specialization === "District union" && e.status === "Active")
    .map((e) => {
      const [district, region = ""] = e.location.split(",").map((part) => part.trim());
      return { id: e.ID, district, region };
    });
  const [unionCount, orgCount] = home.structureStats.map((s) => s.value);

  return (
    <>
      <section className="mhero bg-navy" aria-labelledby="m-title">
        <DataSource kind="cms" detail='global "home": structure numbers' />
        <div className="mhero__top">
          <div>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link> / <span aria-current="page">Members and Structures</span>
            </nav>
            <span className="eyebrow eyebrow--sun">Members and structures</span>
            <h1 className="h1" id="m-title">
              A union of unions, in every district.
            </h1>
          </div>
          <p>
            NUDIPU brings together national organisations for each type of disability and a district union in nearly
            every district of Uganda.
          </p>
        </div>
        <div className="mstats">
          <a href="#find">
            <strong>{unionCount}</strong>District unions<span className="go">Find yours →</span>
          </a>
          <a href="#organisations">
            <strong>{orgCount}</strong>National member organisations<span className="go">See them all →</span>
          </a>
          <a href="#structure">
            <strong>4</strong>Regional offices<span className="go">How we&apos;re organised →</span>
          </a>
          <a href="#join">
            <strong>Free</strong>Membership for individuals<span className="go">How to join →</span>
          </a>
        </div>
      </section>

      <section className="section" id="structure" aria-labelledby="s-title">
        <DataSource kind="cms" detail='global "members-page"' />
        <div className="section-head" style={{ marginBottom: "var(--space-10)" }}>
          <div className="stack">
            <span className="eyebrow">Our structure</span>
            <h2 className="h2--sm" id="s-title">
              From the village to the national council.
            </h2>
          </div>
          <Link className="text-link" href="/about">
            How we&apos;re governed <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ol className="levels">
          {structureLevels.map((level) => (
            <li key={level.level}>
              <span className="lvl">{level.level}</span>
              <h3>{level.title}</h3>
              <p>{level.body}</p>
              <strong className="n">{level.count}</strong>
            </li>
          ))}
        </ol>
        <p className="special">
          <strong>Women and youth:</strong> every elected committee reserves seats for women and young people with
          disabilities, so their voices reach the national council.
        </p>
      </section>

      <section className="section bg-mist" id="organisations" aria-labelledby="o-title">
        <DataSource kind="cms" detail='"member-organisations"' />
        <div className="section-head" style={{ marginBottom: "var(--space-6)" }}>
          <div className="stack">
            <span className="eyebrow">National member organisations</span>
            <h2 className="h2--sm" id="o-title">
              Every type of disability, one voice.
            </h2>
          </div>
        </div>
        <OrganisationList organisations={memberOrganisations} total={Number(orgCount) || memberOrganisations.length} />
      </section>

      <section className="section" id="find" aria-labelledby="f-title">
        <DataSource kind="crm" detail="/public/entities (district unions)" />
        <div className="section-head" style={{ marginBottom: "var(--space-8)" }}>
          <div className="stack">
            <span className="eyebrow">District unions</span>
            <h2 className="h2--sm" id="f-title">
              Find your district union.
            </h2>
          </div>
        </div>
        {/* useSearchParams reads ?district= from the homepage map, so it renders on request. */}
        <Suspense>
          <UnionFinder unions={unions} regions={regions} total={unions.length} />
        </Suspense>
      </section>

      <section className="section bg-mist" id="join" aria-labelledby="j-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="section-head" style={{ marginBottom: "var(--space-8)" }}>
          <div className="stack">
            <span className="eyebrow">Become a member</span>
            <h2 className="h2--sm" id="j-title">
              Two ways to join.
            </h2>
          </div>
        </div>
        <div className="join2">
          <article className="path path--you">
            <span className="tag">For individuals</span>
            <h3>You have a disability and live in Uganda.</h3>
            <p>Join through your district union. It&apos;s free, and you get a vote in who leads it.</p>
            <ol>
              <li>Find your district union above, or call the national office.</li>
              <li>Register at a union meeting or with your sub-county representative.</li>
              <li>Get your membership card and join local groups.</li>
            </ol>
            <a className="btn btn--navy" href="#find">
              Find your district union
            </a>
          </article>
          <article className="path path--org">
            <span className="tag">For organisations</span>
            <h3>You lead a national organisation of persons with disabilities.</h3>
            <p>Organisations run by persons with disabilities can apply to become a national member.</p>
            <ol>
              <li>Read the membership criteria in our constitution.</li>
              <li>Send your application, constitution and latest report.</li>
              <li>The National Executive Council reviews it and replies within 60 days.</li>
            </ol>
            <Link className="btn btn--cyan" href="/contact">
              Apply as an organisation
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
