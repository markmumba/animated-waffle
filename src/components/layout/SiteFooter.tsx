import Link from "next/link";
import { getSiteSettings } from "@/lib/data/cms";

/** The current year, worked out when the page is built and refreshed with the cache. */
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  const { contact, donateHref, footerNav, telHref } = getSiteSettings();
  return (
    <footer className="site-footer">
      <div className="cols">
        <div className="brand">
          <strong>NUDIPU</strong>
          <p>
            National Union of Disabled Persons of Uganda. A just and fair society where persons with
            disabilities live prosperous and dignified lives.
          </p>
          <Link className="btn btn--cyan btn--sm" href={donateHref} style={{ alignSelf: "flex-start" }}>
            Donate
          </Link>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} className="col" aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        ))}
        <div className="col">
          <h2>Visit us</h2>
          <p>
            {contact.addressLines[0]}
            <br />
            {contact.addressLines[1]}
          </p>
          <p>
            {contact.phones.map((phone, i) => (
              <span key={phone}>
                {i > 0 && <br />}
                <a href={telHref(phone)}>{phone}</a>
              </span>
            ))}
          </p>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p>{contact.hours}</p>
        </div>
      </div>
      <div className="legal">
        <span>
          © <CopyrightYear /> National Union of Disabled Persons of Uganda
        </span>
        <span>
          <Link href="/accessibility">Accessibility statement</Link> · <Link href="/privacy">Privacy</Link> ·{" "}
          <Link href="/sitemap">Sitemap</Link>
        </span>
      </div>
    </footer>
  );
}
