import type { Metadata } from "next";
import Image from "next/image";
import { DataSource } from "@/components/DataSource";
import { PageTitle } from "@/components/PageTitle";
import { getEnterpriseContent, getSiteSettings } from "@/lib/data/cms";
import "@/styles/enterprise.css";

export const metadata: Metadata = {
  title: "Social enterprise",
  description:
    "NUDIPU Forever Limited offers disability inclusion consultancy, assistive devices, inclusive loans, accessible events and transcription across Uganda.",
};

const SERVICES = [
  {
    id: "consultancy",
    title: "Consultancy",
    body: "Training, accessibility audits, policy, research and budget analysis.",
  },
  {
    id: "devices",
    title: "Assistive devices",
    body: "Affordable devices for moving, seeing, hearing and daily life.",
  },
  {
    id: "loans",
    title: "Financial services",
    body: "Loans for persons with disabilities and the public.",
  },
  {
    id: "events",
    title: "Events and transcription",
    body: "Accessible events, sign language, captions and braille.",
  },
];

/** Info box colours in the guide's order. */
const BOX_COLOURS = ["deep", "black", "cyan", "mist"];

export default async function SocialEnterprisePage() {
  const { name, logo, vision, mission, values, consultancy, devices, loans, eventServices, clients, contact } =
    await getEnterpriseContent();
  const { contact: office, telHref } = getSiteSettings();
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry for ${name}`)}`;

  return (
    <>
      <PageTitle
        title="Social Enterprise"
        intro={`${name} is the business arm of NUDIPU. It sells inclusive services and assistive devices, and the income helps sustain our work for persons with disabilities.`}
      >
        <DataSource kind="cms" detail='global "social-enterprise"' />
        <div className="btn-row">
          <a className="btn btn--primary" href="#enquire">
            Ask about a service
          </a>
        </div>
      </PageTitle>

      <section className="info-row" aria-label="Our services">
        <DataSource kind="static" detail="fixed text" />
        <ul className="info-boxes">
          {SERVICES.map((service, i) => (
            <li className={`info-box info-box--${BOX_COLOURS[i]}`} key={service.id}>
              <p className="info-box__title">{service.title}</p>
              <p>{service.body}</p>
              <a href={`#${service.id}`}>
                Find out more<span className="sr-only">: {service.title}</span> <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec ent-anchor" id="consultancy" aria-labelledby="consultancy-title">
        <DataSource kind="cms" detail='global "social-enterprise": consultancy' />
        <div className="text-list">
          <div className="text-list__intro">
            <h2 className="sec-title sec-title--left" id="consultancy-title">
              Consultancy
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
        </div>
      </section>

      <section className="sec sec--mist ent-anchor" id="devices" aria-labelledby="devices-title">
        <DataSource kind="cms" detail='global "social-enterprise": devices' />
        <h2 className="sec-title" id="devices-title">
          Assistive Devices
        </h2>
        <p className="sec-sub">Devices for moving, seeing, hearing and daily life, at a fairer price.</p>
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

      <section className="sec ent-anchor" id="loans" aria-labelledby="loans-title">
        <DataSource kind="cms" detail='global "social-enterprise": loans' />
        <div className="text-list">
          <div className="text-list__intro">
            <h2 className="sec-title sec-title--left" id="loans-title">
              Financial Services
            </h2>
            <p>
              Micro, small and medium loans in Uganda shillings, for persons with disabilities and members of the
              public. We also train and mentor borrowers in financial literacy and running a business.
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
        </div>
      </section>

      <section className="sec sec--deep ent-anchor" id="events" aria-labelledby="events-title">
        <DataSource kind="cms" detail='global "social-enterprise": eventServices' />
        <h2 className="sec-title" id="events-title">
          Events and Transcription
        </h2>
        <p className="sec-sub">Accessible events, sign language, captions and braille, so everyone can follow along.</p>
        <ul className="ent-events">
          {eventServices.map((service) => (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" aria-labelledby="clients-title">
        <DataSource kind="cms" detail='global "social-enterprise": clients, vision, mission, values' />
        <h2 className="sec-title" id="clients-title">
          Who We Work With
        </h2>
        <p className="sec-sub">Open to every sector.</p>
        <ul className="ent-clients">
          {clients.map((client) => (
            <li key={client.title}>
              <h3>{client.title}</h3>
              <p>{client.body}</p>
            </li>
          ))}
        </ul>
        <div className="ent-about">
          <Image
            src={logo}
            alt={`${name} logo: two hands around a wheelchair user, with the words Inclusive-Future`}
            width={461}
            height={465}
          />
          <dl>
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
        </div>
      </section>

      <section className="cta-wrap ent-anchor" id="enquire" aria-labelledby="enquire-title">
        <DataSource kind="cms" detail='global "social-enterprise": contact' />
        <div className="cta">
          <h2 id="enquire-title">Tell us what you need</h2>
          <p>
            Call or email {name}, or visit the office at {office.address}.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={telHref(contact.phone)}>
              Call {contact.phone}
            </a>
            <a className="btn btn--outline" href={mailHref}>
              Send an email
            </a>
          </div>
          <p className="ent-email">{contact.email}</p>
        </div>
      </section>
    </>
  );
}
