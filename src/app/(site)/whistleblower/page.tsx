import type { Metadata } from "next";
import { DataSource } from "@/components/DataSource";
import { PageTitle } from "@/components/PageTitle";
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
      <PageTitle
        title="Whistle Blower"
        intro="Report wrongdoing in confidence. If you have seen fraud, abuse or misconduct by anyone working for or with NUDIPU, tell us. The form is anonymous: you do not have to give your name."
      >
        <DataSource kind="static" detail="fixed text" />
        <a className="btn btn--primary" href="#report">
          Make a report
        </a>
      </PageTitle>

      <section className="sec" aria-label="Before you report">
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

      <section className="sec sec--mist" id="report" aria-labelledby="form-title">
        <DataSource kind="cms" detail='global "site": whistleblowerForm' />
        <h2 className="sec-title" id="form-title">
          Make a Report
        </h2>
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

      <section className="sec" aria-labelledby="other-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <h2 className="sec-title" id="other-title">
          Other Ways to Report
        </h2>
        <ul className="list-rows routes">
          <li>
            <a className="list-row" href={telHref(contact.phones[0])}>
              <strong>Call {contact.phones[0]}</strong>
              <span>{contact.hours}. Ask to speak to someone in confidence.</span>
            </a>
          </li>
          <li>
            <a className="list-row" href={`mailto:${contact.email}?subject=Confidential%20report`}>
              <strong>{contact.email}</strong>
              <span>Your email address will show. Use the form if you want to stay anonymous.</span>
            </a>
          </li>
          <li className="list-row">
            <strong>Write to us</strong>
            <span>
              Mark the envelope &ldquo;Confidential&rdquo; and send it to {contact.addressLines[1]}. You do not have to sign it.
            </span>
          </li>
        </ul>
      </section>
    </>
  );
}
