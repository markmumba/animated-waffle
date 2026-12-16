import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { PartnerLogos } from "@/components/partner/PartnerLogos";
import { getPartnerContent, getSiteSettings } from "@/lib/data/cms";
import "@/styles/partner.css";

export const metadata: Metadata = {
  title: "Partner with us",
  description:
    "Fund a programme, plan research or make your organisation inclusive with NUDIPU, the national union of persons with disabilities in Uganda.",
};

const WAYS = [
  {
    title: "Fund a programme",
    body: "Support work on rights, livelihoods, education or health, and help design it with the people it is for.",
    link: "See our projects",
    href: "/projects",
  },
  {
    title: "Plan research together",
    body: "Work with us on surveys and studies that involve persons with disabilities from the start.",
    link: "Read our research",
    href: "/resources",
  },
  {
    title: "Work with us in a district",
    body: "District unions know their members and their local government. Find the union where you work.",
    link: "Find a district union",
    href: "/members#find",
  },
  {
    title: "Make your organisation inclusive",
    body: "Our business arm offers training, accessibility audits, sign language, captions and accessible events.",
    link: "See the services",
    href: "/social-enterprise",
  },
];

export default async function PartnerPage() {
  const { heroPhoto, partners, examples, documents } = await getPartnerContent();
  const { contact, telHref } = getSiteSettings();
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent("Partnership with NUDIPU")}`;

  return (
    <>
      <section className="ptn-head bg-mist" aria-labelledby="p-title">
        <DataSource kind="cms" detail='global "partner": photo' />
        <div className="ptn-head__copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Partner with us</span>
          </nav>
          <h1 className="h1" id="p-title">
            Build it with us, not just for us.
          </h1>
          <p className="lead">
            NUDIPU works with donors, government, researchers and businesses. Persons with disabilities help plan the
            work, do it and judge the results.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#talk">
              Talk to us
            </a>
            <a className="btn btn--outline" href="#partners">
              See our partners
            </a>
          </div>
        </div>
        <figure className="ptn-head__photo">
          <div>
            <Image src={heroPhoto.src} alt={heroPhoto.alt} fill sizes="(max-width: 900px) 100vw, 50vw" priority />
          </div>
          <figcaption>{heroPhoto.caption}</figcaption>
        </figure>
      </section>

      <section className="section" aria-labelledby="ways-title">
        <DataSource kind="static" detail="fixed text" />
        <h2 className="h2--sm ptn-title" id="ways-title">
          Four ways to work together.
        </h2>
        <ul className="ptn-ways">
          {WAYS.map((way) => (
            <li key={way.title}>
              <h3>{way.title}</h3>
              <p>{way.body}</p>
              <Link className="text-link" href={way.href}>
                {way.link} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section bg-navy" aria-labelledby="ex-title">
        <DataSource kind="cms" detail='global "partner": examples' />
        <h2 className="h2--sm ptn-title" id="ex-title">
          What partnerships have done.
        </h2>
        <ul className="ptn-examples">
          {examples.map((example) => (
            <li key={example.slug}>
              <div className="ptn-examples__photo">
                <Image src={example.photo} alt={example.photoAlt} fill sizes="(max-width: 900px) 100vw, 33vw" />
              </div>
              <h3>{example.title}</h3>
              <p className="ptn-examples__with">{example.partners}</p>
              <p>{example.body}</p>
              <Link className="text-link" href={example.href}>
                Read the story<span className="sr-only">: {example.title}</span> <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section ptn-anchor" id="partners" aria-labelledby="who-title">
        <DataSource kind="cms" detail='"partners"' />
        <h2 className="h2--sm ptn-title" id="who-title">
          Who we work with.
        </h2>
        <PartnerLogos partners={partners} />
      </section>

      <section className="section bg-mist ptn-check" aria-labelledby="check-title">
        <DataSource kind="cms" detail='"resources", picked in global "partner"' />
        <div>
          <h2 className="h2--sm" id="check-title">
            Check our work first.
          </h2>
          <p>
            These are the documents partners usually need. You can find the rest in the{" "}
            <Link href="/resources">Resource Centre</Link>, and report a concern in confidence through{" "}
            <Link href="/whistleblower">Whistle Blower</Link>.
          </p>
        </div>
        <ul>
          {documents.map((doc) => (
            <li key={doc.href}>
              <a href={doc.href}>{doc.title}</a>
              <span>
                {doc.format}, {doc.dateLabel}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="cta-wrap ptn-anchor" id="talk" aria-labelledby="talk-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <div className="cta">
          <h2 id="talk-title">Tell us what you have in mind.</h2>
          <p>
            Say who you are, what you would like to do, and where and when. Tell us too if you need a sign language
            interpreter or another format when we meet.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={mailHref}>
              Email us
            </a>
            <a className="btn btn--navy" href={telHref(contact.phones[0])}>
              Call {contact.phones[0]}
            </a>
          </div>
          <p>
            <strong>{contact.email}</strong>
            <br />
            {contact.address}. Open {contact.hours}.
          </p>
        </div>
      </section>
    </>
  );
}
