/**
 * NUDIPU CRM data (the nudipu-api Go service).
 *
 * Every function here names the endpoint it will call. Until NUDIPU_API_URL
 * and NUDIPU_API_KEY are set, it returns the matching file in src/mocks/crm/,
 * which copies the API's real response shape.
 *
 * The routes are the read-only public group in nudipu-api
 * (/api/m2m/v1/public, see controllers/public there). They need an API key
 * with the "public:read" scope, made with `go run ./cmd/publickey`; that key
 * can read public figures only and is refused on every other route. The API
 * returns public fields only: no budgets, project managers, beneficiary
 * records or contact people, and no pending projects.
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

/** A reported result, e.g. "teachers trained". */
export type CrmIndicator = { name: string; baseline: number; target: number; actual: number; achievement: number; status: string };

/** A project's results framework: goals, outcomes and outputs, each with indicators. */
export type CrmLogframeGoal = {
  title: string;
  description: string;
  thematic_area: string;
  indicators: CrmIndicator[];
  outcomes: {
    title: string;
    description: string;
    indicators: CrmIndicator[];
    outputs: { title: string; description: string; indicators: CrmIndicator[] }[];
  }[];
};

export type CrmProjectDetail = CrmProject & { logframe: CrmLogframeGoal[] };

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

  const res = await fetch(`${base}/api/m2m/v1${path}`, {
    headers: { "X-API-Key": key },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`nudipu-api ${path} answered ${res.status}`);
  return (await res.json()) as T;
}

/** Every row of a paginated route. The API returns at most 100 rows a call. */
async function crmGetAll<T>(path: string, mock: Paginated<T>): Promise<Paginated<T>> {
  if (!process.env.NUDIPU_API_URL || !process.env.NUDIPU_API_KEY) return mock;
  const limit = 100;
  const rows: T[] = [];
  for (let offset = 0; ; offset += limit) {
    const page = await crmGet<Paginated<T>>(`${path}?limit=${limit}&offset=${offset}`, mock);
    rows.push(...page.data);
    if (page.data.length < limit || rows.length >= page.total) {
      return { data: rows, total: page.total, limit: rows.length, offset: 0 };
    }
  }
}

/**
 * Headline numbers for the homepage impact strip.
 * GET /api/m2m/v1/public/stats
 */
export async function getDashboardStats(): Promise<DashboardStats> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/stats", dashboardStatsMock);
}

/**
 * People reached and districts covered across all projects.
 * GET /api/m2m/v1/public/reach
 */
export async function getTotalReach(): Promise<TotalReach> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/reach", totalReachMock);
}

/**
 * People reached per programme area, for the "What we do" cards.
 * GET /api/m2m/v1/public/thematic-areas
 */
export async function getThematicAreas(): Promise<ThematicAreaTotal[]> {
  "use cache";
  cacheLife("hours");
  return crmGet("/public/thematic-areas", thematicAreasMock);
}

/**
 * Current projects. The CRM has titles, dates, status and partners; the
 * summary and photo for the website come from the CMS (see cms.ts).
 * GET /api/m2m/v1/public/projects?limit=&offset=&search= (every page)
 */
export async function getProjects(): Promise<Paginated<CrmProject>> {
  "use cache";
  cacheLife("hours");
  return crmGetAll("/public/projects", projectsMock as Paginated<CrmProject>);
}

/**
 * Partner organisations, including district unions, for the district finder.
 * GET /api/m2m/v1/public/entities?limit=&offset=&search= (every page)
 */
export async function getEntities(): Promise<Paginated<CrmEntity>> {
  "use cache";
  cacheLife("hours");
  return crmGetAll("/public/entities", entitiesMock as Paginated<CrmEntity>);
}

/**
 * One project with its results framework, or null if it is not public.
 * GET /api/m2m/v1/public/projects/:id
 */
export async function getProject(id: number): Promise<CrmProjectDetail | null> {
  "use cache";
  cacheLife("hours");
  if (!Number.isInteger(id) || id < 1) return null;
  if (!process.env.NUDIPU_API_URL || !process.env.NUDIPU_API_KEY) {
    const p = (projectsMock as Paginated<CrmProject>).data.find((x) => x.ID === id);
    return p ? { ...p, logframe: [] } : null;
  }
  try {
    return await crmGet<CrmProjectDetail>(`/public/projects/${id}`, null);
  } catch (err) {
    if (err instanceof Error && err.message.endsWith("answered 404")) return null;
    throw err;
  }
}
