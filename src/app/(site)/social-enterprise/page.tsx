import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { getEnterpriseContent, getSiteSettings } from "@/lib/data/cms";
import "@/styles/enterprise.css";

export const metadata: Metadata = {
  title: "Social enterprise",
  description:
    "NUDIPU Forever Limited offers disability inclusion consultancy, assistive devices, inclusive loans, accessible events and transcription across Uganda.",
};

const SERVICES = [
  { id: "consultancy", title: "Consultancy", body: "Training, accessibility audits, policy, research and budget analysis." },
  { id: "devices", title: "Assistive devices", body: "Affordable devices for moving, seeing, hearing and daily life." },
  { id: "loans", title: "Financial services", body: "Loans for persons with disabilities and the public." },
  { id: "events", title: "Events and transcription", body: "Accessible events, sign language, captions and braille." },
];

export default async function SocialEnterprisePage() {
  const { name, logo, vision, mission, values, consultancy, devices, loans, eventServices, clients, contact } =
    await getEnterpriseContent();
  const { contact: office, telHref } = getSiteSettings();
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry for ${name}`)}`;

  return (
    <>
      <section className="ent-head bg-mist" aria-labelledby="se-title">
        <DataSource kind="cms" detail='global "social-enterprise"' />
        <div className="ent-head__copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Social enterprise</span>
          </nav>
          <span className="eyebrow">Social enterprise</span>
          <h1 className="h1" id="se-title">
            Services that pay for inclusion.
          </h1>
          <p className="lead">
            {name} is the business arm of NUDIPU. It sells inclusive services and assistive devices, and the income
            helps sustain our work for persons with disabilities.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href="#enquire">
              Ask about a service
            </a>
            <a className="btn btn--outline" href="#consultancy">
              See what we offer
            </a>
          </div>
        </div>
        <div className="ent-head__logo">
          <Image src={logo} alt={`${name} logo: two hands around a wheelchair user, with the words Inclusive-Future`} width={461} height={465} priority />
        </div>
      </section>

      <section className="section ent-services" aria-labelledby="services-title">
        <DataSource kind="static" detail="fixed text" />
        <h2 className="sr-only" id="services-title">
          Our services
        </h2>
        <ul>
          {SERVICES.map((service) => (
            <li key={service.id}>
              <a href={`#${service.id}`}>
                <strong>{service.title}</strong>
                <span>{service.body}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="section ent-split ent-anchor" id="consultancy" aria-labelledby="consultancy-title">
        <DataSource kind="cms" detail='global "social-enterprise": consultancy' />
        <div className="ent-split__intro">
          <span className="eyebrow">Consultancy</span>
          <h2 className="h2--sm" id="consultancy-title">
            Make your organisation inclusive.
          </h2>
          <p>
            Work with people who know disability inclusion first-hand. We tailor each service to your staff, your
            buildings and your programmes.
          </p>
        </div>
        <div className="ent-accordion">
          {consultancy.map((service, i) => (
            <details key={service.title} open={i === 0}>
              <summary>
                <h3>{service.title}</h3>
              </summary>
              <ul>
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>

      <section className="section bg-mist ent-anchor" id="devices" aria-labelledby="devices-title">
        <DataSource kind="cms" detail='global "social-enterprise": devices' />
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">Assistive devices</span>
            <h2 className="h2--sm" id="devices-title">
              Devices at a fairer price.
            </h2>
          </div>
        </div>
        <dl className="ent-devices">
          {devices.map((device) => (
            <div key={device.title}>
              <dt>{device.title}</dt>
              <dd>{device.items}</dd>
            </div>
          ))}
        </dl>
        <p className="ent-note">
          <a href={telHref(contact.phone)}>Call {contact.phone}</a> to check what is available and the price.
        </p>
      </section>

      <section className="section ent-split ent-anchor" id="loans" aria-labelledby="loans-title">
        <DataSource kind="cms" detail='global "social-enterprise": loans' />
        <div className="ent-split__intro">
          <span className="eyebrow">Financial services</span>
          <h2 className="h2--sm" id="loans-title">
            Loans that include everyone.
          </h2>
          <p>
            Micro, small and medium loans in Uganda shillings, for persons with disabilities and members of the public.
            We also train and mentor borrowers in financial literacy and running a business.
          </p>
        </div>
        <div className="ent-loans">
          <ul>
            {loans.map((loan) => (
              <li key={loan}>{loan}</li>
            ))}
          </ul>
          <p>
            <strong>Before you apply:</strong> loans need collateral. Ask for the interest rate, fees and repayment
            period in writing.
          </p>
          <p>
            Licensed by the Uganda Microfinance Regulatory Authority as a non-deposit-taking lender. We cannot accept
            savings or deposits.
          </p>
        </div>
      </section>

      <section className="section bg-navy ent-anchor" id="events" aria-labelledby="events-title">
        <DataSource kind="cms" detail='global "social-enterprise": eventServices' />
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">Events and transcription</span>
            <h2 className="h2--sm" id="events-title">
              Let everyone follow along.
            </h2>
          </div>
        </div>
        <ul className="ent-events">
          {eventServices.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="clients-title">
        <DataSource kind="cms" detail='global "social-enterprise": clients, vision, mission, values' />
        <div className="section-head">
          <div className="stack">
            <span className="eyebrow">Who we work with</span>
            <h2 className="h2--sm" id="clients-title">
              Open to every sector.
            </h2>
          </div>
        </div>
        <ul className="ent-clients">
          {clients.map((client) => (
            <li key={client.title}>
              <h3>{client.title}</h3>
              <p>{client.body}</p>
            </li>
          ))}
        </ul>
        <dl className="ent-about">
          <div>
            <dt>Vision</dt>
            <dd>{vision}</dd>
          </div>
          <div>
            <dt>Mission</dt>
            <dd>{mission}</dd>
          </div>
          <div>
            <dt>Values</dt>
            <dd>{values.join(", ")}</dd>
          </div>
        </dl>
      </section>

      <section className="cta-wrap ent-anchor" id="enquire" aria-labelledby="enquire-title">
        <DataSource kind="cms" detail='global "social-enterprise": contact' />
        <div className="cta">
          <span className="eyebrow">Enquire</span>
          <h2 id="enquire-title">Tell us what you need.</h2>
          <p>
            Call or email {name}, or visit the office at {office.address}.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={telHref(contact.phone)}>
              Call {contact.phone}
            </a>
            <a className="btn btn--navy" href={mailHref}>
              Send an email
            </a>
          </div>
          <p className="ent-email">{contact.email}</p>
        </div>
      </section>
    </>
  );
}
