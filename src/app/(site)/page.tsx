import Link from "next/link";
import { HybridHero } from "@/components/hero/HybridHero";
import { UnionMapSection } from "@/components/hero/UnionMapSection";
import { NewsletterForm } from "@/components/home/NewsletterForm";
import { ProgrammeAreas } from "@/components/home/ProgrammeAreas";
import { YouthStories } from "@/components/home/YouthStories";
import { DataSource } from "@/components/DataSource";
import {
  getHomeContent,
  getLatestNews,
  getLatestResources,
  getOpportunities,
  getProgrammeAreas,
  getProjectCards,
  getYouthStories,
} from "@/lib/data/cms";
import { getDashboardStats, getThematicAreas, getTotalReach } from "@/lib/data/crm";
import { getMapUnions } from "@/lib/data/map";
import "@/styles/hero.css";
import "@/styles/home.css";

const count = (n: number) => n.toLocaleString("en-GB");

// Each section's source is marked with <DataSource>: "crm" reads nudipu-api,
// "cms" reads Payload, "static" is fixed here. See src/lib/data/.
export default async function HomePage() {
  const [home, crmStats, reach, thematicTotals, areas, opportunities, youthStories, news, projects, resources, unions] =
    await Promise.all([
      getHomeContent(),
      getDashboardStats(),
      getTotalReach(),
      getThematicAreas(),
      getProgrammeAreas(),
      getOpportunities(),
      getYouthStories(),
      getLatestNews(),
      getProjectCards(3),
      getLatestResources(),
      getMapUnions(),
    ]);

  const stats = [
    ...home.structureStats,
    { value: count(reach.total_reach), label: "People reached by NUDIPU projects" },
    { value: count(crmStats.total_isave_members), label: "Members of village savings groups (iSAVE)" },
  ];
  // People reached per programme area, matched on the area title.
  const reachByArea = new Map(thematicTotals.map((t) => [t.thematic_area, count(t.total)]));
  const areasWithReach = areas.map((a) => ({ ...a, reach: reachByArea.get(a.title) }));

  return (
    <>
      <HybridHero reach={reach.total_reach} districtsCovered={reach.districts_covered} photo={home.heroPhoto} />
      <UnionMapSection unions={unions} unionTotal={home.structureStats[0]?.value ?? "112"} />

      <section className="impact bg-cyan" aria-labelledby="impact-title">
        <DataSource kind="crm" detail="/public/reach + /public/stats · first two numbers: CMS" />
        <div className="impact__head">
          <h2 className="h2" id="impact-title">
            Our reach, counted from the field.
          </h2>
          <p>Figures update live from NUDIPU&apos;s programme records across every district we work in.</p>
        </div>
        <div className="stats">
          {stats.map((stat) => (
            <p className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              {stat.label}
            </p>
          ))}
        </div>
      </section>

      <section className="wwd" aria-labelledby="wwd-title">
        <DataSource kind="cms" detail='"programme-areas" · people reached: CRM /public/thematic-areas' />
        <div className="sheet">
          <div className="section-head">
            <div className="stack">
              <span className="eyebrow">What we do</span>
              <h2 className="h2" id="wwd-title">
                Rights you can see in daily life.
              </h2>
            </div>
            <p>
              At school, at work, at the clinic and in council: four programme areas that turn Uganda&apos;s
              disability laws into change people feel.
            </p>
          </div>
          <ProgrammeAreas areas={areasWithReach} />
        </div>
      </section>

      <section className="section bg-navy" aria-labelledby="wcw-title">
        <DataSource kind="cms" detail='"opportunities" (imported from nudipu.org) + "youth-stories"' />
        <div className="wcw">
          <div className="wcw__intro">
            <span className="pill pill--sun">We Can Work · Youth</span>
            <h2 id="wcw-title">Your next opportunity starts here.</h2>
            <p className="lead">
              Jobs, internships, scholarships and training for young people with disabilities, checked and posted
              by our youth team every week.
            </p>
            <div className="btn-row">
              <Link className="btn btn--cyan" href="/youth#opportunities">
                See all opportunities
              </Link>
              <Link className="btn btn--outline-light" href="/youth#stories">
                Youth stories
              </Link>
            </div>
          </div>
          <ul className="opps">
            {opportunities.map((opp) => (
              <li key={opp.title}>
                <Link className="opp" href={opp.href}>
                  <span className="opp__type">{opp.type}</span>
                  <span className="opp__body">
                    <strong>{opp.title}</strong>
                    <span>{opp.detail}</span>
                  </span>
                  <span className="opp__date">
                    Closes <strong>{opp.closes}</strong>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <YouthStories stories={youthStories} />
        </div>
      </section>

      <section className="section" aria-labelledby="news-title">
        <DataSource kind="cms" detail='"news"' />
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">Latest stories</span>
            <h2 className="h2" id="news-title">
              From the field and the floor of parliament.
            </h2>
          </div>
          <Link className="text-link" href="/news">
            All news <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="news">
          <article className="news__feature">
            {/* Photos from nudipu.org have no alt text yet, so without one the photo is decorative. */}
            <div
              className="photo"
              {...(news.featured.imageAlt
                ? { role: "img", "aria-label": news.featured.imageAlt }
                : { "aria-hidden": true })}
              style={news.featured.image ? { backgroundImage: `url(${news.featured.image})` } : undefined}
            />
            <p className="news__meta">
              {news.featured.topic} <span>· {news.featured.date}</span>
            </p>
            <h3>
              <Link href={news.featured.href}>{news.featured.title}</Link>
            </h3>
            <p>{news.featured.summary}</p>
          </article>
          <div className="news__list">
            {news.others.map((story) => (
              <Link className="side-story" href={story.href} key={story.title}>
                <div
                  className="photo"
                  aria-hidden="true"
                  style={story.image ? { backgroundImage: `url(${story.image})` } : undefined}
                />
                <div className="stack" style={{ gap: 10 }}>
                  <p className="news__meta">
                    {story.topic} <span>· {story.date}</span>
                  </p>
                  <h3>{story.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy" aria-labelledby="aud-title">
        <DataSource kind="cms" detail='global "home": audiences' />
        <div className="audiences">
          <div className="audiences__col">
            <span className="eyebrow">Who we work with</span>
            <h2 className="h2" id="aud-title">
              A movement that works with all of us.
            </h2>
            <p className="lead">
              Find the part of NUDIPU that&apos;s for you, whether you&apos;re a young person looking for work or a
              partner funding change.
            </p>
            <div className="audience-list">
              {home.audiences.map((audience, i) => (
                <div key={audience.label}>
                  <Link href={audience.href} aria-current={i === 0 ? "true" : undefined}>
                    {audience.label} <span aria-hidden="true">→</span>
                  </Link>
                  {i === 0 && (
                    <div className="audience-panel mobile-panel">
                      <span className="tag">For young people</span>
                      <strong>Jobs, scholarships, training and a community that has your back.</strong>
                      <div className="row">
                        <Link className="text-link" href="/youth#opportunities">
                          Opportunities
                        </Link>
                        <Link className="text-link" href="/youth#stories">
                          Youth stories
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="audience-visual">
            <span className="photo__caption">Photo: We Can Work youth graduate at work</span>
            <div className="audience-panel">
              <span className="tag">For young people</span>
              <strong>Jobs, scholarships, training and a community that has your back.</strong>
              <div className="row">
                <Link className="text-link" href="/youth#opportunities">
                  Opportunities
                </Link>
                <Link className="text-link" href="/youth#stories">
                  Youth stories
                </Link>
                <Link className="text-link" href="/youth#gallery">
                  Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-mist" id="projects" aria-labelledby="proj-title">
        <DataSource kind="crm" detail='/public/projects + CMS "project-pages"' />
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">Our projects</span>
            <h2 className="h2" id="proj-title">
              Work under way across Uganda.
            </h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects <span aria-hidden="true">→</span>
          </Link>
        </div>
        {/* Photo cards: on hover or keyboard focus a card grows and shows its summary.
            On touch screens the summary is always shown. */}
        <ul className="project-cards">
          {projects.map((project) => (
            <li key={project.id}>
              <Link className="hproj" href="/projects">
                <div
                  className="hproj__photo"
                  aria-hidden="true"
                  style={project.image ? { backgroundImage: `url(${project.image})` } : undefined}
                />
                <div className="hproj__content">
                  <div className="hproj__tags">
                    <span className="hproj__tag">{project.tag}</span>
                    <span className="hproj__status">{project.status}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <div className="hproj__more">
                    <div>
                      <p>{project.summary}</p>
                      <small>{project.meta}</small>
                      <span className="hproj__cta" aria-hidden="true">
                        See the project →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="res-title">
        <DataSource kind="cms" detail='"resources" · newsletter: form, no service yet' />
        <div className="resnews">
          <div className="resnews__list">
            <span className="eyebrow">Resource Centre</span>
            <h2 id="res-title">Research, policy briefs and reports.</h2>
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

      <section className="cta-wrap" aria-labelledby="cta-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="cta">
          <span className="eyebrow">Get involved</span>
          <h2 id="cta-title">Stand with persons with disabilities in Uganda.</h2>
          <p>Fund a programme, partner on research, or find your next opportunity. Every route starts here.</p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/partner">
              Partner with us
            </Link>
            <Link className="btn btn--navy" href="/youth#opportunities">
              Find opportunities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
