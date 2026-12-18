import Link from "next/link";
import { getSiteSettings } from "@/lib/data/cms";

export function UtilityBar() {
  const { contact, telHref, utilityLinks } = getSiteSettings();
  return (
    <section className="utility" aria-label="Contact details and quick links">
      <div className="row">
        <span>{contact.address}</span>
        <a href={telHref(contact.phones[0])}>{contact.phones[0]}</a>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </div>
      <div className="row">
        {utilityLinks.map((link) => (
          <Link key={link.label} href={link.href}>
            {link.label}
          </Link>
        ))}
        <Link href="/accessibility">
          <strong>Accessibility options</strong>
        </Link>
      </div>
    </section>
  );
}
