import type { Metadata } from "next";
import { DataSource } from "@/components/DataSource";
import { PageTitle } from "@/components/PageTitle";
import { ResourceBrowser } from "@/components/resources/ResourceBrowser";
import { SubscribeForm } from "@/components/resources/SubscribeForm";
import { getNewsletters, getResources, getSiteSettings } from "@/lib/data/cms";
import "@/styles/resources.css";

export const metadata: Metadata = {
  title: "Resource Centre",
  description:
    "NUDIPU's annual reports, strategic plans, research, guides and newsletters on disability in Uganda, free to download.",
};

const COVERS = ["", "issue__cover--cyan", "issue__cover--cyan"];

export default async function ResourcesPage() {
  const [resources, newsletters] = await Promise.all([getResources(), getNewsletters()]);
  const { contact, telHref } = getSiteSettings();
  const annual = resources.find((r) => r.type === "Annual report");
  const plan = resources.find((r) => r.type === "Policy and plan" && /strategic plan/i.test(r.title));
  const formatSubject = encodeURIComponent("Request for a document in another format");

  return (
    <>
      <PageTitle
        title="Resource Centre"
        intro={`${resources.length} documents and ${newsletters.length} newsletters on disability in Uganda, free to download. Ask us for any of them in Braille, large print or audio.`}
      >
        <DataSource kind="cms" detail='"resources" + "newsletters" · imported from nudipu.org' />
        <div className="btn-row">
          {annual?.files[0] && (
            <a className="btn btn--primary" href={annual.files[0].href}>
              {annual.title} <span className="rhero__fmt">{annual.files[0].format}</span>
            </a>
          )}
          {plan?.files[0] && (
            <a className="btn btn--outline" href={plan.files[0].href}>
              {plan.title} <span className="rhero__fmt">{plan.files[0].format}</span>
            </a>
          )}
        </div>
      </PageTitle>

      <ResourceBrowser resources={resources} newsletterCount={newsletters.length} />

      <section className="sec sec--mist" id="newsletter" aria-labelledby="nl-title">
        <div className="nl">
          <div className="nl__archive">
            <div className="text-list__intro">
              <h2 className="sec-title sec-title--left" id="nl-title">
                Newsletters
              </h2>
              <p>NUDIPU news every quarter, from district unions, our projects and partners, as a PDF you can download.</p>
            </div>
            <ul className="issues">
              {newsletters.slice(0, 3).map((n, i) => (
                <li className="issue" key={n.id}>
                  <div className={`issue__cover ${COVERS[i % COVERS.length]}`} aria-hidden="true">
                    <span>NUDIPU newsletter</span>
                    <strong>{n.label}</strong>
                  </div>
                  <h3>Newsletter, {n.label}</h3>
                  <p className="issue__date">Published {n.dateLabel}</p>
                  <a className="text-link" href={n.href}>
                    Download PDF<span className="sr-only">: newsletter, {n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <details className="nl__older">
              <summary>Earlier issues ({newsletters.length - 3})</summary>
              <ul>
                {newsletters.slice(3).map((n) => (
                  <li key={n.id}>
                    <a href={n.href}>Newsletter, {n.label}</a> <span>PDF · published {n.dateLabel}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
          <SubscribeForm />
        </div>
      </section>

      <section className="cta-wrap" id="formats" aria-labelledby="f-title">
        <DataSource kind="static" detail="fixed text · contact details: CMS site settings" />
        <div className="cta">
          <h2 id="f-title">Need a different format?</h2>
          <p>Ask for any document in the format that works for you. We send it free.</p>
          <ul className="format-list">
            <li>Braille</li>
            <li>Large print</li>
            <li>Audio</li>
            <li>Easy read</li>
            <li>Ugandan Sign Language video</li>
          </ul>
          <div className="btn-row">
            <a className="btn btn--primary" href={`mailto:${contact.email}?subject=${formatSubject}`}>
              Request a format
            </a>
            <a className="btn btn--outline" href={telHref(contact.phones[0])}>
              Call {contact.phones[0]}
            </a>
          </div>
          <p className="format-note">Or email {contact.email} with the document title.</p>
        </div>
      </section>
    </>
  );
}
