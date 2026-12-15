import type { Metadata } from "next";
import { BigHero } from "@/components/hero/BigHero";
import { getHomeContent } from "@/lib/data/cms";
import { getTotalReach } from "@/lib/data/crm";
import { getMapUnions } from "@/lib/data/map";
import "@/styles/hero.css";
import "@/styles/hero-lab.css";

export const metadata: Metadata = {
  title: "Hero prototype: statement, count and map",
  robots: { index: false, follow: false },
};

/** Earlier hero prototype, kept for comparison. Not linked from the site. */
export default async function HeroLabPage() {
  const [reach, unions, home] = await Promise.all([getTotalReach(), getMapUnions(), getHomeContent()]);

  return (
    <BigHero
      reach={reach.total_reach}
      districtsCovered={reach.districts_covered}
      unionTotal={home.structureStats[0]?.value ?? "112"}
      unions={unions}
    />
  );
}
