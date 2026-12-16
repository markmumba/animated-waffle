import Image from "next/image";
import type { Partner } from "@/lib/data/cms";

/** Partner logos with the name written under each, so the logo needs no alt text. */
export function PartnerLogos({ partners }: { partners: Partner[] }) {
  return (
    <ul className="partner-logos">
      {partners.map((partner) => (
        <li key={partner.name}>
          <span className={partner.dark ? "partner-logos__logo partner-logos__logo--dark" : "partner-logos__logo"}>
            <Image src={partner.logo} alt="" fill sizes="(max-width: 900px) 40vw, 200px" style={partner.trim ? { objectFit: "cover", padding: 0 } : undefined} />
          </span>
          {partner.name}
        </li>
      ))}
    </ul>
  );
}
