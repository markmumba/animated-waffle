import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { LiveCount } from "@/components/hero/LiveCount";
import { UnionMap, type MapUnion } from "@/components/hero/UnionMap";
import { UgandaMap } from "@/components/hero/UgandaMap";

/** Round photo crops shown under the statement: [image, background-position]. */
const FACES: [string, string][] = [
  ["/images/community-meeting-group.jpg", "30% 35%"],
  ["/images/visual-impairment-education-group.jpg", "55% 30%"],
  ["/images/inclusive-education-symposium-tororo.jpg", "40% 40%"],
  ["/images/nudipu-group.jpg", "62% 45%"],
  ["/images/gds-commitments-signing.jpg", "70% 30%"],
];

/**
 * Prototype hero: a statement in huge type (A), one live number from the CRM
 * (B) and a map of district unions with a finder (C).
 */
export function BigHero({
  reach,
  districtsCovered,
  unionTotal,
  unions,
}: {
  reach: number;
  districtsCovered: number;
  unionTotal: string;
  unions: MapUnion[];
}) {
  return (
    <section className="bighero" aria-labelledby="bighero-title">
      <DataSource kind="crm" detail="number: /public/reach · map: /public/entities · statement: CMS" />
      <div className="bighero__copy">
        <span className="eyebrow eyebrow--cyan">National Union of Disabled Persons of Uganda</span>
        <h1 className="bighero__statement" id="bighero-title">
          Nothing about us <span>without us.</span>
        </h1>
        <p className="bighero__lead">
          Since 1987, persons with disabilities have led this union themselves, from the village to Parliament.
        </p>

        <div className="bighero__count">
          <p className="bighero__number">
            <LiveCount value={reach} />
          </p>
          <p className="bighero__count-label">
            persons with disabilities reached by our projects, in <strong>{districtsCovered} districts</strong>.
            <small>Counted from NUDIPU&apos;s field records</small>
          </p>
        </div>

        <div className="bighero__foot">
          <div className="btn-row">
            <Link className="btn btn--cyan" href="/projects">
              See the work <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn--outline-light" href="/members#join">
              Join your union
            </Link>
          </div>
          <div className="faces" aria-hidden="true">
            {FACES.map(([src, pos]) => (
              <span key={src} style={{ backgroundImage: `url(${src})`, backgroundPosition: pos }} />
            ))}
          </div>
        </div>
      </div>

      <UnionMap unions={unions} total={unionTotal}>
        <UgandaMap />
      </UnionMap>
    </section>
  );
}
