import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { getTestimonies } from "@/lib/data/cms";
import "@/styles/testimonies.css";

export const metadata: Metadata = {
  title: "Testimonies",
  description:
    "Persons with disabilities in Uganda on learning a trade, starting a business and earning their own living with NUDIPU's support.",
};

export default async function TestimoniesPage() {
  const { featured, quotes, stories } = await getTestimonies();

  return (
    <>
      <section className="page-head" aria-labelledby="t-title">
        <DataSource kind="static" detail="fixed text" />
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Testimonies</span>
          </nav>
          <h1 className="h1" id="t-title">
            In their own words.
          </h1>
          <p className="lead">
            Persons with disabilities on learning a trade, starting a business and earning their own living.
          </p>
        </div>
      </section>

      <section className="tst-lead-wrap" aria-label={`Testimony from ${featured.name}`}>
        <DataSource kind="cms" detail='"testimonies": featured' />
        <figure className="tst-lead">
          <div className="tst-lead__photo">
            {featured.photo && (
              <Image src={featured.photo} alt={featured.photoAlt} fill sizes="(max-width: 900px) 100vw, 50vw" priority />
            )}
          </div>
          <div className="tst-lead__text">
            <blockquote>“{featured.quote}”</blockquote>
            <figcaption>
              <strong>{featured.name}</strong>
              {featured.role}
            </figcaption>
            <p>{featured.outcome}</p>
            {featured.storyHref && (
              <Link className="text-link" href={featured.storyHref}>
                Read Omar&rsquo;s story <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </figure>
      </section>

      <section className="section" aria-labelledby="q-title">
        <DataSource kind="cms" detail='"testimonies"' />
        <h2 className="h2--sm tst-title" id="q-title">
          From trainee to earner.
        </h2>
        <div className="tst-grid">
          {quotes.map((item) => (
            <figure className="tst-quote" key={item.name}>
              <div className="tst-quote__photo">
                {item.photo && (
                  <Image
                    src={item.photo}
                    alt={item.photoAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 240px"
                    style={{ objectPosition: item.photoPosition }}
                  />
                )}
              </div>
              <div>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  {item.role}
                </figcaption>
                {item.storyHref && (
                  <Link className="text-link" href={item.storyHref}>
                    Read the full story<span className="sr-only"> about {item.name}</span>{" "}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </figure>
          ))}
        </div>
      </section>

      <section className="section bg-mist" aria-labelledby="s-title">
        <DataSource kind="cms" detail='"testimonies": told by NUDIPU' />
        <h2 className="h2--sm tst-title" id="s-title">
          What people built next.
        </h2>
        <ul className="tst-stories">
          {stories.map((story) => (
            <li className={story.photo ? undefined : "tst-stories__plain"} key={story.name}>
              {story.photo && (
                <div className="tst-stories__photo">
                  <Image src={story.photo} alt={story.photoAlt ?? ""} fill sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
              )}
              <h3>{story.name}</h3>
              <span>{story.role}</span>
              <p>{story.body}</p>
              {story.storyHref && (
                <Link className="text-link" href={story.storyHref}>
                  Read the full story<span className="sr-only"> about {story.name}</span>{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="cta-wrap" aria-labelledby="cta-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="cta">
          <h2 id="cta-title">Has NUDIPU&rsquo;s work reached you?</h2>
          <p>Tell us what changed. We will only publish your words, name or photo if you agree.</p>
          <div className="btn-row">
            <Link className="btn btn--primary" href="/contact">
              Share your story
            </Link>
            <Link className="btn btn--navy" href="/media">
              Watch our videos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
