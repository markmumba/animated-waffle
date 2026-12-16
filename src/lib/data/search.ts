/**
 * Everything the site search can find. Built from the same functions the pages
 * use, so a result never points to something the website does not show.
 */
import { cacheLife } from "next/cache";
import wpNews from "@/mocks/cms/wp/news.json";
import wpOpportunities from "@/mocks/cms/wp/opportunities.json";
import { searchablePages } from "@/mocks/cms/search";
import type { SearchEntry } from "@/lib/search";
import {
  getAboutContent,
  getEnterpriseContent,
  getMediaContent,
  getMembersContent,
  getNewsList,
  getNewsletters,
  getOpportunityList,
  getPartners,
  getProjectList,
  getResources,
  getTestimonies,
  type Block,
} from "./cms";
import { getEntities } from "./crm";

/** Result types, in the order the filters show them. */
export const SEARCH_TYPES = ["Page", "News", "Opportunity", "Document", "Project", "Organisation", "Video", "Person"] as const;

const blockText = (blocks: Block[]) =>
  blocks
    .flatMap((b) => (b.type === "image" ? [] : b.type === "list" ? b.items : [b.runs]))
    .map((runs) => runs.map((run) => run.t).join(""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

const textBySlug = (items: { slug: string; blocks: unknown[] }[]) =>
  new Map(items.map((item) => [item.slug, blockText(item.blocks as Block[])]));

const teamId = (team: string) => team.toLowerCase().replace(/[^a-z]+/g, "-");

export async function getSearchEntries(): Promise<SearchEntry[]> {
  "use cache";
  cacheLife("hours");
  const [news, opportunities, resources, newsletters, projects, media, members, entities, about, enterprise, testimonies, partners] =
    await Promise.all([
      getNewsList(),
      getOpportunityList(),
      getResources(),
      getNewsletters(),
      getProjectList(),
      getMediaContent(),
      getMembersContent(),
      getEntities(),
      getAboutContent(),
      getEnterpriseContent(),
      getTestimonies(),
      getPartners(),
    ]);
  const newsText = textBySlug(wpNews);
  const advertText = textBySlug(wpOpportunities);

  /** Text from the CMS for pages that have more than their summary. */
  const pageText: Record<string, string> = {
    "/about": [
      ...about.intro,
      about.vision,
      about.mission,
      ...about.priorities.map((p) => `${p.title}. ${p.body}`),
      ...about.governanceTiers.map((t) => `${t.title}. ${t.body}`),
    ].join(" "),
    "/social-enterprise": [
      enterprise.name,
      ...enterprise.consultancy.map((s) => `${s.title}: ${s.points.join("; ")}.`),
      ...enterprise.devices.map((d) => `${d.title}: ${d.items}`),
      ...enterprise.loans,
      ...enterprise.eventServices.map((s) => `${s.title}: ${s.body}`),
    ].join(" "),
    "/testimonies": [testimonies.featured, ...testimonies.quotes]
      .map((t) => `${t.name}, ${t.role}: ${t.quote}`)
      .concat(testimonies.stories.map((s) => s.name))
      .join(" "),
    "/partner": `Our partners: ${partners.map((p) => p.name).join(", ")}.`,
  };

  return [
    ...searchablePages.map((page) => ({ ...page, type: "Page", text: pageText[page.href], boost: 8 })),
    ...news.map((n) => ({
      type: "News",
      title: n.title,
      href: n.href,
      meta: `${n.topic} · ${n.dateLabel}`,
      summary: n.summary,
      text: newsText.get(n.slug),
      date: n.date,
    })),
    ...opportunities.map((o) => ({
      type: "Opportunity",
      title: o.title,
      href: o.href,
      meta:
        o.status === "Open"
          ? `${o.type} · Open${o.deadlineLabel ? `, closes ${o.deadlineLabel}` : ""}`
          : `${o.type} · Closed`,
      summary: o.summary,
      keywords: "jobs vacancies tenders grants apply",
      text: advertText.get(o.slug),
      date: o.date,
      boost: o.status === "Open" ? 6 : -3,
    })),
    ...resources.flatMap((r) =>
      r.files[0]
        ? [{ type: "Document", title: r.title, href: r.files[0].href, meta: `${r.type} · ${r.files[0].format}, ${r.dateLabel}`, summary: r.theme ?? "", date: r.date, boost: 6 }]
        : [],
    ),
    ...newsletters.map((n) => ({ type: "Document", title: n.title, href: n.href, meta: `Newsletter · PDF, ${n.dateLabel}`, summary: "", date: n.date })),
    ...projects.map((p) => ({
      type: "Project",
      title: p.title,
      href: `/projects#project-${p.id}`,
      meta: [p.theme, p.status, `${p.startYear}–${p.endYear}`].filter(Boolean).join(" · "),
      summary: p.summary,
      text: p.districts.length ? `Works in ${p.districts.join(", ")}.` : "",
      boost: 3,
    })),
    ...entities.data
      .filter((e) => e.specialization === "District union" && e.status === "Active")
      .map((e) => {
        const [district, region = ""] = e.location.split(",").map((part) => part.trim());
        return {
          type: "Organisation",
          title: e.name,
          href: `/members?district=${encodeURIComponent(district)}#find`,
          meta: `District union${region ? ` · ${region} region` : ""}`,
          summary: `Where members in ${district} join, get help and meet.`,
          boost: 6,
        };
      }),
    ...members.memberOrganisations.map((o) => ({
      type: "Organisation",
      title: `${o.name} (${o.abbr})`,
      href: "/members#organisations",
      meta: "National member organisation",
      summary: o.serves,
      boost: 4,
    })),
    ...media.videos.map((v) => ({
      type: "Video",
      title: v.title,
      href: `/media#video-${v.youtubeId}`,
      meta: [v.lengthLabel, v.signed && "Sign language", v.captioned && "Captions", v.dateLabel].filter(Boolean).join(" · "),
      summary: v.summary ?? "",
      date: v.date,
    })),
    ...about.people.map((p) => ({ type: "Person", title: p.name, href: `/team#${teamId(p.team)}`, meta: p.team, summary: p.role })),
  ];
}
