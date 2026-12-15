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
| Hero (statement, live number, photo) | CRM + CMS | `GET /public/reach` | global `home` (photo) |
| Union map and finder | CRM | `GET /public/entities`, `GET /public/projects` (ongoing projects per district) | |
| Impact numbers | CRM + CMS | `GET /public/reach` (total reach), `GET /public/stats` (iSAVE members) | global `home` (district unions, national organisations) |
| What we do cards | CMS + CRM | `GET /public/thematic-areas` (people reached per area) | `programme-areas` |
| Opportunities | CMS (imported from nudipu.org) | | `opportunities` |
| Youth stories | CMS | | `youth-stories` |
| Latest stories | CMS (imported from nudipu.org) | | `news` |
| Who we work with | CMS | | global `home` |
| Projects | CRM + CMS | `GET /public/projects` (title, dates, status, area) | `project-pages` (summary, districts, photo), matched on CRM project ID |
| Resources | CMS (imported from nudipu.org) | | `resources` |
| Newsletter | Form | | none yet: needs a mailing service |
| Header, footer | CMS | | global `site` |

## Other pages

| Page | Section | Source | Payload collection or global |
| --- | --- | --- | --- |
| News | Stories, article pages (`/news/[slug]`) | CMS (imported from nudipu.org) | `news` |
| News | Press statements, newsletters | CMS (imported from nudipu.org) | `resources`, `newsletters` |
| Resource Centre | Documents, newsletters | CMS (imported from nudipu.org) | `resources`, `newsletters` |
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

## Needed from the backend team

All CRM routes today are under `/api/v1` and need a logged-in staff user with permissions such as `reports:view`. The website cannot use those. The API already has a machine-to-machine group, `/api/m2m/v1`, protected by an `X-API-Key` header, but it has no routes yet.

The website needs these read-only routes in that group. Each should return **public fields only**: no budgets, project managers, beneficiary records or personal contact details.

| Route | Based on the staff route | Fields the website uses |
| --- | --- | --- |
| `GET /api/m2m/v1/public/stats` | `GET /api/v1/dashboard/stats` | `total_beneficiaries`, `total_pwd`, `total_isave_groups`, `total_activities`, `total_isave_members` |
| `GET /api/m2m/v1/public/reach` | `GET /api/v1/dashboard/reach` | `total_reach`, `districts_covered`, `by_gender` |
| `GET /api/m2m/v1/public/thematic-areas` | `GET /api/v1/dashboard/thematic-areas` | `thematic_area`, `total` |
| `GET /api/m2m/v1/public/projects` | `GET /api/v1/projects` | `ID`, `title`, `donor`, `start_date`, `end_date`, `status`, `entities[].name`, `entities[].entity_type`, `entities[].location` (new: "District, Region"), `goals[].thematic_area` |
| `GET /api/m2m/v1/public/entities?search=` | `GET /api/v1/entities` | `ID`, `name`, `entity_type`, `specialization`, `location`, `status` |

Two decisions for NUDIPU before these go live:

- **Which organisation's data counts.** Staff routes scope everything to the logged-in user's organisation. The public routes need a fixed organisation ID, set in the API's config.
- **Whether district union contact details are public.** Entities hold a contact person, email and phone. The finder would be more useful with them, but only if the unions agree.

## Connecting the CRM

1. Add the routes above to `nudipu-api`.
2. Create an API key for the website in the CRM.
3. In `.env.local` (and the hosting provider's settings), set `NUDIPU_API_URL` and `NUDIPU_API_KEY`. They are server-only: never prefix them with `NEXT_PUBLIC_`.

Nothing else changes. `crm.ts` calls the API when both are set and uses the mocks when they are not. Results are cached for an hour.

## Connecting Payload

Install Payload into `src/app/(payload)`, create the collections named above, then change each function body in `cms.ts` to read from Payload instead of `src/mocks/cms/`. The mock files show the fields each collection needs.
