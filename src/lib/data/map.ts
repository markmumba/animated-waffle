import "server-only";
import type { MapUnion } from "@/components/hero/UnionMap";
import { getProjectList } from "@/lib/data/cms";
import { getEntities } from "@/lib/data/crm";
import { DISTRICT_COORDS, project } from "@/lib/uganda";

/**
 * District unions placed on the Uganda map, with how many ongoing projects
 * each district has. Unions in districts with no coordinates yet are left off.
 */
export async function getMapUnions(): Promise<MapUnion[]> {
  const [entities, projects] = await Promise.all([getEntities(), getProjectList()]);
  return entities.data.flatMap((e) => {
    const [district, region = ""] = e.location.split(",").map((s) => s.trim());
    const coords = DISTRICT_COORDS[district];
    if (e.specialization !== "District union" || !coords) return [];
    const [x, y] = project(coords);
    const ongoing = projects.filter(
      (p) => p.status === "Ongoing" && p.places.some((pl) => pl.district === district),
    ).length;
    return [{ id: e.ID, district, region, x, y, projects: ongoing }];
  });
}
