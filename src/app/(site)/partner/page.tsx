import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { PageBanner } from "@/components/PageBanner";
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

/** Info box colours in the guide's order: never two the same side by side. */
const BOX_COLOURS = ["deep", "black", "cyan", "mist"];

export default async function PartnerPage() {
  const { heroPhoto, partners, examples, documents } = await getPartnerContent();
  const { contact, telHref } = getSiteSettings();
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent("Partnership with NUDIPU")}`;

  return (
    <>
      <PageBanner
        title="Partner With Us"
        crumb="Partner with us"
        intro="Build it with us, not just for us. NUDIPU works with donors, government, researchers and businesses, and persons with disabilities help plan the work, do it and judge the results."
        photo={{ src: heroPhoto.src, alt: heroPhoto.alt, position: "center 40%" }}
      />

      <section className="info-row" aria-label="Four ways to work together">
        <DataSource kind="static" detail="fixed text" />
        <ul className="info-boxes">
          {WAYS.map((way, i) => (
            <li className={`info-box info-box--${BOX_COLOURS[i % BOX_COLOURS.length]}`} key={way.title}>
              <h2>{way.title}</h2>
              <p>{way.body}</p>
              <Link href={way.href}>
                {way.link} <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" aria-labelledby="ex-title">
        <DataSource kind="cms" detail='global "partner": examples' />
        <h2 className="sec-title" id="ex-title">
          What Partnerships Have Done
        </h2>
        <ul className="tiles tiles--3">
          {examples.map((example) => (
            <li className="tile" key={example.slug}>
              <div className="tile__photo">
                <Image
                  src={example.photo}
                  alt={example.photoAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="tile__body">
                <p className="meta-label">{example.partners}</p>
                <h3>
                  <Link href={example.href}>{example.title}</Link>
                </h3>
                <p>{example.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec sec--mist ptn-anchor" id="partners" aria-labelledby="who-title">
        <DataSource kind="cms" detail='"partners"' />
        <h2 className="sec-title" id="who-title">
          Our Partners
        </h2>
        <PartnerLogos partners={partners} />
      </section>

      <section className="sec" aria-labelledby="check-title">
        <DataSource kind="cms" detail='"resources", picked in global "partner"' />
        <div className="text-list">
          <div className="text-list__intro">
            <h2 className="sec-title sec-title--left" id="check-title">
              Check Our Work
            </h2>
            <p>
              These are the documents partners usually need. You can find the rest in the{" "}
              <Link href="/resources">Resource Centre</Link>, and report a concern in confidence through{" "}
              <Link href="/whistleblower">Whistle Blower</Link>.
            </p>
          </div>
          <ul className="list-rows">
            {documents.map((doc) => (
              <li key={doc.href}>
                <a className="list-row" href={doc.href}>
                  <span className="list-row__type">{doc.format}</span>
                  <strong>{doc.title}</strong>
                  <span>Published {doc.dateLabel}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cta-wrap ptn-anchor" id="talk" aria-labelledby="talk-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <div className="cta">
          <h2 id="talk-title">Tell us what you have in mind</h2>
          <p>
            Say who you are, what you would like to do, and where and when. Tell us too if you need a sign language
            interpreter or another format when we meet.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={mailHref}>
              Email us
            </a>
            <a className="btn btn--outline" href={telHref(contact.phones[0])}>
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
