/**
 * NUDIPU CRM data (the nudipu-api Go service).
 *
 * Every function here names the endpoint it will call. Until NUDIPU_API_URL
 * and NUDIPU_API_KEY are set, it returns the matching file in src/mocks/crm/,
 * which copies the API's real response shape.
 *
 * IMPORTANT: today every /api/v1 route needs a logged-in staff user, and the
 * machine-to-machine group (/api/m2m/v1, X-API-Key header) has no routes yet.
 * The website needs the backend team to add the read-only m2m routes marked
 * "PROPOSED" below. They must return public fields only: no budgets, project
 * managers, beneficiary records or personal contact details.
 *
 * The API key is a server secret: these functions only run on the server and
 * the key never reaches the browser.
 */
import "server-only";
import { cacheLife } from "next/cache";
import dashboardStatsMock from "@/mocks/crm/dashboard-stats.json";
import entitiesMock from "@/mocks/crm/entities.json";
import projectsMock from "@/mocks/crm/projects.json";
import thematicAreasMock from "@/mocks/crm/thematic-areas.json";
import totalReachMock from "@/mocks/crm/total-reach.json";

// ---- Response types, copied from nudipu-api (Go structs, JSON field names) ----

/** payloads.PaginatedResponse */
export type Paginated<T> = { data: T[]; total: number; limit: number; offset: number };

/** controllers/dashboard DashboardStats (summary counts only) */
export type DashboardStats = {
  total_beneficiaries: number;
  total_pwd: number;
  total_isave_groups: number;
  total_activities: number;
  total_isave_members: number;
};

/** payloads.TotalReachResponse (summary fields only) */
export type TotalReach = {
  total_reach: number;
  districts_covered: number;
  by_gender: { male: number; female: number };
};

/** controllers/dashboard ThematicAreaTotal */
export type ThematicAreaTotal = { thematic_area: string; total: number };

/** models.Project, public fields only */
export type CrmProject = {
  ID: number;
  title: string;
  donor: string;
  start_date: string;
  end_date: string;
  status: "ON-PROGRESS" | "COMPLETED" | "PENDING" | string;
  /** location ("District, Region") is a proposed addition to the public route. */
  entities: { name: string; entity_type: string; location?: string }[];
  goals: { thematic_area: string }[];
};

/** models.Entity, public fields only */
export type CrmEntity = {
  ID: number;
  name: string;
  entity_type: string; // OPD, Government Agency, Private Sector, Civil Society
  specialization: string;
  location: string; // e.g. "Gulu, Northern"
  status: string;
};

// ---- Fetching ----

async function crmGet<T>(path: string, mock: unknown): Promise<T> {
  const base = process.env.NUDIPU_API_URL;
  const key = process.env.NUDIPU_API_KEY;
  if (!base || !key) return mock as T;

  const res = await fetch(`${base}/api/m2m/v1${path}`, { headers: { "X-API-Key": key } });
  if (!res.ok) throw new Error(`nudipu-api ${path} answered ${res.status}`);
  return (await res.json()) as T;
}

/**
 * Headline numbers for the homepage impact strip.
 * PROPOSED: GET /api/m2m/v1/public/stats
 * Same data as the staff route GET /api/v1/dashboard/stats (permission reports:view).
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/stats", dashboardStatsMock);
}

/**
 * People reached and districts covered across all projects.
 * PROPOSED: GET /api/m2m/v1/public/reach
 * Same data as the staff route GET /api/v1/dashboard/reach (permission modules:totalreach).
 */
export async function getTotalReach(): Promise<TotalReach> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/reach", totalReachMock);
}

/**
 * People reached per programme area, for the "What we do" cards.
 * PROPOSED: GET /api/m2m/v1/public/thematic-areas
 * Same data as the staff route GET /api/v1/dashboard/thematic-areas (permission reports:view).
 */
export async function getThematicAreas(): Promise<ThematicAreaTotal[]> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/thematic-areas", thematicAreasMock);
}

/**
 * Current projects. The CRM has titles, dates, status and partners; the
 * summary and photo for the website come from the CMS (see cms.ts).
 * PROPOSED: GET /api/m2m/v1/public/projects?limit=&offset=&search=
 * Same data as the staff route GET /api/v1/projects (permission modules:projects).
 */
export async function getProjects(): Promise<Paginated<CrmProject>> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/projects", projectsMock);
}

/**
 * Partner organisations, including district unions, for the district finder.
 * PROPOSED: GET /api/m2m/v1/public/entities?search=<district>
 * Same data as the staff route GET /api/v1/entities (permission modules:entities),
 * which searches name and entity_type.
 */
export async function getEntities(): Promise<Paginated<CrmEntity>> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/entities", entitiesMock);
}
