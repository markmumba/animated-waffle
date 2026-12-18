import Image from "next/image";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { NewsTile } from "@/components/news/NewsTile";
import { PartnerLogos } from "@/components/partner/PartnerLogos";
import {
  getAboutContent,
  getHeroSlides,
  getHomeContent,
  getLatestResources,
  getNewsList,
  getOpportunities,
  getProgrammeAreas,
  getProjectCards,
  getYouthStories,
} from "@/lib/data/cms";
import { getDashboardStats, getThematicAreas, getTotalReach } from "@/lib/data/crm";
import "@/styles/home.css";
import "@/styles/slideshow.css";

const count = (n: number) => n.toLocaleString("en-GB");

/**
 * Homepage, in the layout NUDIPU asked for (docs/DESIGN-GUIDE.md): slideshow,
 * info boxes, numbers band, then plain-titled sections of tiles and lists.
 * Each section's source is marked with <DataSource>: "crm" reads nudipu-api,
 * "cms" reads Payload, "static" is fixed here. See src/lib/data/.
 */
export default async function HomePage() {
  const [slides, home, about, crmStats, reach, thematicTotals, areas, opportunities, youthStories, news, projects, resources] =
    await Promise.all([
      getHeroSlides(),
      getHomeContent(),
      getAboutContent(),
      getDashboardStats(),
      getTotalReach(),
      getThematicAreas(),
      getProgrammeAreas(),
      getOpportunities(),
      getYouthStories(),
      getNewsList(),
      getProjectCards(3),
      getLatestResources(),
    ]);

  const stats = [
    { value: count(reach.total_reach), label: "Persons with disabilities reached by our projects" },
    ...home.structureStats,
    { value: count(crmStats.total_isave_members), label: "Members of village savings groups (iSAVE)" },
  ];
  // People reached per programme area, matched on the area title.
  const reachByArea = new Map(thematicTotals.map((t) => [t.thematic_area, count(t.total)]));
  const story = youthStories[0];

  return (
    <>
      {/* Slideshow: each photo full width, its text on a dark fade over the photo. */}
      <div className="slideshow-wrap">
        <DataSource kind="cms" detail='global "home": heroSlides' />
        <HeroCarousel slides={slides} />
      </div>

      {/* Who we are, in four boxes straight under the slideshow. */}
      <section className="info-row" aria-label="Who we are">
        <DataSource kind="cms" detail='global "about": intro, mission, vision' />
        <ul className="info-boxes">
          <li className="info-box info-box--deep">
            <h2>Who we are</h2>
            <p>An umbrella union of every category of disability in Uganda, formed in 1987.</p>
            <Link href="/about">
              Read our story <span aria-hidden="true">→</span>
            </Link>
          </li>
          <li className="info-box info-box--black">
            <h2>Our mission</h2>
            <p>{about.mission}</p>
            <Link href="/about">
              How we work <span aria-hidden="true">→</span>
            </Link>
          </li>
          <li className="info-box info-box--cyan">
            <h2>Our vision</h2>
            <p>{about.vision}</p>
            <Link href="/about">
              Our values <span aria-hidden="true">→</span>
            </Link>
          </li>
          <li className="info-box info-box--mist">
            <h2>Our members</h2>
            <p>
              {home.structureStats[0]?.value} district unions and {home.structureStats[1]?.value} national organisations
              of persons with disabilities.
            </p>
            <Link href="/members">
              Members and structures <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="sec numbers-band" aria-labelledby="impact-title">
        <DataSource kind="crm" detail="/public/reach + /public/stats · unions and organisations: CMS" />
        <h2 className="sec-title" id="impact-title">
          Our Impact
        </h2>
        <ul className="numbers">
          {stats.map((stat) => (
            <li key={stat.label}>
              <strong>{stat.value}</strong>
              {stat.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" aria-labelledby="wwd-title">
        <DataSource kind="cms" detail='"programme-areas" · people reached: CRM /public/thematic-areas' />
        <h2 className="sec-title" id="wwd-title">
          What We Do
        </h2>
        <p className="sec-sub">Four programme areas that turn Uganda&apos;s disability laws into change people feel.</p>
        <ul className="tiles tiles--4">
          {areas.map((area) => (
            <li className="tile" key={area.id}>
              <div className="tile__photo">
                {area.image && (
                  <Image
                    src={area.image}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                    style={{ objectFit: "cover", objectPosition: area.imagePosition }}
                  />
                )}
              </div>
              <div className="tile__body">
                <h3>{area.title}</h3>
                {reachByArea.has(area.title) && (
                  <p className="meta-label">{reachByArea.get(area.title)} people reached so far</p>
                )}
                <p>{area.body}</p>
                <Link className="more-link" href={area.cta.href}>
                  {area.cta.label} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec sec--mist" aria-labelledby="wcw-title">
        <DataSource kind="cms" detail='"opportunities" + "testimonies"' />
        <div className="text-list">
          <div className="text-list__intro">
            <h2 className="sec-title sec-title--left" id="wcw-title">
              Opportunities for Young People
            </h2>
            <p>
              Jobs, internships, scholarships and training for young people with disabilities, checked and posted by
              the We Can Work team every week.
            </p>
            {story && (
              <figure className="quote-box">
                <blockquote>
                  <p>&ldquo;{story.quote}&rdquo;</p>
                </blockquote>
                <figcaption>
                  <strong>{story.name}</strong>, {story.role}
                </figcaption>
              </figure>
            )}
            <div className="btn-row">
              <Link className="btn btn--primary" href="/youth#opportunities">
                See all opportunities
              </Link>
              <Link className="btn btn--outline" href="/testimonies">
                Read testimonies
              </Link>
            </div>
          </div>
          <ul className="list-rows">
            {opportunities.map((opp) => (
              <li key={opp.title}>
                <Link className="list-row" href={opp.href}>
                  <span className="list-row__type">{opp.type}</span>
                  <strong>{opp.title}</strong>
                  <span>
                    {opp.detail} · Closes {opp.closes}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="news-title">
        <DataSource kind="cms" detail='"news"' />
        <h2 className="sec-title" id="news-title">
          Latest News
        </h2>
        <ul className="tiles tiles--3">
          {news.slice(0, 3).map((item) => (
            <NewsTile story={item} key={item.slug} />
          ))}
        </ul>
        <p className="sec-all">
          <Link className="btn btn--outline" href="/news">
            All news
          </Link>
        </p>
      </section>

      <section className="sec sec--mist" aria-labelledby="proj-title">
        <DataSource kind="crm" detail="/public/projects" />
        <h2 className="sec-title" id="proj-title">
          Our Projects
        </h2>
        <ul className="tiles tiles--3">
          {projects.map((project) => (
            <li className="tile" key={project.id}>
              <div className="tile__photo">
                {project.image && (
                  <Image src={project.image} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                )}
              </div>
              <div className="tile__body">
                <p className="meta-label">
                  {project.tag} · {project.status}
                </p>
                <h3>
                  <Link href={`/projects#project-${project.id}`}>{project.title}</Link>
                </h3>
                <p>{project.summary}</p>
                <p className="meta-label">{project.meta}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="sec-all">
          <Link className="btn btn--outline" href="/projects">
            All projects
          </Link>
        </p>
      </section>

      <section className="sec" aria-labelledby="partners-title">
        <DataSource kind="cms" detail='"partners" marked featured' />
        <h2 className="sec-title" id="partners-title">
          Our Partners
        </h2>
        <PartnerLogos partners={about.partners} />
        <p className="sec-all">
          <Link className="btn btn--outline" href="/partner">
            Partner with us
          </Link>
        </p>
      </section>

      <section className="sec sec--mist" aria-labelledby="res-title">
        <DataSource kind="cms" detail='"resources" · newsletter: form, no service yet' />
        <div className="resnews">
          <div className="resnews__list">
            <h2 className="sec-title sec-title--left" id="res-title">
              Resource Centre
            </h2>
            <div className="res-rows">
              {resources.map((res) => (
                <a className="res-row" href={res.href} key={res.title}>
                  <span className="tag">{res.type}</span>
                  <strong>{res.title}</strong>
                  <span>{res.file}</span>
                </a>
              ))}
            </div>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
