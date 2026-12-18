import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DataSource } from "@/components/DataSource";
import { PageBanner } from "@/components/PageBanner";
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
      <PageBanner
        title="Members and Structures"
        intro="A union of unions: a national organisation for each type of disability, and a district union in nearly every district of Uganda."
        photo={{
          src: "/images/visual-impairment-education-group.jpg",
          alt: "Members of a union of persons with visual impairments meeting with education officials",
          position: "center 30%",
        }}
      />

      <section className="sec numbers-band" aria-labelledby="glance-title">
        <DataSource kind="cms" detail='global "home": structure numbers' />
        <h2 className="sec-title" id="glance-title">
          At a Glance
        </h2>
        <ul className="numbers">
          <li>
            <strong>{unionCount}</strong>District unions
            <a href="#find">Find yours</a>
          </li>
          <li>
            <strong>{orgCount}</strong>National member organisations
            <a href="#organisations">See them all</a>
          </li>
          <li>
            <strong>4</strong>Regional offices
            <a href="#structure">How we&apos;re organised</a>
          </li>
          <li>
            <strong>Free</strong>Membership for individuals
            <a href="#join">How to join</a>
          </li>
        </ul>
      </section>

      <section className="sec" id="structure" aria-labelledby="s-title">
        <DataSource kind="cms" detail='global "members-page"' />
        <h2 className="sec-title" id="s-title">
          Our Structure
        </h2>
        <p className="sec-sub">From the village to the national council.</p>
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
        <p className="sec-all">
          <Link className="btn btn--outline" href="/about">
            How we&apos;re governed
          </Link>
        </p>
      </section>

      <section className="sec sec--mist" id="organisations" aria-labelledby="o-title">
        <DataSource kind="cms" detail='"member-organisations"' />
        <h2 className="sec-title" id="o-title">
          National Member Organisations
        </h2>
        <p className="sec-sub">Every type of disability, one voice.</p>
        <OrganisationList organisations={memberOrganisations} total={Number(orgCount) || memberOrganisations.length} />
      </section>

      <section className="sec" id="find" aria-labelledby="f-title">
        <DataSource kind="crm" detail="/public/entities (district unions)" />
        <h2 className="sec-title" id="f-title">
          Find Your District Union
        </h2>
        {/* useSearchParams reads ?district= from the homepage map, so it renders on request. */}
        <Suspense>
          <UnionFinder unions={unions} regions={regions} total={unions.length} />
        </Suspense>
      </section>

      <section className="sec sec--mist" id="join" aria-labelledby="j-title">
        <DataSource kind="static" detail="fixed text" />
        <h2 className="sec-title" id="j-title">
          How to Join
        </h2>
        <p className="sec-sub">Two ways in: as a person, through your district union, or as a national organisation.</p>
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
            <a className="btn btn--primary" href="#find">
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
            <Link className="btn btn--primary" href="/contact">
              Apply as an organisation
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
