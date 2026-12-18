# Where the website's data comes from

The website reads data from three places. Pages never read them directly: they call the functions in `src/lib/data/`, which return mock data until the real source is connected.

| Source | What it holds | Code | Mock data |
| --- | --- | --- | --- |
| **CRM**: `nudipu-api` (Go) | Live programme numbers, projects, partner organisations | `src/lib/data/crm.ts` | `src/mocks/crm/*.json`, in the API's exact response shapes |
| **CMS**: Payload | Everything staff write: news, opportunities, stories, resources, page text, photos | `src/lib/data/cms.ts` | `src/mocks/cms/*.ts` |
| **Static** | Text that rarely changes | In the page itself | |

To see the sources on the page, set `NEXT_PUBLIC_SHOW_DATA_SOURCES=1` in `.env.local` and restart `npm run dev`. Every section gets a label: green for CRM, blue for CMS. In the code, each section starts with a `<DataSource>` line saying the same thing.

## Homepage

| Section | Source | CRM endpoint (proposed) | Payload collection or global |
| --- | --- | --- | --- |
| Slideshow (photos, headlines, buttons) | CMS | | global `home` (`heroSlides`) |
| Who we are boxes | CMS | | global `about` (mission, vision), global `home` (district unions, national organisations) |
| Union map and finder (off the homepage for now; kept in `/lab/hero`) | CRM | `GET /public/entities`, `GET /public/projects` (ongoing projects per district) | |
| Our Impact numbers | CRM + CMS | `GET /public/reach` (total reach), `GET /public/stats` (iSAVE members) | global `home` (district unions, national organisations) |
| What We Do tiles | CMS + CRM | `GET /public/thematic-areas` (people reached per area) | `programme-areas` |
| Opportunities for Young People | CMS (imported from nudipu.org) | | `opportunities`, plus one quote from `testimonies` marked for the homepage |
| Latest News | CMS (imported from nudipu.org) | | `news` |
| Our Projects | CRM + CMS | `GET /public/projects` (title, dates, status, area) | `project-pages` (summary, districts, photo), matched on CRM project ID |
| Our Partners | CMS | | `partners` marked featured |
| Resource Centre | CMS (imported from nudipu.org) | | `resources` |
| Newsletter | Form | | none yet: needs a mailing service |
| Header, footer | CMS | | global `site` |

## Other pages

| Page | Section | Source | Payload collection or global |
| --- | --- | --- | --- |
| News | Stories, article pages (`/news/[slug]`) | CMS (imported from nudipu.org) | `news` |
| News | Press statements, newsletters | CMS (imported from nudipu.org) | `resources`, `newsletters` |
| Resource Centre | Documents, newsletters | CMS (imported from nudipu.org) | `resources`, `newsletters` |
| Accessibility | Known problems, date of last check | CMS + counts from `videos` and `news` | global `accessibility` |
| Search | Results | CMS + CRM: everything the pages show (`src/lib/data/search.ts`) | `pages` (title, summary, keywords) |
| Partner with us, About | Partner logos | CMS (from nudipu.org) | `partners` |
| Partner with us | Photo, examples, documents | CMS (from nudipu.org) | global `partner`, `news`, `resources` |
| We Can Work | Opportunities, detail pages (`/opportunities/[slug]`) | CMS (imported from nudipu.org) | `opportunities` |
| We Can Work | Stories | CMS (imported from nudipu.org) | `news`, picked by keyword until stories are tagged |

## Content imported from nudipu.org

`scripts/import-wordpress.py` reads a WordPress export (Tools → Export in wp-admin) and writes
`src/mocks/cms/wp/*.json` plus `REPORT.md`, which lists what needs checking: photos without alt
text, adverts with no deadline found, and documents left out. Rerun it with a newer export to refresh:

```bash
python3 -I scripts/import-wordpress.py ~/Downloads/nudipu.WordPress.YYYY-MM-DD.xml
```

The export also holds job applications, applicants' CVs and comments. The script never reads them;
keep the export file out of git (`.gitignore` covers `*.WordPress.*.xml`). Photos and PDFs are linked
from nudipu.org until the uploads folder is copied to `public/wp-uploads` and `WP_UPLOADS_BASE` is set;
leave out `uploads/awsm-job-openings/`, which holds the CVs.

## CRM routes (nudipu-api)

The website reads the CRM through a read-only public group in `nudipu-api`, `/api/m2m/v1/public` (code in `controllers/public` and `server/public.go` there). It is built so that a leaked website key exposes nothing private:

- **Its own key.** Only API keys with the `public:read` scope work here, and such a key is refused on every other route. It never acts as a staff user.
- **Public fields only.** Each route returns a fixed list of fields: no budgets, project managers, beneficiary records, contact people, emails or phone numbers, and no money figures.
- **One organisation.** Everything is limited to the organisation the key belongs to. Pending projects and pending or inactive partners are left out.
- **Read only and rate limited.** GET only, 5 calls a second per address (bursts of 20), expired keys refused, answers cached for 5 minutes.

| Route | Returns |
| --- | --- |
| `GET /public/stats` | `total_beneficiaries`, `total_pwd`, `total_isave_groups`, `total_activities`, `total_isave_members` |
| `GET /public/reach` | `total_reach` (registered beneficiaries), `districts_covered` (districts with activities or partners), `by_gender` |
| `GET /public/thematic-areas` | `thematic_area`, `total` (activity participants) |
| `GET /public/projects?limit=&offset=&search=` | `ID`, `title`, `donor`, `start_date`, `end_date`, `status`, `entities[]` (`name`, `entity_type`, `location`), `goals[].thematic_area` |
| `GET /public/projects/:id` | The same, plus `logframe`: goals, outcomes and outputs with their indicators (`name`, `baseline`, `target`, `actual`, `achievement`, `status`) |
| `GET /public/entities?limit=&offset=&search=` | `ID`, `name`, `entity_type`, `specialization`, `location`, `status` |

Lists return at most 100 rows a call; `crm.ts` pages through them.

## Connecting the CRM

1. Deploy `nudipu-api` with the public routes.
2. On the API server, create the website's key: `docker exec <api container> /app/publickey -org NUDIPU`. It prints the key once, and the key expires after a year (`-days` to change). The key belongs to NUDIPU, not to a staff member. From a source checkout, use `go run ./cmd/publickey -org NUDIPU`.
3. In `.env.local` (and the hosting provider's settings), set `NUDIPU_API_URL` and `NUDIPU_API_KEY`. They are server-only: never prefix them with `NEXT_PUBLIC_`.

Nothing else changes. `crm.ts` calls the API when both are set and uses the mocks when they are not. Results are cached for an hour.

## Connecting Payload

Install Payload into `src/app/(payload)`, create the collections named above, then change each function body in `cms.ts` to read from Payload instead of `src/mocks/cms/`. The mock files show the fields each collection needs.
