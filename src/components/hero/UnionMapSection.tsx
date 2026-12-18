import { DataSource } from "@/components/DataSource";
import { UgandaMap } from "@/components/hero/UgandaMap";
import { UnionMap, type MapUnion } from "@/components/hero/UnionMap";

/** The union map and finder as a full-width section of its own, straight after the hero. */
export function UnionMapSection({ unions, unionTotal }: { unions: MapUnion[]; unionTotal: string }) {
  return (
    <section className="mapsec" id="find-union" aria-labelledby="mapsec-title">
      <DataSource kind="crm" detail="/public/entities + /public/projects" />
      <div className="mapsec__intro">
        <span className="eyebrow eyebrow--cyan">District unions</span>
        <h2 className="mapsec__title" id="mapsec-title">
          {unionTotal} unions. <span>Find yours.</span>
        </h2>
        <p>
          Your district union is where you join, get help and meet other members. Every one is led by persons with
          disabilities elected locally.
        </p>
      </div>
      <UnionMap unions={unions} total={unionTotal}>
        <UgandaMap />
      </UnionMap>
    </section>
  );
}
