import type { Metadata } from "next";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { ResourceBrowser } from "@/components/resources/ResourceBrowser";
import { SubscribeForm } from "@/components/resources/SubscribeForm";
import { getNewsletters, getResources, getSiteSettings } from "@/lib/data/cms";
import "@/styles/resources.css";

export const metadata: Metadata = {
  title: "Resource Centre",
  description:
    "NUDIPU's annual reports, strategic plans, research, guides and newsletters on disability in Uganda, free to download.",
};

const COVERS = ["", "issue__cover--cyan", "issue__cover--sun"];

export default async function ResourcesPage() {
  const [resources, newsletters] = await Promise.all([getResources(), getNewsletters()]);
  const { contact, telHref } = getSiteSettings();
  const annual = resources.find((r) => r.type === "Annual report");
  const plan = resources.find((r) => r.type === "Policy and plan" && /strategic plan/i.test(r.title));
  const formatSubject = encodeURIComponent("Request for a document in another format");

  return (
    <>
      <section className="rhero bg-navy" aria-labelledby="r-title">
        <DataSource kind="cms" detail='"resources" + "newsletters" · imported from nudipu.org' />
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span aria-current="page">Resource Centre</span>
        </nav>
        <h1 className="h1" id="r-title">
          Reports, plans and research on disability in Uganda.
        </h1>
        <p className="lead">
          {resources.length} documents and {newsletters.length} newsletters, free to download. Ask us for any of them in
          Braille, large print or audio.
        </p>
        <div className="btn-row">
          {annual?.files[0] && (
            <a className="btn btn--cyan" href={annual.files[0].href}>
              {annual.title} <span className="rhero__fmt">{annual.files[0].format}</span>
            </a>
          )}
          {plan?.files[0] && (
            <a className="btn btn--outline-light" href={plan.files[0].href}>
              {plan.title} <span className="rhero__fmt">{plan.files[0].format}</span>
            </a>
          )}
        </div>
      </section>

      <ResourceBrowser resources={resources} />

      <section className="section bg-mist" id="newsletter" aria-labelledby="nl-title">
        <div className="nl">
          <div className="nl__archive">
            <div className="stack">
              <span className="eyebrow">Newsletter</span>
              <h2 className="h2--sm" id="nl-title">
                NUDIPU news, every quarter.
              </h2>
              <p className="lead">News from district unions, our projects and partners, as a PDF you can download.</p>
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

      <section className="formats-wrap" id="formats" aria-labelledby="f-title">
        <DataSource kind="static" detail="fixed text · contact details: CMS site settings" />
        <div className="format-req">
          <div>
            <span className="tag">Accessible formats</span>
            <h2 id="f-title">Need a different format?</h2>
            <p>Ask for any document in the format that works for you. We send it free.</p>
            <ul className="format-list">
              <li>Braille</li>
              <li>Large print</li>
              <li>Audio</li>
              <li>Easy read</li>
              <li>Ugandan Sign Language video</li>
            </ul>
          </div>
          <div className="format-req__actions">
            <a className="btn btn--navy" href={`mailto:${contact.email}?subject=${formatSubject}`}>
              Request a format
            </a>
            <a className="btn btn--outline" href={telHref(contact.phones[0])}>
              Call {contact.phones[0]}
            </a>
            <span>Or email {contact.email} with the document title.</span>
          </div>
        </div>
      </section>
    </>
  );
}
