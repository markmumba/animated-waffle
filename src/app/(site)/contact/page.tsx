import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { getSiteSettings } from "@/lib/data/cms";
import "@/styles/support.css";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Visit, call or email NUDIPU at Plot 530, Bukoto–Kisasi Road, Kampala. Open Monday to Friday, 8am to 5pm.",
};

export default function ContactPage() {
  const { contact, telHref } = getSiteSettings();
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "National Union of Disabled Persons of Uganda, Bukoto-Kisasi Road, Kampala",
  )}`;

  return (
    <>
      <section className="page-head bg-mist" aria-labelledby="c-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Contact us</span>
          </nav>
          <span className="eyebrow">Contact us</span>
          <h1 className="h1" id="c-title">
            Get in touch.
          </h1>
          <p className="lead">
            Call, email or visit our office in Kampala. We are open {contact.hours.replace("Mon–Fri, ", "Monday to Friday, ")}.
          </p>
        </div>
      </section>

      <section className="section" aria-label="How to reach us">
        <div className="contact-cards">
          <article className="ccard" aria-labelledby="call-title">
            <h2 id="call-title">Call us</h2>
            {contact.phones.map((phone) => (
              <a className="ccard__big" href={telHref(phone)} key={phone}>
                {phone}
              </a>
            ))}
            <p>{contact.hours}</p>
          </article>
          <article className="ccard" aria-labelledby="email-title">
            <h2 id="email-title">Email us</h2>
            <a className="ccard__big" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <p>General questions, partnerships and media.</p>
          </article>
          <article className="ccard ccard--navy" aria-labelledby="visit-title">
            <h2 id="visit-title">Visit us</h2>
            <address>
              {contact.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a className="text-link" href={mapHref}>
              Open in Google Maps <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>

        <p className="help-note">
          <strong>Need an adjustment?</strong> If you need a sign language interpreter or other support when you visit,
          tell us when you call or email and we will arrange it.
        </p>
      </section>

      <section className="section bg-mist" aria-labelledby="r-title">
        <DataSource kind="static" detail="fixed text" />
        <div className="section-head" style={{ marginBottom: "var(--space-8)" }}>
          <div className="stack">
            <span className="eyebrow">Find the right place</span>
            <h2 className="h2--sm" id="r-title">
              Looking for something specific?
            </h2>
          </div>
        </div>
        <ul className="routes">
          <li>
            <Link href="/members#find">Your district union</Link>
            <span>Membership and local support start with the union in your district.</span>
          </li>
          <li>
            <Link href="/youth#opportunities">Jobs, tenders and consultancies</Link>
            <span>Every open opportunity, with deadlines and how to apply.</span>
          </li>
          <li>
            <Link href="/social-enterprise">Hire our services</Link>
            <span>Consultancy, assistive devices, loans, accessible events and transcription.</span>
          </li>
          <li>
            <Link href="/whistleblower">Report misconduct</Link>
            <span>Tell us about fraud or abuse in confidence. You do not have to give your name.</span>
          </li>
          <li>
            <Link href="/donate">Give to NUDIPU</Link>
            <span>Donate by MTN MoMo Pay, or talk to us about funding a project.</span>
          </li>
        </ul>
      </section>
    </>
  );
}
