import type { Metadata } from "next";
import Link from "next/link";
import { DisplaySettings } from "@/components/accessibility/DisplaySettings";
import { DataSource } from "@/components/DataSource";
import { getAccessibilityContent, getSiteSettings } from "@/lib/data/cms";
import "@/styles/accessibility.css";

export const metadata: Metadata = {
  title: "Accessibility",
  description:
    "Change the text size, contrast, spacing and movement on the NUDIPU website. See how accessible the site is, what still needs fixing and how to tell us about a problem.",
};

export default async function AccessibilityPage() {
  const { lastChecked, videos, newsPhotos } = await getAccessibilityContent();
  const { contact, telHref } = getSiteSettings();
  const mailHref = `mailto:${contact.email}?subject=${encodeURIComponent("Website accessibility problem")}`;

  return (
    <>
      <section className="page-head bg-mist" aria-labelledby="a-title">
        <DataSource kind="static" detail="fixed text" />
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Accessibility</span>
          </nav>
          <h1 className="h1" id="a-title">
            Make this site work for you.
          </h1>
          <p className="lead">
            Change how the site looks below. Your choices apply to every page and stay on this device.
          </p>
        </div>
      </section>

      <section className="section" id="settings" aria-labelledby="set-title">
        <DataSource kind="static" detail="saved in the visitor's browser" />
        <h2 className="h2--sm a11y-title" id="set-title">
          Display settings
        </h2>
        <DisplaySettings />
      </section>

      <section className="section bg-mist" id="statement" aria-labelledby="st-title">
        <DataSource kind="cms" detail='global "accessibility"' />
        <h2 className="h2--sm a11y-title" id="st-title">
          Accessibility statement
        </h2>
        <div className="a11y-text">
          <p>
            We want every person with a disability in Uganda to be able to use this website. We are working towards
            level AA of the Web Content Accessibility Guidelines (WCAG) 2.2, the international standard. The site does
            not fully meet it yet.
          </p>

          <h3>What works now</h3>
          <ul>
            <li>You can use every menu, form and button with a keyboard. A link at the top of each page skips to the main content.</li>
            <li>Pages have headings, labels and landmarks for screen readers to move around by.</li>
            <li>Pages fit small screens and stay readable when you zoom in.</li>
            <li>The typeface, Atkinson Hyperlegible, was designed for people with low vision.</li>
            <li>Videos play only when you press play.</li>
          </ul>

          <h3>What we still need to fix</h3>
          <ul>
            {newsPhotos.undescribed > 0 && (
              <li>
                {newsPhotos.undescribed === newsPhotos.total
                  ? "Photos in news stories have no descriptions yet, so screen readers skip them."
                  : `${newsPhotos.undescribed} of ${newsPhotos.total} photos in news stories have no description yet, so screen readers skip them.`}
              </li>
            )}
            <li>
              Not every video has sign language or captions. Of {videos.total} videos, {videos.signed} have sign
              language and {videos.captioned} have captions. <Link href="/media">The videos page</Link> shows which.
            </li>
            <li>We have not checked whether our PDF and Word documents work with screen readers.</li>
            <li>
              The <Link href="/whistleblower">Whistle Blower</Link> form is run by Microsoft, so these display settings
              do not change it.
            </li>
            <li>The site is in English only. It has no Ugandan Sign Language, easy read or local language version.</li>
          </ul>

          <h3>How we checked</h3>
          <p>
            In {lastChecked} we tested the site&apos;s main pages with an automated tool (axe), at computer and phone
            sizes, and fixed the problems it found. Automated tools miss many problems. The site still needs testing
            with screen readers, and by NUDIPU members with different disabilities.
          </p>
        </div>
      </section>

      <section className="cta-wrap" id="report" aria-labelledby="rep-title">
        <DataSource kind="cms" detail='global "site": contact' />
        <div className="cta">
          <h2 id="rep-title">Something not working?</h2>
          <p>
            Tell us which page it is and what went wrong. If you use a screen reader or another aid, tell us which one.
            You can also ask for a document <Link href="/resources#formats">in another format</Link>.
          </p>
          <div className="btn-row">
            <a className="btn btn--primary" href={mailHref}>
              Email us
            </a>
            <a className="btn btn--navy" href={telHref(contact.phones[0])}>
              Call {contact.phones[0]}
            </a>
          </div>
          <p className="a11y-contact">
            <strong>{contact.email}</strong>
            <br />
            {contact.address}. Open {contact.hours}.
          </p>
        </div>
      </section>
    </>
  );
}
