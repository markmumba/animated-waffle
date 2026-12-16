import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { getSiteSettings } from "@/lib/data/cms";
import "@/styles/support.css";

export const metadata: Metadata = {
  title: "Whistle Blower",
  description: "Report fraud, abuse or misconduct at NUDIPU in confidence. You do not have to give your name.",
};

const WHAT_TO_REPORT = [
  "Fraud, theft or misuse of money or property",
  "Bribery or corruption",
  "Sexual exploitation, abuse or harassment",
  "Abuse or neglect of a person with a disability",
  "Unfair treatment, discrimination or threats",
  "Breaking the law or NUDIPU's own policies",
];

export default function WhistleblowerPage() {
  const { contact, telHref, whistleblowerForm } = getSiteSettings();

  return (
    <>
      <section className="page-head bg-mist" aria-labelledby="wb-title">
        <DataSource kind="static" detail="fixed text" />
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Whistle Blower</span>
          </nav>
          <span className="eyebrow">Whistle Blower</span>
          <h1 className="h1" id="wb-title">
            Report wrongdoing in confidence.
          </h1>
          <p className="lead">
            If you have seen fraud, abuse or misconduct by anyone working for or with NUDIPU, tell us. The form is
            anonymous: you do not have to give your name.
          </p>
          <a className="btn btn--primary" href="#report">
            Make a report
          </a>
        </div>
      </section>

      <section className="section" aria-label="Before you report">
        <div className="wb-info">
          <article className="give__card" aria-labelledby="what-title">
            <h2 id="what-title">What you can report</h2>
            <ul className="wb-list">
              {WHAT_TO_REPORT.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="give__card" aria-labelledby="tips-title">
            <h2 id="tips-title">Help us act on your report</h2>
            <ul className="wb-list">
              <li>Say what happened, where and when.</li>
              <li>Name the people involved, if you know them.</li>
              <li>Say how you know, and whether others saw it.</li>
              <li>If you want a reply, leave a way to reach you. This is optional.</li>
            </ul>
          </article>
        </div>
        <p className="help-note">
          <strong>In danger now?</strong> If someone is at risk of harm, call the Uganda Police on 999 or 112 first.
        </p>
      </section>

      <section className="section bg-mist" id="report" aria-labelledby="form-title">
        <DataSource kind="cms" detail='global "site": whistleblowerForm' />
        <div className="section-head" style={{ marginBottom: "var(--space-6)" }}>
          <div className="stack">
            <span className="eyebrow">Anonymous form</span>
            <h2 className="h2--sm" id="form-title">
              Make a report
            </h2>
          </div>
        </div>
        <p className="wb-note">
          The form is hosted by Microsoft Forms. If it does not load, or is hard to use with your screen reader,{" "}
          <a href={whistleblowerForm.url} target="_blank" rel="noopener noreferrer">
            open the form on its own page<span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
        <div className="wb-frame">
          <iframe
            src={`${whistleblowerForm.url}&embed=true`}
            title="Anonymous whistle-blower report form"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <section className="section" aria-labelledby="other-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <h2 className="h2--sm" id="other-title" style={{ marginBottom: "var(--space-6)" }}>
          Other ways to report
        </h2>
        <ul className="routes">
          <li>
            <a href={telHref(contact.phones[0])}>Call {contact.phones[0]}</a>
            <span>{contact.hours}. Ask to speak to someone in confidence.</span>
          </li>
          <li>
            <a href={`mailto:${contact.email}?subject=Confidential%20report`}>{contact.email}</a>
            <span>Your email address will show. Use the form if you want to stay anonymous.</span>
          </li>
          <li>
            <span className="wb-post">Write to us</span>
            <span>
              Mark the envelope &ldquo;Confidential&rdquo; and send it to {contact.addressLines[1]}. You do not have to sign it.
            </span>
          </li>
        </ul>
      </section>
    </>
  );
}
