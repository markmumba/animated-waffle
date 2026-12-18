import Image from "next/image";
import Link from "next/link";
import { DataSource } from "@/components/DataSource";
import { LiveCount } from "@/components/hero/LiveCount";

/**
 * Hybrid hero: the statement and live number on the left, one large photo of
 * members on the right. No slideshow; the photo is chosen in the CMS.
 */
export function HybridHero({
  reach,
  districtsCovered,
  photo,
}: {
  reach: number;
  districtsCovered: number;
  photo: { src: string; alt: string; caption: string; position: string };
}) {
  return (
    <section className="hhero" aria-labelledby="hhero-title">
      <DataSource
        kind="crm"
        detail="number: /public/reach · statement + photo: CMS"
      />
      {/* The hero is a rounded card floating on a black frame; the header overlaps its top edge. */}
      <div className="hhero__card">
        <div className="hhero__copy">
          <span className="eyebrow">
            National Union of Disabled Persons of Uganda
          </span>
          <h1 className="hhero__statement" id="hhero-title">
            Nothing about us <span className="hhero__mark">without us.</span>
          </h1>
          <p className="hhero__lead">
            Since 1987, persons with disabilities have led this union
            themselves, from the village to Parliament.
          </p>

          <div className="hhero__count">
            <p className="hhero__number">
              <LiveCount value={reach} />
            </p>
            <p className="hhero__count-label">
              persons with disabilities reached by our projects, in{" "}
              <strong>{districtsCovered} districts</strong>.
              <small>Counted from NUDIPU&apos;s field records</small>
            </p>
          </div>

          <div className="btn-row">
            <Link className="btn btn--black" href="/projects">
              See the work <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn--outline" href="/members#find">
              Find your union
            </Link>
          </div>
        </div>

        <figure className="hhero__photo">
          <div className="hhero__img">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 900px) 100vw, 46vw"
              style={{ objectFit: "cover", objectPosition: photo.position }}
            />
          </div>
          <figcaption>{photo.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
