import type { Metadata } from "next";
import Link from "next/link";
import { HybridHero } from "@/components/hero/HybridHero";
import { UnionMapSection } from "@/components/hero/UnionMapSection";
import { getHomeContent } from "@/lib/data/cms";
import { getTotalReach } from "@/lib/data/crm";
import { getMapUnions } from "@/lib/data/map";
import "@/styles/hero.css";
import "@/styles/hero-lab.css";

export const metadata: Metadata = {
  title: "Hero prototype: hybrid",
  robots: { index: false, follow: false },
};

/** The hybrid hero on its own, now also the homepage hero. Compare with /lab/hero/abc. */
export default async function HybridHeroLabPage() {
  const [reach, unions, home] = await Promise.all([getTotalReach(), getMapUnions(), getHomeContent()]);

  return (
    <>
      <HybridHero reach={reach.total_reach} districtsCovered={reach.districts_covered} photo={home.heroPhoto} />
      <UnionMapSection unions={unions} unionTotal={home.structureStats[0]?.value ?? "112"} />
      <p className="lab-note">
        Prototype, now live on the <Link href="/">homepage</Link>. Compare with{" "}
        <Link href="/lab/hero/abc">statement, count and map</Link>.
      </p>
    </>
  );
}
