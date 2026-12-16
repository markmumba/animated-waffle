import type { Metadata } from "next";
import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { DataSource } from "@/components/DataSource";
import { getSiteSettings } from "@/lib/data/cms";
import "@/styles/support.css";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support persons with disabilities in Uganda. Give to NUDIPU by MTN MoMo Pay, code 661816.",
};

export default function DonatePage() {
  const { contact, telHref, donation } = getSiteSettings();
  const code = donation.momoPayCode;

  return (
    <>
      <section className="page-head bg-mist" aria-labelledby="d-title">
        <DataSource kind="cms" detail='global "site": donation' />
        <div>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Donate</span>
          </nav>
          <span className="eyebrow">Donate</span>
          <h1 className="h1" id="d-title">
            Support persons with disabilities in Uganda.
          </h1>
          <p className="lead">
            Your gift helps NUDIPU and its district unions stand up for the rights of persons with disabilities, train
            young people for work, and keep children with disabilities in school.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Ways to give">
        <div className="give">
          <article className="give__momo" aria-labelledby="momo-title">
            <span className="eyebrow eyebrow--sun">Mobile money</span>
            <h2 id="momo-title">Give with MTN MoMo Pay</h2>
            <p className="give__code">
              <span className="give__label">Merchant code</span>
              {/* Screen readers read the code digit by digit */}
              <strong aria-hidden="true">{code}</strong>
              <span className="sr-only">{code.split("").join(" ")}</span>
            </p>
            <CopyButton value={code} label="Copy the code" />
            <ol className="give__steps">
              <li>Open MTN MoMo: dial *165# or use the MoMo app.</li>
              <li>Choose MoMo Pay and enter the merchant code {code}.</li>
              <li>Enter the amount you want to give.</li>
              <li>Check the merchant name, then confirm with your PIN.</li>
            </ol>
          </article>

          <div className="give__other">
            <article className="give__card" aria-labelledby="org-title">
              <h2 id="org-title">Giving as an organisation, or from abroad</h2>
              <p>
                For bank transfers, larger gifts or funding a project, talk to us and we will send the details you need.
              </p>
              <div className="give__links">
                <a href={`mailto:${contact.email}?subject=Donation%20to%20NUDIPU`}>{contact.email}</a>
                <a href={telHref(contact.phones[0])}>{contact.phones[0]}</a>
              </div>
            </article>
            <article className="give__card" aria-labelledby="other-title">
              <h2 id="other-title">Other ways to help</h2>
              <ul className="ways">
                <li>
                  <Link href="/projects">Partner on a project</Link>
                  <span>Fund or co-design work with district unions.</span>
                </li>
                <li>
                  <Link href="/members#find">Join your district union</Link>
                  <span>Membership is open to every person with a disability.</span>
                </li>
                <li>
                  <Link href="/news">Share our news</Link>
                  <span>Help more people hear about disability rights.</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
