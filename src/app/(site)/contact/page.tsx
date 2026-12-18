import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { PageTitle } from "@/components/PageTitle";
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
      <PageTitle
        title="Contact Us"
        intro={`Call, email or visit our office in Kampala. We are open ${contact.hours.replace("Mon–Fri, ", "Monday to Friday, ")}.`}
      >
        <DataSource kind="cms" detail='global "site": contact' />
      </PageTitle>

      <section className="sec" aria-label="How to reach us">
        <ul className="info-boxes info-boxes--3 contact-cards">
          <li className="info-box info-box--deep" aria-labelledby="call-title">
            <h2 id="call-title">Call us</h2>
            {contact.phones.map((phone) => (
              <a className="ccard__big" href={telHref(phone)} key={phone}>
                {phone}
              </a>
            ))}
            <p>{contact.hours}</p>
          </li>
          <li className="info-box info-box--black" aria-labelledby="email-title">
            <h2 id="email-title">Email us</h2>
            <a className="ccard__big" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <p>General questions, partnerships and media.</p>
          </li>
          <li className="info-box info-box--cyan" aria-labelledby="visit-title">
            <h2 id="visit-title">Visit us</h2>
            <address>
              {contact.addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
            <a href={mapHref}>
              Open in Google Maps <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>

        <p className="help-note">
          <strong>Need an adjustment?</strong> If you need a sign language interpreter or other support when you visit,
          tell us when you call or email and we will arrange it.
        </p>
      </section>

      <section className="sec sec--mist" aria-labelledby="r-title">
        <DataSource kind="static" detail="fixed text" />
        <h2 className="sec-title" id="r-title">
          Find the Right Place
        </h2>
        <p className="sec-sub">Looking for something specific? Start here.</p>
        <ul className="list-rows routes">
          <li>
            <Link className="list-row" href="/members#find">
              <strong>Your district union</strong>
              <span>Membership and local support start with the union in your district.</span>
            </Link>
          </li>
          <li>
            <Link className="list-row" href="/youth#opportunities">
              <strong>Jobs, tenders and consultancies</strong>
              <span>Every open opportunity, with deadlines and how to apply.</span>
            </Link>
          </li>
          <li>
            <Link className="list-row" href="/social-enterprise">
              <strong>Hire our services</strong>
              <span>Consultancy, assistive devices, loans, accessible events and transcription.</span>
            </Link>
          </li>
          <li>
            <Link className="list-row" href="/whistleblower">
              <strong>Report misconduct</strong>
              <span>Tell us about fraud or abuse in confidence. You do not have to give your name.</span>
            </Link>
          </li>
          <li>
            <Link className="list-row" href="/donate">
              <strong>Give to NUDIPU</strong>
              <span>Donate by MTN MoMo Pay, or talk to us about funding a project.</span>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
